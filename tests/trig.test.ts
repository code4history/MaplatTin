import { describe, expect, it } from "vitest";
import crypto from "node:crypto";
import { atan2, cos, sin } from "../src/trig.ts";
import { mulberry32 } from "./update-tin-inputs.ts";

// CPU に依らない sin・cos・atan2（#147）。期待値の SHA-256 は、x86 の Node.js の `Math.sin`・`Math.cos`・`Math.atan2` を
// 同じ引数で呼んだ結果から作った値で、どの CPU で走らせても同じになる。

const COUNT = 200000;
const EXPECTED = { sin: "12ee880dd1670119", cos: "6fd9d4a779cc6ef9", atan2: "8801c13139f35e49" };
const EXPECTED_HARD = { sin: "da395dec663b3159", cos: "fdd1c2f27e09a360", atan2: "d7713ca72eac9615" };
const digest = (values: Float64Array) =>
  crypto.createHash("sha256").update(new Uint8Array(values.buffer)).digest("hex").slice(0, 16);

/**
 * 一様な乱数では踏まない、狭い所の入力: π/2 の倍数のすぐ近く（引き算の残りがとても小さい所を含む）と、
 * 比が 2 の 60 乗の前後・とても大きい・小さい値・非正規数の atan2。
 */
function hardInputs() {
  const random = mulberry32(7);
  const sign = () => (random() < 0.5 ? -1 : 1);
  const angles = new Float64Array(COUNT);
  const ys = new Float64Array(COUNT);
  const xs = new Float64Array(COUNT);
  for (let i = 0; i < COUNT; i++) {
    const n = sign() * Math.floor(random() * (i % 2 ? 40 : 500000));
    angles[i] = (n * Math.PI) / 2 + (random() - 0.5) * 2 ** -Math.floor(random() * 50);
    ys[i] = random() - 0.5;
    xs[i] = random() - 0.5;
    if (i % 4 === 0) xs[i] *= 2 ** (58 + Math.floor(random() * 6));
    else if (i % 4 === 1) ys[i] *= 2 ** (58 + Math.floor(random() * 6));
    else if (i % 4 === 2) ys[i] = sign() * Number.MIN_VALUE * Math.floor(random() * 1e6);
    else xs[i] *= 2 ** Math.floor(random() * 2000 - 1000);
  }
  return { angles, ys, xs };
}

function inputs() {
  const random = mulberry32(42);
  const angles = new Float64Array(COUNT);
  const ys = new Float64Array(COUNT);
  const xs = new Float64Array(COUNT);
  for (let i = 0; i < COUNT; i++) {
    angles[i] = (random() - 0.5) * 16;
    ys[i] = (random() - 0.5) * 2 ** Math.floor(random() * 40);
    xs[i] = (random() - 0.5) * 2 ** Math.floor(random() * 40);
  }
  return { angles, ys, xs };
}

describe("CPU に依らない三角関数（#147）", () => {
  const { angles, ys, xs } = inputs();

  it.each([
    ["乱数の入力", inputs, EXPECTED],
    ["π/2 の倍数の近くなど、狭い所の入力", hardInputs, EXPECTED_HARD],
  ])("x86 の Math と 1 ビットも違わない: %s", (_name, make, expected) => {
    const { angles: a, ys: y, xs: x } = make();
    expect({
      sin: digest(a.map((v) => sin(v))),
      cos: digest(a.map((v) => cos(v))),
      atan2: digest(y.map((v, i) => atan2(v, x[i]))),
    }).toEqual(expected);
  });

  it("この機械の Math とは、最後の 1 ビットより大きく違わない", () => {
    let worst = 0;
    const compare = (a: number, b: number) => (worst = Math.max(worst, Math.abs(a - b) / Math.max(Math.abs(b), 1e-300)));
    for (let i = 0; i < COUNT; i++) {
      compare(sin(angles[i]), Math.sin(angles[i]));
      compare(cos(angles[i]), Math.cos(angles[i]));
      compare(atan2(ys[i], xs[i]), Math.atan2(ys[i], xs[i]));
    }
    expect(worst).toBeLessThanOrEqual(2 ** -51);
  });

  it("特別な値は Math と同じ（0 と -0・軸の上・無限大・NaN・とても大きい角度・小さい角度）", () => {
    const special = [0, -0, 1, -1, 1e-300, -1e-300, 1e300, -1e300, Infinity, -Infinity, NaN];
    for (const y of special) for (const x of special) expect(atan2(y, x), `atan2(${y}, ${x})`).toBe(Math.atan2(y, x));
    for (const x of [0, -0, 1e-10, -1e-10, Infinity, -Infinity, NaN, 1e9]) {
      expect(sin(x), `sin(${x})`).toBe(Math.sin(x));
      expect(cos(x), `cos(${x})`).toBe(Math.cos(x));
    }
    // π の倍数の近く（引き算で桁が大きく落ちる所）
    for (let k = -200; k <= 200; k++) {
      const x = (k * Math.PI) / 2;
      expect(Math.abs(sin(x) - Math.sin(x)), `sin(${k}π/2)`).toBeLessThanOrEqual(2 ** -52);
      expect(Math.abs(cos(x) - Math.cos(x)), `cos(${k}π/2)`).toBeLessThanOrEqual(2 ** -52);
    }
  });
});
