import { describe, expect, it } from "vitest";
import fs from "node:fs";
import { orient2d } from "robust-predicates";
import type { Tri } from "@maplat/transform";
import { Transform } from "@maplat/transform";
import { Tin, type Options } from "../src/index.ts";
import { isCollapsedTriangle } from "../src/strict-overlap.ts";
import { reliefEdgeKey, relieveCollapsedTriangles, type ReliefTriangle } from "../src/collapse-relief.ts";
import { REAL_DATA_TIMEOUT_MS } from "./timeouts.ts";

// MaplatTin#131: 地理面でつぶれた三角形（3 点が一直線）が残る網を strict と報告していた。
// つぶれた三角形の線の上では、線の両側の三角形が別の紙面の位置へ写すので、逆変換が 1 つに定まらない。
// strict の最終判定は「交差が無い」だけでは足りず、「地理面・紙面でつぶれた三角形が残っていないこと」
// を含む。つぶれの判定は、向きを厳密（robust-predicates）に取り、幅を座標の大きさと広がりに比例させる
// （strict-overlap.ts の重なりの解消と同じ。絶対値の固定の幅は使わない）。
//
// 再現（Issue #131）: tests/compiled/naramachi_yasui_revised_v3.json の points（972 件）・edges・wh・
// strictMode・vertexMode・yaxisMode をそのまま渡し、useV2Algorithm: false で updateTinAsync() する。
// 三角形 e908|e907|953 が、地理面で最長辺 35.7 m に対し高さ 3e-10 m までつぶれる（紙面の面積は 201 px²）。
// 同じ地図の 1002 点の版（tests/maps/naramachi_yasui_bunko_core.json）でも、同じ場所の
// 983|e1054|e1053 が残る。入力は正当（地理面でまっすぐな道が、紙面では曲がっている）。
//
// 手当て（src/collapse-relief.ts）: つぶれた三角形と、いちばん長い辺を挟んだ隣の三角形を、補完点 1 点を囲む
// 4 つの三角形に替える。奈良町は strict のまま通り、補完点の周りでも往復が 1 対 1 になる。
// 手当てできない形（補助頂点の帯のつぶれなど）と、補完点を切った指定では、strict と報告しない。

const read = (path: string) => JSON.parse(fs.readFileSync(`${__dirname}/${path}`, "utf-8"));

function collapsedTriangles(tin: Tin): string[] {
  const out: string[] = [];
  for (const direction of ["forw", "bakw"] as const) {
    for (const tri of (tin.tins?.[direction]?.features ?? []) as Tri[]) {
      const coords = tri.geometry!.coordinates[0] as [number, number][];
      if (!isCollapsedTriangle(coords)) continue;
      const ids = (["a", "b", "c"] as const).map((key) => String(tri.properties![key].index)).join("|");
      out.push(`${direction}:${ids}`);
    }
  }
  return out;
}

type Built = { tin: Tin; collapsed: string[] };

function buildRevised(extra: Partial<Options> = {}): Built {
  const c = read("compiled/naramachi_yasui_revised_v3.json");
  const tin = new Tin({
    points: c.points,
    edges: c.edges,
    wh: c.wh,
    strictMode: c.strictMode,
    vertexMode: c.vertexMode,
    yaxisMode: c.yaxisMode,
    useV2Algorithm: false,
    ...extra,
  } as Options);
  tin.updateTin();
  return { tin, collapsed: collapsedTriangles(tin) };
}

function buildCore(extra: Partial<Options> = {}): Built {
  const m = read("maps/naramachi_yasui_bunko_core.json");
  const tin = new Tin({
    wh: [m.width, m.height],
    strictMode: m.strictMode,
    vertexMode: m.vertexMode,
    yaxisMode: m.yaxisMode,
    useV2Algorithm: false,
    ...extra,
  } as Options);
  tin.setPoints(m.gcps);
  tin.setEdges(m.edges);
  tin.updateTin();
  return { tin, collapsed: collapsedTriangles(tin) };
}

/** 補完点の周りの格子で、紙 → 地理 → 紙の往復のずれの最大（px）。compiled を Transform で読み直して測る。 */
function roundTripAround(tin: Tin): number {
  const reader = new Transform();
  reader.setCompiled(JSON.parse(JSON.stringify(tin.getCompiled())));
  let worst = 0;
  for (const { forw } of tin.supplementPairs.filter(({ kind }) => kind === "collapsedTriangle")) {
    for (let dx = -60; dx <= 60; dx += 4) {
      for (let dy = -60; dy <= 60; dy += 4) {
        const paper = [forw[0] + dx, forw[1] + dy];
        const geo = reader.transform(paper, false) as number[];
        const back = reader.transform(geo, true) as number[];
        worst = Math.max(worst, Math.hypot(back[0] - paper[0], back[1] - paper[1]));
      }
    }
  }
  return worst;
}

