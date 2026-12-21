import assert from "node:assert/strict";
import type { Position } from "geojson";
import {
  edgeNodeMatchTolerance,
  interpolateEdgeNodes as interpolate,
  ULP_TOLERANCE_FACTOR
} from "../src/edge-nodes.ts";
import { ratioBounds } from "../src/edge-node-bounds.ts";

// Issue #109 の生成型の試験（固定シードの回帰試験）と、拡張群・モデル外群。
//
// - 元の群（全探索・相似・厳密変換）は Issue #109 の再現手順（seed=20261128・2000 件）の
//   乱数の消費順を保つ。既定では各群の先頭 `DEFAULT_CASES` 件だけを回し、`EDGE_CASES` で
//   元の `EDGE_CASES=2000` まで増やせる。縮小例と固定反例（tests/edge-nodes-dense-counterexample
//   .test.ts・tests/edge-nodes.test.ts）で Issue の失敗 11 件相当の検査を既定でも行う。
// - 全探索群の oracle は「許容幅が与えられたとき、対応づけが最大基数・最小コストか」を見る
//   （許容幅の見積り自体は相似群と拡張群が、生成時の対応と独立な規則で確かめる）。
// - 拡張群は各組の期待（直る・上限超・退化・曖昧）を、実装を呼ぶ前に試験側の独立した規則で
//   先に決める。製品の許容幅関数を正解に使わない。旧方式との比較は、第 3 引数を明示した
//   呼び出し（追加照合をしない）の出力と行う。
// - モデル外群（座標の誤差が半 ULP 程度という誤差モデルの外）は「例外なし・有限・旧方式より
//   悪くならない」まで。

type P = number[];
type Case = { name: string; run: () => void };

/** 既定で回す件数（全体が大きく遅くならないため）。 */
export const DEFAULT_CASES = 200;
/** 元の再現手順の件数。乱数の消費順を保つため、生成は常にこの件数で行う。 */
const STREAM = 2000;
const E = Number.EPSILON;

function rng(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
}

function similarity(p: P, s: number, theta: number, tx: number, ty: number): P {
  const c = Math.cos(theta);
  const d = Math.sin(theta);
  return [tx + s * (c * p[0]! - d * p[1]!), ty + s * (d * p[0]! + c * p[1]!)];
}

/** 旧方式（許容幅 1 つ）の出力。第 3 引数を明示した呼び出しは、追加照合をしない。 */
function legacy(a: P[], b: P[]) {
  return interpolate(a as Position[], b as Position[], ULP_TOLERANCE_FACTOR);
}

function basic(a: P[], b: P[]) {
  const before = JSON.stringify([a, b]);
  const out = interpolate(a as Position[], b as Position[]);
  assert.equal(JSON.stringify([a, b]), before, "input mutated");
  assert.ok(out.length <= a.length + b.length - 4);
  out.forEach((n, i) => {
    assert.ok([...n[0], ...n[1], n[2]].every(Number.isFinite), "nonfinite");
    assert.ok(n[2] >= 0 && n[2] <= 1);
    if (i) assert.ok(out[i - 1]![2]! <= n[2], "ratio order");
  });
  return out;
}

function context(name: string, a: P[], b: P[], f: () => void) {
  try {
    f();
  } catch (e) {
    throw new Error(JSON.stringify({ name, a, b }) + "\n" + String(e), {
      cause: e
    });
  }
}

// DP の実装を写さない: 単調な対応を全列挙する（6x6 以下）。
// x 座標は EPS の整数倍で厳密、全長はちょうど 1。
function optimum(a: number[], b: number[], threshold: number) {
  let bestCount = -1;
  let bestCost = Infinity;
  function visit(i: number, j: number, count: number, cost: number) {
    if (count > bestCount || (count === bestCount && cost < bestCost)) {
      bestCount = count;
      bestCost = cost;
    }
    for (let x = i; x < a.length; x++) {
      for (let y = j; y < b.length; y++) {
        const d = Math.abs(a[x]! - b[y]!);
        if (d <= threshold) visit(x + 1, y + 1, count + 1, cost + d);
      }
    }
  }
  visit(0, 0, 0, 0);
  return [bestCount, bestCost];
}

