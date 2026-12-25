import { describe, expect, it } from "vitest";
import type { Position } from "geojson";
import { Tin } from "../src/index.ts";
import {
  enumerateIntersections,
  findIntersectionsUpTo,
  hasNoIntersection,
} from "../src/kinks.ts";
import {
  FAMILIES,
  mulberry32,
  realMapInput,
  type Input,
} from "./update-tin-inputs.ts";
import { REAL_DATA_TIMEOUT_MS } from "./timeouts.ts";

// 交差の数え上げの前に、交差が 1 つも無いことだけを先に確かめる（hasNoIntersection）。
// 先の確認が「交差なし」と言った入力に、数え上げ（enumerateIntersections）を掛けて、必ず空になることを、
// 直接比べる。数え上げが 1 つでも交差を見つける入力で、先の確認が「交差なし」と言うことがあってはならない。
// 逆（先の確認が「あるかもしれない」と言って、数え上げが空）は、遅くなるだけで結果は変わらない。

const found = (coords: Position[][]) => enumerateIntersections(coords, Infinity).length;

/** 先の確認と数え上げを同じ線分の集まりに掛け、食い違いが無いことを確かめる。先の確認の答えを返す。 */
function expectAgreement(coords: Position[][]): boolean {
  const noIntersection = hasNoIntersection(coords);
  if (noIntersection) {
    expect(found(coords)).toBe(0);
  } else {
    // 数え上げが空でも構わない（先の確認は、調べる組が数え上げより広い）。ここでは、本体が数え上げと同じ結果を返すことを確かめる
    expect(findIntersectionsUpTo(coords, Infinity)).toEqual(enumerateIntersections(coords, Infinity));
  }
  expect(findIntersectionsUpTo(coords, 3)).toEqual(enumerateIntersections(coords, 3));
  return noIntersection;
}

describe("hasNoIntersection: 個別の例", () => {
  it("交差が 1 つだけの入力（X 字）は、交差ありと答える", () => {
    const coords = [
      [[0, 0], [10, 10]],
      [[0, 10], [10, 0]],
    ];
    expect(expectAgreement(coords)).toBe(false);
    expect(found(coords)).toBe(1);
  });

  it("T 字（端点が別の線分の内側に触れる）は、交差ありと答える", () => {
    const coords = [
      [[0, 0], [10, 0]],
      [[5, 0], [5, 8]],
    ];
    expect(expectAgreement(coords)).toBe(false);
    expect(found(coords)).toBe(1);
  });

  it("端点だけで接する 2 本（V 字）は、交差なしと答える", () => {
    const coords = [
      [[0, 0], [10, 5]],
      [[0, 0], [10, -5]],
    ];
    expect(expectAgreement(coords)).toBe(true);
    expect(found(coords)).toBe(0);
  });

  it("一直線に重なる線分は、交差ありと答える（重なりの両端が交差点）", () => {
    const coords = [
      [[0, 0], [10, 0]],
      [[5, 0], [15, 0]],
    ];
    expect(expectAgreement(coords)).toBe(false);
    expect(found(coords)).toBe(2);
  });

  it("一直線で端点だけが接する 2 本は、交差なしと答える", () => {
    const coords = [
      [[0, 0], [5, 0]],
      [[5, 0], [10, 0]],
    ];
    expect(expectAgreement(coords)).toBe(true);
    expect(found(coords)).toBe(0);
  });

  it("一直線に重なって、片方が端点を共有する 2 本は、交差ありと答える", () => {
    const coords = [
      [[0, 0], [10, 0]],
      [[0, 0], [5, 0]],
    ];
    expect(expectAgreement(coords)).toBe(false);
    expect(found(coords)).toBe(1);
  });

  it("縦の線分と横の線分が交わる入力は、交差ありと答える", () => {
    const coords = [
      [[5, -5], [5, 5]],
      [[-5, 0], [5, 0]],
      [[0, 3], [10, 3]],
    ];
    expect(expectAgreement(coords)).toBe(false);
  });

  it("同じ線分が、向きを変えて 2 回入っていても、交差なしと答える（三角網の内側の辺）", () => {
    const coords = [
      [[0, 0], [10, 0], [5, 8], [0, 0]],
      [[10, 0], [0, 0], [5, -8], [10, 0]],
    ];
    expect(expectAgreement(coords)).toBe(true);
    expect(found(coords)).toBe(0);
  });

  it("同じ座標の点を含む入力（長さ 0 の線分・同じ点の繰り返し）でも、数え上げと食い違わない", () => {
    expectAgreement([
      [[0, 0], [10, 10]],
      [[5, 5], [5, 5]],
    ]);
    expectAgreement([
      [[0, 0], [0, 0], [10, 0]],
      [[10, 0], [10, 0], [10, 10]],
    ]);
    expectAgreement([
      [[0, 0], [10, 10]],
      [[0, 10], [5, 5], [10, 0]],
    ]);
  });

  it("線分が 1 本以下なら、交差なしと答える", () => {
    expect(expectAgreement([])).toBe(true);
    expect(expectAgreement([[[0, 0]]])).toBe(true);
    expect(expectAgreement([[[0, 0], [1, 1]]])).toBe(true);
  });

  it("端点がわずかに離れた 2 本・わずかに交わる 2 本を、数え上げと同じに分ける", () => {
    const gap = 2 ** -40;
    expectAgreement([
      [[0, 0], [10, 0]],
      [[5, gap], [5, 8]],
    ]);
    expectAgreement([
      [[0, 0], [10, 0]],
      [[5, -gap], [5, 8]],
    ]);
  });

  it("非有限の座標は、先の確認の前に例外になる", () => {
    expect(() => findIntersectionsUpTo([[[0, 0], [NaN, 1]], [[0, 1], [1, 0]]], Infinity)).toThrow(
      /non-finite coordinates/,
    );
  });
});

