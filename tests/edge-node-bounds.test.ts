import { describe, expect, it } from "vitest";
import type { Position } from "geojson";
import fs from "node:fs";
import {
  approveAdditionalPairs,
  coordinateErrorRadius,
  GAMMA3,
  nextDown,
  nextUp,
  pointRadii,
  ratioBounds,
  similarityConsistent,
} from "../src/edge-node-bounds.ts";
import { edgeNodeMatchTolerance } from "../src/edge-nodes.ts";

// 外向き丸め・区間評価・相似と分離の検査。
// 外向き丸めは 1 か所でも省くと破れるので、±0・非正規数・指数境界をここで固定する。

const MIN_VALUE = Number.MIN_VALUE;
const MAX_VALUE = Number.MAX_VALUE;

describe("nextUp / nextDown: 外向き丸め", () => {
  it("±0 の近傍で符号をまたぐ", () => {
    expect(nextUp(0)).toBe(MIN_VALUE);
    expect(nextUp(-0)).toBe(MIN_VALUE);
    expect(nextDown(0)).toBe(-MIN_VALUE);
    expect(nextDown(-0)).toBe(-MIN_VALUE);
    // 0 の両側で、符号の交差を 1 段だけ動かす
    expect(nextUp(-MIN_VALUE)).toBe(-0);
    expect(nextDown(MIN_VALUE)).toBe(0);
  });

  it("非正規数の階段を 1 段ずつ動かす", () => {
    expect(nextUp(MIN_VALUE)).toBe(2 * MIN_VALUE);
    expect(nextDown(-MIN_VALUE)).toBe(-2 * MIN_VALUE);
    expect(nextUp(2 * MIN_VALUE)).toBe(3 * MIN_VALUE);
    expect(nextDown(-2 * MIN_VALUE)).toBe(-3 * MIN_VALUE);
  });

  it("最小の正規数の直下・直上", () => {
    const minNormal = 2 ** -1022;
    expect(nextUp(minNormal - MIN_VALUE)).toBe(minNormal);
    expect(nextDown(minNormal)).toBe(minNormal - MIN_VALUE);
    expect(nextUp(minNormal)).toBe(minNormal * (1 + 2 ** -52));
  });

  it("指数境界（2 の冪）の直下・直上は間隔が 2 倍になる", () => {
    for (const e of [-1074, -1022, -52, -1, 0, 1, 24, 52, 1023]) {
      const p = 2 ** e;
      const up = nextUp(p);
      const down = nextDown(p);
      // p より上の間隔は p より下の 2 倍（非正規の境界を除く）
      if (e > -1022) expect(up - p).toBe(2 * (p - down));
      expect(up).toBeGreaterThan(p);
      expect(down).toBeLessThan(p);
      expect(nextDown(up)).toBe(p);
      expect(nextUp(down)).toBe(p);
    }
  });

  it("負の数も絶対値と同じ階段になる", () => {
    // -1 の 1 ULP は下側が 2^-52、上側が 2^-53（1.0 の境界）
    expect(nextUp(-1)).toBe(-1 + 2 ** -53);
    expect(nextDown(-1)).toBe(-1 - 2 ** -52);
    expect(nextUp(-2)).toBe(-2 + 2 ** -52);
    expect(nextDown(-2)).toBe(-2 - 2 ** -51);
  });

  it("非有限はそのまま", () => {
    expect(nextUp(Infinity)).toBe(Infinity);
    expect(nextUp(NaN)).toBeNaN();
    expect(nextDown(-Infinity)).toBe(-Infinity);
    expect(nextDown(NaN)).toBeNaN();
  });

  it("最大の有限数の近傍", () => {
    expect(nextDown(MAX_VALUE)).toBeLessThan(MAX_VALUE);
    expect(nextUp(nextDown(MAX_VALUE))).toBe(MAX_VALUE);
    expect(nextUp(MAX_VALUE)).toBe(Infinity);
  });
});

describe("coordinateErrorRadius: 座標の誤差半径 q", () => {
  it("0 と非正規数は最小正数に切り上げる", () => {
    expect(coordinateErrorRadius(0)).toBe(MIN_VALUE);
    expect(coordinateErrorRadius(-0)).toBe(MIN_VALUE);
    expect(coordinateErrorRadius(MIN_VALUE)).toBe(MIN_VALUE);
    expect(coordinateErrorRadius(-MIN_VALUE)).toBe(MIN_VALUE);
  });

  it("二の冪の境界では大きい側の間隔の半分を取る", () => {
    // 2^24 の 1 ULP は 2^-28、半分は 2^-29
    expect(coordinateErrorRadius(2 ** 24)).toBe(2 ** -29);
    expect(coordinateErrorRadius(-(2 ** 24))).toBe(2 ** -29);
    // 2^24 の直下の 1 ULP は 2^-29
    expect(coordinateErrorRadius(2 ** 24 - 2 ** -29)).toBe(2 ** -30);
  });

  it("非有限は NaN", () => {
    expect(coordinateErrorRadius(NaN)).toBeNaN();
    expect(coordinateErrorRadius(Infinity)).toBeNaN();
  });
});

