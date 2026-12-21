import { describe, expect, it } from "vitest";
import type { Position } from "geojson";
import fs from "node:fs";
import {
  approveAdditionalPairs,
  coordinateErrorRadius,
  GAMMA3,
  iv,
  nextDown,
  nextUp,
  pointRadii,
  ratioBounds,
  similarityConsistent,
} from "../src/edge-node-bounds.ts";
import { edgeNodeMatchTolerance, interpolateEdgeNodes, ULP_TOLERANCE_FACTOR } from "../src/edge-nodes.ts";
import { assertFaceContained, idealOfObserved } from "./edge-nodes-generated-cases.ts";

// 外向き丸め・区間評価・相似と分離の検査。
// 外向き丸めは 1 か所でも省くと破れるので、±0・非正規数・指数境界をここで固定する。

const MIN_VALUE = Number.MIN_VALUE;

// 端点がほぼ始点に戻る折れ線の種と区間数（下の「多倍長で照合」の試験が使う）
// 848・5054 は下限の分母、2454・3632 は上限の分母、8250 は累積和の外向き丸めを外すと外れる
const CLOSED_WALK_SEEDS: [number, number][] = [[848, 256], [5054, 256], [2454, 256], [3632, 256], [8250, 256]];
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

describe("iv: 区間演算は 1 回ごとに外向きに丸める", () => {
  // 1 ± 2^-60 は倍精度では 1 に丸まる。丸めた値をそのまま端に使うと、真の和・差・積が区間から外れる
  const tiny = 2 ** -60;

  it("和: 下端は真の和より下、上端は真の和より上", () => {
    expect(iv.add([1, 1], [-tiny, -tiny])[0]).toBeLessThan(1);
    expect(iv.add([1, 1], [tiny, tiny])[1]).toBeGreaterThan(1);
  });

  it("差: 下端は真の差より下、上端は真の差より上", () => {
    expect(iv.sub([1, 1], [tiny, tiny])[0]).toBeLessThan(1);
    expect(iv.sub([1, 1], [-tiny, -tiny])[1]).toBeGreaterThan(1);
  });

  it("積: 四隅の最小・最大を取り、下端は真の積より下、上端は真の積より上", () => {
    const a = 1 + 2 ** -52;
    // (1+2^-52)^2 = 1 + 2^-51 + 2^-104 は、倍精度では 1 + 2^-51 に丸まる
    const square = iv.mul([a, a], [a, a]);
    expect(square[0]).toBeLessThanOrEqual(1 + 2 ** -51);
    expect(square[1]).toBeGreaterThan(1 + 2 ** -51);
    const negative = iv.mul([-a, -a], [a, a]);
    expect(negative[0]).toBeLessThan(-(1 + 2 ** -51));
    // 符号をまたぐ区間は、四隅のうち最小と最大を取る
    const mixed = iv.mul([-2, 3], [-5, 7]);
    expect(mixed[0]).toBeLessThanOrEqual(-15);
    expect(mixed[1]).toBeGreaterThanOrEqual(21);
    expect(iv.has0(mixed)).toBe(true);
  });

  it("絶対値の下端は、0 を含めば 0", () => {
    expect(iv.absLo([-1, 2])).toBe(0);
    expect(iv.absLo([-3, -2])).toBe(2);
    expect(iv.absHi([-3, 2])).toBe(3);
  });
});

