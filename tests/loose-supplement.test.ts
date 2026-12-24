import { describe, expect, it } from "vitest";
import { featureCollection } from "@turf/turf";
import { Transform, type Edge, type Tins } from "@maplat/transform";
import constrainedTin from "../src/constrained-tin.ts";
import { countBoundaryFlips } from "../src/boundary-search.ts";
import { countOrientationFlips, MAX_LOOSE_SCANS, proposeLooseSupplements } from "../src/loose-supplement.ts";
import { Tin, type CompiledWithSupplement as Compiled, type Options } from "../src/index.ts";
import { createPoint } from "../src/vertexutils.ts";
import { REAL_DATA_TIMEOUT_MS } from "./timeouts.ts";
import { buildFixture, cachedFixture, fixtureOptions, orientationFlips } from "./supplement-fixtures.ts";

// MaplatTin#95: loose 指定にも補完点（supplementPairs）を足す。strict の手順は走らせず、対応点だけの紙の面の
// 三角網の上で置き場所を決めて、三角網は 1 回だけ組む。

type Points = NonNullable<Options["points"]>;

/** 対応点だけの紙の面の三角網を組んで、置き場所の計算を直接呼ぶ。`edges` は必須エッジ（点の添字の組）。 */
function propose(points: Points, edgeBase = 0, edges: Edge[] = []) {
  const features = points.map(([forw, bakw], i) => createPoint(forw, bakw, i));
  const tins = constrainedTin(featureCollection(features), edges, "target") as Tins;
  return proposeLooseSupplements(tins, features, edges, edgeBase);
}

function buildLoose(points: Points, extra: Partial<Options> = {}): Tin {
  const tin = new Tin({ wh: [100, 100], points, strictMode: Tin.MODE_LOOSE, ...extra });
  tin.updateTin();
  return tin;
}

// 正方形の四隅と中央。5 点目は、紙の面では上の辺（0–1）のすぐ内側、地理の面では辺の外（y > 0）にある。
// 辺 0–1 に接する三角形 0–1–4 は、地理の面で裏返る
const BULGE: Points = [
  [[0, 0], [0, 0]],
  [[100, 0], [100, 0]],
  [[100, 100], [100, -100]],
  [[0, 100], [0, -100]],
  [[50, 10], [50, 10]],
  [[50, 50], [50, -50]]
];
/** 同じ並びで、5 点目が地理の面でも辺の内側にある（裏返る三角形が無い）。 */
const FLAT: Points = BULGE.map((pair, i) => (i === 4 ? [[50, 10], [50, -10]] : pair));

describe("置き場所の計算（proposeLooseSupplements）", () => {
  it("地理の面で辺の外へ出る点がある凸包の辺に、1 点置く", () => {
    const { pairs, records, flips } = propose(BULGE);
    expect(flips).toBe(1);
    expect(pairs).toHaveLength(1);
    const [[paper, geo]] = pairs;
    // 紙の面: 出っ張った点から辺へ下ろした足を、辺の長さ × 1e-4 だけ外へ
    expect(paper[0]).toBeCloseTo(50, 9);
    expect(paper[1]).toBeCloseTo(-0.01, 9);
    // 地理の面: 出っ張った点（y = 10）より外
    expect(geo[0]).toBeCloseTo(50, 9);
    expect(geo[1]).toBeGreaterThan(10);
    expect(records).toHaveLength(1);
    expect(records[0]).toMatchObject({ node: 0, kind: "hullEdge", anchor: 4 });
    expect([...records[0].edge].sort()).toEqual([0, 1]);
  });

  it("補完点の番号は edgeBase からの続き番号", () => {
    expect(propose(BULGE, 7).records[0].node).toBe(7);
  });

  it("地理の面の向きが逆の三角形が無ければ、何も足さない", () => {
    expect(propose(FLAT)).toEqual({ pairs: [], records: [], flips: 0 });
  });

  it("必須エッジに重なる凸包の辺には足さない（外に点を足しても、内側が組み替わらない）", () => {
    const { pairs, flips } = propose(BULGE, 0, [[0, 1]]);
    expect(flips).toBe(1);
    expect(pairs).toHaveLength(0);
  });

  it("向きが逆の三角形があっても、凸包の辺の外へ出る点が無ければ、足さない", () => {
    // 中の 2 点（4・5）の地理の位置を入れ替える。裏返る三角形はできるが、凸包の辺の外へ出る点は無い
    const swapped: Points = [
      [[0, 0], [0, 0]],
      [[100, 0], [100, 0]],
      [[100, 100], [100, -100]],
      [[0, 100], [0, -100]],
      [[40, 50], [60, -50]],
      [[60, 50], [40, -50]]
    ];
    const { pairs, flips } = propose(swapped);
    expect(flips).toBeGreaterThan(0);
    expect(pairs).toHaveLength(0);
  });
});