describe("pointRadii / ratioBounds: 区間評価", () => {
  const line = (n: number, length = 1): Position[] =>
    Array.from({ length: n + 1 }, (_, k) => [(length * k) / n, 0] as Position);

  it("端点の比は厳密に 0 と 1", () => {
    const nodes = line(4);
    const { I, E, ok } = ratioBounds(nodes);
    expect(ok).toBe(true);
    expect(I[0]).toEqual([0, 0]);
    expect(I[4]).toEqual([1, 1]);
    expect(E[0]).toBe(0);
    expect(E[4]).toBe(0);
    for (let i = 1; i < 4; i++) {
      expect(I[i][0]).toBeLessThanOrEqual(i / 4);
      expect(I[i][1]).toBeGreaterThanOrEqual(i / 4);
    }
  });

  it("実測の比が区間に入り、E が区間からの距離以上になる", () => {
    const nodes: Position[] = [[0, 0], [0.3, 0], [0.5, 0], [1, 0]];
    const { I, E, r } = ratioBounds(nodes);
    for (let i = 0; i <= 3; i++) {
      expect(r[i]).toBeGreaterThanOrEqual(I[i][0] - 0);
      expect(r[i]).toBeLessThanOrEqual(I[i][1] + 0);
      expect(E[i]).toBeGreaterThanOrEqual(0);
    }
  });

  it("ジグザグでも比の区間が狭義に並び、全長の比を含む", () => {
    const nodes: Position[] = [];
    for (let k = 0; k <= 8; k++) nodes.push([k / 8, k % 2 ? 0.04 : 0]);
    const { I, ok, r } = ratioBounds(nodes);
    expect(ok).toBe(true);
    for (let i = 1; i <= 8; i++) {
      expect(I[i][0]).toBeLessThanOrEqual(I[i][1]);
      expect(I[i][0]).toBeLessThanOrEqual(r[i]);
      expect(r[i]).toBeLessThanOrEqual(I[i][1]);
    }
  });

  it("ゼロ長の区間を含む折れ線は ok にならない", () => {
    const nodes: Position[] = [[0, 0], [0, 0], [1, 0]];
    expect(ratioBounds(nodes).ok).toBe(false);
  });

  it("非有限の座標は ok にならない", () => {
    const nodes: Position[] = [[0, 0], [Infinity, 0], [1, 0]];
    expect(ratioBounds(nodes).ok).toBe(false);
  });

  it("radii の e は q 以上で、C⁺ が正", () => {
    const nodes: Position[] = [[0, 0], [1024, 0], [2048, 0], [4096, 0]];
    const { e, Cplus } = pointRadii(nodes);
    expect(Cplus).toBeGreaterThan(0);
    expect(Number.isFinite(Cplus)).toBe(true);
    for (let k = 0; k < nodes.length; k++) {
      for (const h of [0, 1]) {
        expect(e[k][h]).toBeGreaterThanOrEqual(coordinateErrorRadius(nodes[k][h]));
      }
    }
    // 2γ₃C⁺ の項（γ₃ は 2^-53 の 3 倍程度）
    expect(GAMMA3).toBeGreaterThan(0);
    expect(GAMMA3).toBeLessThan(2 ** -50);
  });

  it("偏った前半と後半を入れ替えた列でも、真の比が区間に入る", () => {
    // 短い 2 区間が前半にある列と、後半にある列。区間の幅は対称ではないが、
    // どちらも真の比（累積長の比）を含む
    for (const split of [0.001, 0.998]) {
      const nodes: Position[] = [[0, 0], [split, 0], [split + 0.001, 0], [1, 0]];
      const { I, r, ok } = ratioBounds(nodes);
      expect(ok).toBe(true);
      for (let i = 0; i <= 3; i++) {
        expect(I[i][0]).toBeLessThanOrEqual(r[i] + 1e-30);
        expect(r[i]).toBeLessThanOrEqual(I[i][1] + 1e-30);
      }
    }
  });
});

