/**
 * 三角網を作る前に確かめる入力の上限（MaplatTin#113）。
 *
 * 呼び出し側（MaplatEditor など）が、Tin に渡す前に同じ値で確かめられるように、`src/index.ts` から公開する。
 */

/**
 * 座標（対応点の両面・必須エッジの折れ点）の絶対値の上限。
 *
 * 実データの座標は、紙の面の画素でも地理面のメルカトル座標でも 1e8 未満。1e12 なら 1 万倍の余裕があり、
 * 座標の差を 4 乗しても（1e48 程度）倍精度の範囲に収まる。
 */
export const MAX_ABS_COORDINATE = 1e12;

/**
 * 必須エッジ 1 本の、片方の面の折れ点（端点を除く）の数の上限。
 *
 * 両面の折れ点の突き合わせは、両面の折れ点の数の積に比例する時間と、最悪で同じ大きさの表
 * （1 マス 13 バイト）を使い、`updateTin()` の全体も折れ点の数の 2 乗で伸びる。上限 500 個なら、
 * 表は最悪でも約 3.3 MB（501 × 501 マス）で、上限ちょうどの必須エッジ 1 本の `updateTin()` は
 * 手元で 0.25 秒前後（2,000 個では 4〜16 秒かかった）。
 *
 * 実データの最大は 1 本あたり 38 個（tests/maps・tests/compiled と、公開の地図データ
 * Maplat・MaplatCore・PlatSeries・MaplatShowcase・MaplatCorePro の maps を 2026-12-19 に数えた）なので、
 * 13 倍の余裕がある。
 */
export const MAX_EDGE_BENDS = 500;

/** 座標が [有限の数, 有限の数] の形で、絶対値が {@link MAX_ABS_COORDINATE} 以下か。 */
export function isAcceptablePosition(position: unknown): boolean {
  if (!Array.isArray(position)) return false;
  const [x, y] = position as unknown[];
  return typeof x === "number" && typeof y === "number" &&
    Number.isFinite(x) && Number.isFinite(y) &&
    Math.abs(x) <= MAX_ABS_COORDINATE && Math.abs(y) <= MAX_ABS_COORDINATE;
}

/** 座標の検査に合わないときのエラーメッセージの共通部分。 */
export const POSITION_REQUIREMENT =
  "pairs of finite numbers with absolute values at most 1e12";

/**
 * 必須エッジ 1 本の折れ点の数を確かめる。
 *
 * @param illstBends 紙の面の折れ点の数（端点を除く）
 * @param mercBends 地理面の折れ点の数（端点を除く）
 * @returns 上限を超えていれば、そのことを述べる文（超えていなければ undefined）
 */
export function edgeBendsProblem(illstBends: number, mercBends: number): string | undefined {
  const most = Math.max(illstBends, mercBends);
  return most > MAX_EDGE_BENDS
    ? `too many bends (${most} on one side; at most ${MAX_EDGE_BENDS})`
    : undefined;
}
