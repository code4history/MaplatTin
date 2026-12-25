/** 三角形の地理面での向きと外接矩形（重なりの走査に使う項目だけ）。 */
export interface SweepItem {
    /** 地理面での向き（面積 0 は 0） */
    sign: number;
    minx: number;
    maxx: number;
    miny: number;
    maxy: number;
}
/**
 * 三角形どうしの重なりを調べる組を、地理面の外接矩形の左端の順に走査して渡す。
 *
 * 渡すのは、次の組だけ。
 * - 両方とも面積が 0 でない
 * - 外接矩形が（辺で接するだけの場合を除いて）重なる
 * - 少なくとも片方が `relevant`（原因の候補になる三角形）
 *
 * 組は、左端の順で前にある三角形 s ごとに、後ろにある三角形 t を順に渡す。`relevant` でない s からは、
 * `relevant` な t だけをたどる（`relevant` でない同士の組は、渡さないので、矩形の比較にも入らない）。
 *
 * @param items 三角形
 * @param relevant 三角形（`items` の添字）が原因の候補か
 * @param visit 組（`items` の添字。s が先）を受け取る
 */
export declare function forEachOverlapCandidate(items: readonly SweepItem[], relevant: (t: number) => boolean, visit: (s: number, t: number) => void): void;
