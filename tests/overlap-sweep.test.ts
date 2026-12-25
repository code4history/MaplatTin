import { describe, expect, it } from "vitest";
import { forEachOverlapCandidate, type SweepItem } from "../src/overlap-sweep.ts";
import { mulberry32 } from "./update-tin-inputs.ts";

// 重なりを調べる組を、左端の順に走査して渡す。関わる三角形（relevant）が片方にも無い組を飛ばす近道が、
// 全部の組をたどって飛ばす素朴な走査と、同じ組を同じ順で渡すことを確かめる。

/** 全部の組をたどり、関わらない組を 1 組ずつ飛ばす素朴な走査（近道の前の実装）。 */
function naivePairs(items: readonly SweepItem[], relevant: (t: number) => boolean): [number, number][] {
  const pairs: [number, number][] = [];
  const order = items.map((_, t) => t).sort((s, t) => items[s].minx - items[t].minx);
  for (let i = 0; i < order.length; i++) {
    const a = items[order[i]];
    if (a.sign === 0) continue;
    for (let j = i + 1; j < order.length; j++) {
      const b = items[order[j]];
      if (b.minx >= a.maxx) break;
      if (b.sign === 0 || b.miny >= a.maxy || a.miny >= b.maxy) continue;
      if (!relevant(order[i]) && !relevant(order[j])) continue;
      pairs.push([order[i], order[j]]);
    }
  }
  return pairs;
}

function sweptPairs(items: readonly SweepItem[], relevant: (t: number) => boolean): [number, number][] {
  const pairs: [number, number][] = [];
  forEachOverlapCandidate(items, relevant, (s, t) => pairs.push([s, t]));
  return pairs;
}

describe("forEachOverlapCandidate", () => {
  it("乱数の外接矩形で、素朴な走査と同じ組を同じ順で渡す", () => {
    const random = mulberry32(43);
    let total = 0;
    for (let trial = 0; trial < 300; trial++) {
      const count = Math.floor(random() * 60);
      const items: SweepItem[] = Array.from({ length: count }, () => {
        // 整数の格子にして、辺が接するだけの組（minx が maxx に等しい）・同じ左端の組を、よく出す
        const minx = Math.floor(random() * 20);
        const miny = Math.floor(random() * 20);
        return {
          sign: random() < 0.15 ? 0 : random() < 0.5 ? 1 : -1,
          minx,
          maxx: minx + 1 + Math.floor(random() * 6),
          miny,
          maxy: miny + 1 + Math.floor(random() * 6),
        };
      });
      const density = [0, 0.1, 0.5, 1][trial % 4];
      const flags = items.map(() => random() < density);
      const relevant = (t: number) => flags[t];
      const expected = naivePairs(items, relevant);
      expect(sweptPairs(items, relevant)).toEqual(expected);
      total += expected.length;
    }
    // 組が出ている（比べが空振りしていない）
    expect(total).toBeGreaterThan(1000);
  });

  it("関わる三角形が無ければ、組を渡さない", () => {
    const items: SweepItem[] = [
      { sign: 1, minx: 0, maxx: 5, miny: 0, maxy: 5 },
      { sign: 1, minx: 1, maxx: 6, miny: 1, maxy: 6 },
    ];
    expect(sweptPairs(items, () => false)).toEqual([]);
    expect(sweptPairs(items, () => true)).toEqual([[0, 1]]);
    expect(sweptPairs(items, (t) => t === 1)).toEqual([[0, 1]]);
  });
});