function checkMatching(a: P[], b: P[]) {
  const out = basic(a, b);
  // 出典の参照で、選んだ対と補間した点を分ける
  const pairs = out
    .map((n) => [a.indexOf(n[0]), b.indexOf(n[1])])
    .filter(([i, j]) => i > 0 && j > 0);
  for (let k = 1; k < pairs.length; k++) {
    assert.ok(
      pairs[k - 1]![0]! < pairs[k]![0]! && pairs[k - 1]![1]! < pairs[k]![1]!,
      "crossing matches"
    );
  }
  const ticks = (ps: P[]) => ps.slice(1, -1).map((p) => p[0]! / E);
  const threshold = edgeNodeMatchTolerance(a as Position[], b as Position[]) / E;
  const expected = optimum(ticks(a), ticks(b), threshold);
  const cost = pairs.reduce(
    (sum, [i, j]) => sum + Math.abs(a[i]![0]! / E - b[j]![0]! / E),
    0
  );
  assert.deepEqual(
    [pairs.length, cost],
    expected,
    "maximum cardinality / minimum cost"
  );
  // 補間点を含む出力の経路全体が、両面で前に進むこと
  for (let k = 1; k < out.length; k++) {
    for (const side of [0, 1] as const) {
      assert.ok(
        out[k - 1]![side][0]! <= out[k]![side][0]!,
        "output path reverses"
      );
    }
  }
}

/**
 * 生成した入力の群。乱数の消費順は Issue #109 の再現と同じ seed=20261128・2000 件の並びを保ち、
 * 実行する件数だけを `runCount` で絞る（既定 {@link DEFAULT_CASES}。`EDGE_CASES` で変える）。
 * similarity 群で 11 件の割れが出ていた件（300 など）は、`EDGE_CASES=2000` で再現する。
 */
