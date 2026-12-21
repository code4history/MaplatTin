import { Position } from 'geojson';
import { VertexId } from "./supplement-pairs.js";
/** つぶれた三角形の手当てで足す補完点の合計の上限。 */
export declare const MAX_COLLAPSE_RELIEFS = 32;
/** 三角形 1 つ（頂点の添字と、両面の座標）。 */
export interface ReliefTriangle {
    ids: [VertexId, VertexId, VertexId];
    paper: [Position, Position, Position];
    geo: [Position, Position, Position];
}
/** 足した補完点 1 つ。 */
export interface CollapseRelief {
    /** 足した点の添字（`"e{n}"`） */
    id: string;
    paper: Position;
    geo: Position;
    /** 分けた辺 A–C の両端 */
    edge: [VertexId, VertexId];
    /** つぶれた面で A–C の上に載っていた点 B */
    anchor: VertexId;
}
/** 必須エッジの鍵（{@link relieveCollapsedTriangles} の `requiredEdges` に入れる形）。 */
export declare function reliefEdgeKey(a: VertexId, b: VertexId): string;
/**
 * 片方の面だけでつぶれた三角形を、補完点を足して消す。
 *
 * @param triangles 三角網（変えない。替えた結果は戻り値）
 * @param requiredEdges 必須エッジ（と、分けてはいけない辺）の鍵（{@link reliefEdgeKey}）
 * @param firstNode 最初に足す点の `edgeNodes` の位置（`"e{n}"` の n）
 * @returns 足した点があれば、替えた三角網と足した点。1 点も足せなければ undefined
 */
export declare function relieveCollapsedTriangles(triangles: readonly ReliefTriangle[], requiredEdges: ReadonlySet<string>, firstNode: number): {
    triangles: ReliefTriangle[];
    added: CollapseRelief[];
} | undefined;
