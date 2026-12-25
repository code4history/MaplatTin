import { Feature, Point, Position } from 'geojson';
/**
 * 線分の交差点を検出するメインの関数
 *
 * @param coords - 線分群の座標配列。各線分は始点と終点の座標で表現
 * @returns 検出された交差点のFeature配列
 * @throws {Error} 座標に有限数（Number.isFinite）でない値が含まれる場合
 */
export default function findIntersections(coords: Position[][]): Feature<Point>[];
/**
 * Tin が 1 方向（forw / bakw）について数え上げる交差の件数の上限
 * （同じ位置の交差を 1 件に数えた件数）。
 *
 * 交差の件数は線分の数の 2 乗まで増えうる。対応が大きく乱れた制御点では
 * 時間とメモリを使い切るため、ここで打ち切る。
 * 同梱の実データで strict の交差が最も多いもの（約 3 万件）の 3 倍強にあたる。
 */
export declare const MAX_KINKS_PER_DIRECTION = 100000;
/**
 * 線分の交差点を、件数の上限つきで検出する（Tin の内部用）
 *
 * @param coords - 線分群の座標配列
 * @param limit - 返す交差点の件数の上限。同じ位置の交差を 1 件に数えた件数で数え、
 *   届いた時点で検出をやめる。位置が重なる交差ばかりのときは、見つけた交差の総数が
 *   limit の 16 倍に届いた時点でもやめる
 * @returns 検出された交差点のFeature配列（同じ位置の重複なし・高々 limit 件）
 * @throws {Error} 座標に有限数（Number.isFinite）でない値が含まれる場合
 */
export declare function findIntersectionsUpTo(coords: Position[][], limit: number): Feature<Point>[];
/**
 * 線分の交差点を、先の確認（{@link hasNoIntersection}）をせずに数え上げる（{@link findIntersectionsUpTo} の本体）
 *
 * 試験が、先の確認の答えを、この数え上げと直接比べるために公開している。座標が有限数であることは、
 * 呼び出し側が確かめておく。
 *
 * @param coords - 線分群の座標配列（有限数であること）
 * @param limit - 返す交差点の件数の上限（{@link findIntersectionsUpTo} と同じ）
 * @returns 検出された交差点のFeature配列（同じ位置の重複なし・高々 limit 件）
 */
export declare function enumerateIntersections(coords: Position[][], limit: number): Feature<Point>[];
/**
 * 線分どうしの交差（{@link segmentIntersection} が null でない組）が 1 つも無いかを、先に確かめる
 *
 * 三角網の三角形の輪を 1 つずつ渡すと、内側の辺は、隣り合う 2 つの三角形から 1 回ずつ、同じ線分として
 * 2 回入る。数え上げ（{@link enumerateIntersections}）は、その全部の組を調べる（同じ交差を 4 回調べる）。
 * ここでは、端点の座標が同じ線分を 1 本にまとめてから調べる。調べる組には、数え上げが調べる組が必ず入る
 * （x の範囲と y の範囲が、端を含めて重なる組の全部）。同じ輪の隣り合う線分を飛ばす省略はしない。
 *
 * true を返すのは、数え上げが必ず空を返すときだけ。1 つでも交差を見つけたら（あるかもしれないときも）
 * false を返す。そのときは数え上げをそのまま走らせるので、返す一覧は数え上げが作ったものだけになる。
 * - 判定の核は {@link segmentIntersection} の 1 つで、数え上げと同じ関数を使う。許容差や端点の扱いは、
 *   ここでは持たない。
 * - {@link segmentIntersection} が null かどうかは、2 本の線分の順番と向きに依らない（行列式は、入れ替えると
 *   符号だけが正確に変わる。残りは 4 点の集まりだけで決まる）。同じ線分を 1 本にまとめても答えは変わらない。
 *
 * @param coords - 線分群の座標配列（有限数であること）
 * @returns 交差が 1 つも無いと分かったら true
 */
export declare function hasNoIntersection(coords: Position[][]): boolean;