export function generatedCases(seed = 20261128, runCount = DEFAULT_CASES): Case[] {
  const count = STREAM;
  const random = rng(seed);
  const cases: Case[] = [];
  // 全探索と比べる群: x 座標は EPS の整数倍で厳密
  for (let c = 0; c < count; c++) {
    const ticks = () =>
      Array.from(
        new Set(
          Array.from({ length: 1 + Math.floor(random() * 6) }, () =>
            Math.floor(random() * 1800) - 900
          )
        )
      ).sort((x, y) => x - y);
    const make = (xs: number[]): P[] => [
      [0, 0],
      ...xs.map((x) => [0.5 + x * E, 0]),
      [1, 0]
    ];
    const a = make(ticks());
    const b = make(ticks());
    const name = `DP seed=${seed} case=${c}`;
    cases.push({
      name,
      run: () =>
        context(name, a, b, () => {
          checkMatching(a, b);
          checkMatching(b, a); // 目的が入れ替わる（同一性の決まりは入れ替わらない）
          checkMatching(
            [...a].reverse().map((p) => [1 - p[0]!, 0]),
            [...b].reverse().map((p) => [1 - p[0]!, 0])
          );
        })
    });
  }
  // 生成時に対応が既知の群（相似変換）。許容幅とは独立に、対応を保存するかを見る。
  // 単調な x の折れ線。重なる折れ点なし。折れ点どうしは十分に離れている。
  const strictLimit = Number(process.env.EDGE_STRICT_CASES ?? 20);
  for (let c = 0; c < count; c++) {
    const n =
      c % 100 === 0
        ? ([121, 122, 123, 256] as const)[Math.floor(c / 100) % 4]!
        : 2 + Math.floor(random() * 20);
    const base: P[] = Array.from(
      { length: n + 2 },
      (_, i) => [i / (n + 1), random() * 0.12]
    );
    const len = [0.5, 3, 20, 1000][c % 4]!;
    const a = base.map((p) => similarity(p, len, 0, 8000, 8000));
    const angle = random() * 2 * Math.PI;
    const scale = [0.25, 50, 100, 150, 1024][c % 5]!;
    const origin = [0, 2 ** 24 - 1, 2 ** 24, -(2 ** 24), 1.5e7][c % 5]!;
    const b = base.map((p) =>
      similarity(p, len * scale, angle, origin, -origin)
    );
    const name = `similarity seed=${seed} case=${c} len=${len} scale=${scale} angle=${angle}`;
    cases.push({
      name,
      run: () =>
        context(name, a, b, () => {
          for (const [aa, bb] of [
            [a, b],
            [b, a],
            [[...a].reverse(), [...b].reverse()]
          ] as [P[], P[]][]) {
            const out = basic(aa, bb);
            assert.equal(out.length, n, "split or lost intended bend");
            out.forEach((v, i) => {
              assert.deepEqual(v[0], aa[i + 1]);
              assert.deepEqual(v[1], bb[i + 1]);
            });
          }
        })
    });
    // 厳密照合: 相似群の先頭 strictLimit 件を、理想比の包含まで確かめる
    if (c < strictLimit) {
      cases.push(strictOfSimilarity(name, a, b, base, len, scale, angle, origin));
    }
  }
  // 両面の折れ点が別々の群: 誤差の出ない変換で、単調な和の oracle と一致する
  for (const shift of [0, 2 ** 24, -(2 ** 24)]) {
    for (const scale of [2 ** -8, 1, 2 ** 8]) {
      for (const quarter of [0, 1, 2, 3]) {
        const rotate = (p: P): P =>
          quarter === 0
            ? p
            : quarter === 1
              ? [-p[1]!, p[0]!]
              : quarter === 2
                ? [-p[0]!, -p[1]!]
                : [p[1]!, -p[0]!];
        const t = (x: number): P => {
          const p = rotate([scale * x, 0]);
          return [shift + p[0]! || 0, -shift + p[1]! || 0];
        };
        const ax = [0, 1 / 8, 1 / 2, 1];
        const bx = [0, 1 / 4, 3 / 4, 1];
        const union = [1 / 8, 1 / 4, 1 / 2, 3 / 4];
        const a = ax.map(t);
        const b = bx.map(t);
        const name = `exact union shift=${shift} scale=${scale} quarter=${quarter}`;
        cases.push({
          name,
          run: () =>
            context(name, a, b, () => {
              const out = basic(a, b);
              assert.equal(out.length, union.length);
              out.forEach((v, i) => {
                assert.deepEqual(v[0], t(union[i]!));
                assert.deepEqual(v[1], t(union[i]!));
                assert.equal(v[2], union[i]);
              });
              const reverse = basic([...a].reverse(), [...b].reverse());
              reverse.forEach((v, i) => {
                const j = out.length - 1 - i;
                assert.deepEqual(v.slice(0, 2), out[j]!.slice(0, 2));
                assert.equal(v[2], 1 - out[j]![2]);
              });
            })
        });
      }
    }
  }
  // 既定では各乱数群の先頭 runCount 件だけを回す（乱数の消費順は上の生成で保たれている）
  const executed = [
    ...cases.slice(0, Math.min(runCount, count)),
    ...cases.slice(count, count + Math.min(runCount, count)),
    ...cases.slice(count * 2),
  ];
  return [...executed, ...strictFixed(), ...extendedCases(random), ...outOfModelCases()];
}

// ---- 厳密照合（理想比を二進有理数で照合する群）----
// 入力 double を二進有理数に戻し、変換係数も格納値のまま、各演算を逐次丸めずに理想座標を作る。
// 理想比の包含を直接確かめる。製品の許容幅関数は正解に使わない（包含の検査対象としてだけ区間を呼ぶ）。
// 比べるのは固定小数点の整数どうしで、倍精度へ戻して比べない（戻すと半 ULP の違反を見落とす）。
// 既定は相似群の先頭 20 件に絞り、EDGE_STRICT_CASES で広げる（固定反例は下の strictFixed、
// 補助計算の丸めだけが効く入力は tests/edge-node-bounds.test.ts で常に照合する）。

const f64buf = new Float64Array(1);
const u64buf = new BigUint64Array(f64buf.buffer);