describe("MaplatTin#131: つぶれた三角形を補完点で消し、strict のまま通す", () => {
  it.each([
    ["naramachi_yasui_revised_v3（972 点・Issue #131 の再現）", buildRevised, ["e907", "e908"], 953],
    ["naramachi_yasui_bunko_core（1002 点）", buildCore, ["e1053", "e1054"], 983],
  ] as const)(
    "%s: strict で、両面につぶれた三角形が無く、補完点の周りでも往復が 1 対 1",
    (_label, build, edge, anchor) => {
      const { tin, collapsed } = build();
      expect(tin.strict_status).toBe(Tin.STATUS_STRICT);
      expect(tin.kinks).toBeUndefined();
      expect(collapsed).toEqual([]);
      // 足した補完点は 1 点だけ。分けた辺は、つぶれた三角形のいちばん長い辺。載っていた点は対応点
      const reliefs = tin.supplementPairs.filter(({ kind }) => kind === "collapsedTriangle");
      expect(reliefs).toHaveLength(1);
      expect([...reliefs[0].edge].map(String).sort()).toEqual([...edge]);
      expect(reliefs[0].anchor).toBe(anchor);
      // edgeNodes の末尾にあり、三角形 4 つの頂点になっている
      const compiled = tin.getCompiled();
      expect(reliefs[0].node).toBe(compiled.edgeNodes!.length - 1);
      const id = `e${reliefs[0].node}`;
      expect(compiled.tins_points[0].filter((triangle) => triangle.includes(id))).toHaveLength(4);
      // 手当ての前は、つぶれた線の上で辺の線形補間から最大 9.9 px 外れていた（Issue #131）
      expect(roundTripAround(tin)).toBeLessThan(1e-6);
    },
    REAL_DATA_TIMEOUT_MS * 3,
  );

  it(
    "組み直しの局所化を切っても（incrementalRebuild: false）、同じ補完点が足されて strict になる",
    () => {
      const on = buildCore();
      const off = buildCore({ incrementalRebuild: false });
      expect(off.tin.strict_status).toBe(Tin.STATUS_STRICT);
      expect(off.collapsed).toEqual([]);
      const reliefOf = ({ tin }: Built) => tin.supplementPairs.filter(({ kind }) => kind === "collapsedTriangle");
      expect(reliefOf(off)).toEqual(reliefOf(on));
    },
    REAL_DATA_TIMEOUT_MS * 3,
  );

  it(
    "局所更新のスイッチ（incremental）を入れても、補完点つきの網を取り込める",
    () => {
      const { tin } = buildRevised({ incremental: true });
      expect(tin.strict_status).toBe(Tin.STATUS_STRICT);
      expect(tin.incrementalFailure).toBeUndefined();
      const model = tin.incrementalMesh!;
      expect(model.mesh.isStrict()).toBe(true);
      expect(model.supplementPairs().filter(({ kind }) => kind === "collapsedTriangle")).toHaveLength(1);
    },
    REAL_DATA_TIMEOUT_MS * 3,
  );

  it(
    "補完点が指す中継点を張り替える編集（載っていた対応点を動かす）は、全部組み直しへ落ち、補完点の一覧が壊れない",
    () => {
      const { tin } = buildRevised({ incremental: true });
      const [forw, bakw] = tin.points[953];
      // 紙の面だけ 1 px 動かす（地理面の一直線は変わらないので、組み直した網にも同じ手当てが要る）
      const patch = tin.applyEdits([{ type: "movePoint", id: 953, forw: [forw[0] + 1, forw[1]], bakw }]);
      expect(patch).toMatchObject({ mode: "full", fallbackReason: "unsupported", strict_status: "strict" });
      expect(collapsedTriangles(tin)).toEqual([]);
      expect(tin.getCompiled().supplementPairs).toHaveLength(tin.supplementPairs.length);
      const reliefs = tin.supplementPairs.filter(({ kind }) => kind === "collapsedTriangle");
      expect(reliefs).toHaveLength(1);
      expect(reliefs[0].anchor).toBe(953);
      expect(reliefs[0].edge.every((index) => typeof index === "string" && /^e\d+$/.test(index))).toBe(true);
    },
    REAL_DATA_TIMEOUT_MS * 3,
  );

  it(
    "補完点を切る指定（supplementPairs: false）では手当てをせず、strict 指定は strict_error、auto は loose",
    () => {
      const strict = buildRevised({ supplementPairs: false });
      expect(strict.tin.strict_status).toBe(Tin.STATUS_ERROR);
      // 交差は無い（つぶれた三角形が理由）。三角網は、つぶれた三角形を持ったまま
      expect(strict.tin.kinks).toBeUndefined();
      // 地理面（bakw の三角網の座標）でつぶれている
      expect(strict.collapsed).toEqual(["bakw:e908|e907|953"]);
      expect(strict.tin.supplementPairs).toEqual([]);
      const reader = new Transform();
      reader.setCompiled(JSON.parse(JSON.stringify(strict.tin.getCompiled())));
      expect(() => reader.transform(strict.tin.points[0][1], true)).toThrow(/Backward transform is not allowed/);

      const auto = buildRevised({ supplementPairs: false, strictMode: Tin.MODE_AUTO });
      expect(auto.tin.strict_status).toBe(Tin.STATUS_LOOSE);
      const [forw, bakw] = auto.tin.points[0];
      const back = auto.tin.transform(bakw, true) as number[];
      expect(Math.hypot(back[0] - forw[0], back[1] - forw[1])).toBeLessThan(1e-6);
    },
    REAL_DATA_TIMEOUT_MS * 3,
  );

  it(
    "V2 は出力凍結のまま（補完点を足さず、strict の報告も変えない）",
    () => {
      const { tin } = buildRevised({ useV2Algorithm: true });
      expect(tin.strict_status).toBe(read("compiled/naramachi_yasui_revised_v2.json").strict_status);
      expect(tin.supplementPairs).toEqual([]);
    },
    REAL_DATA_TIMEOUT_MS * 3,
  );
});