describe("loose 指定の Tin（小さい入力）", () => {
  it("補完点が 1 点付いて、紙の面の三角網の逆転が 1 → 0 になる", () => {
    const without = buildLoose(BULGE, { supplementPairs: false });
    expect(without.supplementPairs).toHaveLength(0);
    expect(orientationFlips(without)).toBe(1);

    const tin = buildLoose(BULGE);
    expect(tin.strict_status).toBe(Tin.STATUS_LOOSE);
    expect(tin.supplementPairs).toHaveLength(1);
    expect(tin.supplementPairs[0]).toMatchObject({ node: 0, kind: "hullEdge", anchor: 4 });
    expect(orientationFlips(tin)).toBe(0);
    expect(orientationFlips(tin, "bakw")).toBeLessThanOrEqual(orientationFlips(without, "bakw"));
    // strict の手順は走らないので、その診断は無い。三角網を組むのは 1 回だけ
    expect(tin.supplementDiagnostics).toBeUndefined();
    expect(tin.rebuildDiagnostics!.fullAttempts).toBe(1);
    // 人間の対応点は変えない。補完点は edgeNodes の末尾
    const compiled = tin.getCompiled() as Compiled;
    expect(compiled.points).toEqual(BULGE);
    expect(compiled.supplementPairs).toEqual([{ node: 0, kind: "hullEdge", edge: expect.any(Array), anchor: 4 }]);
    expect(compiled.edgeNodes).toHaveLength(1);
  });

  it("足す点が無い入力は、supplementPairs: false と 1 ビットも変わらない", () => {
    const tin = buildLoose(FLAT);
    expect(tin.supplementPairs).toHaveLength(0);
    expect(tin.getCompiled().supplementPairs).toBeUndefined();
    expect(tin.rebuildDiagnostics!.fullAttempts).toBe(1);
    expect(JSON.stringify(tin.getCompiled())).toBe(
      JSON.stringify(buildLoose(FLAT, { supplementPairs: false }).getCompiled())
    );
  });

  it("必須エッジに重なる凸包の辺がある入力は、足さずに、supplementPairs: false と同じ結果になる", () => {
    const edges: Options["edges"] = [[[], [], [0, 1]]];
    const tin = buildLoose(BULGE, { edges });
    expect(tin.supplementPairs).toHaveLength(0);
    expect(orientationFlips(tin)).toBe(1);
    expect(JSON.stringify(tin.getCompiled())).toBe(
      JSON.stringify(buildLoose(BULGE, { edges, supplementPairs: false }).getCompiled())
    );
  });

  it("歯止め: 足すと逆転が増える入力は、補完点を外して組み直し、supplementPairs: false と同じ結果になる", () => {
    // 乱数で作った 7 点（対応がでたらめで、どう組んでも裏返る）。置き場所の計算は候補を出すが、組んだ結果の
    // 逆転が、足す前より増える
    const points: Points = [
      [[34, 62], [48, -52]],
      [[86, 66], [95, -88]],
      [[32, 0], [38, -27]],
      [[94, 19], [67, -19]],
      [[12, 97], [32, -117]],
      [[26, 95], [6, -96]],
      [[34, 14], [7, -29]]
    ];
    expect(propose(points).pairs.length).toBeGreaterThan(0);
    const tin = buildLoose(points, { vertexMode: "plain" });
    expect(tin.supplementPairs).toHaveLength(0);
    // 足して 1 回、外して 1 回
    expect(tin.rebuildDiagnostics!.fullAttempts).toBe(2);
    expect(JSON.stringify(tin.getCompiled())).toBe(
      JSON.stringify(buildLoose(points, { vertexMode: "plain", supplementPairs: false }).getCompiled())
    );
  });

  it("同じ入力から同じ結果になり、updateTin() を繰り返しても補完点が溜まらない", () => {
    const tin = buildLoose(BULGE);
    const first = JSON.stringify(tin.getCompiled());
    tin.updateTin();
    expect(JSON.stringify(tin.getCompiled())).toBe(first);
    expect(JSON.stringify(buildLoose(BULGE).getCompiled())).toBe(first);
  });
});