/** double を二進有理数 {m × 2^e} に。 */
function dyadic(x: number): { m: bigint; e: number } {
  if (x === 0) return { m: 0n, e: 0 };
  f64buf[0] = x;
  const bits = u64buf[0]!;
  const sign = bits >> 63n ? -1n : 1n;
  const ef = Number((bits >> 52n) & 0x7ffn);
  const frac = bits & ((1n << 52n) - 1n);
  return ef === 0 ? { m: sign * frac, e: -1074 } : { m: sign * (frac | (1n << 52n)), e: ef - 1075 };
}
const dmul = (a: { m: bigint; e: number }, b: { m: bigint; e: number }) => ({ m: a.m * b.m, e: a.e + b.e });
function dadd(a: { m: bigint; e: number }, b: { m: bigint; e: number }) {
  const e = Math.min(a.e, b.e);
  return { m: (a.m << BigInt(a.e - e)) + (b.m << BigInt(b.e - e)), e };
}
const dneg = (a: { m: bigint; e: number }) => ({ m: -a.m, e: a.e });
const dsub = (a: { m: bigint; e: number }, b: { m: bigint; e: number }) => dadd(a, dneg(b));
const FX = 400;
function isqrt(n: bigint): bigint {
  if (n < 2n) return n;
  let x = 1n << BigInt((n.toString(2).length + 1) >> 1);
  for (;;) {
    const y = (x + n / x) >> 1n;
    if (y >= x) return x;
    x = y;
  }
}

/** 厳密な座標列（二進有理数）から、理想の比を固定小数点（FX ビット）で下端・上端つきに。 */
function idealRatioBounds(pts: { m: bigint; e: number }[][]): [bigint, bigint][] {
  const lo = [0n], hi = [0n];
  for (let i = 1; i < pts.length; i++) {
    const dx = dsub(pts[i]![0]!, pts[i - 1]![0]!);
    const dyv = dsub(pts[i]![1]!, pts[i - 1]![1]!);
    const sq = dadd(dmul(dx, dx), dmul(dyv, dyv));
    const sh = sq.e + 2 * FX;
    if (sh < 0) throw new Error("idealRatioBounds: 精度不足");
    const scaled = sq.m << BigInt(sh);
    const r = isqrt(scaled);
    lo.push(lo[i - 1]! + r);
    hi.push(hi[i - 1]! + (r * r < scaled ? r + 1n : r));
  }
  // 比 A/(A+B) は A に単調増加・B に単調減少。下端は切り捨て、上端は切り上げる
  const n = pts.length - 1;
  return pts.map((_, i) => {
    const aLo = lo[i]!, aHi = hi[i]!;
    const bLo = lo[n]! - lo[i]!, bHi = hi[n]! - hi[i]!;
    return [(aLo << BigInt(FX)) / (aLo + bHi || 1n), (aHi << BigInt(FX)) / (aHi + bLo || 1n) + 1n] as [bigint, bigint];
  });
}

/** double を FX ビットの固定小数点へ、丸めずに写す（写せないほど小さい値は例外）。 */
export function toFixed(x: number): bigint {
  return dyadicToFixed(dyadic(x));
}

const absBig = (x: bigint): bigint => (x < 0n ? -x : x);

/** 二進有理数を FX ビットの固定小数点へ、丸めずに写す。 */
function dyadicToFixed(d: { m: bigint; e: number }): bigint {
  const shift = d.e + FX;
  if (shift >= 0) return d.m << BigInt(shift);
  if (d.m & ((1n << BigInt(-shift)) - 1n)) throw new Error("dyadicToFixed: 精度不足");
  return d.m >> BigInt(-shift);
}

/**
 * 1 つの面で、理想比が実装の区間 I に入り、実測比から理想比までの距離が E 以下であること。
 * 実装の区間は検査対象で、正解は多倍長の `ideal`（下端・上端）。
 */
export function assertFaceContained(
  label: string,
  nodes: P[],
  ideal: [bigint, bigint][],
): ReturnType<typeof ratioBounds> {
  const bounds = ratioBounds(nodes as unknown as Parameters<typeof ratioBounds>[0]);
  assert.ok(bounds.ok, `${label}: 区間が作れない`);
  for (let i = 1; i < nodes.length - 1; i++) {
    const [idealLo, idealHi] = ideal[i]!;
    assert.ok(toFixed(bounds.I[i]![0]!) <= idealLo, `${label} ${i}: I の下端が理想比より上`);
    assert.ok(toFixed(bounds.I[i]![1]!) >= idealHi, `${label} ${i}: I の上端が理想比より下`);
    const r = toFixed(bounds.r[i]!);
    const far = absBig(r - idealLo) > absBig(r - idealHi) ? absBig(r - idealLo) : absBig(r - idealHi);
    assert.ok(far <= toFixed(bounds.E[i]!), `${label} ${i}: 実測比から理想比までの距離が E を超える`);
  }
  return bounds;
}

