/*!
 * sin, cos and atan2 (src/trig.ts) are ported from FreeBSD msun / fdlibm:
 * Copyright (C) 1993, 2004 by Sun Microsystems, Inc. All rights reserved.
 * Permission to use, copy, modify, and distribute this software is freely granted,
 * provided that this notice is preserved.
 */
/**
 * どの CPU・どの JavaScript エンジンでも同じ値になる sin・cos・atan2（MaplatTin#147）。
 *
 * `Math.sin`・`Math.cos`・`Math.atan2` は、仕様で「実装に任された近似」なので、末尾の 1 ビットが違うことがある:
 * 同じ Node.js 24 でも arm64 と x86 で違い、V8 の版でも違う（Electron 45 の V8 15.6 は、Node.js 24 の V8 13.6 と
 * 作りが違い、atan2 の 100 回に 18 回ほどで末尾の 1 ビットが違う）。
 * その値から作る補助頂点の位置が違うと、同じ対応点から作った compiled の末尾の桁が、環境によって変わる。
 *
 * ここでは同じ式（fdlibm）を JavaScript の四則だけで書く。四則は IEEE 754 で 1 通りに決まるので、どの機械でも
 * 同じ値になる。x86 の V8（Node.js 24）の `Math` とは、一様な乱数に加えて、π/2 の倍数のすぐ近く・とても大きい比や
 * 小さい比・非正規数でも比べて、1 ビットも違わなかった（x86 の Node.js 24 で作った compiled は変わらない）。
 *
 * compiled に残る値、または三角網の張り方を決める値を求める所では、`Math` ではなくこちらを使う。
 */

const PI_4 = 7.85398163397448278999e-1;

const S1 = -1.66666666666666324348e-1;
const S2 = 8.33333333332248946124e-3;
const S3 = -1.98412698298579493134e-4;
const S4 = 2.75573137070700676789e-6;
const S5 = -2.50507602534068634195e-8;
const S6 = 1.58969099521155010221e-10;

const C1 = 4.16666666666666019037e-2;
const C2 = -1.38888888888741095749e-3;
const C3 = 2.48015872894767294178e-5;
const C4 = -2.75573143513906633035e-7;
const C5 = 2.08757232129817482790e-9;
const C6 = -1.13596475577881948265e-11;

const HALF_PI = Math.PI / 2;
const TWO_OVER_PI = 6.36619772367581382433e-1;
/** π/2 を 33 ビットずつに分けたもの（`P1 + P1_TAIL` など）。引く回数を増やすほど細かい所まで合う。 */
const P1 = 1.57079632673412561417;
const P1_TAIL = 6.07710050650619224932e-11;
const P2 = 6.07710050630396597660e-11;
const P2_TAIL = 2.02226624879595063154e-21;
const P3 = 2.02226624871116645580e-21;
const P3_TAIL = 8.47842766036889956997e-32;

const float = new Float64Array(1);
const words = new Uint32Array(float.buffer);
float[0] = 1;
/** 上位 32 ビットの入る番号（little endian なら 1） */
const HIGH = words[1] !== 0 ? 1 : 0;

/** 倍精度数の上位 32 ビット（符号を除く）。 */
function highWord(x: number): number {
  float[0] = x;
  return words[HIGH] & 0x7fffffff;
}

function fromHighWord(high: number): number {
  words[HIGH] = high;
  words[1 - HIGH] = 0;
  return float[0];
}

/** [-π/4, π/4] の sin(x + tail)。 */
function kernelSin(x: number, tail: number, hasTail: boolean): number {
  // とても小さい残り（π の倍数のすぐ近く）は、もとの式も尾を足さずに返す
  if (highWord(x) < 0x3e400000) return x;
  const z = x * x;
  const v = z * x;
  const r = S2 + z * (S3 + z * (S4 + z * (S5 + z * S6)));
  if (!hasTail) return x + v * (S1 + z * r);
  return x - (z * (0.5 * tail - v * r) - tail - v * S1);
}

/** [-π/4, π/4] の cos(x + tail)。 */
function kernelCos(x: number, tail: number): number {
  const ix = highWord(x);
  const z = x * x;
  const r = z * (C1 + z * (C2 + z * (C3 + z * (C4 + z * (C5 + z * C6)))));
  if (ix < 0x3fd33333) return 1 - (0.5 * z - (z * r - x * tail));
  const qx = ix > 0x3fe90000 ? 0.28125 : fromHighWord(ix - 0x00200000);
  const half = 0.5 * z - qx;
  const a = 1 - qx;
  return a - (half - (z * r - x * tail));
}

/** 引いた残り（頭と尾）。{@link reduce} が書く。 */
let head = 0;
let tail = 0;

function split(z: number, t: number): void {
  head = z - t;
  tail = z - head - t;
}

const exponent = (x: number): number => (highWord(x) >> 20) & 0x7ff;

