import { describe, expect, it } from "vitest";
import { featureCollection, polygon } from "@turf/turf";
import { counterTri, normalizeEdges } from "@maplat/transform";
import type { EdgeSet, EdgeSetLegacy, PropertyTriKey, Tins, Tri } from "@maplat/transform";
import { canFlipOnPaper, resolveOverlaps } from "../src/strict-overlap.ts";
import type { SearchIndex } from "../src/searchutils.ts";
import { insertSearchIndex } from "../src/searchutils.ts";
import { Tin, type Options } from "../src/index.ts";
import { mapOptions } from "./incremental/fixtures.ts";
import { intrusionFraction } from "./hull-intrusion.ts";
import { orientationFlips } from "./supplement-fixtures.ts";
import { REAL_DATA_TIMEOUT_MS } from "./timeouts.ts";

// MaplatTin#96: strict の重なりの解消（resolveOverlaps）の、紙の面の凸判定が、座標の大きさに依っていた
// （4 点の凸包の面積と 2 つの三角形の面積の和を、固定の幅 1e-9 で比べていた）。
// 紙の面の座標を一律に平行移動しても、何倍にしても、判定と、組み上がる三角網が変わらないことを確かめる。

type P = [number, number];
type Quad = { shared: [P, P]; opposite: [P, P] };

/** 紙の面の座標の変え方（倍率を掛けてから、平行移動する）。 */
interface Change {
  label: string;
  scale: number;
  shift: number;
}
const CHANGES: Change[] = [
  { label: "+100,000", scale: 1, shift: 1e5 },
  { label: "+1,000,000", scale: 1, shift: 1e6 },
  { label: "+7,000,000", scale: 1, shift: 7e6 },
  { label: "-300,000", scale: 1, shift: -3e5 },
  { label: "×1024", scale: 1024, shift: 0 },
  { label: "×1/1024", scale: 1 / 1024, shift: 0 },
  { label: "×1000", scale: 1000, shift: 0 },
  { label: "×0.001", scale: 0.001, shift: 0 },
  { label: "×1000 +1,000,000", scale: 1000, shift: 1e6 },
  { label: "×0.001 +100,000", scale: 0.001, shift: 1e5 }
];
const move = ({ scale, shift }: Change) => ([x, y]: P): P => [x * scale + shift, y * scale + shift];
const moveQuad = (quad: Quad, change: Change): Quad => ({
  shared: quad.shared.map(move(change)) as [P, P],
  opposite: quad.opposite.map(move(change)) as [P, P]
});
const canFlip = ({ shared, opposite }: Quad) => canFlipOnPaper(shared, opposite);