/** 観測座標そのものを真値とみなしたときの理想比（下端・上端）。 */
export function idealOfObserved(nodes: P[]): [bigint, bigint][] {
  return idealRatioBounds(nodes.map((p) => [dyadic(p[0]!), dyadic(p[1]!)]));
}

/** 生成器と同じ式の、丸めなしの厳密な座標（係数は格納値のまま）。 */
function idealSimilarity(x: number, y: number, s: number, c: number, d: number, tx: number, ty: number) {
  const [X, Y, S, Cc, D, TX, TY] = [x, y, s, c, d, tx, ty].map(dyadic);
  return [
    dadd(TX, dmul(S, dsub(dmul(Cc, X), dmul(D, Y)))),
    dadd(TY, dmul(S, dadd(dmul(D, X), dmul(Cc, Y)))),
  ];
}

/** 理想比が実装の区間 I に入ることを確かめる（実装の区間は検査対象。正解は idealRatioBounds）。 */
function assertIdealContained(a: P[], b: P[], idealA: ReturnType<typeof idealRatioBounds>, idealB: ReturnType<typeof idealRatioBounds>) {
  const ra = assertFaceContained("paper", a, idealA);
  const rb = assertFaceContained("geo", b, idealB);
  for (let i = 1; i < a.length - 1; i++) {
    // 実測の比の差が、両面の上界の和以下（両面の理想比が同じときに、対応が保たれる範囲）
    const diff = absBig(toFixed(ra.r[i]!) - toFixed(rb.r[i]!));
    assert.ok(diff <= toFixed(ra.E[i]!) + toFixed(rb.E[i]!), "observed diff above bounds");
  }
}

/** 相似群の 1 件を、厳密照合の題材にする。 */
function strictOfSimilarity(
  name: string,
  a: P[],
  b: P[],
  base: P[],
  len: number,
  scale: number,
  angle: number,
  origin: number,
): Case {
  return {
    name: `strict ${name}`,
    run: () => {
      const c = Math.cos(angle);
      const d = Math.sin(angle);
      const idealA = base.map((p) => idealSimilarity(p[0]!, p[1]!, len, 1, 0, 8000, 8000));
      const idealB = base.map((p) =>
        idealSimilarity(p[0]!, p[1]!, scale * len, c, d, origin, -origin),
      );
      // 観測座標と理想座標の差が、各成分の誤差半径に収まる（座標箱の包含）
      for (const [label, nodes, ideal] of [["paper", a, idealA], ["geo", b, idealB]] as const) {
        const { e } = ratioBounds(nodes as unknown as Parameters<typeof ratioBounds>[0]);
        nodes.forEach((p, k) => {
          for (const h of [0, 1] as const) {
            const error = absBig(toFixed(p[h]!) - dyadicToFixed(ideal[k]![h]!));
            assert.ok(error <= toFixed(e[k]![h]!), `${label} ${k}/${h}: 座標の誤差が誤差半径を超える`);
          }
        });
      }
      assertIdealContained(a, b, idealRatioBounds(idealA), idealRatioBounds(idealB));
    },
  };
}

