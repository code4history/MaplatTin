import { Feature, Point, Position } from 'geojson';
import { Edge, Tins } from '@maplat/transform';
import { BoundaryVerticesParams } from "./boundary-vertices.js";
import { buildConstrainedTin, ConstrainedTinReuse } from "./constrained-tin.js";
import { VertexPosition } from "./types/tin.js";
export declare const MARGINS: readonly [0.1, 0.15, 0.225, 0.34, 0.5];
/** V3 の境界生成時の診断。件数は地図面と地理面の三角網の合計。 */
export interface BoundaryDiagnostics {
    /** GCP の外接矩形の幅・高さに対する、各辺に加えた余白の割合。 */
    readonly margin: number;
    /**
     * 補助頂点を含む三角形のうち、向きが反転したか、面積が 0 のものの数。地図面で作った三角網と、
     * 地理面で独立に作った三角網（`loose` の経路で使うもの）の合計。`strict` で地理面の三角網を
     * 地図面から写して作る場合も、探索の判定に使った両面の値を返す（実際に使う三角網の反転の数とは
     * 一致しないことがある）。
     */
    readonly boundaryTriangleFlips: number;
    /** 同じ群の点だけででき、辺反転で解消できなかった三角形の数。 */
    readonly remainingForbiddenTriangles: number;
    /**
     * strict にならなかったので、補助頂点の輪を手当てして strict にした。`"thinned"` は strict を壊す
     * 補助頂点（と両隣の区分）だけを外した輪、`"corners"` は四隅だけの輪（縮尺と回転の推定は V3 のまま）。
     * 手当てをしていなければ項目ごと無い。
     */
    readonly ringRescue?: "thinned" | "corners";
    /**
     * 輪の辺が、地理面でいちばん外の点をちょうど通り、つぶれた三角形が残ったので、輪を点の外側へ余裕を取って
     * 広げた（MaplatTin#133）。広げていなければ項目ごと無い。
     */
    readonly ringClearance?: true;
    /** world file 外周を指定した場合の要求方式。 */
    readonly requestedOuterTransform?: "worldFile";
    /** world file 外周を指定した場合に、実際に採用した方式。 */
    readonly outerTransform?: "worldFile" | "extrapolate";
    /** 上限までに使える world file 外周が見つからなかった。 */
    readonly fallbackReason?: "boundaryFlips";
}
export interface BoundaryCandidate {
    vertices: VertexPosition[];
    forw: Tins;
    bakw: Tins;
    diagnostics: BoundaryDiagnostics;
    /** 地図面で外周の辺を三角網の境界として確保できたか。 */
    hasMapBoundary: boolean;
    /** 両面で外周の辺を三角網の境界として確保できたか。 */
    hasBoundary: boolean;
    /**
     * 地図面の凸包の辺。`all` は凸包の辺の全部、`applied` は制約にできたもの
     * （外す指定・必須エッジとの衝突で、`all` より少ないことがある）。
     */
    forwHull: {
        all: Edge[];
        applied: Edge[];
    };
}
/**
 * どの余白も合格しなかったときに、候補 a が b より良いか。
 * 両面で輪が閉じた候補を、反転の数より優先する（輪が閉じない候補は扇形の外挿が成り立たない）。
 * 同じ扱いの中では反転の少ない方。同数なら先に試した（小さい余白の）b を残す。
 */
export declare function isBetterBoundaryCandidate(a: {
    hasBoundary: boolean;
    diagnostics: Pick<BoundaryDiagnostics, "boundaryTriangleFlips">;
}, b: {
    hasBoundary: boolean;
    diagnostics: Pick<BoundaryDiagnostics, "boundaryTriangleFlips">;
} | undefined): boolean;
/**
 * 補助頂点を含む三角形のうち、向きが反転したか、面積が 0 のものの数。
 *
 * @param ignore 渡すと、この関数が true を返す頂点を持つ三角形は数えない
 */
export declare function countBoundaryFlips(tin: Tins, expectedOrientation?: -1 | 1, ignore?: (index: number | string) => boolean): number;
export declare function isStarShaped(points: Position[], center: Position, direction: number): boolean;
/**
 * 外す凸包の辺だけを変えて `searchBoundary` を繰り返すときに、結果が変わらない計算を使い回す入れ物。
 * 同じ点群・同じ外周の方式での呼び出しにだけ使う。余白ごとに、補助頂点の位置・地理面の三角網
 * （凸包の辺は地理面で独立に決まり、外す指定は地図面の凸包の辺にだけ効く）・地図面の必須エッジを
 * 張った状態を控える。
 */
export type SearchCache = Map<number, {
    vertices?: VertexPosition[];
    geographic?: {
        built: ReturnType<typeof buildConstrainedTin>;
        flips: number;
    };
    forwReuse: ConstrainedTinReuse;
}>;
export declare function searchBoundary(params: BoundaryVerticesParams, calculateVertices: (params: BoundaryVerticesParams, v3: boolean) => VertexPosition[], points: {
    forw: Feature<Point>[];
    bakw: Feature<Point>[];
    edges: Edge[];
}, gcpCount: number, worldFile?: {
    orientation: -1 | 1;
    accept: (candidate: BoundaryCandidate) => boolean;
}, excludedHull?: ReadonlySet<string>, cache?: SearchCache, 
/**
 * 渡すと、余白を採るかどうかの判定で、この関数が true を返す頂点を持つ三角形の反転を数えない
 * （扇形の外挿だけ。診断の `boundaryTriangleFlips` と、どの余白も合格しなかったときの比べ方は、全部を数える）。
 * loose 指定の補完点（MaplatTin#95）が、補完点を頂点にする三角形の反転のために、試す余白を増やさないようにする。
 */
acceptIgnoring?: (index: number | string) => boolean): BoundaryCandidate | undefined;