/** seed 付きの乱数（mulberry32）。 */
function mulberry32(seed: number): () => number {
  let state = seed | 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const between = (a: P, b: P, t: number): P => [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];

/** 円の上の 4 点（角度の間隔が 0.2 ラジアン以上）で作る、つぶれていない凸な四辺形。共有辺は対角線の片方。 */
function convexQuad(random: () => number): Quad {
  const center: P = [random() * 8000, random() * 8000];
  const radius = 10 + random() * 3000;
  // 4 つの間隔に 0.2 ずつ先に配り、残りを乱数で分ける
  const cuts = [random(), random(), random()].sort((a, b) => a - b);
  const rest = 2 * Math.PI - 4 * 0.2;
  const gaps = [cuts[0], cuts[1] - cuts[0], cuts[2] - cuts[1]].map((part) => 0.2 + part * rest);
  let angle = random() * 2 * Math.PI;
  const ring: P[] = [];
  for (let i = 0; i < 4; i++) {
    ring.push([center[0] + radius * Math.cos(angle), center[1] + radius * Math.sin(angle)]);
    angle += gaps[i] ?? 0;
  }
  return { shared: [ring[0], ring[2]], opposite: [ring[1], ring[3]] };
}

describe("canFlipOnPaper: 紙の面で対角線を入れ替えてよいか", () => {
  const convex: Quad = { shared: [[0, 0], [10, 0]], opposite: [[5, 4], [5, -4]] };
  // 共有辺の端点 (5, 0) が、向かいの 2 頂点を結ぶ線の上にある（入れ替えると面積 0 の三角形ができる）
  const endpointOnDiagonal: Quad = { shared: [[5, 0], [10, 0]], opposite: [[5, 4], [5, -4]] };
  // 共有辺の 2 端点が、向かいの 2 頂点を結ぶ線の同じ側にある（凹。入れ替えると裏返しの三角形ができる）
  const concave: Quad = { shared: [[6, 0], [10, 0]], opposite: [[5, 4], [5, -4]] };
  // 元の三角形の片方がつぶれていて、その頂点 (5, 0) が共有辺の途中にある（入れ替えるとつぶれが消える）
  const collapsedTriangle: Quad = { shared: [[0, 0], [10, 0]], opposite: [[5, 0], [5, -4]] };
  // つぶれた三角形の頂点が、共有辺の延長の上にある（入れ替えても直らない）
  const collapsedOutside: Quad = { shared: [[0, 0], [10, 0]], opposite: [[15, 0], [5, -4]] };
  const allOnLine: Quad = { shared: [[0, 0], [10, 0]], opposite: [[3, 0], [7, 0]] };
  // 元の 2 つの三角形が、共有辺の同じ側で重なっている
  const overlapping: Quad = { shared: [[0, 0], [10, 0]], opposite: [[2, 4], [11, 1]] };

  it.each([
    ["凸な四辺形", convex, true],
    ["共有辺の端点が新しい対角線の上にある", endpointOnDiagonal, false],
    ["凹な四辺形", concave, false],
    ["つぶれた三角形の頂点が共有辺の途中にある", collapsedTriangle, true],
    ["つぶれた三角形の頂点が共有辺の延長の上にある", collapsedOutside, false],
    ["4 点が一直線に並ぶ", allOnLine, false],
    ["元の 2 つの三角形が重なっている", overlapping, false]
  ] as const)("%s", (_label, quad, expected) => {
    expect(canFlip(quad)).toBe(expected);
    for (const change of CHANGES) {
      expect(canFlip(moveQuad(quad, change)), change.label).toBe(expected);
    }
  });

  it("共有辺を逆向きに渡しても、向かいの 2 頂点を入れ替えても、同じ", () => {
    for (const quad of [convex, endpointOnDiagonal, concave, collapsedTriangle, overlapping]) {
      const expected = canFlip(quad);
      const [s0, s1] = quad.shared;
      const [n0, n1] = quad.opposite;
      expect(canFlipOnPaper([s1, s0], [n0, n1])).toBe(expected);
      expect(canFlipOnPaper([s0, s1], [n1, n0])).toBe(expected);
    }
  });

  // 生成試験。四辺形を乱数で作り、座標の変え方ごとに、判定が変わらないことを確かめる
  it("生成した凸な四辺形は、座標を平行移動しても何倍にしても、入れ替えてよい", () => {
    const random = mulberry32(96);
    for (let i = 0; i < 500; i++) {
      const quad = convexQuad(random);
      expect(canFlip(quad), `${i}`).toBe(true);
      for (const change of CHANGES) {
        expect(canFlip(moveQuad(quad, change)), `${i} ${change.label}`).toBe(true);
      }
    }
  });

  it("共有辺の端点を向かいの 2 頂点の間に計算で置くと、座標を変えても、入れ替えない", () => {
    const random = mulberry32(960);
    for (let i = 0; i < 500; i++) {
      const base = convexQuad(random);
      const t = 0.1 + 0.8 * random();
      const onDiagonal = (quad: Quad): Quad => ({
        shared: [between(quad.opposite[0], quad.opposite[1], t), quad.shared[1]],
        opposite: quad.opposite
      });
      // 元の座標で置いた点
      const quad = onDiagonal(base);
      expect(canFlip(quad), `${i}`).toBe(false);
      for (const change of CHANGES) {
        // 置いた点ごと座標を変える（丸めで、線の上から最小単位だけ外れる）
        expect(canFlip(moveQuad(quad, change)), `${i} ${change.label} 点ごと`).toBe(false);
        // 座標を変えてから、同じ計算で置く
        expect(canFlip(onDiagonal(moveQuad(base, change))), `${i} ${change.label} 置き直し`).toBe(false);
      }
    }
  });

  it("共有辺の端点を三角形の内側へ動かした凹な四辺形は、座標を変えても、入れ替えない", () => {
    const random = mulberry32(9600);
    for (let i = 0; i < 500; i++) {
      const base = convexQuad(random);
      // 共有辺の端点を、向かいの 2 頂点ともう一方の端点が作る三角形の内側（対角線の向こう側）へ置く
      const middle = between(base.opposite[0], base.opposite[1], 0.5);
      const inside = between(middle, base.shared[1], 0.05 + 0.5 * random());
      const quad: Quad = { shared: [inside, base.shared[1]], opposite: base.opposite };
      expect(canFlip(quad), `${i}`).toBe(false);
      for (const change of CHANGES) {
        expect(canFlip(moveQuad(quad, change)), `${i} ${change.label}`).toBe(false);
      }
    }
  });

  it("つぶれた三角形の頂点を共有辺の途中に計算で置くと、座標を変えても、入れ替えてよい", () => {
    const random = mulberry32(96000);
    for (let i = 0; i < 500; i++) {
      const base = convexQuad(random);
      const t = 0.1 + 0.8 * random();
      const onShared = (quad: Quad): Quad => ({
        shared: quad.shared,
        opposite: [between(quad.shared[0], quad.shared[1], t), quad.opposite[1]]
      });
      const quad = onShared(base);
      expect(canFlip(quad), `${i}`).toBe(true);
      for (const change of CHANGES) {
        expect(canFlip(moveQuad(quad, change)), `${i} ${change.label} 点ごと`).toBe(true);
        expect(canFlip(onShared(moveQuad(base, change))), `${i} ${change.label} 置き直し`).toBe(true);
      }
    }
  });
});

describe("resolveOverlaps: 辺を共有する 2 つの三角形", () => {
  function createTriPair(forward: P[], backward: P[], indices: string[]): { forw: Tri; bakw: Tri } {
    const properties = ("abc".split("") as PropertyTriKey[]).reduce(
      (acc, key, idx) => {
        acc[key] = { geom: backward[idx], index: indices[idx] };
        return acc;
      },
      {} as Record<PropertyTriKey, { geom: P; index: string }>
    );
    const forw = polygon([[...forward, forward[0]]], properties) as Tri;
    return { forw, bakw: counterTri(forw) };
  }

  // 地理の面では、2 つの三角形が共有辺 0-1 の同じ側で重なる
  const BAKW: [P, P, P, P] = [[0, 0], [2, 0], [0, 2], [1, 1]];

  /** 紙の面の 4 点で 2 つの三角形（0-1-2・0-1-3）を作り、重なりを解消する。組み直した三角形の頂点の組を返す。 */
  function resolve({ shared, opposite }: Quad, legacy = false): { repaired: boolean; triangles: string[] } {
    const first = createTriPair([shared[0], shared[1], opposite[0]], [BAKW[0], BAKW[1], BAKW[2]], ["0", "1", "2"]);
    const second = createTriPair([shared[0], shared[1], opposite[1]], [BAKW[0], BAKW[1], BAKW[3]], ["0", "1", "3"]);
    // insertSearchIndex が、三角形を tins にも足す
    const tins = {
      forw: featureCollection([]) as Tins,
      bakw: featureCollection([]) as Tins
    };
    const searchIndex: SearchIndex = {};
    insertSearchIndex(searchIndex, first, tins);
    insertSearchIndex(searchIndex, second, tins);
    const repaired = resolveOverlaps(tins, searchIndex, [], undefined, legacy);
    const triangles = tins.forw.features
      .map((tri) =>
        ("abc".split("") as PropertyTriKey[])
          .map((key) => `${tri.properties![key].index}`)
          .sort()
          .join("-")
      )
      .sort();
    return { repaired, triangles };
  }

  // 小数の端数がある、凸な四辺形。#96 の前は、+100,000 すると面積の丸めの誤差が 1e-9 を超えて、反転しなかった
  const convex: Quad = {
    shared: [[0.1, 0.2], [3000.7, 500.3]],
    opposite: [[1000.3, 3000.9], [2000.5, -2999.9]]
  };

  it("凸な四辺形は、座標を平行移動しても何倍にしても、対角線を入れ替える", () => {
    const flipped = { repaired: true, triangles: ["0-2-3", "1-2-3"] };
    expect(resolve(convex)).toEqual(flipped);
    for (const change of CHANGES) {
      expect(resolve(moveQuad(convex, change)), change.label).toEqual(flipped);
    }
  });

  it("入れ替えると面積 0 の三角形ができる四辺形は、座標を変えても、入れ替えない", () => {
    const kept = { repaired: false, triangles: ["0-1-2", "0-1-3"] };
    const onDiagonal = (quad: Quad): Quad => ({
      shared: [between(quad.opposite[0], quad.opposite[1], 0.5), quad.shared[1]],
      opposite: quad.opposite
    });
    expect(resolve(onDiagonal(convex))).toEqual(kept);
    for (const change of CHANGES) {
      expect(resolve(onDiagonal(moveQuad(convex, change))), change.label).toEqual(kept);
    }
  });

  it("V2 の判定（従来の面積の比較）は変えない", () => {
    // 従来の判定は、原点の近くでは凸な四辺形を反転し、+100,000 すると反転しない
    expect(resolve(convex, true).repaired).toBe(true);
    expect(resolve(moveQuad(convex, CHANGES[0]), true).repaired).toBe(false);
  });
});

// ─── 実データ ────────────────────────────────────────────────────────────────

/** 紙の面の座標（対応点・必須エッジの中継点・範囲）を変えた入力。 */
function changedOptions(name: string, change?: Change): Options {
  const options = mapOptions(name, Tin.MODE_AUTO);
  if (!change) return options;
  const moved = move(change);
  // 地図ファイルの必須エッジは、旧い形（illstNodes・mercNodes・startEnd）のことがある
  const edges = options.edges && normalizeEdges(options.edges as EdgeSet[] | EdgeSetLegacy[]);
  return {
    ...options,
    points: options.points!.map(([paper, geo]) => [moved(paper as P), geo]) as Options["points"],
    ...(edges
      ? { edges: edges.map(([paper, geo, ends]): EdgeSet => [(paper as P[]).map(moved), geo, ends]) }
      : {}),
    ...(options.bounds ? { bounds: options.bounds.map((position) => moved(position as P)) } : {})
  };
}

/** 三角網の姿（座標によらない部分）。三角形は、頂点の添字の組で比べる。 */
function shapeOf(tin: Tin) {
  const compiled = tin.getCompiled();
  const triangles = (side: (number | string)[][]) => side.map((triangle) => triangle.map(String).sort().join(",")).sort();
  return {
    status: tin.strict_status,
    kinks: tin.kinks === undefined ? 0 : 1,
    supplementEdges: tin.supplementPairs.map(({ edge }) => edge.join("-")),
    auxiliaryVertices: compiled.vertices_points.length,
    forw: triangles(compiled.tins_points[0]),
    bakw: triangles(compiled.tins_points[compiled.tins_points.length - 1]),
    orientationFlips: orientationFlips(tin)
  };
}

describe("実データ: 紙の面の座標を変えても、同じ三角網になる（MaplatTin#96）", () => {
  // [地図, 補完点の数, 座標の変え方]。補完点の数は、素通りしていないことの確かめ
  const REAL_CHANGES: Record<string, Change> = Object.fromEntries(CHANGES.map((change) => [change.label, change]));
  describe.each([
    // 延岡は #96 の再現の地図（直す前は、+100,000 で補完点が 4 点から 3 点に減り、食い込みが 1.62% になった）
    ["1932_nobeoka", 4, ["+100,000", "+1,000,000", "×1000", "×1/1024"]],
    ["kaisei_hiroshima_jissoku_sub1", 2, ["+100,000", "+1,000,000", "×1000", "×1/1024"]],
    ["tatebayashi_castle_akimoto", 4, ["+100,000", "×1000"]],
    // 必須エッジがある地図（中継点が、エッジの上に一直線に並ぶ）
    ["naramachi_yasui_bunko", 5, ["+100,000", "×1000"]]
  ] as const)("%s（補完点 %i 点）", (name, supplements, labels) => {
    const build = (change?: Change) => {
      const tin = new Tin(changedOptions(name, change));
      tin.updateTin();
      return tin;
    };
    let cached: { shape: ReturnType<typeof shapeOf>; intrusion: number } | undefined;
    const original = () => {
      if (!cached) {
        const tin = build();
        cached = { shape: shapeOf(tin), intrusion: intrusionFraction(tin, 0) };
      }
      return cached;
    };

    it(
      "元の座標: strict の判定を保ち、補完点の数が合い、紙の面の食い込みが 0.01% 以下",
      () => {
        const { shape, intrusion } = original();
        // MaplatTin#131: 地理面につぶれた三角形が残る奈良町は、strict_error を報告する
        expect(shape.status).toBe(name === "naramachi_yasui_bunko" ? Tin.STATUS_ERROR : Tin.STATUS_STRICT);
        expect(shape.orientationFlips).toBe(0);
        expect(shape.supplementEdges).toHaveLength(supplements);
        expect(intrusion).toBeLessThanOrEqual(1e-4);
      },
      REAL_DATA_TIMEOUT_MS
    );

    it.each(labels)(
      "%s: strict・補完点を足した辺・補助頂点の数・三角形の組が、元の座標と同じ",
      (label) => {
        const tin = build(REAL_CHANGES[label]);
        expect(shapeOf(tin)).toEqual(original().shape);
        expect(intrusionFraction(tin, 0)).toBeLessThanOrEqual(1e-4);
      },
      REAL_DATA_TIMEOUT_MS
    );
  });
});