/** 固定反例と拡張群の代表（長辺・短辺・大原点・上限超・曖昧）の厳密照合。 */
function strictFixed(): Case[] {
  return [
    {
      name: "strict fixed 5ulp",
      run: () => {
        // 直線の列。理想比は 1/4・1/2（全長 4096）。2 個目の内点は 5 ULP ずれていて、
        // 両面の理想比が違う（モデル外の題材）。理想比の包含だけを確かめ、
        // 「実測差が両面の上界の和以下」は、両面の理想比が同じときにしか成り立たないので課さない
        const O = 2 ** 24;
        const a: P[] = [[0, 0], [1024, 0], [2048, 0], [4096, 0]];
        const b: P[] = [[O, 0], [O + 1024, 0], [O + 2048 + 5 * 2 ** -28, 0], [O + 4096, 0]];
        assertFaceContained("paper", a, idealOfObserved(a));
        assertFaceContained("geo", b, idealOfObserved(b));
      },
    },
    {
      name: "strict fixed 3-4-5",
      run: () => {
        // 3:4:5 の区間 2 つ。全長は 10、理想比は 1/2
        const a: P[] = [[0, 0], [3, 4], [6, 8]];
        const b: P[] = [[0, 0], [30, 40], [60, 80]];
        assertIdealContained(a, b, idealOfObserved(a), idealOfObserved(b));
      },
    },
  ];
}

// ---- 拡張群（全長・倍率・原点・区間数・形状の分母）----
// 折れ線の全長・倍率・原点・区間数・形状を振る。期待（直る・上限超・退化・曖昧）は、
// 実装を呼ぶ前に、観測座標からの単純な算術と旧方式の公式（試験側で再計算）だけで決める。

const ULP_CAP = 1e-9;

/** 旧方式の許容幅（256 EPS + 量子化の項、上限 1e-9）を、製品を呼ばずに試験側で再計算する。 */
function legacyWidth(a: P[], b: P[]): number {
  const q = (nodes: P[]): number => {
    let max = 0;
    for (const p of nodes) max = Math.max(max, Math.abs(p[0]!), Math.abs(p[1]!));
    const view = new DataView(new ArrayBuffer(8));
    view.setFloat64(0, max);
    const exponentField = (view.getUint32(0) >>> 20) & 0x7ff;
    const gap = Math.pow(2, Math.max(exponentField, 1) - 1023 - 52);
    let length = 0;
    for (let i = 1; i < nodes.length; i++) {
      length += Math.sqrt(
        Math.pow(nodes[i]![0]! - nodes[i - 1]![0]!, 2) + Math.pow(nodes[i]![1]! - nodes[i - 1]![1]!, 2),
      );
    }
    return length > 0 ? gap / length : 0;
  };
  return Math.min(ULP_CAP, 256 * E + 4 * (q(a) + q(b)));
}

/** 観測した比（累積長の比）。実装と同じ順の単純な算術。 */
function observedRatios(nodes: P[]): number[] {
  const accum = [0];
  for (let k = 1; k < nodes.length; k++) {
    accum.push(
      accum[k - 1] +
        Math.sqrt(
          Math.pow(nodes[k]![0]! - nodes[k - 1]![0]!, 2) + Math.pow(nodes[k]![1]! - nodes[k - 1]![1]!, 2),
        ),
    );
  }
  return accum.map((x) => x / accum[accum.length - 1]!);
}

type Expectation = "trivial" | "fix" | "cap" | "degenerate" | "ambiguous";

/** 拡張群で、どの期待が何件実行されたか（分母の検査に使う）。 */
const tally: Record<Expectation, number> = { trivial: 0, fix: 0, cap: 0, degenerate: 0, ambiguous: 0 };

/** 実装を呼ぶ前に、この入力の期待を決める独立した規則。 */
function expectationOf(a: P[], b: P[]): Expectation {
  const ra = observedRatios(a);
  const rb = observedRatios(b);
  const n = a.length - 2;
  for (const [nodes, r] of [[a, ra], [b, rb]] as [P[], number[]][]) {
    for (let k = 1; k < nodes.length; k++) {
      if (nodes[k]![0] === nodes[k - 1]![0] && nodes[k]![1] === nodes[k - 1]![1]) return "degenerate";
    }
    for (let i = 1; i < r.length; i++) if (!(r[i]! > r[i - 1]!)) return "degenerate";
  }
  const width = legacyWidth(a, b);
  let maxDiff = 0;
  for (let i = 1; i <= n; i++) maxDiff = Math.max(maxDiff, Math.abs(ra[i]! - rb[i]!));
  if (maxDiff > ULP_CAP) return "cap";
  if (maxDiff <= width) return "trivial";
  let gap = Infinity;
  for (let i = 1; i <= n; i++) {
    gap = Math.min(gap, ra[i]! - ra[i - 1]!, rb[i]! - rb[i - 1]!);
  }
  if (!(gap > 2 * maxDiff + width)) return "ambiguous";
  return "fix";
}

