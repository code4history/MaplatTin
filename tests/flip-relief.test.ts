import { describe, expect, it } from "vitest";
import { orient2d } from "robust-predicates";
import { Transform } from "@maplat/transform";
import { Tin, type Options } from "../src/index.ts";
import { isCollapsedTriangle } from "../src/strict-overlap.ts";
import { reliefEdgeKey, type ReliefTriangle } from "../src/collapse-relief.ts";
import { MAX_FLIP_DEPTH_RATIO, MAX_FLIP_RELIEFS, relieveFlippedTriangles } from "../src/flip-relief.ts";
import { fixtureOptions, orientationFlips } from "./supplement-fixtures.ts";
import { intrusionFraction } from "./hull-intrusion.ts";
import { REAL_DATA_TIMEOUT_MS } from "./timeouts.ts";

// MaplatTin#92: 三角網の奥で、周りは正しいのに 1 つだけ向きが食い違う三角形を、補完点を 1 点足して解く。
//
// 紙面の三角形 T=(A, B, P) の P が、地理面で対辺 A′–B′ を少しだけ越えると、T は裏返る。対角線の入れ替えで
// 直せない形（紙面の四辺形が凸でない、など）は、strict にならなかった（strict_error。auto は loose）。
// 手当て（src/flip-relief.ts）: T と、A–B を挟んだ隣の三角形 T2=(A, B, X) を、辺 A–B の上の補完点 Q を囲む
// 4 つの三角形に替える。解けるのは、P′ が三角形 A′B′X′ の内側にあり、越えた深さが X′ までの距離の
// MAX_FLIP_DEPTH_RATIO 以下のときだけ。

type Corner = { id: number | string; paper: number[]; geo: number[] };
const triangle = (p: Corner, q: Corner, r: Corner): ReliefTriangle => ({
  ids: [p.id, q.id, r.id],
  paper: [p.paper, q.paper, r.paper],
  geo: [p.geo, q.geo, r.geo],
});
const pairs = (t: number[][]) => t.map(([x, y]) => [x, y] as [number, number]);
const sign = (t: number[][]) => Math.sign(orient2d(t[0][0], t[0][1], t[1][0], t[1][1], t[2][0], t[2][1]));