/**
 * 実データ。[地図, 補完点の数, 紙の面の三角網の逆転（足さない → 足す）, 地理の面の三角網の逆転（足さない → 足す）]
 *
 * 逆転は、三角網の全部の三角形のうち、相手の面の向きが多数派と逆（または面積 0）のものの数。
 * 地理の面の三角網（逆変換に使う）は、補完点の周りで組み替わるので、増える地図も減る地図もある
 * （奈良町 +4・広島 +1・館林城 −3・宇野バス −30）。両面の合計は、どの地図でも減る。
 */
const REAL_MAPS = [
  ["1932_nobeoka", 3, [6, 2], [6, 6]],
  ["fushimijo_maplat", 1, [1, 0], [1, 1]],
  ["miesan_ginza_map", 3, [3, 0], [1, 1]],
  ["naramachi_yasui_bunko", 5, [8, 1], [137, 141]],
  ["tatebayashi_castle_akimoto", 4, [7, 0], [29, 26]],
  ["tatebayashi_kaei_jokamachi", 2, [2, 0], [15, 15]],
  ["uno_bus_gtfs_error", 8, [704, 603], [667, 637]],
  ["kaisei_hiroshima_jissoku_sub1", 2, [3, 0], [3, 4]]
] as const;

describe.each(REAL_MAPS)("loose 指定: %s（補完点 %i 点）", (name, count, forw, bakw) => {
  it(
    "supplementPairs: false では補完点が 0 で、逆転は今までと同じ",
    () => {
      const tin = cachedFixture(name, Tin.MODE_LOOSE, { supplementPairs: false });
      expect(tin.strict_status).toBe(Tin.STATUS_LOOSE);
      expect(tin.supplementPairs).toHaveLength(0);
      expect(tin.getCompiled().supplementPairs).toBeUndefined();
      expect(orientationFlips(tin)).toBe(forw[0]);
      expect(orientationFlips(tin, "bakw")).toBe(bakw[0]);
    },
    REAL_DATA_TIMEOUT_MS
  );

  it(
    "既定では補完点が付き、紙の面の三角網の逆転が減る。両面の合計も増えない",
    () => {
      const tin = cachedFixture(name, Tin.MODE_LOOSE);
      expect(tin.strict_status).toBe(Tin.STATUS_LOOSE);
      expect(tin.supplementPairs).toHaveLength(count);
      expect(orientationFlips(tin)).toBe(forw[1]);
      expect(orientationFlips(tin, "bakw")).toBe(bakw[1]);
      expect(forw[1]).toBeLessThan(forw[0]);
      expect(forw[1] + bakw[1]).toBeLessThan(forw[0] + bakw[0]);
    },
    REAL_DATA_TIMEOUT_MS
  );

  it(
    "三角網を組むのは 1 回だけ（strict の手順を走らせない）",
    () => {
      const tin = cachedFixture(name, Tin.MODE_LOOSE);
      expect(tin.rebuildDiagnostics!.fullAttempts).toBe(1);
      expect(tin.rebuildDiagnostics!.localAttempts).toBe(0);
      expect(tin.supplementDiagnostics).toBeUndefined();
    },
    REAL_DATA_TIMEOUT_MS
  );

  it(
    "compiled: 補完点は edgeNodes の末尾で、人間の対応点は変わらない。読み直すと元に戻る",
    () => {
      const tin = cachedFixture(name, Tin.MODE_LOOSE);
      const compiled = JSON.parse(JSON.stringify(tin.getCompiled())) as Compiled;
      expect(compiled.points).toEqual(JSON.parse(JSON.stringify(fixtureOptions(name, Tin.MODE_LOOSE).points)));
      const records = compiled.supplementPairs!;
      expect(records).toHaveLength(count);
      const edgeNodes = compiled.edgeNodes!;
      expect(records.map(({ node }) => node)).toEqual(
        Array.from({ length: count }, (_, k) => edgeNodes.length - count + k)
      );
      for (const record of records) {
        expect(record.kind).toBe("hullEdge");
        expect(record.anchor).toBeDefined();
      }
      // 1 辺に 1 点
      const edges = records.map(({ edge }) => [...edge].map(String).sort().join("|"));
      expect(new Set(edges).size).toBe(edges.length);

      const loaded = new Tin();
      loaded.setCompiled(compiled);
      expect(loaded.supplementPairs).toEqual(tin.supplementPairs);
      expect(JSON.parse(JSON.stringify(loaded.getCompiled()))).toEqual(compiled);
    },
    REAL_DATA_TIMEOUT_MS
  );

  it(
    "同じ入力から同じ結果になる",
    () => {
      const again = buildFixture(name, Tin.MODE_LOOSE);
      expect(JSON.stringify(again.getCompiled())).toBe(
        JSON.stringify(cachedFixture(name, Tin.MODE_LOOSE).getCompiled())
      );
    },
    REAL_DATA_TIMEOUT_MS
  );
});

