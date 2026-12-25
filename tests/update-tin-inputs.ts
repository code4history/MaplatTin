import Delaunator from "delaunator";
import type { Options } from "../src/index.ts";
import { fixtureOptions } from "./supplement-fixtures.ts";
// 入力の座標も、CPU に依らず同じにする
import { cos, sin } from "../src/trig.ts";

// `updateTin()` の出力が変わらないことを固定する試験（update-tin-digests.test.ts）の入力。
// 乱数は mulberry32 で、種を固定する。同じ種からは、いつでも同じ入力ができる。

/** tests/maps の同梱の実地図（対応点 44〜1,035 点）。 */
export const REAL_MAPS = [
  "1932_nobeoka",
  "fushimijo_maplat",
  "kaisei_hiroshima_jissoku_sub1",
  "miesan_ginza_map",
  "naramachi_yasui_bunko",
  "naramachi_yasui_bunko_core",
  "naramachi_yasui_revised",
  "tatebayashi_castle_akimoto",
  "tatebayashi_kaei_jokamachi",
  "uno_bus_gtfs_error",
  "uno_bus_gtfs_loose",
] as const;

/** subset と jitter の元にする実地図。 */
const SUBSET_MAPS = [
  "1932_nobeoka",
  "fushimijo_maplat",
  "miesan_ginza_map",
  "naramachi_yasui_bunko",
  "tatebayashi_castle_akimoto",
  "tatebayashi_kaei_jokamachi",
];

export const STRICT_MODES = ["loose", "auto", "strict"] as const;

