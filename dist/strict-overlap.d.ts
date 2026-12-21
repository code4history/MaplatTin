import { TinsBD } from '@maplat/transform';
import { SearchIndex } from "./searchutils.js";
type ConstraintEdges = number[][];
/**
 * pointsSet 内の配列位置 → 頂点 index（properties.target.index）の対応表。
 * GCP は数値、エッジ中間ノードは "e12"、境界頂点は "b3" のような文字列。
 */
export type PointIndices = readonly (number | string)[];
/**
 * 制約エッジを searchIndex のキー形式へ正規化した集合を作る。
 *
 * 二つの名前空間が混在している点に注意すること:
 * - `edges` の要素は **pointsSet 内の配列位置**（数値）
 * - searchIndex のキーは **頂点 index**（properties.target.index。
 *   GCP は数値だがエッジ中間ノードは "e58" のような文字列）
 *
 * GCP は「配列位置 == index」なので偶然一致するが、エッジ中間ノードは
 * 配列位置と `e` の連番が別物であり、対応表なしでは一致しない。
 * そのため pointIndices で配列位置を頂点 index へ引き直してからキー化する。
 *
 * キーの作り方は searchutils.ts の calcSearchKeys と厳密に揃える
 * （String 化 → sort（既定の文字列比較）→ "-" 連結）。
 */
export declare function buildConstraintEdgeKeys(edges: ConstraintEdges, pointIndices?: PointIndices): Set<string>;
/**
 * 紙の面で、共有辺 `shared` を、向かいの 2 頂点を結ぶ対角線 `opposite` に入れ替えてよいか。
 *
 * 入れ替えた後の 2 つの三角形（`shared[i]`・`opposite[0]`・`opposite[1]`）が、どちらも面積を持ち、
 * 新しい対角線の両側に分かれるときだけ true（＝ 4 点が、つぶれていない凸な四辺形を作る。または、
 * 元の三角形の片方がつぶれていて、その頂点が共有辺の途中にある）。
 *
 * 次の入れ替えは false にする。どれも、紙の面に面積 0 か裏返しの三角形を作る。
 * - 共有辺の端点が、新しい対角線の上にある（一直線に並ぶ。丸めの幅の内側を含む）
 * - 共有辺の 2 端点が、新しい対角線の同じ側にある（凹な四辺形）
 * - 元の 2 つの三角形が、共有辺の同じ側で重なっている
 *
 * 以前は、4 点の凸包の面積と 2 つの三角形の面積の和を、固定の幅 1e-9 で比べていた。座標が大きいと
 * 丸めの誤差がこの幅を超え、凸な四辺形も拒んでいた（MaplatTin#96）。面積の差は「凸か」と「一直線か」を
 * 区別できない（どちらも差が 0）ので、向きの符号で直接判定する。
 */
export declare function canFlipOnPaper(shared: readonly [[number, number], [number, number]], opposite: readonly [[number, number], [number, number]]): boolean;
/**
 * 三角形がつぶれているか（3 点が一直線に並ぶ。丸めの幅の内側を含む）。
 *
 * 向きの判定は厳密（robust-predicates）で、幅は {@link collinearTolerance}（座標の大きさと広がりに
 * 比例）を使う。紙の面・地理の面のどちらでも、同じ式で測る。strict の最終判定（MaplatTin#131）と、
 * 紙の面で対角線を入れ替えてよいかの判定の両方から使う。
 */
export declare function isCollapsedTriangle(triangle: [number, number][]): boolean;
/**
 * 辺を共有する 2 つの三角形が地理の面（bakw）で重なるとき、紙の面（forw）で対角線を入れ替えてよい
 * 四辺形なら、対角線を入れ替えて重なりを解消する。必須エッジは入れ替えない。
 *
 * @param legacyTolerances V2 用。紙の面の判定（対角線を入れ替えてよいか・三角形がつぶれているか）を、
 *   従来の固定の幅（面積の差 1e-9・2×面積 1e-6）のままにする。V2 の出力を変えないため
 * @returns 対角線を 1 本でも入れ替えたら true
 */
export declare function resolveOverlaps(tins: TinsBD, searchIndex: SearchIndex, edges: ConstraintEdges, pointIndices?: PointIndices, legacyTolerances?: boolean): boolean;
export {};