describe("relieveCollapsedTriangles: 置き方と、足せない形", () => {
  // Issue #131 の形を小さくしたもの。地理面で A・B・C が一直線（B は A–C の 1/4 の位置）、紙面では B が外へ出る。
  // 隣の三角形の頂点 D は、紙面で B・C の延長の上にある（対角線を B–D に入れ替えると、紙面でつぶれる）
  const A = { id: "e1", paper: [0, 0], geo: [0, 0] };
  const B = { id: 7, paper: [2, -2], geo: [2, 0] };
  const C = { id: "e2", paper: [6, 0], geo: [8, 0] };
  const D = { id: "e3", paper: [10, 2], geo: [9, 6] };
  type Corner = { id: number | string; paper: number[]; geo: number[] };
  const triangle = (p: Corner, q: Corner, r: Corner): ReliefTriangle => ({
    ids: [p.id, q.id, r.id],
    paper: [p.paper, q.paper, r.paper],
    geo: [p.geo, q.geo, r.geo],
  });
  const flip = (t: ReliefTriangle): ReliefTriangle => ({ ids: t.ids, paper: t.geo, geo: t.paper });
  const mesh = [triangle(A, B, C), triangle(A, C, D)];
  const pairs = (t: number[][]) => t.map(([x, y]) => [x, y] as [number, number]);
  const sign = (t: number[][]) => Math.sign(orient2d(t[0][0], t[0][1], t[1][0], t[1][1], t[2][0], t[2][1]));

  it("地理面でつぶれた三角形: 補完点 1 点で、4 つの三角形に替える", () => {
    const relieved = relieveCollapsedTriangles(mesh, new Set(), 12)!;
    expect(relieved.added).toHaveLength(1);
    const [point] = relieved.added;
    expect(point.id).toBe("e12");
    expect(point.edge).toEqual(["e1", "e2"]);
    expect(point.anchor).toBe(7);
    // 紙面: A–C の上の、B が地理面で A–C を分ける比（1/4）の位置
    expect(point.paper[0]).toBeCloseTo(1.5, 12);
    expect(point.paper[1]).toBeCloseTo(0, 12);
    // 地理面: B から D へ、紙面での面積の割合（T ÷ (T ＋ T2) = 6 ÷ 12）だけ進んだ位置
    expect(point.geo[0]).toBeCloseTo(5.5, 12);
    expect(point.geo[1]).toBeCloseTo(3, 12);
    expect(relieved.triangles).toHaveLength(4);
    for (const t of relieved.triangles) {
      expect(t.ids).toContain("e12");
      expect(isCollapsedTriangle(pairs(t.paper))).toBe(false);
      expect(isCollapsedTriangle(pairs(t.geo))).toBe(false);
      // 向きは、両面とも隣の三角形 T2 と同じ
      expect(sign(t.paper)).toBe(sign(mesh[1].paper));
      expect(sign(t.geo)).toBe(sign(mesh[1].geo));
    }
  });

  it("紙面でつぶれた三角形にも、同じ置き方で足す（面を入れ替えた形）", () => {
    const relieved = relieveCollapsedTriangles(mesh.map(flip), new Set(), 0)!;
    expect(relieved.added).toHaveLength(1);
    expect(relieved.added[0].geo[0]).toBeCloseTo(1.5, 12);
    expect(relieved.added[0].paper[0]).toBeCloseTo(5.5, 12);
    expect(relieved.triangles.every((t) => !isCollapsedTriangle(pairs(t.paper)))).toBe(true);
  });

  it("座標を一律に平行移動・拡大しても、同じ所に足す", () => {
    const moved = (t: ReliefTriangle): ReliefTriangle => ({
      ids: t.ids,
      paper: t.paper.map(([x, y]) => [x * 1000 + 1e5, y * 1000 + 1e5]) as ReliefTriangle["paper"],
      geo: t.geo.map(([x, y]) => [x * 10 + 1.5e7, y * 10 + 4e6]) as ReliefTriangle["geo"],
    });
    const relieved = relieveCollapsedTriangles(mesh.map(moved), new Set(), 0)!;
    expect(relieved.added[0].paper[0]).toBeCloseTo(1.5 * 1000 + 1e5, 6);
    expect(relieved.added[0].geo[0]).toBeCloseTo(5.5 * 10 + 1.5e7, 6);
    expect(relieved.added[0].geo[1]).toBeCloseTo(3 * 10 + 4e6, 6);
  });

  it("足せない形では何もしない（分ける辺が必須エッジ・辺の向こうに三角形が無い・補助頂点が絡む）", () => {
    expect(relieveCollapsedTriangles(mesh, new Set([reliefEdgeKey("e1", "e2")]), 0)).toBeUndefined();
    expect(relieveCollapsedTriangles([mesh[0]], new Set(), 0)).toBeUndefined();
    const band = [triangle(A, B, C), triangle(A, C, { ...D, id: "b3" })];
    expect(relieveCollapsedTriangles(band, new Set(), 0)).toBeUndefined();
    const outer = [triangle({ ...A, id: "b0" }, B, { ...C, id: "b1" }), triangle({ ...A, id: "b0" }, { ...C, id: "b1" }, D)];
    expect(relieveCollapsedTriangles(outer, new Set(), 0)).toBeUndefined();
  });

  it("つぶれた三角形が無ければ何もしない", () => {
    expect(relieveCollapsedTriangles([triangle(A, C, D)], new Set(), 0)).toBeUndefined();
  });
});