// 公開済みの 1.1.0 は devDependencies の別名（@maplat/transform-1.1.0）で入れてある
const transformers: [string, () => Promise<typeof Transform>][] = [
  ["node_modules の @maplat/transform", async () => Transform],
  [
    "公開済みの @maplat/transform 1.1.0",
    async () => (await import("@maplat/transform-1.1.0")).Transform as unknown as typeof Transform
  ]
];

describe.each(["1932_nobeoka", "tatebayashi_castle_akimoto"])("loose の compiled を Transform で読む: %s", (name) => {
  it.each(transformers)(
    "%s: 補完点を含む三角形の中の点で、順変換が Tin と 1e-6 以下で一致する",
    async (_label, load) => {
      const tin = cachedFixture(name, Tin.MODE_LOOSE);
      const compiled = JSON.parse(JSON.stringify(tin.getCompiled())) as Compiled;
      const supplement = new Set(compiled.supplementPairs!.map(({ node }) => `e${node}`));
      const Reader = await load();
      const reader = new Reader();
      reader.setCompiled(compiled);

      const samples: number[][] = [];
      for (const triangle of tin.tins!.forw!.features) {
        const { a, b, c } = triangle.properties!;
        if (![a, b, c].some(({ index }) => supplement.has(String(index)))) continue;
        const [p, q, r] = triangle.geometry!.coordinates[0];
        samples.push([(p[0] + q[0] + r[0]) / 3, (p[1] + q[1] + r[1]) / 3]);
      }
      expect(samples.length).toBeGreaterThan(tin.supplementPairs.length);
      let maxDiff = 0;
      for (const xy of samples) {
        const expected = tin.transform(xy, false) as number[];
        const actual = reader.transform(xy, false) as number[];
        maxDiff = Math.max(maxDiff, Math.hypot(expected[0] - actual[0], expected[1] - actual[1]));
      }
      expect(maxDiff).toBeLessThanOrEqual(1e-6);
    },
    REAL_DATA_TIMEOUT_MS
  );
});

const SUBSET_MAPS = [
  "1932_nobeoka",
  "fushimijo_maplat",
  "miesan_ginza_map",
  "naramachi_yasui_bunko",
  "tatebayashi_castle_akimoto",
  "tatebayashi_kaei_jokamachi"
];
function mulberry32(seed: number) {
  let state = seed | 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
/** 実データの対応点の部分集合（1 回目の乱数で地図、2 回目で点数 20〜99、続けて Fisher–Yates。必須エッジなし）。 */
function subset(seed: number): Options {
  const random = mulberry32(seed);
  const base = fixtureOptions(SUBSET_MAPS[Math.floor(random() * SUBSET_MAPS.length)], Tin.MODE_LOOSE);
  const size = 20 + Math.floor(random() * 80);
  const all = [...base.points!];
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }
  return { ...base, points: all.slice(0, size), edges: [] };
}

// 余白の探索: 補完点を頂点にする三角形（補完点と補助頂点の三角形）の反転は、余白を採るかどうかの判定で数えない。
// 数えると、補完点のために試す余白が増えて、時間が延びる
describe("余白の探索は、補完点を頂点にする三角形の反転で余白を広げない", () => {
  it("countBoundaryFlips は、ignore が true を返す頂点を持つ三角形を数えない", () => {
    const tin = new Tin(subset(358));
    tin.updateTin();
    const supplements = new Set<number | string>(tin.supplementPairs.map(({ node }) => `e${node}`));
    expect(supplements.size).toBe(2);
    expect(countBoundaryFlips(tin.tins!.forw!)).toBe(1);
    expect(countBoundaryFlips(tin.tins!.forw!, -1, (index) => supplements.has(index))).toBe(0);
  });

  it(
    "実データの部分集合（seed 358・47 点）: 補完点と補助頂点の三角形が 1 つ裏返るが、余白は足さないときと同じ 0.1 のまま",
    () => {
      const options = subset(358);
      const without = new Tin({ ...options, supplementPairs: false });
      without.updateTin();
      expect(without.boundaryDiagnostics).toMatchObject({ margin: 0.1, boundaryTriangleFlips: 0 });
      const tin = new Tin(options);
      tin.updateTin();
      expect(tin.supplementPairs).toHaveLength(2);
      // 診断の数は、補完点を頂点にする三角形も数える
      expect(tin.boundaryDiagnostics).toMatchObject({ margin: 0.1, boundaryTriangleFlips: 1 });
      expect(tin.rebuildDiagnostics!.fullAttempts).toBe(1);
      // 裏返った 1 つを含めても、向きが逆の三角形は減る
      expect(countOrientationFlips(tin.tins!.forw!)).toBeLessThan(countOrientationFlips(without.tins!.forw!));
    },
    REAL_DATA_TIMEOUT_MS
  );
});

