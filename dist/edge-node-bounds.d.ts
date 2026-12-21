import { Position } from 'geojson';
/** x より大きい次の表現可能数（外向き丸めの上側）。0 は最小正数、非有限はそのまま。 */
export declare function nextUp(x: number): number;
/** x より小さい次の表現可能数（外向き丸めの下側）。 */
export declare function nextDown(x: number): number;
/**
 * 丸めを 3 回重ねたときの相対誤差の係数 γ₃ = 3u/(1-3u)（u = 2^-53）。積・和差・積の 3 段で作った
 * 座標の誤差を見込む。上界として使うので、割り算の結果は上向きに丸める（3u と 1-3u は厳密に表せる）。
 */
export declare const GAMMA3: number;
/** 閉区間 [下端, 上端]。 */
export type Interval = [number, number];
/** 区間演算。すべて外向きに丸める。 */
export declare const iv: {
    add: (a: Interval, b: Interval) => Interval;
    sub: (a: Interval, b: Interval) => Interval;
    mul: (a: Interval, b: Interval) => Interval;
    /** 絶対値の下端。0 を含めば 0。 */
    absLo: (a: Interval) => number;
    absHi: (a: Interval) => number;
    has0: (a: Interval) => boolean;
};
/**
 * 実数を一度最近接丸めした座標 p の誤差半径 q(p) = ulp(|p|)/2。
 * 二の冪の境界では大きい側の間隔（次の表現可能数との差）を使う。
 * 0・非正規数・最小の正規数付近で半分が表現できない場合は最小正数に切り上げる。
 */
export declare function coordinateErrorRadius(p: number): number;
export interface PointRadii {
    /** 各点・各成分の誤差半径 e[k][h]。 */
    e: number[][];
    /** 端点間距離の理想値の上界 C⁺。 */
    Cplus: number;
}
/**
 * 折れ線（端点込み）の各座標の誤差半径。C⁺ = (D0+Q)/(1-8γ₃)、e = q(p) + 2γ₃C⁺ を使う。
 * 生成モデルは max‖b_k‖ ≤ 2‖b_n−b_0‖（modelFactor はその倍率）。
 */
export declare function pointRadii(nodes: Position[], modelFactor?: number): PointRadii;
export interface RatioBounds {
    /** 各点の理想比が入る区間（端点は [0,0]・[1,1]）。 */
    I: Interval[];
    /** 実測の比から理想比の区間までの距離の上界。 */
    E: number[];
    /** 実行時と同じ順で計算した比。 */
    r: number[];
    /** 各座標の誤差半径。 */
    e: number[][];
    /** 累積比が狭義増加で、区間長の下端が正のときだけ true。 */
    ok: boolean;
}
/**
 * 各点の理想比の区間 I と、実測比からの距離の上界 E。
 * 端点は厳密に 0 と 1。実出力の r から区間まで測る。
 */
export declare function ratioBounds(nodes: Position[], modelFactor?: number): RatioBounds;
/**
 * 両面の列が、同じ向きか全点で鏡映の相似に整合するか（追加照合の条件 2）。
 * 基準ベクトルは始点から最も遠い点まで（紙の面。同点は小さい添字）に取り、
 * ほぼ閉じた輪で端点差が退化するのを避ける。
 */
export declare function similarityConsistent(P: Position[], M: Position[], eP: number[][], eM: number[][]): boolean;
/** 追加照合の採否。 */
export type AdditionalApproval = {
    ok: true;
    /** 旧方式の許容幅（固定の分＋量子化の項）。 */
    T0: number;
    /** 対角ごとの追加幅の上界 E_i^P+E_i^M。 */
    bounds: number[];
} | {
    ok: false;
    reason: "count" | "degenerate" | "allOld" | "disjoint" | "cap" | "notSimilar" | "separation" | "offDiagonal";
    T0?: number;
};
/**
 * 追加照合の対象となる対角組を認めるか。認めるときは全対角が候補になる。
 *
 * @param illstNodes 紙の面の折れ線（始点・折れ点・終点）
 * @param mercNodes 地理面の折れ線（始点・折れ点・終点）
 * @param tolerance 旧方式の許容幅（`edgeNodeMatchTolerance`）
 * @param cap 追加幅の上限（既定 1e-9。上限超の差は追加しない）
 */
export declare function approveAdditionalPairs(illstNodes: Position[], mercNodes: Position[], tolerance: number, cap?: number): AdditionalApproval;
