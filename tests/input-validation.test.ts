import { describe, expect, it } from "vitest";
import { featureCollection, point } from "@turf/turf";
import type { Position } from "geojson";
import { constrainedTin, Tin } from "../src/index.ts";
import { interpolateEdgeNodes, MAX_EDGE_BENDS } from "../src/edge-nodes.ts";

// 三角網を作る前に、入力の値の形と数を確かめる（MaplatTin#113）。
// - 対応点（GCP）と必須エッジの折れ点の座標は、有限の数でなければ、三角網を作る前に例外で止める
// - 必須エッジ 1 本の折れ点の数には上限（MAX_EDGE_BENDS）を置き、超えたら例外で止める

type PointPair = [Position, Position];

function grid(n: number): PointPair[] {
  const points: PointPair[] = [];
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      points.push([
        [x * 100 + 50, y * 100 + 50],
        [x * 10 + 5, y * -10 - 5],
      ]);
    }
  }
  return points;
}

// 有限でない座標を含む入力が、三角網の計算に入らずにすぐ止まることの時間の上限。
// 検査は入力の長さに比例するだけで、手元では数ミリ秒。共有の CI の揺れを見込んで 1 秒にする
// （検査が無いと、同じ入力で三角網の計算が数秒〜数十秒続く）。
const FAST_REJECT_MS = 1000;

function expectFastThrow(fn: () => void, pattern: RegExp): void {
  const started = performance.now();
  expect(fn).toThrow(pattern);
  expect(performance.now() - started).toBeLessThan(FAST_REJECT_MS);
}

const NON_FINITE: [string, number][] = [
  ["JSON の大きな指数（1e999）", JSON.parse("1e999") as number],
  ["負の無限大", -Infinity],
  ["NaN", NaN],
];

describe("対応点の座標が有限の数でない入力", () => {
  for (const [label, value] of NON_FINITE) {
    it(`紙の面の座標が ${label} の点を必須エッジの端点にすると、すぐに例外になる`, () => {
      const points = grid(20);
      points.push([[value, value], [100, -100]]);
      const tin = new Tin({ wh: [2100, 2100], stateFull: false });
      tin.setPoints(points);
      tin.setEdges([[[], [], [points.length - 1, 0]]]);
      expectFastThrow(() => tin.updateTin(), /Invalid point at points\[400\]/);
    });

    it(`地理面の座標が ${label} の点は、すぐに例外になる`, () => {
      const points = grid(20);
      points.push([[1000, 1000], [value, 3]]);
      const tin = new Tin({ wh: [2100, 2100], stateFull: false });
      tin.setPoints(points);
      expectFastThrow(() => tin.updateTin(), /Invalid point at points\[400\]/);
    });
  }

  it("y 軸を反転する設定でも、すぐに例外になる", () => {
    const points = grid(5);
    points.push([[200, 200], [3, JSON.parse("1e999") as number]]);
    const tin = new Tin({ wh: [600, 600], stateFull: false, yaxisMode: Tin.YAXIS_FOLLOW });
    tin.setPoints(points);
    expectFastThrow(() => tin.updateTin(), /Invalid point at points\[25\]/);
  });

  it("座標が数でない点（数の組になっていない）も例外になる", () => {
    const points = grid(5) as unknown as unknown[];
    points.push([[200, 200], "x"]);
    const tin = new Tin({ wh: [600, 600], stateFull: false });
    tin.setPoints(points as PointPair[]);
    expectFastThrow(() => tin.updateTin(), /Invalid point at points\[25\]/);
  });

  it("V2 の三角網でも、地理面の有限でない座標は例外になる", () => {
    const points = grid(5);
    points.push([[200, 200], [Infinity, 3]]);
    const tin = new Tin({ wh: [600, 600], stateFull: false, useV2Algorithm: true });
    tin.setPoints(points);
    expectFastThrow(() => tin.updateTin(), /Invalid point at points\[25\]/);
  });

  it("constrainedTin に直接渡しても、三角分割の前に例外になる", () => {
    const points = grid(20).map(([forw]) => point(forw));
    points.push(point([0, 0]));
    points[points.length - 1].geometry.coordinates = [Infinity, Infinity];
    expectFastThrow(
      () => constrainedTin(featureCollection(points), [[points.length - 1, 0]], "target"),
      /Invalid point at points\.features\[400\]/,
    );
  });

  it("有限の座標だけなら、今までどおり組める", () => {
    const tin = new Tin({ wh: [600, 600], stateFull: false });
    tin.setPoints(grid(5));
    tin.setEdges([[[[200, 170]], [], [6, 7]]]);
    expect(() => tin.updateTin()).not.toThrow();
  });
});