// 外周の辺が多い入力（点が円周に並ぶ）: 1 本調べるたびに全部の点を見るので、調べる辺の数に上限がある
describe("外周の辺が多い入力", () => {
  it("調べる辺は MAX_LOOSE_SCANS 本までで、補完点もそれを超えない。逆転は増えない", () => {
    expect(MAX_LOOSE_SCANS).toBe(32);
    // 中心 1 点と、円周の 600 点。50 点ごとに、地理の面で内側へ寄せる（隣の点が、地理の面で辺の外へ出る）
    const points: Points = [[[0, 0], [0, 0]]];
    for (let k = 0; k < 600; k++) {
      const angle = (2 * Math.PI * k) / 600;
      const radius = 1000 + (k % 7);
      const shrink = k % 50 === 0 ? 0.9 : 1;
      points.push([
        [radius * Math.cos(angle), radius * Math.sin(angle)],
        [radius * Math.cos(angle) * shrink, -radius * Math.sin(angle)]
      ]);
    }
    const without = buildLoose(points, { wh: undefined, supplementPairs: false });
    const tin = buildLoose(points, { wh: undefined });
    expect(tin.supplementPairs.length).toBeLessThanOrEqual(MAX_LOOSE_SCANS);
    expect(orientationFlips(tin)).toBeLessThanOrEqual(orientationFlips(without));
  });
});

// 実データの対応点の部分集合（乱数で地図と点を選ぶ）で、補完点を足して逆転が増える入力が無いこと
describe("実データの部分集合 200 通り", () => {
  it(
    "紙の面の三角網の逆転も、両面の合計も、増える入力が無い。4 割以上の入力で減る",
    () => {
      let improved = 0;
      for (let seed = 1; seed <= 200; seed++) {
        const options = subset(seed);
        const without = new Tin({ ...options, supplementPairs: false });
        without.updateTin();
        const tin = new Tin(options);
        tin.updateTin();
        const before = [countOrientationFlips(without.tins!.forw!), countOrientationFlips(without.tins!.bakw!)];
        const after = [countOrientationFlips(tin.tins!.forw!), countOrientationFlips(tin.tins!.bakw!)];
        expect(after[0], `seed ${seed}`).toBeLessThanOrEqual(before[0]);
        expect(after[0] + after[1], `seed ${seed}`).toBeLessThanOrEqual(before[0] + before[1]);
        if (tin.supplementPairs.length === 0) {
          expect(JSON.stringify(tin.getCompiled()), `seed ${seed}`).toBe(JSON.stringify(without.getCompiled()));
        } else if (after[0] < before[0]) {
          improved++;
        }
      }
      expect(improved).toBeGreaterThanOrEqual(80);
    },
    REAL_DATA_TIMEOUT_MS * 3
  );
});

// 時間: 置き場所の計算は三角網を組まないので、loose の時間はほとんど増えない（実測は 1.0〜1.2 倍）。
// 測定の揺れが大きいので、閾値は 2 倍に緩めてある。組む回数が 1 回であることは、上の試験で固定している
describe("時間", () => {
  const best = (run: () => void, times = 5) => {
    let fastest = Infinity;
    for (let i = 0; i < times; i++) {
      const start = performance.now();
      run();
      fastest = Math.min(fastest, performance.now() - start);
    }
    return fastest;
  };

  it.each(["1932_nobeoka", "tatebayashi_castle_akimoto", "naramachi_yasui_bunko"])(
    "%s: 補完点を足しても、loose の updateTin() の時間が補完点なしの 2 倍以下",
    (name) => {
      const withPairs = new Tin(fixtureOptions(name, Tin.MODE_LOOSE));
      const without = new Tin({ ...fixtureOptions(name, Tin.MODE_LOOSE), supplementPairs: false });
      const tWithout = best(() => without.updateTin());
      const tWith = best(() => withPairs.updateTin());
      expect(tWith / tWithout).toBeLessThanOrEqual(2);
    },
    REAL_DATA_TIMEOUT_MS * 3
  );
});