export function mulberry32(seed: number): () => number {
  let state = seed | 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Points = NonNullable<Options["points"]>;
type Edges = NonNullable<Options["edges"]>;
export type Input = Omit<Options, "strictMode">;

/** 同梱の実地図の入力。 */
export function realMapInput(name: string): Input {
  return fixtureOptions(name, "strict");
}

/**
 * 乱数の点群。整数の格子の上の重ならない点で、地理側は、ゆるいうねり（幅の 3%）と
 * 点ごとのずれ（点の間隔の `rel` 倍）を足して丸めたもの。密度は 100 点のときの 101×101 と同じ。
 * `rel` が 0.02 なら strict になり、0.1 なら strict にならない。
 */
export function randomInput(seed: number, count: number, rel: number): Input {
  const random = mulberry32(seed + 10000);
  const side = Math.round(10 * Math.sqrt(count));
  const amplitude = 10 * rel;
  const seen = new Set<string>();
  const points: unknown[] = [];
  while (points.length < count) {
    const x = Math.floor(random() * (side + 1));
    const y = Math.floor(random() * (side + 1));
    const key = `${x},${y}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const waveX = 0.03 * side * sin((2 * Math.PI * y) / side);
    const waveY = 0.03 * side * sin((2 * Math.PI * x) / side);
    points.push([
      [x, y],
      [
        Math.round((x + waveX + (random() * 2 - 1) * amplitude) * 100) / 100,
        Math.round(-(y + waveY + (random() * 2 - 1) * amplitude) * 100) / 100,
      ],
    ]);
  }
  return { wh: [side, side], vertexMode: "plain", points: points as Points, edges: [] };
}

/** `randomInput` に、紙の面の Delaunay の辺から選んだ必須エッジ（端点を共有しない `count × fraction` 本）を足したもの。 */
export function edgedInput(seed: number, count: number, rel: number, fraction = 0.3): Input {
  const base = randomInput(seed, count, rel);
  const random = mulberry32(seed + 30000);
  const delaunay = Delaunator.from((base.points as unknown as number[][][]).map((p) => p[0]));
  const candidates: [number, number][] = [];
  for (let e = 0; e < delaunay.triangles.length; e++) {
    const a = delaunay.triangles[e];
    const b = delaunay.triangles[e % 3 === 2 ? e - 2 : e + 1];
    if (a < b) candidates.push([a, b]);
  }
  for (let i = candidates.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
  }
  const used = new Set<number>();
  const edges: unknown[] = [];
  for (const [a, b] of candidates) {
    if (edges.length >= fraction * count) break;
    if (used.has(a) || used.has(b)) continue;
    used.add(a);
    used.add(b);
    edges.push([[], [], [a, b]]);
  }
  return { ...base, edges: edges as Edges };
}

/**
 * 入力の族。`seed` から入力を作る。
 * - subset: 実地図の対応点の部分集合（20〜99 点・必須エッジなし）
 * - scatter: 6〜35 点で、対応が大きく乱れたもの
 * - grid: 3×3〜7×7 の格子
 * - edged: 必須エッジつきの実地図の部分集合（100〜299 点）
 * - jitter: 実地図の紙の面を、対角線の 0.2〜0.8% 揺らしたもの
 */
export const FAMILIES: Record<string, (seed: number) => Input> = {
  subset(seed) {
    const random = mulberry32(seed);
    const base = realMapInput(SUBSET_MAPS[Math.floor(random() * SUBSET_MAPS.length)]);
    const size = 20 + Math.floor(random() * 80);
    const all = [...base.points!];
    for (let i = all.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [all[i], all[j]] = [all[j], all[i]];
    }
    return { ...base, points: all.slice(0, size), edges: [] };
  },
  scatter(seed) {
    const random = mulberry32(seed + 10000);
    const count = 6 + Math.floor(random() * 30);
    const amplitude = 5 + random() * 25;
    const seen = new Set<string>();
    const points: unknown[] = [];
    while (points.length < count) {
      const x = Math.floor(random() * 101);
      const y = Math.floor(random() * 101);
      const key = `${x},${y}`;
      if (seen.has(key)) continue;
      seen.add(key);
      points.push([
        [x, y],
        [Math.round(x + (random() * 2 - 1) * amplitude), Math.round(-(y + (random() * 2 - 1) * amplitude))],
      ]);
    }
    return { wh: [100, 100], vertexMode: "plain", points: points as Points, edges: [] };
  },
  grid(seed) {
    const random = mulberry32(seed + 20000);
    const cells = 3 + Math.floor(random() * 5);
    const amplitude = random() * 20;
    const step = 100 / (cells - 1);
    const points: unknown[] = [];
    for (let i = 0; i < cells; i++) {
      for (let j = 0; j < cells; j++) {
        const x = i * step;
        const y = j * step;
        points.push([
          [x, y],
          [x + (random() * 2 - 1) * amplitude, -(y + (random() * 2 - 1) * amplitude)],
        ]);
      }
    }
    return { wh: [100, 100], vertexMode: "plain", points: points as Points, edges: [] };
  },
  edged(seed) {
    const random = mulberry32(seed + 30000);
    const names = ["naramachi_yasui_bunko", "naramachi_yasui_revised", "naramachi_yasui_bunko_core", "uno_bus_gtfs_loose"];
    const base = realMapInput(names[Math.floor(random() * names.length)]);
    const total = base.points!.length;
    const size = Math.min(total, 100 + Math.floor(random() * 200));
    const order = [...Array(total).keys()];
    for (let i = total - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    const keep = order.slice(0, size).sort((a, b) => a - b);
    const renumber = new Map(keep.map((v, i) => [v, i]));
    type EdgeObject = { startEnd: [number, number] };
    const asObject = (e: unknown): EdgeObject =>
      Array.isArray(e) ? { illstNodes: e[0], mercNodes: e[1], startEnd: e[2] } as EdgeObject : (e as EdgeObject);
    const edges = (base.edges ?? [])
      .map(asObject)
      .filter((e) => renumber.has(e.startEnd[0]) && renumber.has(e.startEnd[1]))
      .map((e) => ({ ...e, startEnd: [renumber.get(e.startEnd[0])!, renumber.get(e.startEnd[1])!] }));
    return { ...base, points: keep.map((i) => base.points![i]), edges: edges as unknown as Edges };
  },
  jitter(seed) {
    const random = mulberry32(seed + 40000);
    const names = [...SUBSET_MAPS, "naramachi_yasui_revised", "uno_bus_gtfs_loose"];
    const base = realMapInput(names[Math.floor(random() * names.length)]);
    const xs = base.points!.map((p) => p[0][0]);
    const ys = base.points!.map((p) => p[0][1]);
    const span = Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
    const amplitude = span * 0.002 * (1 + Math.floor(random() * 4));
    const fraction = 0.1 + random() * 0.9;
    return {
      ...base,
      points: base.points!.map((p) => {
        if (random() > fraction) return p;
        const distance = amplitude * (0.2 + random());
        const angle = random() * 2 * Math.PI;
        return [[p[0][0] + distance * cos(angle), p[0][1] + distance * sin(angle)], p[1]];
      }) as Points,
    };
  },
};
