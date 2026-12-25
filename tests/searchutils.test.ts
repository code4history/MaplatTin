import { describe, expect, it } from "vitest";
import type { Tri } from "@maplat/transform";
import { calcSearchKeys } from "../src/searchutils.ts";
import { mulberry32 } from "./update-tin-inputs.ts";

// calcSearchKeys は、三角形ごとに何度も呼ばれる。比較だけで鍵を作る今の実装が、配列を作って
// 既定の sort と join をしていた元の実装と、同じ鍵を同じ順で返すことを確かめる。

/** 元の実装（配列を作り、既定の sort で並べて "-" でつなぐ）。 */
function referenceKeys(vtx: (number | string)[]): string[] {
  return [
    [0, 1],
    [0, 2],
    [1, 2],
    [0, 1, 2],
  ]
    .map((set) =>
      set
        .map((i) => vtx[i])
        .sort()
        .join("-"),
    )
    .sort();
}

const triOf = (a: number | string, b: number | string, c: number | string) =>
  ({ properties: { a: { index: a }, b: { index: b }, c: { index: c } } }) as unknown as Tri;

describe("calcSearchKeys", () => {
  it("頂点の添字が数・補助頂点（b3）・必須エッジの中継点（e12）の組でも、元の実装と同じ鍵を返す", () => {
    const random = mulberry32(43);
    const pick = (): number | string => {
      const kind = random();
      // 桁数の違う数（"10" < "9" の文字列の比較になる）・同じ数の繰り返し・文字列の添字を混ぜる
      if (kind < 0.5) return Math.floor(random() * 120);
      if (kind < 0.75) return `e${Math.floor(random() * 30)}`;
      return `b${Math.floor(random() * 12)}`;
    };
    for (let trial = 0; trial < 3000; trial++) {
      const vtx = [pick(), pick(), pick()];
      expect(calcSearchKeys(triOf(vtx[0], vtx[1], vtx[2]))).toEqual(referenceKeys(vtx));
    }
  });

  it("頂点の並べ替えに依らず、同じ鍵を返す", () => {
    const keys = calcSearchKeys(triOf(9, 10, 100));
    // 文字列の比較では "10" < "100" < "9"
    expect(keys).toEqual(["10-100", "10-100-9", "10-9", "100-9"]);
    for (const [a, b, c] of [[10, 9, 100], [100, 10, 9], [9, 100, 10], [100, 9, 10], [10, 100, 9]]) {
      expect(calcSearchKeys(triOf(a, b, c))).toEqual(keys);
    }
  });
});