describe("isCollapsedTriangle: つぶれの判定は座標の大きさに依らない", () => {
  const shift = (triangle: [number, number][], dx: number, dy: number): [number, number][] =>
    triangle.map(([x, y]) => [x + dx, y + dy]) as [number, number][];
  const scale = (triangle: [number, number][], k: number): [number, number][] =>
    triangle.map(([x, y]) => [x * k, y * k]) as [number, number][];

  // 一直線（高さが丸めの幅より十分小さい）の三角形と、はっきり面積を持つ三角形
  const collapsed: [number, number][] = [[0, 0], [1, 0], [2, 1e-15]];
  const fine: [number, number][] = [[0, 0], [1, 0], [0.5, 1e-2]];

  it("一直線に並ぶ三角形はつぶれ、面積のあるものはつぶれていない", () => {
    expect(isCollapsedTriangle(collapsed)).toBe(true);
    expect(isCollapsedTriangle(fine)).toBe(false);
  });

  it("平行移動しても判定は変わらない", () => {
    for (const [dx, dy] of [[1e7, 4e6], [-1e7, -4e6], [1e10, 1e10]] as const) {
      expect(isCollapsedTriangle(shift(collapsed, dx, dy))).toBe(true);
      expect(isCollapsedTriangle(shift(fine, dx, dy))).toBe(false);
    }
  });

  it("何倍にしても判定は変わらない", () => {
    for (const k of [1e-6, 1e6, 1e12] as const) {
      expect(isCollapsedTriangle(scale(collapsed, k))).toBe(true);
      expect(isCollapsedTriangle(scale(fine, k))).toBe(false);
    }
  });

  it("Issue #131 の三角形（高さ 3e-10 m・最長辺 35.7 m）をつぶれと判定する", () => {
    const tri: [number, number][] = [
      [15121449.399074096, 4122531.448782813],
      [15121453.551073525, 4122534.756307781],
      [15121477.35248411, 4122553.716753503],
    ];
    const doubleArea = Math.abs(orient2d(tri[0][0], tri[0][1], tri[1][0], tri[1][1], tri[2][0], tri[2][1]));
    expect(doubleArea).toBeLessThan(1.3e-8);
    expect(isCollapsedTriangle(tri)).toBe(true);
  });
});