describe("必須エッジの折れ点の座標が有限の数でない入力", () => {
  const cases: [string, Position[], Position[]][] = [
    ["紙の面の折れ点が 1e999", [[JSON.parse("1e999") as number, 100]], []],
    ["地理面の折れ点が NaN", [], [[10, NaN]]],
    ["地理面の折れ点が数の組でない", [], ["x" as unknown as Position]],
  ];
  for (const [label, forwNodes, bakwNodes] of cases) {
    it(`${label}なら、すぐに例外になる`, () => {
      const tin = new Tin({ wh: [600, 600], stateFull: false });
      tin.setPoints(grid(5));
      tin.setEdges([[forwNodes, bakwNodes, [6, 7]]]);
      expectFastThrow(() => tin.updateTin(), /Invalid edge at edges\[0\]: bend/);
    });
  }
});

describe("必須エッジ 1 本の折れ点の数の上限", () => {
  // 両面に、同じ間隔で同じ数の折れ点を並べた折れ線（両面の折れ点がすべて突き合う、突き合わせの表が最も大きくなる形）
  function bentLine(count: number, from: Position, to: Position): Position[] {
    const nodes: Position[] = [];
    for (let i = 1; i <= count; i++) {
      const t = i / (count + 1);
      // 交互に少し脇へずらして、一直線（退化）にしない
      nodes.push([
        from[0] + (to[0] - from[0]) * t,
        from[1] + (to[1] - from[1]) * t + (i % 2) * 1e-3,
      ]);
    }
    return nodes;
  }

  it("上限は実データの最大（1 本あたり 38 個）より十分に大きい", () => {
    expect(MAX_EDGE_BENDS).toBeGreaterThanOrEqual(1000);
  });

  it("上限を超える折れ点は、表を作る前に例外になる（時間とメモリが増えない）", () => {
    // 上限の 15 倍。上限が無いと、突き合わせの表は数 GB になる
    const count = MAX_EDGE_BENDS * 15;
    const forw = [[0, 0], ...bentLine(count, [0, 0], [1000, 0]), [1000, 0]];
    const before = process.memoryUsage().rss;
    expectFastThrow(() => interpolateEdgeNodes(forw, forw), /too many bends/);
    expect(process.memoryUsage().rss - before).toBeLessThan(64 * 1024 * 1024);
  });

  it("Tin の必須エッジでも、上限を超える折れ点はすぐに例外になる", () => {
    const tin = new Tin({ wh: [600, 600], stateFull: false });
    const points = grid(5);
    tin.setPoints(points);
    const count = MAX_EDGE_BENDS + 1;
    tin.setEdges([[
      bentLine(count, points[6][0], points[18][0]),
      [],
      [6, 18],
    ]]);
    expectFastThrow(() => tin.updateTin(), /Invalid edge at edges\[0\]: too many bends/);
  });

  it("applyEdits でも、上限を超える折れ点の必須エッジは、何も変えずに例外になる", () => {
    const tin = new Tin({ wh: [600, 600], stateFull: false, incremental: true });
    const points = grid(5);
    tin.setPoints(points);
    tin.updateTin();
    const revision = tin.revision;
    const forwNodes = bentLine(MAX_EDGE_BENDS + 1, points[6][0], points[7][0]);
    expectFastThrow(
      () => tin.applyEdits([{ type: "addEdge", id: 0, start: 6, end: 7, forwNodes, bakwNodes: [] }]),
      /applyEdits: 必須エッジの折れ点が多すぎます/,
    );
    expect(tin.revision).toBe(revision);
  });

  it("上限ちょうどの折れ点は、時間とメモリの上限の内で突き合わせられる", () => {
    const count = MAX_EDGE_BENDS;
    const forw = [[0, 0], ...bentLine(count, [0, 0], [1000, 0]), [1000, 0]];
    // 地理面は紙の面と同じ折れ線（比が両面で一致し、すべての組が突き合う）
    const bakw = forw.map((node) => [...node]);
    const before = process.memoryUsage().rss;
    const started = performance.now();
    const nodes = interpolateEdgeNodes(forw, bakw);
    // 手元（負荷の高い aarch64 の VM）で約 0.5 秒・表は約 52 MB（(上限+1)^2 マス × 13 バイト）。
    // 共有の CI の揺れを見込んで、時間は 10 倍の 5 秒・増えるメモリは約 5 倍の 256 MB を上限にする
    expect(performance.now() - started).toBeLessThan(5000);
    expect(process.memoryUsage().rss - before).toBeLessThan(256 * 1024 * 1024);
    // 両面の折れ点はすべて 1 対 1 に突き合う
    expect(nodes.length).toBe(count);
  });
});