interface ExtendedParams {
  n: number;
  shape: "uniform" | "alternate" | "geometric" | "zigzag" | "shortFirst" | "shortLast";
  length: number;
  scale: number;
  paperOrigin: number;
  geoOrigin: number;
  angle: number;
  mirror: boolean;
}

/** 基準の折れ線。全長を目標長に正規化してから掛ける。 */
function basePolyline(n: number, shape: ExtendedParams["shape"], random: () => number): P[] {
  const pts: P[] = [];
  if (shape === "uniform") {
    for (let k = 0; k <= n; k++) pts.push([k / n, 0]);
  } else if (shape === "alternate") {
    let x = 0;
    const lens: number[] = [];
    for (let k = 0; k < n; k++) lens.push(k % 2 ? 0.02 : 1);
    const total = lens.reduce((s, v) => s + v, 0);
    pts.push([0, 0]);
    for (let k = 0; k < n; k++) {
      x += lens[k]! / total;
      pts.push([x, k % 2 ? 0.02 : 0]);
    }
  } else if (shape === "geometric") {
    const lens: number[] = [];
    for (let k = 0; k < n; k++) lens.push(2 ** k);
    const total = lens.reduce((s, v) => s + v, 0);
    let x = 0;
    pts.push([0, 0]);
    for (let k = 0; k < n; k++) {
      x += lens[k]! / total;
      pts.push([x, 0]);
    }
  } else if (shape === "zigzag") {
    for (let k = 0; k <= n; k++) pts.push([k / n, (k % 2) * 0.04 + random() * 0.01]);
  } else if (shape === "shortFirst") {
    const short = 1 / (256 * n);
    pts.push([0, 0]);
    for (let k = 1; k <= n; k++) pts.push([Math.min(1, k * short + (k === n ? 1 - n * short : 0)), 0]);
  } else {
    const short = 1 / (256 * n);
    pts.push([0, 0]);
    pts.push([1 - (n - 1) * short, 0]);
    for (let k = 2; k <= n; k++) pts.push([1 - (n - k) * short, 0]);
  }
  return pts;
}

function extendedCase(p: ExtendedParams, random: () => number): Case {
  const name = `extended n=${p.n} ${p.shape} len=${p.length} scale=${p.scale} po=${p.paperOrigin} go=${p.geoOrigin} angle=${p.angle.toFixed(2)}${p.mirror ? " mirror" : ""}`;
  return {
    name,
    run: () => {
      const base = basePolyline(p.n, p.shape, random);
      let total = 0;
      for (let k = 1; k < base.length; k++) {
        total += Math.hypot(base[k]![0]! - base[k - 1]![0]!, base[k]![1]! - base[k - 1]![1]!);
      }
      const unit = p.length / total;
      const c = Math.cos(p.angle);
      const d = Math.sin(p.angle) * (p.mirror ? -1 : 1);
      const place = (s: number, origin: number, flip: number): P[] =>
        base.map((q): P => {
          const x = q[0]! * unit;
          const y = q[1]! * unit;
          return [origin + s * (c * x - d * y), flip * (origin + s * (d * x + c * y))];
        });
      const a = place(1, p.paperOrigin, 1);
      const b = place(p.scale, p.geoOrigin, p.mirror ? -1 : 1);
      const expected = expectationOf(a, b);
      tally[expected]++;
      const old = legacy(a, b);
      const out = basic(a, b);
      context(name, a, b, () => {
        if (expected === "fix") {
          assert.equal(out.length, p.n - 1, `expected fix (${expected})`);
          out.forEach((v, i) => {
            assert.deepEqual(v[0], a[i + 1]);
            assert.deepEqual(v[1], b[i + 1]);
          });
        } else {
          assert.equal(out.length, old.length, `expected old-like (${expected})`);
          assert.deepEqual(out.map((v) => v[2]), old.map((v) => v[2]), `expected old-like ratios (${expected})`);
        }
      });
    },
  };
}