describe("relieveFlippedTriangles: 置き方と、足せない形", () => {
  // 紙面: P と X は A–B の両側。四辺形 A・P・B・X は B で凹む（対角線 A–B を P–X に入れ替えられない）
  // 地理面: P′ は A′–B′ を 1 だけ越えて、三角形 A′B′X′（高さ 8）の内側にある（深さの比 1/8）
  const A: Corner = { id: 3, paper: [0, 0], geo: [0, 0] };
  const B: Corner = { id: 5, paper: [8, 0], geo: [8, 0] };
  const P: Corner = { id: 7, paper: [12, 2], geo: [4, -1] };
  const X: Corner = { id: "e2", paper: [1, -4], geo: [4, -8] };
  const Y: Corner = { id: 9, paper: [-6, -2], geo: [-6, -3] };
  const T = triangle(A, B, P);
  const T2 = triangle(A, B, X);
  // 周りの正しい三角形（裏返った三角形は、網の多数派と向きが逆のもの）
  const around = triangle(A, X, Y);
  const mesh = [T, T2, around];

  const expectFour = (triangles: ReliefTriangle[], id: string, reference: ReliefTriangle) => {
    const created = triangles.filter((t) => t.ids.includes(id));
    expect(created).toHaveLength(4);
    for (const t of created) {
      expect(isCollapsedTriangle(pairs(t.paper))).toBe(false);
      expect(isCollapsedTriangle(pairs(t.geo))).toBe(false);
      // 向きは、両面とも隣の三角形 T2 と同じ
      expect(sign(t.paper)).toBe(sign(reference.paper));
      expect(sign(t.geo)).toBe(sign(reference.geo));
    }
  };

  it("裏返った三角形: 越えられた辺の上の補完点 1 点で、4 つの三角形に替える", () => {
    expect(sign(T.paper) * sign(T.geo)).toBe(-(sign(T2.paper) * sign(T2.geo)));
    const relieved = relieveFlippedTriangles(mesh, new Set(), 12)!;
    expect(relieved.added).toHaveLength(1);
    const [point] = relieved.added;
    expect(point.id).toBe("e12");
    expect(point.edge).toEqual([3, 5]);
    expect(point.anchor).toBe(7);
    // 紙面: A–B の上の、地理面の直線 X′–P′ が A′–B′ を分ける比（1/2）の位置
    expect(point.paper[0]).toBeCloseTo(4, 12);
    expect(point.paper[1]).toBeCloseTo(0, 12);
    // 地理面: P′ から X′ へ、紙面での面積の割合（T ÷ (T ＋ T2) = 8 ÷ 24）だけ進んだ位置
    expect(point.geo[0]).toBeCloseTo(4, 12);
    expect(point.geo[1]).toBeCloseTo(-1 - 7 / 3, 12);
    // T と T2 を 4 つに替え、ほかの三角形はそのまま
    expect(relieved.triangles).toHaveLength(5);
    expect(relieved.triangles).toContain(around);
    expectFour(relieved.triangles, "e12", T2);
  });

  it("地理面が鏡映（y 軸が逆）の網でも、同じ所に足す", () => {
    const mirror = (t: ReliefTriangle): ReliefTriangle => ({
      ...t,
      geo: t.geo.map(([x, y]) => [x, -y]) as ReliefTriangle["geo"],
    });
    const relieved = relieveFlippedTriangles(mesh.map(mirror), new Set(), 0)!;
    expect(relieved.added).toHaveLength(1);
    expect(relieved.added[0].paper[0]).toBeCloseTo(4, 12);
    expect(relieved.added[0].geo[1]).toBeCloseTo(1 + 7 / 3, 12);
    expectFour(relieved.triangles, "e0", mirror(T2));
  });

  it("座標を一律に平行移動・拡大しても、同じ所に足す", () => {
    const moved = (t: ReliefTriangle): ReliefTriangle => ({
      ids: t.ids,
      paper: t.paper.map(([x, y]) => [x * 1000 + 1e5, y * 1000 + 1e5]) as ReliefTriangle["paper"],
      geo: t.geo.map(([x, y]) => [x * 10 + 1.5e7, y * 10 + 4e6]) as ReliefTriangle["geo"],
    });
    const relieved = relieveFlippedTriangles(mesh.map(moved), new Set(), 0)!;
    expect(relieved.added[0].paper[0]).toBeCloseTo(4 * 1000 + 1e5, 6);
    expect(relieved.added[0].paper[1]).toBeCloseTo(1e5, 6);
    expect(relieved.added[0].geo[0]).toBeCloseTo(4 * 10 + 1.5e7, 6);
    expect(relieved.added[0].geo[1]).toBeCloseTo((-1 - 7 / 3) * 10 + 4e6, 6);
  });

  it("隣の三角形の残りの頂点が補助頂点でも、同じ置き方で足す", () => {
    const ring = { ...X, id: "b3" };
    const band = [T, triangle(A, B, ring), triangle(A, ring, Y)];
    const relieved = relieveFlippedTriangles(band, new Set(), 4)!;
    const plain = relieveFlippedTriangles(mesh, new Set(), 4)!;
    expect(relieved.added[0]).toEqual(plain.added[0]);
    // 補助頂点は、どの三角形にも 1 つまで（補助頂点どうしの辺を作らない）
    for (const t of relieved.triangles) {
      expect(t.ids.filter((id) => String(id).startsWith("b")).length).toBeLessThanOrEqual(1);
    }
  });

  it("越えた深さが、隣の頂点までの距離に比べて大きいときは足さない", () => {
    // 深さの比 5/8（上限は MAX_FLIP_DEPTH_RATIO）
    expect(MAX_FLIP_DEPTH_RATIO).toBe(0.5);
    const deep = [triangle(A, B, { ...P, geo: [4, -5] }), T2, around];
    expect(relieveFlippedTriangles(deep, new Set(), 0)).toBeUndefined();
    // 上限を外せば、同じ置き方で解ける形（上限だけが理由で足さない）
    expect(relieveFlippedTriangles(deep, new Set(), 0, 1)!.added).toHaveLength(1);
    // ちょうど半分（比 1/2）までは足す
    const half = [triangle(A, B, { ...P, geo: [4, -4] }), T2, around];
    expect(relieveFlippedTriangles(half, new Set(), 0)!.added).toHaveLength(1);
  });

  it("越えた点が、隣の三角形の外まで出ているときは足さない（上限を外しても）", () => {
    // P′ が X′–B′ も越えている: 4 点の輪に、どの辺も正しい向きに見える場所が無い
    const outside = [triangle(A, B, { ...P, geo: [9, -1] }), T2, around];
    expect(relieveFlippedTriangles(outside, new Set(), 0, 1)).toBeUndefined();
  });

  it("足せない形では何もしない（分ける辺が必須エッジ・辺の向こうに三角形が無い・裏返った三角形が補助頂点を含む）", () => {
    expect(relieveFlippedTriangles(mesh, new Set([reliefEdgeKey(3, 5)]), 0)).toBeUndefined();
    // A–B の向こうに三角形が無い（P–A・P–B の向こうにも無い）
    const lone = [T, triangle(X, Y, { id: 11, paper: [-8, -8], geo: [-8, -12] }), around];
    expect(relieveFlippedTriangles(lone, new Set(), 0)).toBeUndefined();
    const outer = [triangle(A, B, { ...P, id: "b0" }), T2, around];
    expect(relieveFlippedTriangles(outer, new Set(), 0)).toBeUndefined();
  });

  it("裏返った三角形が無ければ何もしない", () => {
    expect(relieveFlippedTriangles([T2, around], new Set(), 0)).toBeUndefined();
  });

  it(`裏返った三角形が ${MAX_FLIP_RELIEFS} か所までなら全部に足し、それより多い網には 1 点も足さない`, () => {
    // 同じ形を、頂点の添字と位置をずらして並べる（互いに辺を共有しない）
    const copy = (n: number): ReliefTriangle[] => {
      const shift = (c: Corner): Corner => ({
        id: `${n}-${c.id}`,
        paper: [c.paper[0] + 100 * n, c.paper[1]],
        geo: [c.geo[0] + 100 * n, c.geo[1]],
      });
      return [triangle(shift(A), shift(B), shift(P)), triangle(shift(A), shift(B), shift(X)), triangle(shift(A), shift(X), shift(Y))];
    };
    const copies = (count: number) => Array.from({ length: count }, (_, n) => copy(n)).flat();
    const relieved = relieveFlippedTriangles(copies(MAX_FLIP_RELIEFS), new Set(), 20)!;
    expect(relieved.added.map(({ id }) => id)).toEqual(Array.from({ length: MAX_FLIP_RELIEFS }, (_, n) => `e${20 + n}`));
    expect(relieved.triangles).toHaveLength(MAX_FLIP_RELIEFS * 5);
    expect(relieveFlippedTriangles(copies(MAX_FLIP_RELIEFS + 1), new Set(), 20)).toBeUndefined();
  });

  it("裏返った三角形どうしが辺を共有する網には足さない（辺そのものが逆を向いた形）", () => {
    // 2 つの対応点 P・R を取り違えた形: 辺 P–R の両側の三角形が、どちらも裏返る
    const K: Corner = { id: 1, paper: [0, 0], geo: [0, 0] };
    const L: Corner = { id: 2, paper: [10, 0], geo: [10, 0] };
    const M: Corner = { id: 4, paper: [10, 10], geo: [10, 10] };
    const N: Corner = { id: 6, paper: [0, 10], geo: [0, 10] };
    const R1: Corner = { id: 8, paper: [4, 5], geo: [6, 5] };
    const R2: Corner = { id: 10, paper: [6, 5], geo: [4, 5] };
    const swapped = [
      triangle(K, L, R1), triangle(L, R2, R1), triangle(L, M, R2),
      triangle(M, N, R2), triangle(N, R1, R2), triangle(N, K, R1),
    ];
    const products = swapped.map((t) => sign(t.paper) * sign(t.geo));
    expect(products.filter((product) => product !== products[0])).toHaveLength(2);
    expect(relieveFlippedTriangles(swapped, new Set(), 0, 1)).toBeUndefined();
  });

  it("1 つでも解けない三角形があれば、ほかにも足さない（全部が解けるときだけ足す）", () => {
    const shift = (c: Corner): Corner => ({ id: `s${c.id}`, paper: [c.paper[0] + 100, c.paper[1]], geo: [c.geo[0] + 100, c.geo[1]] });
    // 2 つ目は、越えた深さが上限より大きい
    const second = [
      triangle(shift(A), shift(B), shift({ ...P, geo: [4, -5] })),
      triangle(shift(A), shift(B), shift(X)),
      triangle(shift(A), shift(X), shift(Y)),
    ];
    expect(relieveFlippedTriangles([...mesh, ...second], new Set(), 0)).toBeUndefined();
  });
});

