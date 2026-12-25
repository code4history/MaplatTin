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
export declare function sin(x: number): number;
export declare function cos(x: number): number;
export declare function atan2(y: number, x: number): number;
