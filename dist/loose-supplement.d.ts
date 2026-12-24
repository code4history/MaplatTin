import { Feature, Point, Position } from 'geojson';
import { Edge, Tins } from '@maplat/transform';
import { SupplementPairRecord } from "./supplement-pairs.js";
/**
 * 置き場所を調べる外周の辺の数の上限。1 本調べるたびに全部の点を見るので、外周の辺が多い入力（点が円周に並ぶ
 * 形など）で、調べる手間が三角網を組む手間に近づかないようにする。同梱の地図で調べる辺は 3〜13 本（外周の辺は 7〜21 本）。
 */
export declare const MAX_LOOSE_SCANS = 32;
export interface LooseSupplements {
    /** 足す補完点（`[紙, 地理]`） */
    pairs: Position[][];
    /** `pairs` と同じ並びの記録（`node` は `edgeBase` からの続き番号） */
    records: SupplementPairRecord[];
    /** 補完点を足す前の `tins` で、地理の面の向きが多数派と逆（または面積 0）の三角形の数 */
    flips: number;
}
/**
 * loose の三角網に足す補完点を決める。
 *
 * 1. 対応点だけの紙の面の三角網 `tins` を読み、地理の面の向きが多数派と逆の三角形が無ければ、何も足さない。
 * 2. 三角網の外周の辺（紙の面の凸包の辺）のうち、向きが逆の三角形の外接円が届く辺ごとに、地理の面で
 *    弦の外へ出る点があれば、候補 Q を 1 点作る（置き方は strict と同じ `proposeSupplementCandidate`）。
 *    調べる辺は `MAX_LOOSE_SCANS` 本まで。
 * 3. Q を三角網に挿入したときに消える三角形（外接円が Q を含み、必須エッジを越えずにつながる範囲）を
 *    求める。その中に裏返った三角形が無い候補は、足しても何も直らないので捨てる。必須エッジに重なる
 *    外周の辺にも足さない。
 * 4. 消える範囲の縁の辺と Q で新しい三角形ができる。それが全部正しい向きに見える高さの範囲（核）から、
 *    Q′ の高さを決める（式は strict の `fitToKernel` と同じ）。核が空の候補は捨てる。
 *
 * 候補どうしで消える範囲が重なるときは、先の候補を残す。合計は `MAX_SUPPLEMENT_PAIRS` まで。
 * 三角網は組まない。手間は、三角形の数と、調べる辺の数（上限あり）× 点の数に比例する。
 *
 * @param tins 対応点（と必須エッジの中継点）だけの、紙の面の制約付き三角網
 * @param features その三角網を組んだ点（`tins` の頂点の `index` で引ける）
 * @param edges 必須エッジ（`features` の添字の組）
 * @param edgeBase 最初の補完点の `edgeNodes` の位置
 */
export declare function proposeLooseSupplements(tins: Tins, features: Feature<Point>[], edges: Edge[], edgeBase: number): LooseSupplements;
/** 三角網の全部の三角形のうち、相手の面の向きが多数派と逆（または面積 0）のものの数。 */
export declare function countOrientationFlips(tins: Tins): number;
