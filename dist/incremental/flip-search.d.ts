import { IncrementalMesh } from "./mesh.js";
type Triangle = [number, number, number];
/** 1 回の探索の、反転の回数の上限。 */
export declare const FLIP_SEARCH_STEPS = 1000;
/**
 * 消した辺を張り直さない間の長さ（反転の回数）。この並びの順に、もとの網からやり直す（同じ長さでも、
 * やり直しの回ごとに、同じ減り方の候補の選び方が変わる）。
 *
 * 実測（全部を組んで strict_error になった 152 入力。6 地図の部分集合 42・実地図を局所更新で揺らした 5・
 * 格子の乱数 105）: 届いた 54 件のうち、1 回目で 40 件・2 回目で 12 件・3 回目で 2 件。4 回目より後は、
 * 12 回まで増やしても 3 件しか増えず、届かない入力の時間だけが延びる。
 */
export declare const FLIP_SEARCH_TENURES: readonly number[];
/**
 * 合格でない三角形がこの数を超える網は、探さない（対応点そのものが食い違っていて、strict な網が無い入力）。
 * 実測で、届いた入力の合格でない三角形は、多くて 26（必須エッジつきの実地図の部分集合）。
 */
export declare const FLIP_SEARCH_MAX_BAD = 32;
/**
 * 探索の全体（やり直しを合わせて）で調べてよい、反転の候補の数の上限。1 回の反転のたびに、合格でない三角形の
 * 周りの辺を全部調べるので、合格でない三角形が多い網ほど、1 回の反転に手間が掛かる。反転の回数だけで
 * 区切ると、届かない入力の時間が、合格でない三角形の数に比例して延びる。
 *
 * 実測（必須エッジつきの実地図の部分集合 274・実地図の対応点を揺らした 160 の、strict_error の入力）:
 * 上限なしで届く 129 件のうち、この上限で 115 件が届く。届かない入力の探索の時間は、最大で 8.7 秒から
 * 0.5 秒になる（中央は 0.2 秒）。
 */
export declare const FLIP_SEARCH_WORK = 150000;
/** 細い三角形を減らす段の、反転の回数の上限（時計は見ない）。 */
export declare const FLIP_SMOOTH_STEPS = 1000;
/**
 * 細い三角形を減らす段で、反転の前後の最小の角（sin）を比べるときの、相対の余裕。この割合より大きくならない
 * 反転は採らない（丸めの差で、同じ辺を往復しないため）。
 */
export declare const FLIP_SMOOTH_MARGIN = 1e-7;
export interface FlipSearchResult {
    /** 新しい三角形の並び（頂点の id。紙の面での向きは、網の `forwSign`） */
    triangles: Triangle[];
    /** 届いた探索の、反転の回数 */
    flips: number;
    /** 何回目のやり直しで届いたか（0 から） */
    round: number;
    /** 届いた後に、細い三角形を減らすために行った反転の回数 */
    smoothed: number;
}
/**
 * 辺の反転の探索で、全部の三角形が合格する網を探す。
 *
 * 合格は、紙の面の向きが網の向きで、両面の向きの積が σ で、両面ともつぶれておらず、補助頂点だけの三角形で
 * ないこと。外周（補助頂点の輪）は変えないので、外周が両面で単純な網なら、届いた網は両面で重なりが無い。
 *
 * @param collapsed 三角形（片方の面の 3 点）がつぶれているか（strict の最終判定と同じ関数を渡す）
 * @param smooth 届いた後に、細い三角形を減らす反転を続けるか（既定は true。false は、探索だけの結果との比べに使う）
 * @returns 届かなければ undefined
 */
export declare function searchStrictFlips(mesh: IncrementalMesh, collapsed: (triangle: [number, number][]) => boolean, smooth?: boolean): FlipSearchResult | undefined;
export {};
