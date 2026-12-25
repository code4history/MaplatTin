import { describe, expect, it } from "vitest";
import { BitSet16, BitSet32, BitSet8 } from "@/edgebound/bitset";

function lcg(seed: number) {
  let s = seed >>> 0;
  return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
}

/** 1 つずつ調べる素朴な実装。 */
function naiveNext(members: ReadonlySet<number>, from: number, len: number): number {
  for (let i = from; i < len; i++) if (members.has(i)) return i;
  return -1;
}

describe.each([
  ["BitSet8", BitSet8],
  ["BitSet16", BitSet16],
  ["BitSet32", BitSet32],
])("%s#next", (_name, Make) => {
  it("空の集合は、どの位置からも -1 を返す", () => {
    const set = new Make(100);
    for (const from of [0, 1, 7, 8, 31, 32, 99, 100, 5000]) expect(set.next(from)).toBe(-1);
  });

  it("from 以上で最小の要素を返す（要素そのものを含む）。無ければ -1", () => {
    const set = new Make(200).add(0).add(31).add(32).add(63).add(199);
    expect(set.next(0)).toBe(0);
    expect(set.next(1)).toBe(31);
    expect(set.next(31)).toBe(31);
    expect(set.next(32)).toBe(32);
    expect(set.next(33)).toBe(63);
    expect(set.next(64)).toBe(199);
    expect(set.next(199)).toBe(199);
    expect(set.next(200)).toBe(-1);
  });

  it("上位のビット（セルの端）にある要素も返す", () => {
    for (const width of [8, 16, 32]) {
      const set = new Make(96).add(width - 1);
      expect(set.next(0)).toBe(width - 1);
      expect(set.next(width - 1)).toBe(width - 1);
      expect(set.next(width)).toBe(-1);
    }
  });

  it("乱数の集合で、素朴な走査と同じ位置を返す", () => {
    const random = lcg(43);
    for (let trial = 0; trial < 200; trial++) {
      const len = 1 + Math.floor(random() * 300);
      const set = new Make(len);
      const members = new Set<number>();
      // 疎な集合・密な集合の両方
      const density = random() < 0.5 ? 0.02 : 0.6;
      for (let i = 0; i < len; i++) {
        if (random() < density) {
          set.add(i);
          members.add(i);
        }
      }
      for (let from = 0; from <= len + 2; from++) {
        expect(set.next(from)).toBe(naiveNext(members, from, len));
      }
      // next を続けてたどると、forEach と同じ要素が、同じ順で出る
      const walked: number[] = [];
      for (let i = set.next(0); i !== -1; i = set.next(i + 1)) walked.push(i);
      const visited: number[] = [];
      set.forEach((i) => visited.push(i));
      expect(walked).toEqual(visited);
    }
  });
});
