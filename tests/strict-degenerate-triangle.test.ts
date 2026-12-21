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

// MaplatTin#134: 必須エッジの折れ点が凸包の際でつぶれる形。つぶれた三角形の、いちばん長い辺を挟んだ隣の三角形が
// 補助頂点を含む。以前は「補助頂点が絡む」として手当てを足さず、strict_error（auto は loose）になっていた。
// 分ける辺の両端は補助頂点ではないので、輪は変わらない。補完点を足して strict のまま通す。
describe("MaplatTin#134: 隣の三角形が補助頂点を含むつぶれも、補完点で消す", () => {
  // 無作為の対応点に必須エッジを足した入力（紙は 1000 px 四方・地理は紙の y を反転して数 m〜十数 m の誤差）
  const cases = [
    {
      label: "紙面でつぶれる（紙面でまっすぐな道が、地理面では曲がっている）",
      collapsed: "forw:5|e0|e1",
      relief: { edge: [5, "e1"], anchor: "e0" },
      ring: "b8",
      rebuilds: [true, false],
      input: {
        points: [[[423,459],[424.6655025165528,-454.4427514737472]],[[655,845],[651.1025730310939,-842.7125086006708]],[[188,316],[192.11732980282977,-320.43970050429925]],[[54,317],[57.87460846453905,-320.75916611170396]],[[375,594],[374.06507280888036,-598.7319525294006]],[[157,570],[160.4006898314692,-565.7265186682343]],[[406,845],[404.0441624694504,-846.6699211555533]],[[697,672],[701.4485514913686,-675.0705237388611]],[[646,835],[642.8654309492558,-836.4473394001834]],[[429,416],[429.87672989582643,-417.29501584218815]]],
        edges: [[[[105.5,443.5]],[[126.80581484529993,-483.8277841472835],[84.22369342030414,-405.69047803724374]],[5,3]]],
      },
    },
    {
      label: "地理面でつぶれる（地理面でまっすぐな道が、紙面では曲がっている）",
      collapsed: "bakw:e3|e4|27",
      relief: { edge: [27, "e4"], anchor: "e3" },
      ring: "b10",
      // 組み直しの局所化を切ると、別の三角網になり、この三角形はできない（つぶれが無い）
      rebuilds: [true],
      input: {
        points: [[[424,388],[416.06982627511024,-395.4224111624062]],[[293,237],[293.55455496767536,-245.32347068935633]],[[586,122],[585.8619373422116,-119.01451163855381]],[[260,947],[270.5697887658607,-940.5268976027146]],[[812,416],[813.6202390484978,-404.9073752972763]],[[308,932],[308.37903634947725,-924.6426150894258]],[[431,639],[441.94416239648126,-642.67292308365]],[[905,510],[894.8460198543034,-504.38168201595545]],[[711,788],[716.4782377788797,-785.903563908767]],[[132,632],[130.1481638213154,-622.6461211561691]],[[60,267],[51.43114209873602,-275.3886552369222]],[[941,909],[933.7006253274158,-911.5589631928597]],[[347,347],[339.7914372587111,-348.16396247176453]],[[289,841],[277.94973314600065,-837.4939073019195]],[[281,690],[278.607270401204,-694.4451320602093]],[[632,492],[637.5738500785083,-480.75849744072184]],[[272,791],[271.34211867512204,-800.7555795044173]],[[158,503],[159.44292899640277,-501.1434882734902]],[[111,71],[104.65960147697479,-58.6652802398894]],[[293,368],[304.8242230499163,-361.36041973438114]],[[917,894],[926.0331668208819,-893.6511883393396]],[[400,949],[392.66207756008953,-941.8677233401686]],[[111,652],[117.33473405614495,-659.9864662780892]],[[412,419],[417.19825477385893,-410.44129697815515]],[[643,546],[646.079246066045,-534.0476415448356]],[[801,506],[798.466719528893,-494.9604334253818]],[[327,349],[325.12989571946673,-339.5024603474885]],[[60,691],[70.95006885007024,-698.8880503133405]]],
        edges: [[[],[[78.04613391218575,-683.7969167758448],[93.73607784976298,-678.9527745716231],[109.21451783385993,-673.8564436631303]],[27,22]],[[[96.2037435412407,650.1008875906467],[86.77492491444573,585.4145885192323],[123.88411975521595,544.9874666809104]],[[90.3516688624518,-648.233957232524],[118.92645694384186,-601.684966413499],[122.35936430204208,-543.8847082437965]],[27,17]],[[[162.6125477112752,175.54831531946547],[263.60961500553725,249.83406308302656]],[[181.41486291344987,-152.92861481527405],[229.41668292628526,-266.2058712233458]],[18,19]]],
      },
    },
  ] as const;

  describe.each(cases)("$label", ({ collapsed, relief, ring, rebuilds, input }) => {
    const build = (extra: Partial<Options> = {}) => {
      const tin = new Tin({ wh: [1000, 1000], strictMode: Tin.MODE_STRICT, ...input, ...extra } as unknown as Options);
      tin.updateTin();
      return tin;
    };

    it("手当てを切ると、つぶれた三角形が 1 つ残る（strict とは報告しない）", () => {
      const tin = build({ supplementPairs: false });
      expect(tin.strict_status).toBe(Tin.STATUS_ERROR);
      expect(tin.kinks).toBeUndefined();
      expect(collapsedTriangles(tin)).toEqual([collapsed]);
    });

    it.each(rebuilds)("incrementalRebuild=%s: 補完点 1 点で strict になり、輪は変わらず、往復が 1 対 1", (incrementalRebuild) => {
      const tin = build({ incrementalRebuild });
      expect(tin.strict_status).toBe(Tin.STATUS_STRICT);
      expect(tin.kinks).toBeUndefined();
      expect(collapsedTriangles(tin)).toEqual([]);
      const reliefs = tin.supplementPairs.filter(({ kind }) => kind === "collapsedTriangle");
      expect(reliefs).toHaveLength(1);
      expect(reliefs[0]).toMatchObject(relief);
      // 輪を広げる手当て（MaplatTin#133）は使っていない
      expect(tin.boundaryDiagnostics!.ringClearance).toBeUndefined();
      // 補完点を囲む 4 つの三角形のうち 2 つが、同じ補助頂点 1 つを持つ（補助頂点どうしの辺は作らない）
      const compiled = tin.getCompiled();
      const id = `e${reliefs[0].node}`;
      const around = compiled.tins_points[0].filter((triangle) => triangle.includes(id));
      expect(around).toHaveLength(4);
      const withRing = around.filter((triangle) => triangle.some((index) => String(index).startsWith("b")));
      expect(withRing).toHaveLength(2);
      for (const triangle of withRing) {
        expect(triangle.filter((index) => String(index).startsWith("b"))).toEqual([ring]);
      }
      // 補助頂点の輪・重心・ほかの補完点は、手当てを切った網と同じ
      const without = build({ incrementalRebuild, supplementPairs: false }).getCompiled();
      expect(compiled.vertices_points).toEqual(without.vertices_points);
      expect(compiled.centroid_point).toEqual(without.centroid_point);
      expect(compiled.tins_points[0]).toHaveLength(without.tins_points[0].length + 2);
      expect(roundTripAround(tin)).toBeLessThan(1e-6);
    });

    it("auto でも strict（loose へ組み直さない）", () => {
      expect(build({ strictMode: Tin.MODE_AUTO }).strict_status).toBe(Tin.STATUS_STRICT);
    });

    it("局所更新の網へ取り込め、帯を差し替えても strict のまま", () => {
      const tin = build({ incremental: true, incrementalBand: true });
      expect(tin.incrementalFailure).toBeUndefined();
      const model = tin.incrementalMesh!;
      expect(model.mesh.audit()).toMatchObject({ bad: [], badMatches: true, indexMatches: true, boundarySimple: true });
      expect(model.hasCollapsedTriangles()).toBe(false);
      // 帯（補助頂点を含む三角形。補完点の周りの 2 つを含む）を作り直す
      const patch = tin.refreshBand();
      if (patch) {
        expect(patch.strict_status).toBe("strict");
        expect(model.mesh.audit()).toMatchObject({ bad: [], badMatches: true, indexMatches: true, boundarySimple: true });
        expect(model.hasCollapsedTriangles()).toBe(false);
        expect(model.hasDanglingSupplements()).toBe(false);
      }
      // 書き出した compiled を読み直せる
      const reader = new Tin({ incremental: true });
      expect(reader.restoreMesh(JSON.parse(JSON.stringify(tin.getCompiled())))).toEqual({ ok: true });
    });
  });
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

  it("足せない形では何もしない（分ける辺が必須エッジ・辺の向こうに三角形が無い・つぶれた三角形が補助頂点を含む）", () => {
    expect(relieveCollapsedTriangles(mesh, new Set([reliefEdgeKey("e1", "e2")]), 0)).toBeUndefined();
    expect(relieveCollapsedTriangles([mesh[0]], new Set(), 0)).toBeUndefined();
    // つぶれた三角形そのものが補助頂点を含む形（輪の辺が点を通る形。MaplatTin#133）は、輪を広げて直す
    const outer = [triangle({ ...A, id: "b0" }, B, { ...C, id: "b1" }), triangle({ ...A, id: "b0" }, { ...C, id: "b1" }, D)];
    expect(relieveCollapsedTriangles(outer, new Set(), 0)).toBeUndefined();
    const middle = [triangle(A, { ...B, id: "b2" }, C), triangle(A, C, D)];
    expect(relieveCollapsedTriangles(middle, new Set(), 0)).toBeUndefined();
  });

  // MaplatTin#134: 必須エッジの折れ点が凸包の際でつぶれると、分ける相手の三角形は補助頂点を含む。
  // 以前は「補助頂点が絡む」として足さなかった（strict_error になった）。分ける辺 A–C の両端は補助頂点では
  // ないので、輪の辺は分けず、補助頂点を持つ三角形は 1 つ（A, C, D）から 2 つ（X, C, D）・(X, D, A) になるだけ
  it.each([
    ["地理面でつぶれた三角形", (t: ReliefTriangle) => t],
    ["紙面でつぶれた三角形", flip],
  ] as const)("隣の三角形の残りの頂点が補助頂点でも、同じ置き方で足す（%s）", (_label, orient) => {
    const band = [triangle(A, B, C), triangle(A, C, { ...D, id: "b3" })].map(orient);
    const relieved = relieveCollapsedTriangles(band, new Set(), 4)!;
    expect(relieved.added).toHaveLength(1);
    expect(relieved.added[0]).toMatchObject({ id: "e4", edge: ["e1", "e2"], anchor: 7 });
    // 置き場所は、隣が補助頂点でないときと同じ
    const plain = relieveCollapsedTriangles(mesh.map(orient), new Set(), 4)!;
    expect(relieved.added[0].paper).toEqual(plain.added[0].paper);
    expect(relieved.added[0].geo).toEqual(plain.added[0].geo);
    expect(relieved.triangles).toHaveLength(4);
    const reference = orient(mesh[1]);
    for (const t of relieved.triangles) {
      expect(t.ids).toContain("e4");
      expect(isCollapsedTriangle(pairs(t.paper))).toBe(false);
      expect(isCollapsedTriangle(pairs(t.geo))).toBe(false);
      expect(sign(t.paper)).toBe(sign(reference.paper));
      expect(sign(t.geo)).toBe(sign(reference.geo));
      // 補助頂点は、どの三角形にも 1 つまで（補助頂点どうしの辺を作らない）
      expect(t.ids.filter((id) => String(id).startsWith("b")).length).toBeLessThanOrEqual(1);
    }
    expect(relieved.triangles.filter((t) => t.ids.includes("b3"))).toHaveLength(2);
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
