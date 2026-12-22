import { Position } from 'geojson';
import { Tri } from '@maplat/transform';
/** 三角網に残った、つぶれた三角形 1 つ。座標は内部の座標（compiled と同じ）。 */
export interface CollapsedTriangle {
    /**
     * 3 頂点の添字（compiled の `tins_points` と同じ指し方。対応点は数、必須エッジの中継点・補完点は
     * `"e{n}"`、補助頂点は `"b{n}"`）。
     */
    vertices: [number | string, number | string, number | string];
    /** 紙の面の 3 頂点（`vertices` と同じ順） */
    forw: [Position, Position, Position];
    /** 地理面の 3 頂点（`vertices` と同じ順） */
    bakw: [Position, Position, Position];
    /** 3 点が一直線に並ぶ面（`"forw"` 紙の面・`"bakw"` 地理面）。1 つ以上 */
    planes: ("forw" | "bakw")[];
}
/**
 * 紙の面の三角網（`tins.forw` の三角形。紙の面の座標と、地理面の座標を両方持つ）から、つぶれた三角形を
 * 並びの順に返す。
 */
export declare function findCollapsedTriangles(triangles: readonly Tri[]): CollapsedTriangle[];
