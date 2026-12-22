/**
 * 三角網に残った、つぶれた三角形（片方の面で 3 点が一直線に並ぶ三角形。MaplatTin#131）の一覧。
 *
 * strict の最終判定（`Tin#updateTin()` の最後）は、つぶれた三角形が残る網を strict と報告しない。
 * このとき交差の一覧（`kinks`）は空なので、呼び出し側（編集ツール）は、理由と場所を別に知る必要がある。
 * ここは、その一覧を作るだけで、判定そのもの（{@link isCollapsedTriangle}。向きは厳密、幅は座標の大きさと
 * 広がりに比例）は strict の最終判定と同じ関数を使う。判定の式を、呼び出し側で写して持たないこと。
 */
import type { Position } from "geojson";
import type { PropertyTriKey, Tri } from "@maplat/transform";
import { isCollapsedTriangle } from "./strict-overlap.ts";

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

const KEYS = ["a", "b", "c"] as PropertyTriKey[];
const xy = (position: Position): [number, number] => [position[0], position[1]];

/**
 * 紙の面の三角網（`tins.forw` の三角形。紙の面の座標と、地理面の座標を両方持つ）から、つぶれた三角形を
 * 並びの順に返す。
 */
export function findCollapsedTriangles(triangles: readonly Tri[]): CollapsedTriangle[] {
  const found: CollapsedTriangle[] = [];
  for (const tri of triangles) {
    const ring = tri.geometry!.coordinates[0];
    const forw = [ring[0], ring[1], ring[2]] as CollapsedTriangle["forw"];
    const bakw = KEYS.map((key) => tri.properties![key].geom) as CollapsedTriangle["bakw"];
    const planes: CollapsedTriangle["planes"] = [];
    if (isCollapsedTriangle(forw.map(xy))) planes.push("forw");
    if (isCollapsedTriangle(bakw.map(xy))) planes.push("bakw");
    if (planes.length === 0) continue;
    found.push({
      vertices: KEYS.map((key) => tri.properties![key].index) as CollapsedTriangle["vertices"],
      forw: forw.map((position) => [...position]) as CollapsedTriangle["forw"],
      bakw: bakw.map((position) => [...position]) as CollapsedTriangle["bakw"],
      planes,
    });
  }
  return found;
}