function extendedCases(random: () => number): Case[] {
  const cases: Case[] = [];
  const lengths = [0.5, 2, 5, 30, 1000, 4096, 1e7];
  const scales = [2 ** -8, 0.25, 1, 50, 100, 150, 1024];
  const geoOrigins = [0, 1.5e7, 2 ** 24 - 1, 2 ** 24, -(2 ** 24), -(2 ** 24 - 1)];
  const paperOrigins = [0, 8000, 2 ** 24, -(2 ** 24)];
  const full = process.env.EDGE_EXTENDED_CASES === "1";
  const denseLengths = full ? lengths : [2, 4096];
  const denseScales = full ? scales : [1, 150];
  const denseShapes: ExtendedParams["shape"][] = full ? ["uniform", "zigzag", "alternate", "geometric"] : ["uniform", "zigzag"];
  let i = 0;
  for (const length of denseLengths) {
    for (const scale of denseScales) {
      for (const geoOrigin of [0, 2 ** 24]) {
        for (const paperOrigin of full ? paperOrigins : [0, 2 ** 24]) {
          for (const shape of denseShapes) {
            const angle = full ? (i * 2 * Math.PI) / 7 : 0.7;
            cases.push(
              extendedCase(
                {
                  n: 256,
                  shape,
                  length,
                  scale,
                  paperOrigin,
                  geoOrigin,
                  angle,
                  mirror: full ? i % 2 === 1 : false,
                },
                random,
              ),
            );
            i++;
          }
        }
      }
    }
  }
  for (const n of [2, 3, 14, 122, 123, 124, 257, 501]) {
    for (const length of full ? lengths : [5]) {
      for (const scale of full ? scales : [1]) {
        for (const geoOrigin of full ? geoOrigins : [0]) {
          for (const paperOrigin of full ? paperOrigins : [8000]) {
            for (const shape of full ? (["uniform", "zigzag", "shortFirst", "shortLast"] as const) : (["uniform"] as const)) {
              cases.push(
                extendedCase(
                  { n, shape, length, scale, paperOrigin, geoOrigin, angle: 0.3, mirror: false },
                  random,
                ),
              );
            }
          }
        }
      }
    }
  }
  // 分母の検査: 上の各件が走った後に、どの期待が実際に実行されたかを確かめる
  // （既定の代表でも、旧幅に収まる・追加照合で直る・上限超の 3 種が必ず走る。全件では退化も走る）
  cases.push({
    name: "extended: 期待ごとの実行件数（直る・上限超・旧幅内がそれぞれ走った）",
    run: () => {
      assert.ok(tally.fix > 0, `fix が 1 件も走っていない: ${JSON.stringify(tally)}`);
      assert.ok(tally.cap > 0, `cap が 1 件も走っていない: ${JSON.stringify(tally)}`);
      assert.ok(tally.trivial > 0, `trivial が 1 件も走っていない: ${JSON.stringify(tally)}`);
      if (full) assert.ok(tally.degenerate > 0, `degenerate が 1 件も走っていない: ${JSON.stringify(tally)}`);
    },
  });
  return cases;
}

// ---- モデル外群 ----
// 半 ULP 程度の誤差モデルの外（多段の外部変換・未知の測量誤差を見立てた摂動）を入れる。
// 合格条件は「例外なし・有限・旧方式より悪くならない」まで。
function outOfModelCases(): Case[] {
  const cases: Case[] = [];
  for (const k of [4, 16, 64]) {
    for (const n of [3, 14, 124]) {
      cases.push({
        name: `out-of-model n=${n} perturb=${k} ulp`,
        run: () => {
          const base: P[] = Array.from({ length: n + 2 }, (_, i) => [i / (n + 1), (i % 2) * 0.04]);
          const ulpUnit = Math.pow(2, 12 - 52);
          const a = base.map((p): P => [8000 + p[0]!, 8000 + p[1]!]);
          const b = base.map((p, i): P => [
            8000 + 0.3 * p[0]! + (i === 1 ? k * ulpUnit : 0),
            8000 + 0.3 * p[1]! + (i === 1 ? k * ulpUnit : 0),
          ]);
          const old = legacy(a, b);
          const out = basic(a, b);
          assert.ok(out.length <= old.length, "worse than legacy");
        },
      });
    }
  }
  return cases;
}