describe("similarityConsistent: 基準ベクトルは始点から最も遠い点まで", () => {
  const uniform = (n: number): number[][] =>
    Array.from({ length: n + 1 }, (_, k) => [k / n, 0]);

  it("相似な列は一致し、鏡映も同じ向きで揃っていれば通る", () => {
    const P = uniform(4);
    const M = P.map(([x, y]) => [3 * x - 4 * y + 10, 4 * x + 3 * y - 5]);
    const e = P.map(() => [0, 0]);
    expect(similarityConsistent(P, M, e, e)).toBe(true);
    const mirrored = P.map(([x, y]) => [3 * x + 4 * y + 10, -4 * x + 3 * y - 5]);
    expect(similarityConsistent(P, mirrored, e, e)).toBe(true);
  });

  it("片方の面だけに角がある列は拒む", () => {
    const P = uniform(4);
    const M = P.map(([x, y], i) => [3 * x + (i === 2 ? 0.2 : 0), 3 * y]);
    const e = P.map(() => [0, 0]);
    expect(similarityConsistent(P, M, e, e)).toBe(false);
  });

  it("ほぼ閉じた輪では、端点差ではなく始点から最も遠い点を使う", () => {
    // 正方形の輪（端点が始点に一致）。端点差は 0 で退化するが、最も遠い点 [4,4] が基準になる。
    // 座標は整数で、相似も厳密に表せる
    const P: number[][] = [[0, 0], [4, 0], [4, 4], [0, 4], [0, 0]];
    const M = P.map(([x, y]) => [2 * x + 10, 2 * y + 20]);
    const e = P.map(() => [0, 0]);
    expect(similarityConsistent(P, M, e, e)).toBe(true);
    // 最も遠い点（[4,4]）だけを片方で崩すと拒む
    const bent = M.map(([x, y], i) => (i === 2 ? [x + 3, y] : [x, y]));
    expect(similarityConsistent(P, bent, e, e)).toBe(false);
  });

  it("端点が始点から離れていても、最も遠い点が基準になる", () => {
    const P: number[][] = [[0, 0], [4, 0], [4, 4], [0, 4], [1, 1]];
    const M = P.map(([x, y]) => [2 * x + 1, 2 * y - 1]);
    const e = P.map(() => [0, 0]);
    expect(similarityConsistent(P, M, e, e)).toBe(true);
    const moved = M.map(([x, y], i) => (i === 1 ? [x + 5, y] : [x, y]));
    expect(similarityConsistent(P, moved, e, e)).toBe(false);
  });
});

describe("approveAdditionalPairs: 追加照合の採否", () => {
  // 5 ULP の例（旧保存物の題材）
  const O = 2 ** 24;
  const U = 2 ** -28;
  const paperA: Position[] = [[0, 0], [1024, 0], [2048, 0], [4096, 0]];
  const geoA: Position[] = [[O, 0], [O + 1024, 0], [O + 2048 + 5 * U, 0], [O + 4096, 0]];

  it("§4 A の 5 ULP はモデル外（半 ULP の 10 倍）なので追加照合の対象にならない", () => {
    // 5U は座標 1 ULP の 5 倍で、§1.2 の誤差モデル（半 ULP）の外。新方式でも分離する。
    // 旧方式で中継点 3 個・前回案で 2 個になる入力で、旧保存物の復元互換の題材になる
    const a = approveAdditionalPairs(paperA, geoA, edgeNodeMatchTolerance(paperA, geoA));
    expect(a).toMatchObject({ ok: false, reason: "disjoint" });
  });

  it("Issue #109 の縮小例は追加照合の対象になる（旧幅を超えるが追加幅に収まる）", () => {
    const fixture = JSON.parse(
      fs.readFileSync(`${__dirname}/fixtures/edge-nodes-dense-counterexample.json`, "utf-8"),
    ) as { a: number[][]; b: number[][] };
    const paper = fixture.a as Position[];
    const geo = fixture.b as Position[];
    const tolerance = edgeNodeMatchTolerance(paper, geo);
    const a = approveAdditionalPairs(paper, geo, tolerance);
    expect(a.ok).toBe(true);
    // 旧幅では割れる（比の差の最大が旧幅より大きい）
    expect(a.ok && Math.max(...a.bounds)).toBeGreaterThan(tolerance);
  });

  it("§4 B の 255 対 1 は内点数が違うので追加しない", () => {
    const paper = Array.from({ length: 257 }, (_, k) => [O + 16 * k, 0] as Position);
    const geo: Position[] = [[0, 0], [2048 + 32 * U, 0], [2048 + 32 * U, 2048 - 32 * U]];
    const a = approveAdditionalPairs(paper, geo, edgeNodeMatchTolerance(paper, geo));
    expect(a).toMatchObject({ ok: false, reason: "count" });
  });

  it("同数で相似と整合しない列は拒む", () => {
    const P: Position[] = [[0, 0], [1, 0], [2, 0], [3, 0]];
    const M: Position[] = [[0, 0], [1, 0], [2.4, 0], [3, 0]];
    const a = approveAdditionalPairs(P, M, edgeNodeMatchTolerance(P, M));
    expect(a.ok).toBe(false);
  });

  it("全対角が旧幅内で収まるときは追加計算を省く（allOld）", () => {
    const a = approveAdditionalPairs(paperA, paperA.map(([x, y]) => [x * 2, y * 2]), edgeNodeMatchTolerance(paperA, paperA.map(([x, y]) => [x * 2, y * 2])));
    expect(a).toMatchObject({ ok: false, reason: "allOld" });
  });

  it("ほぼ閉じた輪の非相似は拒む", () => {
    const P: Position[] = [[0, 0], [4, 0], [4, 4], [0, 4], [1, 1]];
    const M = P.map(([x, y], i): Position => [2 * x + 10 + (i === 2 ? 5 : 0), 2 * y + 20]);
    const a = approveAdditionalPairs(P, M, edgeNodeMatchTolerance(P, M));
    // 形が違うので、比の検査（disjoint・cap）か相似の検査で拒む
    expect(a.ok).toBe(false);
  });

  it("内点が無い・片側だけ無いときは追加しない", () => {
    expect(approveAdditionalPairs([[0, 0], [1, 0]], [[0, 0], [2, 0]], 0).ok).toBe(false);
  });
});
