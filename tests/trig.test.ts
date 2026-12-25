import { describe, expect, it } from "vitest";
import crypto from "node:crypto";
import { atan2, cos, sin } from "../src/trig.ts";
import { mulberry32 } from "./update-tin-inputs.ts";

// CPU に依らない sin・cos・atan2（#147）。期待値の SHA-256 は、x86 の Node.js の `Math.sin`・`Math.cos`・`Math.atan2` を
// 同じ引数で呼んだ結果から作った値で、どの CPU で走らせても同じになる。

const COUNT = 200000;
const EXPECTED = { sin: "12ee880dd1670119", cos: "6fd9d4a779cc6ef9", atan2: "8801c13139f35e49" };
const digest = (values: Float64Array) =>
  crypto.createHash("sha256").update(new Uint8Array(values.buffer)).digest("hex").slice(0, 16);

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

  it("x86 の Math と 1 ビットも違わない", () => {
    expect({
      sin: digest(angles.map((a) => sin(a))),
      cos: digest(angles.map((a) => cos(a))),
      atan2: digest(ys.map((y, i) => atan2(y, xs[i]))),
    }).toEqual(EXPECTED);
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
