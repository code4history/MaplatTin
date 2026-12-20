import assert from "node:assert/strict";
import type { Position } from "geojson";
import {
  edgeNodeMatchTolerance,
  interpolateEdgeNodes as interpolate
} from "../src/edge-nodes.ts";

// Issue #109 の検証パッケージ（2026-11-28 受領）の生成と独立 oracle。
// 同梱の tests/edge-nodes-generated-cases.ts を、取り込み先に合わせて次の点だけ変える。
// - 実装の取り込み先（`../src/edge-nodes.ts`）
// - 全探索 oracle の許容幅を、実装の許容幅（`edgeNodeMatchTolerance`）から取る。
//   この群は「許容幅が与えられたとき、対応づけが最適か」を見るもので、許容幅の見積り
//   自体は similarity 群（生成時の対応を別に持つ）が確かめる。
// 合否にしないもの（同梱のまま取り込まない）: 量子化の境界の記録（quantizationSurvey）と、
// 両面の重複の正規化（duplicateInsertionProbe）。前者は仕様の境界の記録、後者はまだ
// 契約にしていない。

type P = number[];
type Case = { name: string; run: () => void };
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
 * 生成した入力の群。既定は Issue #109 の再現と同じ seed=20261128・count=2000
 * （このとき similarity 群で 11 件の割れが出ていた）。
 */
export function generatedCases(seed = 20261128, count = 200): Case[] {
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
  return cases;
}