/** x から π/2 の整数倍を引き、残りを {@link head}・{@link tail} に入れて、引いた数（の下 2 ビットが象限）を返す。 */
function reduce(x: number): number {
  const ix = highWord(x);
  const t = Math.abs(x);
  let n: number;
  if (ix < 0x4002d97c) {
    // |x| < 3π/4 は 1 回だけ引く
    n = 1;
    if (ix !== 0x3ff921fb) split(t - P1, P1_TAIL);
    else split(t - P1 - P2, P2_TAIL);
  } else {
    n = Math.floor(t * TWO_OVER_PI + 0.5);
    let r = t - n * P1;
    let w = n * P1_TAIL;
    head = r - w;
    const e = ix >> 20;
    // 32 回より少ない引き算で、上位の桁が π/2 の倍数と違えば、桁は落ちていない（1 回で足りる）
    const clear = n < 32 && ix !== highWord(n * HALF_PI);
    if (!clear && e - exponent(head) > 16) {
      let before = r;
      w = n * P2;
      r = before - w;
      w = n * P2_TAIL - (before - r - w);
      head = r - w;
      if (e - exponent(head) > 49) {
        before = r;
        w = n * P3;
        r = before - w;
        w = n * P3_TAIL - (before - r - w);
        head = r - w;
      }
    }
    tail = r - head - w;
  }
  if (x > 0) return n;
  head = -head;
  tail = -tail;
  return -n;
}

/** ここまでの大きさ（2^19·π/2）を、{@link reduce} が正しく引ける。これより大きい角度は、三角網の計算では現れない。 */
const REDUCE_LIMIT = 823549;

export function sin(x: number): number {
  if (!(Math.abs(x) <= REDUCE_LIMIT)) return Math.sin(x);
  const ix = highWord(x);
  if (ix <= 0x3fe921fb) return kernelSin(x, 0, false);
  switch (reduce(x) & 3) {
    case 0:
      return kernelSin(head, tail, true);
    case 1:
      return kernelCos(head, tail);
    case 2:
      return -kernelSin(head, tail, true);
    default:
      return -kernelCos(head, tail);
  }
}

export function cos(x: number): number {
  if (!(Math.abs(x) <= REDUCE_LIMIT)) return Math.cos(x);
  const ix = highWord(x);
  if (ix <= 0x3fe921fb) return ix < 0x3e400000 ? 1 : kernelCos(x, 0);
  switch (reduce(x) & 3) {
    case 0:
      return kernelCos(head, tail);
    case 1:
      return -kernelSin(head, tail, true);
    case 2:
      return -kernelCos(head, tail);
    default:
      return kernelSin(head, tail, true);
  }
}

/** atan(0.5)・atan(1)・atan(1.5)・atan(∞) の頭と尾 */
const ATAN_HIGH = [4.63647609000806093515e-1, PI_4, 9.82793723247329054082e-1, 1.57079632679489655800];
const ATAN_LOW = [
  2.26987774529616870924e-17, 3.06161699786838301793e-17, 1.3903311031230998e-17, 6.12323399573676603587e-17
];
const A0 = 3.33333333333329318027e-1;
const A1 = -1.99999999998764832476e-1;
const A2 = 1.42857142725034663711e-1;
const A3 = -1.11111104054623557880e-1;
const A4 = 9.09088713343650656196e-2;
const A5 = -7.69187620504482999495e-2;
const A6 = 6.66107313738753120669e-2;
const A7 = -5.83357013379057348645e-2;
const A8 = 4.97687799461593236017e-2;
const A9 = -3.65315727442169155270e-2;
const A10 = 1.62858201153657823623e-2;

/** 0 以上の x の atan。 */
function atanPositive(x: number): number {
  const ix = highWord(x);
  if (ix >= 0x44100000) return ATAN_HIGH[3] + ATAN_LOW[3];
  let part = -1;
  if (ix < 0x3fdc0000) {
    if (ix < 0x3e400000) return x;
  } else if (ix < 0x3fe60000) {
    part = 0;
    x = (2 * x - 1) / (2 + x);
  } else if (ix < 0x3ff30000) {
    part = 1;
    x = (x - 1) / (x + 1);
  } else if (ix < 0x40038000) {
    part = 2;
    x = (x - 1.5) / (1 + 1.5 * x);
  } else {
    part = 3;
    x = -1 / x;
  }
  const z = x * x;
  const w = z * z;
  const even = z * (A0 + w * (A2 + w * (A4 + w * (A6 + w * (A8 + w * A10)))));
  const odd = w * (A1 + w * (A3 + w * (A5 + w * (A7 + w * A9))));
  if (part < 0) return x - x * (even + odd);
  return ATAN_HIGH[part] - (x * (even + odd) - ATAN_LOW[part] - x);
}

const PI_LOW = 1.2246467991473532e-16;

export function atan2(y: number, x: number): number {
  // 0・無限大・NaN の答えは、仕様で 1 通りに決まっている
  if (y === 0 || x === 0 || !Number.isFinite(x) || !Number.isFinite(y)) return Math.atan2(y, x);
  const k = (highWord(y) - highWord(x)) >> 20;
  let z: number;
  if (k > 60) return y > 0 ? Math.PI / 2 : -Math.PI / 2;
  if (k < -60 && x < 0) z = 0;
  else z = atanPositive(Math.abs(y / x));
  if (x > 0) return y > 0 ? z : -z;
  return y > 0 ? Math.PI - (z - PI_LOW) : z - PI_LOW - Math.PI;
}