describe("hasNoIntersection: 乱数の線分（端点・重なり・縮退の多い小さい格子）", () => {
  it("数え上げと食い違わない", () => {
    const random = mulberry32(43);
    let none = 0;
    let some = 0;
    for (let trial = 0; trial < 600; trial++) {
      const lines: Position[][] = [];
      const count = 2 + Math.floor(random() * 9);
      for (let i = 0; i < count; i++) {
        const points = 2 + Math.floor(random() * 3);
        // 格子が小さいので、端点の一致・一直線・長さ 0 の線分が、よく出る
        lines.push(Array.from({ length: points }, () => [Math.floor(random() * 5), Math.floor(random() * 5)]));
      }
      if (expectAgreement(lines)) none++;
      else some++;
    }
    // 両方の答えが出ている（比べが空振りしていない）
    expect(none).toBeGreaterThan(0);
    expect(some).toBeGreaterThan(0);
  });
});

describe("hasNoIntersection: Tin の三角網の輪", () => {
  const cases: [string, Input][] = [
    ...["fushimijo_maplat", "1932_nobeoka", "kaisei_hiroshima_jissoku_sub1", "tatebayashi_kaei_jokamachi"].map(
      (name) => [`real:${name}`, realMapInput(name)] as [string, Input],
    ),
    ...[0, 1, 2, 3, 4, 5].map((seed) => [`scatter:${seed}`, FAMILIES.scatter(seed)] as [string, Input]),
    ...[0, 1].map((seed) => [`grid:${seed}`, FAMILIES.grid(seed)] as [string, Input]),
  ];

  it("strict・loose の三角網（両面）で、数え上げと食い違わない", { timeout: REAL_DATA_TIMEOUT_MS * 3 }, () => {
    let none = 0;
    let some = 0;
    for (const [, input] of cases) {
      for (const strictMode of ["strict", "loose"] as const) {
        const tin = new Tin({ ...input, strictMode });
        try {
          tin.updateTin();
        } catch {
          continue;
        }
        for (const direction of ["forw", "bakw"] as const) {
          const coords = tin.tins![direction]!.features.map((tri) => tri.geometry!.coordinates[0]);
          if (expectAgreement(coords)) none++;
          else some++;
        }
      }
    }
    // 交差の無い網（strict の網）と、交差の残る網（loose の逆変換用の網）の両方が入っている
    expect(none).toBeGreaterThan(0);
    expect(some).toBeGreaterThan(0);
  });
});
