import { describe, expect, it } from "vitest";
import { featureCollection, point } from "@turf/turf";
import type { Position } from "geojson";
import { constrainedTin, MAX_ABS_COORDINATE, MAX_EDGE_BENDS, Tin } from "../src/index.ts";
import { interpolateEdgeNodes } from "../src/edge-nodes.ts";
import { isAcceptablePosition } from "../src/input-limits.ts";

// 三角網を作る前に、入力の値の形と数を確かめる（MaplatTin#113）。
// - 対応点（GCP）と必須エッジの折れ点の座標は、有限の数で、絶対値が上限（MAX_ABS_COORDINATE）以内でなければ、
//   三角網を作る前に例外で止める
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

// 両面の折れ点の数が同じなら、比が両面で一致し、すべての組が突き合う（突き合わせの表が最も大きくなる形）
function bentLine(count: number, from: Position, to: Position, amplitude = 1e-3): Position[] {
  const nodes: Position[] = [];
  for (let i = 1; i <= count; i++) {
    const t = i / (count + 1);
    // 交互に少し脇へずらして、一直線（退化）にしない
    nodes.push([
      from[0] + (to[0] - from[0]) * t,
      from[1] + (to[1] - from[1]) * t + (i % 2) * amplitude,
    ]);
  }
  return nodes;
}

// 合わない入力が、三角網の計算に入らずにすぐ止まることの時間の上限。
// 検査は入力の長さに比例するだけで、手元では数ミリ秒。共有の CI の揺れを見込んで 1 秒にする。
const FAST_REJECT_MS = 1000;

function expectFastThrow(fn: () => void, pattern: RegExp): void {
  const started = performance.now();
  expect(fn).toThrow(pattern);
  expect(performance.now() - started).toBeLessThan(FAST_REJECT_MS);
}

const OVER_LIMIT = MAX_ABS_COORDINATE * 10;

const REJECTED_VALUES: [string, number][] = [
  ["JSON の大きな指数（1e999）", JSON.parse("1e999") as number],
  ["負の無限大", -Infinity],
  ["NaN", NaN],
  ["絶対値の上限を超える値", OVER_LIMIT],
  ["絶対値の上限を超える負の値", -OVER_LIMIT],
];

describe("入力の上限の値", () => {
  it("座標の絶対値の上限は 1e12、折れ点の数の上限は 500", () => {
    expect(MAX_ABS_COORDINATE).toBe(1e12);
    expect(MAX_EDGE_BENDS).toBe(500);
  });

  it("座標の絶対値は上限ちょうどまで受け付け、超えたら断る", () => {
    expect(isAcceptablePosition([MAX_ABS_COORDINATE, -MAX_ABS_COORDINATE])).toBe(true);
    expect(isAcceptablePosition([MAX_ABS_COORDINATE * (1 + 1e-15), 0])).toBe(false);
    expect(isAcceptablePosition([0, -MAX_ABS_COORDINATE * (1 + 1e-15)])).toBe(false);
    expect(isAcceptablePosition(["1", 2])).toBe(false);
    expect(isAcceptablePosition([1])).toBe(false);
  });
});