describe("GAMMA3: γ₃ = 3u/(1-3u) の上界", () => {
  it("倍精度の値が、真の γ₃ = 3/(2^53-3) 以上（最近接丸めだと真値を下回る）", () => {
    // GAMMA3 = m × 2^-k を整数で照らす: m × (2^53-3) ≥ 3 × 2^k
    const k = 160n;
    const scaled = BigInt(GAMMA3 * 2 ** 104) << (k - 104n);
    expect(Number.isInteger(GAMMA3 * 2 ** 104)).toBe(true);
    expect(scaled * (2n ** 53n - 3n) >= 3n << k).toBe(true);
    // 広げすぎてもいない（1 つ下の倍精度数は真値を下回る）
    const below = BigInt(nextDown(GAMMA3) * 2 ** 104) << (k - 104n);
    expect(below * (2n ** 53n - 3n) < 3n << k).toBe(true);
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

  it("端点がほぼ始点に戻る折れ線: 理想比が区間に入り、E が足りる（多倍長で照合）", () => {
    // 端点間距離が小さいと、座標の誤差半径はほぼ半 ULP だけになり、区間の余裕は比の 1 ULP 程度しか
    // 残らない。観測座標そのものを真値として、理想比（多倍長）が区間 I に入ることを整数で照らす。
    // 上の種は、比の区間の分母や累積和の外向き丸めを外すと理想比が区間から外れる入力
    // （同じ作り方の種 3 万個から探して見つけたもの）。三角関数を使わず、四則だけで作る
    const closedWalk = (seed: number, n: number): Position[] => {
      let state = seed;
      const random = () => {
        state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
        return state / 2 ** 32;
      };
      const coordinate = () => (random() + random() * 2 ** -32) * 2 - 1;
      const nodes: Position[] = [];
      for (let i = 0; i < n; i++) nodes.push([coordinate(), coordinate()]);
      nodes.push([nodes[0][0] + 2 ** -30, nodes[0][1]]);
      return nodes;
    };
    for (const [seed, n] of CLOSED_WALK_SEEDS) {
      const nodes = closedWalk(seed, n);
      assertFaceContained(`closedWalk seed=${seed}`, nodes, idealOfObserved(nodes));
    }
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

  it("基準ベクトルが誤差の範囲で 0 と区別できないときは、整合と認めない", () => {
    // 誤差半径が折れ線の広がりより大きいと、基準ベクトルの区間が 0 を含み、どんな列でも
    // 等式の区間が 0 を含んでしまう。検査にならないので拒む
    const P: number[][] = [[0, 0], [1, 0], [2, 0]];
    const M: number[][] = [[0, 0], [0, 1], [5, 5]];
    const wide = P.map(() => [4, 4]);
    expect(similarityConsistent(P, M, wide, wide)).toBe(false);
    // 相似な列でも同じ（区別できないので、追加照合の根拠にしない）
    expect(similarityConsistent(P, P.map(([x, y]) => [2 * x, 2 * y]), wide, wide)).toBe(false);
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

  it("5 ULP のずれは誤差モデルの外（半 ULP の 10 倍）なので追加照合の対象にならない", () => {
    // 5U は座標 1 ULP の 5 倍で、座標の誤差を半 ULP 程度とする誤差モデルの外。新方式でも分離する。
    // 旧方式で中継点 3 個、許容幅をセグメント数に比例させる案（#125）では 2 個になる入力で、
    // 旧保存物の復元互換の題材になる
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

  it("255 対 1（256 区間の直線と直角の角）は内点数が違うので追加しない", () => {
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

  describe("Issue #109 の縮小例から作った負例（拒む理由と、出力が旧方式と同じこと）", () => {
    const fixture = JSON.parse(
      fs.readFileSync(`${__dirname}/fixtures/edge-nodes-dense-counterexample.json`, "utf-8"),
    ) as { a: number[][]; b: number[][]; expected: number };
    const paper = fixture.a as Position[];
    const geo = fixture.b as Position[];
    const legacy = (p: Position[], m: Position[]) => interpolateEdgeNodes(p, m, ULP_TOLERANCE_FACTOR);
    const sameAsLegacy = (p: Position[], m: Position[]) => {
      expect(interpolateEdgeNodes(p, m)).toEqual(legacy(p, m));
    };

    it("同数で比もほぼ同じだが、片方の面だけ折れ点が弦の反対側にある列は、相似の検査で拒む", () => {
      // 地理面の折れ点 1 個を、前後の折れ点を結ぶ弦で鏡映する。前後の区間長は変わらないので
      // 比は丸めの範囲でしか動かず、比の検査（区間の交わり・追加幅）は通る。形は相似でない
      const k = 6;
      const [p0, p1, p2] = [geo[k - 1], geo[k], geo[k + 1]];
      const dx = p2[0] - p0[0];
      const dy = p2[1] - p0[1];
      const t = ((p1[0] - p0[0]) * dx + (p1[1] - p0[1]) * dy) / (dx * dx + dy * dy);
      const foot = [p0[0] + t * dx, p0[1] + t * dy];
      const bent = geo.map((p, i): Position => (i === k ? [2 * foot[0] - p1[0], 2 * foot[1] - p1[1]] : p));
      const a = approveAdditionalPairs(paper, bent, edgeNodeMatchTolerance(paper, bent));
      expect(a).toMatchObject({ ok: false, reason: "notSimilar" });
      sameAsLegacy(paper, bent);
      expect(interpolateEdgeNodes(paper, bent).length).toBe(fixture.expected + 1);
    });

    // 両面の同じ区間に、区間長の t 倍だけ離れた折れ点を足す（対応はしている）
    const withCloseBend = (nodes: Position[], t: number): Position[] => {
      const p = nodes[5];
      const q = nodes[6];
      const extra: Position = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
      return [...nodes.slice(0, 6), extra, ...nodes.slice(6)];
    };

    it("隣の折れ点が誤差の幅より近い列は、分離の検査で拒む", () => {
      // 1e-9 では隣どうしの比の区間が重なる。2e-9 では重ならないが、間隔が許容幅と誤差の和に
      // 届かない（区間が重ならないだけでは足りないことを固定する）
      for (const t of [1e-9, 2e-9]) {
        const p = withCloseBend(paper, t);
        const m = withCloseBend(geo, t);
        const a = approveAdditionalPairs(p, m, edgeNodeMatchTolerance(p, m));
        expect(a).toMatchObject({ ok: false, reason: "separation" });
        sameAsLegacy(p, m);
      }
    });

    it("隣の折れ点が誤差の幅より十分に離れていれば、足した折れ点も含めて追加照合を通る", () => {
      const p = withCloseBend(paper, 1e-7);
      const m = withCloseBend(geo, 1e-7);
      expect(approveAdditionalPairs(p, m, edgeNodeMatchTolerance(p, m)).ok).toBe(true);
      const nodes = interpolateEdgeNodes(p, m);
      expect(nodes.length).toBe(fixture.expected + 1);
      nodes.forEach((node, i) => {
        expect(node[0]).toEqual(p[i + 1]);
        expect(node[1]).toEqual(m[i + 1]);
      });
    });

    it("同じ位置の折れ点が両面に重なっている列は、退化として追加しない", () => {
      const duplicated = (nodes: Position[]): Position[] => [...nodes.slice(0, 6), [...nodes[5]], ...nodes.slice(6)];
      const p = duplicated(paper);
      const m = duplicated(geo);
      const a = approveAdditionalPairs(p, m, edgeNodeMatchTolerance(p, m));
      expect(a).toMatchObject({ ok: false, reason: "degenerate" });
      sameAsLegacy(p, m);
    });

    it("比の差が上限 1e-9 を超える列は、区間が交わっていても追加しない", () => {
      // 座標が 2^24 付近で全長 1e-3 の短い辺。座標の丸めで比が 1e-6 ほど動くので、対応する折れ点の
      // 比の区間は交わるが、差は上限を超える。旧方式と同じく、両面の折れ点を別々の中継点にする
      const O = 2 ** 24;
      const len = 1e-3;
      const ts = [0, 0.25, 0.5, 0.75, 1];
      const c = Math.cos(0.7);
      const s = Math.sin(0.7);
      const p = ts.map((t): Position => [O + len * t, O]);
      const m = ts.map((t): Position => [O + 3 * len * (c * t), -O + 3 * len * (s * t)]);
      const tolerance = edgeNodeMatchTolerance(p, m);
      const a = approveAdditionalPairs(p, m, tolerance);
      expect(a).toMatchObject({ ok: false, reason: "cap" });
      // 区間は交わっている（拒んだ理由が「交わらない」ではない）ことと、差が上限を超えていること
      const bp = ratioBounds(p);
      const bm = ratioBounds(m);
      for (let i = 1; i <= 3; i++) {
        expect(bp.I[i][1]).toBeGreaterThanOrEqual(bm.I[i][0]);
        expect(bm.I[i][1]).toBeGreaterThanOrEqual(bp.I[i][0]);
        expect(Math.abs(bp.r[i] - bm.r[i])).toBeGreaterThan(1e-9);
      }
      sameAsLegacy(p, m);
      expect(interpolateEdgeNodes(p, m).length).toBe(6);
    });
  });

  it("内点が無い・片側だけ無いときは追加しない", () => {
    expect(approveAdditionalPairs([[0, 0], [1, 0]], [[0, 0], [2, 0]], 0).ok).toBe(false);
  });
});