// 実データの対応点の部分集合（seed 付きの乱数 mulberry32 の Fisher–Yates。supplement-pairs.test.ts と同じ作り方）
function subsetPoints(name: string, seed: number, size: number): NonNullable<Options["points"]> {
  let state = seed | 0;
  const random = () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  random(); // 地図の選択と点数の決定に使った 2 回分
  random();
  const all = [...fixtureOptions(name, Tin.MODE_AUTO).points!];
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }
  return all.slice(0, size);
}

describe("MaplatTin#92: 奥の 1 か所だけの裏返りを補完点で解き、strict にする（実データの部分集合）", () => {
  const build = (name: string, seed: number, size: number, extra: Partial<Options> = {}) => {
    const tin = new Tin({ ...fixtureOptions(name, Tin.MODE_AUTO), points: subsetPoints(name, seed, size), edges: [], ...extra });
    tin.updateTin();
    return tin;
  };
  const CASES = [
    // [地図, seed, 点数, 補完点の数]
    ["tatebayashi_castle_akimoto", 841, 74, 1],
  ] as const;
  const SETTINGS = CASES.flatMap((c) =>
    ([Tin.MODE_AUTO, Tin.MODE_STRICT] as const).flatMap((mode) =>
      ([true, false] as const).map((incrementalRebuild) => [...c, mode, incrementalRebuild] as const)
    )
  );

  it.each(SETTINGS)(
    "%s（seed %i・%i 点）: 補完点 %i 点で strict になる（%s・incrementalRebuild=%s）",
    (name, seed, size, count, strictMode, incrementalRebuild) => {
      const tin = build(name, seed, size, { strictMode, incrementalRebuild });
      expect(tin.strict_status).toBe(Tin.STATUS_STRICT);
      expect(tin.kinks).toBeUndefined();
      expect(orientationFlips(tin)).toBe(0);
      expect(tin.collapsedTriangles).toEqual([]);
      expect(tin.supplementPairs).toHaveLength(count);
      expect(tin.supplementPairs.every(({ kind }) => kind === "flippedTriangle")).toBe(true);

      // 手当てを切ると、今までどおり strict にならない（strict 指定は strict_error、auto は loose）
      const off = build(name, seed, size, { strictMode, incrementalRebuild, supplementPairs: false });
      expect(off.strict_status).toBe(strictMode === Tin.MODE_STRICT ? Tin.STATUS_ERROR : Tin.STATUS_LOOSE);
      expect(off.supplementPairs).toHaveLength(0);

      // 補助頂点の輪・重心・紙面の食い込みは、手当てを切った strict 指定の網と同じ。三角形は 1 点につき 2 つ増える
      const without = build(name, seed, size, { strictMode: Tin.MODE_STRICT, incrementalRebuild, supplementPairs: false });
      expect(orientationFlips(without)).toBe(count);
      const compiled = tin.getCompiled();
      const base = without.getCompiled();
      expect(compiled.vertices_points).toEqual(base.vertices_points);
      expect(compiled.centroid_point).toEqual(base.centroid_point);
      expect(compiled.tins_points[0]).toHaveLength(base.tins_points[0].length + 2 * count);
      expect(intrusionFraction(tin, 0)).toBe(intrusionFraction(without, 0));
      expect(intrusionFraction(tin, 1)).toBe(intrusionFraction(without, 1));

      // 人間の対応点は変えない。補完点は edgeNodes の末尾にある
      expect(compiled.points).toEqual(subsetPoints(name, seed, size));
      const first = compiled.edgeNodes!.length - count;
      expect(compiled.supplementPairs!.map(({ node }) => node)).toEqual(Array.from({ length: count }, (_, i) => first + i));
      // 補完点は 4 つ以上の三角形の頂点（後から足した補完点が、先の補完点の周りの三角形を分けることがある）。
      // 分けた辺の両端と、越えていた点は、三角網の頂点（対応点か、先に足した補完点）
      const vertices = new Set(compiled.tins_points[0].flat());
      for (const { node, edge, anchor } of compiled.supplementPairs!) {
        const fan = compiled.tins_points[0].filter((t) => t.includes(`e${node}`));
        expect(fan.length).toBeGreaterThanOrEqual(4);
        expect(vertices.has(edge[0]) && vertices.has(edge[1]) && vertices.has(anchor!)).toBe(true);
      }

      // Transform で読め、補完点の位置で Tin と同じ値・往復が 1 対 1
      const reader = new Transform();
      reader.setCompiled(compiled);
      for (const { forw, bakw } of tin.supplementPairs) {
        const there = reader.transform(forw, false) as number[];
        expect(Math.hypot(there[0] - bakw[0], there[1] - bakw[1])).toBeLessThanOrEqual(1e-6);
        const back = reader.transform(there, true) as number[];
        expect(Math.hypot(back[0] - forw[0], back[1] - forw[1])).toBeLessThanOrEqual(1e-6);
      }

      // 同じ入力から同じ結果（補完点は溜まらない）
      tin.updateTin();
      expect(tin.getCompiled()).toEqual(compiled);
    },
    REAL_DATA_TIMEOUT_MS
  );

  it(
    "座標を一律に平行移動・拡大しても、同じ辺に足して strict になる",
    () => {
      const [name, seed, size, count] = CASES[0];
      const plain = build(name, seed, size);
      const options = fixtureOptions(name, Tin.MODE_AUTO);
      const points = subsetPoints(name, seed, size).map(
        ([forw, bakw]) => [[forw[0] * 4 + 8192, forw[1] * 4 + 4096], [bakw[0] * 2 + 1048576, bakw[1] * 2 - 2097152]]
      ) as NonNullable<Options["points"]>;
      const moved = new Tin({ ...options, wh: [options.wh![0] * 4 + 8192, options.wh![1] * 4 + 4096], points, edges: [] });
      moved.updateTin();
      expect(moved.strict_status).toBe(Tin.STATUS_STRICT);
      expect(moved.supplementPairs).toHaveLength(count);
      expect(moved.supplementPairs.map(({ kind, edge, anchor }) => ({ kind, edge, anchor }))).toEqual(
        plain.supplementPairs.map(({ kind, edge, anchor }) => ({ kind, edge, anchor }))
      );
    },
    REAL_DATA_TIMEOUT_MS
  );

  it(
    "局所更新の網へ取り込め、書き出した compiled を読み直せる",
    () => {
      const [name, seed, size] = CASES[0];
      const tin = build(name, seed, size, { incremental: true, incrementalBand: true });
      expect(tin.strict_status).toBe(Tin.STATUS_STRICT);
      expect(tin.incrementalFailure).toBeUndefined();
      const model = tin.incrementalMesh!;
      expect(model.mesh.audit()).toMatchObject({ bad: [], badMatches: true, indexMatches: true, boundarySimple: true });
      expect(model.hasDanglingSupplements()).toBe(false);
      const reader = new Tin({ incremental: true });
      expect(reader.restoreMesh(JSON.parse(JSON.stringify(tin.getCompiled())))).toEqual({ ok: true });
      expect(reader.supplementPairs.map(({ kind }) => kind)).toEqual(["flippedTriangle"]);
    },
    REAL_DATA_TIMEOUT_MS
  );

  // 裏返った三角形どうしが辺を共有する入力（辺そのものが逆を向いた形）。置き方だけなら解けるが、周りが正しい
  // 1 か所だけの食い違いではないので、足さない
  it.each([
    ["naramachi_yasui_bunko", 142, 68, 2],
    ["naramachi_yasui_bunko", 556, 59, 3],
  ] as const)(
    "%s（seed %i・%i 点）: 裏返った三角形 %i つが辺を共有する入力には足さない（今までどおり loose）",
    (name, seed, size, flips) => {
      const tin = build(name, seed, size);
      expect(tin.strict_status).toBe(Tin.STATUS_LOOSE);
      expect(tin.supplementPairs).toHaveLength(0);
      expect(orientationFlips(tin)).toBe(flips);
      expect(tin.getCompiled()).toEqual(build(name, seed, size, { supplementPairs: false }).getCompiled());
    },
    REAL_DATA_TIMEOUT_MS
  );

  it(
    "loose 指定には足さない",
    () => {
      const [name, seed, size] = CASES[0];
      const loose = build(name, seed, size, { strictMode: Tin.MODE_LOOSE });
      expect(loose.strict_status).toBe(Tin.STATUS_LOOSE);
      expect(loose.supplementPairs).toHaveLength(0);
      // loose 指定の出力は、手当てを切った版と同じ
      expect(loose.getCompiled()).toEqual(build(name, seed, size, { strictMode: Tin.MODE_LOOSE, supplementPairs: false }).getCompiled());
    },
    REAL_DATA_TIMEOUT_MS
  );
});