describe("対応点の座標が受け付けられない入力", () => {
  for (const [label, value] of REJECTED_VALUES) {
    it(`紙の面の座標が ${label} の点は、すぐに例外になる`, () => {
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
      tin.setEdges([[[], [], [points.length - 1, 0]]]);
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

  it("V2 の三角網でも、地理面の受け付けられない座標は例外になる", () => {
    for (const value of [Infinity, OVER_LIMIT]) {
      const points = grid(5);
      points.push([[200, 200], [value, 3]]);
      const tin = new Tin({ wh: [600, 600], stateFull: false, useV2Algorithm: true });
      tin.setPoints(points);
      expectFastThrow(() => tin.updateTin(), /Invalid point at points\[25\]/);
    }
  });

  it("constrainedTin に直接渡しても、三角分割の前に例外になる", () => {
    for (const value of [Infinity, OVER_LIMIT]) {
      const points = grid(20).map(([forw]) => point(forw));
      points.push(point([0, 0]));
      points[points.length - 1].geometry.coordinates = [value, value];
      expectFastThrow(
        () => constrainedTin(featureCollection(points), [[points.length - 1, 0]], "target"),
        /Invalid point at points\.features\[400\]/,
      );
    }
  });

  it("受け付けられる座標だけなら、今までどおり組める", () => {
    const tin = new Tin({ wh: [600, 600], stateFull: false });
    tin.setPoints(grid(5));
    tin.setEdges([[[[200, 170]], [], [6, 7]]]);
    expect(() => tin.updateTin()).not.toThrow();
  });
});

describe("必須エッジの折れ点の座標が受け付けられない入力", () => {
  const cases: [string, Position[], Position[]][] = [
    ["紙の面の折れ点が 1e999", [[JSON.parse("1e999") as number, 100]], []],
    ["地理面の折れ点が NaN", [], [[10, NaN]]],
    ["地理面の折れ点が数の組でない", [], ["x" as unknown as Position]],
    ["紙の面の折れ点が絶対値の上限を超える", [[200, OVER_LIMIT]], []],
    ["地理面の折れ点が絶対値の上限を超える", [], [[-OVER_LIMIT, 0]]],
  ];
  for (const [label, forwNodes, bakwNodes] of cases) {
    it(`${label}なら、すぐに例外になる`, () => {
      const tin = new Tin({ wh: [600, 600], stateFull: false });
      tin.setPoints(grid(5));
      tin.setEdges([[forwNodes, bakwNodes, [6, 7]]]);
      expectFastThrow(() => tin.updateTin(), /Invalid edge at edges\[0\]: bend/);
    });
  }

  it("後ろの必須エッジが合わなければ、前の必須エッジの突き合わせより先に例外になる", () => {
    const tin = new Tin({ wh: [600, 600], stateFull: false });
    const points = grid(5);
    tin.setPoints(points);
    tin.setEdges([
      [bentLine(MAX_EDGE_BENDS, points[6][0], points[7][0]), [], [6, 7]],
      [[], [], [12, 99]],
    ]);
    expectFastThrow(() => tin.updateTin(), /Invalid edge at edges\[1\]/);
  });
});

describe("必須エッジ 1 本の折れ点の数の上限", () => {
  it("上限を超える折れ点は、表を作る前に例外になる（時間とメモリが増えない）", () => {
    // 上限の 60 倍。上限が無いと、突き合わせの表は GB の単位になる
    const count = MAX_EDGE_BENDS * 60;
    const forw = [[0, 0], ...bentLine(count, [0, 0], [1000, 0]), [1000, 0]];
    const before = process.memoryUsage().rss;
    expectFastThrow(() => interpolateEdgeNodes(forw, forw), /too many bends/);
    expect(process.memoryUsage().rss - before).toBeLessThan(64 * 1024 * 1024);
  });

  it("地理面だけが上限を超えても、例外になる", () => {
    const forw = [[0, 0], [1000, 0]];
    const bakw = [[0, 0], ...bentLine(MAX_EDGE_BENDS + 1, [0, 0], [100, 0]), [100, 0]];
    expectFastThrow(() => interpolateEdgeNodes(forw, bakw), /too many bends \(501 on one side; at most 500\)/);

    const tin = new Tin({ wh: [600, 600], stateFull: false });
    const points = grid(5);
    tin.setPoints(points);
    tin.setEdges([[[], bentLine(MAX_EDGE_BENDS + 1, points[6][1], points[7][1], 1e-4), [6, 7]]]);
    expectFastThrow(() => tin.updateTin(), /Invalid edge at edges\[0\]: too many bends/);
  });

  it("Tin の必須エッジでも、上限を超える折れ点はすぐに例外になる", () => {
    const tin = new Tin({ wh: [600, 600], stateFull: false });
    const points = grid(5);
    tin.setPoints(points);
    tin.setEdges([[bentLine(MAX_EDGE_BENDS + 1, points[6][0], points[7][0]), [], [6, 7]]]);
    expectFastThrow(() => tin.updateTin(), /Invalid edge at edges\[0\]: too many bends/);
  });

  it("上限ちょうどの折れ点の必須エッジは、Tin で組める（境界）", () => {
    const tin = new Tin({ wh: [600, 600], stateFull: false });
    const points = grid(5);
    tin.setPoints(points);
    tin.setEdges([[
      bentLine(MAX_EDGE_BENDS, points[6][0], points[7][0]),
      bentLine(MAX_EDGE_BENDS, points[6][1], points[7][1], 1e-4),
      [6, 7],
    ]]);
    const started = performance.now();
    expect(() => tin.updateTin()).not.toThrow();
    // 手元（負荷の高い aarch64 の VM）で 0.3 秒前後。共有の CI の揺れを見込んで 10 秒を上限にする
    expect(performance.now() - started).toBeLessThan(10000);
    expect(tin.strict_status).toBe(Tin.STATUS_STRICT);
  });

  it("上限ちょうどの折れ点は、時間とメモリの上限の内で突き合わせられる", () => {
    const count = MAX_EDGE_BENDS;
    const forw = [[0, 0], ...bentLine(count, [0, 0], [1000, 0]), [1000, 0]];
    // 地理面は紙の面と同じ折れ線（比が両面で一致し、すべての組が突き合う）
    const bakw = forw.map((node) => [...node]);
    const before = process.memoryUsage().rss;
    const started = performance.now();
    const nodes = interpolateEdgeNodes(forw, bakw);
    // 表は約 3.3 MB（(上限+1)^2 マス × 13 バイト）。手元で数十ミリ秒。
    // 共有の CI の揺れを見込んで、時間は 2 秒・増えるメモリは 64 MB を上限にする
    expect(performance.now() - started).toBeLessThan(2000);
    expect(process.memoryUsage().rss - before).toBeLessThan(64 * 1024 * 1024);
    // 両面の折れ点はすべて 1 対 1 に突き合う
    expect(nodes.length).toBe(count);
  });
});

describe("applyEdits の入力の検査", () => {
  function incrementalTin(): { tin: Tin; points: PointPair[] } {
    const tin = new Tin({ wh: [600, 600], stateFull: false, incremental: true });
    const points = grid(5);
    tin.setPoints(points);
    tin.setEdges([[[[200, 170]], [], [6, 7]]]);
    tin.updateTin();
    return { tin, points };
  }

  it("上限を超える折れ点の必須エッジの追加は、何も変えずに例外になる", () => {
    const { tin, points } = incrementalTin();
    const revision = tin.revision;
    const compiled = JSON.stringify(tin.getCompiled());
    const forwNodes = bentLine(MAX_EDGE_BENDS + 1, points[11][0], points[12][0]);
    expectFastThrow(
      () => tin.applyEdits([{ type: "addEdge", id: 1, start: 11, end: 12, forwNodes, bakwNodes: [] }]),
      /applyEdits: 必須エッジの折れ点が多すぎます/,
    );
    expect(tin.revision).toBe(revision);
    expect(JSON.stringify(tin.getCompiled())).toBe(compiled);
  });

  it("上限を超える折れ点への差し替え（replaceEdgeNodes）は、何も変えずに例外になる", () => {
    const { tin, points } = incrementalTin();
    const revision = tin.revision;
    const compiled = JSON.stringify(tin.getCompiled());
    const bakwNodes = bentLine(MAX_EDGE_BENDS + 1, points[6][1], points[7][1], 1e-4);
    expectFastThrow(
      () => tin.applyEdits([{ type: "replaceEdgeNodes", id: 0, forwNodes: [], bakwNodes }]),
      /applyEdits: 必須エッジの折れ点が多すぎます/,
    );
    expect(tin.revision).toBe(revision);
    expect(JSON.stringify(tin.getCompiled())).toBe(compiled);
  });

  it("先に有効な編集を置いた列でも、後ろの編集が合わなければ、内容は何も変わらない", () => {
    const { tin, points } = incrementalTin();
    const revision = tin.revision;
    const compiled = JSON.stringify(tin.getCompiled());
    const forwNodes = bentLine(MAX_EDGE_BENDS + 1, points[11][0], points[12][0]);
    expect(() => tin.applyEdits([
      { type: "movePoint", id: 12, forw: [255, 252] },
      { type: "addEdge", id: 1, start: 11, end: 12, forwNodes, bakwNodes: [] },
    ])).toThrow(/applyEdits: 必須エッジの折れ点が多すぎます/);
    expect(() => tin.applyEdits([
      { type: "movePoint", id: 12, forw: [255, 252] },
      { type: "movePoint", id: 13, bakw: [OVER_LIMIT, 3] },
    ])).toThrow(/applyEdits: 座標が有限の数ではないか、絶対値が上限（1e12）を超えています/);
    expect(tin.revision).toBe(revision);
    expect(JSON.stringify(tin.getCompiled())).toBe(compiled);
  });

  for (const [label, value] of REJECTED_VALUES) {
    it(`対応点の追加・移動・折れ点の差し替えで、座標が ${label} なら例外になる`, () => {
      const { tin } = incrementalTin();
      const pattern = /applyEdits: 座標が有限の数ではないか、絶対値が上限（1e12）を超えています/;
      expectFastThrow(() => tin.applyEdits([{ type: "addPoint", id: 100, forw: [value, 10], bakw: [1, -1] }]), pattern);
      expectFastThrow(() => tin.applyEdits([{ type: "movePoint", id: 12, bakw: [3, value] }]), pattern);
      expectFastThrow(
        () => tin.applyEdits([{ type: "replaceEdgeNodes", id: 0, forwNodes: [[value, 170]], bakwNodes: [] }]),
        pattern,
      );
    });
  }
});

describe("restoreMesh の受け付けられない compiled", () => {
  function savedCompiled(): Record<string, unknown> {
    const tin = new Tin({ wh: [600, 600], stateFull: false, incremental: true });
    tin.setPoints(grid(5));
    tin.setEdges([[[[200, 170]], [], [6, 7]]]);
    tin.updateTin();
    return JSON.parse(JSON.stringify(tin.getCompiled()));
  }

  it("正しい compiled は戻せる", () => {
    const tin = new Tin({ wh: [600, 600], stateFull: false, incremental: true });
    expect(tin.restoreMesh(savedCompiled() as never)).toEqual({ ok: true });
  });

  it("必須エッジの折れ点の座標が絶対値の上限を超える compiled は、inconsistent で断る", () => {
    const compiled = savedCompiled();
    (compiled.edges as Position[][][])[0][0][0] = [200, OVER_LIMIT];
    const tin = new Tin({ wh: [600, 600], stateFull: false, incremental: true });
    expect(tin.restoreMesh(compiled as never)).toEqual({ ok: false, reason: "inconsistent" });
  });

  it("必須エッジの折れ点が上限を超える compiled は、inconsistent で断る", () => {
    const compiled = savedCompiled();
    (compiled.edges as Position[][][])[0][0] = bentLine(MAX_EDGE_BENDS + 1, [150, 150], [250, 150]);
    const tin = new Tin({ wh: [600, 600], stateFull: false, incremental: true });
    expect(tin.restoreMesh(compiled as never)).toEqual({ ok: false, reason: "inconsistent" });
  });
});
