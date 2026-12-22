import { Position } from 'geojson';
import { ReliefTriangle } from "./collapse-relief.js";
import { VertexId } from "./supplement-pairs.js";
/** 裏返った三角形の手当てで足す補完点の上限（1 つの網で数か所まで。多い網は、データの誤りとして扱わない）。 */
export declare const MAX_FLIP_RELIEFS = 8;
/**
 * P′ が A′–B′ を越えた深さ ÷ A′–B′ から X′ までの距離の上限。
 * これより深く越えた三角形は、補完点では解かない。
 */
export declare const MAX_FLIP_DEPTH_RATIO = 0.5;
/** 足した補完点 1 つ。 */
export interface FlipRelief {
    /** 足した点の添字（`"e{n}"`） */
    id: string;
    paper: Position;
    geo: Position;
    /** 分けた辺 A–B の両端 */
    edge: [VertexId, VertexId];
    /** 地理面で A′–B′ を越えていた点 P */
    anchor: VertexId;
}
/**
 * 周りは正しいのに 1 つだけ裏返った三角形を、補完点を足して解く。
 *
 * @param triangles 三角網（変えない。替えた結果は戻り値）
 * @param requiredEdges 必須エッジ（と、分けてはいけない辺）の鍵（collapse-relief.ts の `reliefEdgeKey`）
 * @param firstNode 最初に足す点の `edgeNodes` の位置（`"e{n}"` の n）
 * @param maxDepthRatio 越えた深さの比の上限（既定は {@link MAX_FLIP_DEPTH_RATIO}）
 * @returns 裏返った三角形の全部が解けたら、替えた三角網と足した点。1 つでも解けなければ undefined
 */
export declare function relieveFlippedTriangles(triangles: readonly ReliefTriangle[], requiredEdges: ReadonlySet<string>, firstNode: number, maxDepthRatio?: number): {
    triangles: ReliefTriangle[];
    added: FlipRelief[];
} | undefined;
