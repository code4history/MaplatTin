import type { Feature, Point, Position } from "geojson";
import { point } from "@turf/turf";
import type { IntersectionPoint } from "./types/kinks.ts";

/**
 * 線分の交差点を検出するメインの関数
 *
 * @param coords - 線分群の座標配列。各線分は始点と終点の座標で表現
 * @returns 検出された交差点のFeature配列
 * @throws {Error} 座標に有限数（Number.isFinite）でない値が含まれる場合
 */
export default function findIntersections(
  coords: Position[][],
): Feature<Point>[] {
  return findIntersectionsUpTo(coords, Infinity);
}

/**
 * Tin が 1 方向（forw / bakw）について数え上げる交差の件数の上限
 * （同じ位置の交差を 1 件に数えた件数）。
 *
 * 交差の件数は線分の数の 2 乗まで増えうる。対応が大きく乱れた制御点では
 * 時間とメモリを使い切るため、ここで打ち切る。
 * 同梱の実データで strict の交差が最も多いもの（約 3 万件）の 3 倍強にあたる。
 */
export const MAX_KINKS_PER_DIRECTION = 100000;

/**
 * 件数の上限 1 件あたりに許す「見つけた交差の総数（重複を含む）」。
 *
 * 同じ位置の交差は 1 件に数えるので、位置が重なる交差ばかりの入力では
 * 件数の上限に届かない。総数がこの倍率を超えたら数え上げをやめる。
 * 同梱の実データでは、総数は残る件数の約 4 倍。
 */
const MAX_FOUND_PER_LIMIT = 16;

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
export function findIntersectionsUpTo(
  coords: Position[][],
  limit: number,
): Feature<Point>[] {
  validateCoordinateValues(coords);
  // strict の三角網は、ふつう交差が 1 つも無い。数え上げる前に、無いことだけを安く確かめる
  if (hasNoIntersection(coords)) return [];
  return enumerateIntersections(coords, limit);
}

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
export function enumerateIntersections(
  coords: Position[][],
  limit: number,
): Feature<Point>[] {
  const arcs = new ArcCollection(coords);
  const unique = arcs.findSegmentIntersections(limit);

  return unique.map((apoint) =>
    point([apoint.x, apoint.y])
  );
}

/**
 * 先の確認が使うストライプ数の上限。これを超える（非有限数を含む）ときは、先の確認をせずに数え上げへ進む
 * （数え上げが、今までどおりの時間・例外で扱う）。
 */
const MAX_PRECHECK_STRIPES = 1 << 24;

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
export function hasNoIntersection(coords: Position[][]): boolean {
  // 座標が同じ点には同じ番号を振り、番号の組が同じ線分を 1 本にまとめる（左の端点を先にして持つ）
  const vertexIds = new Map<number, Map<number, number>>();
  const vx: number[] = [];
  const vy: number[] = [];
  const idOf = (x: number, y: number): number => {
    let byY = vertexIds.get(x);
    if (!byY) vertexIds.set(x, (byY = new Map()));
    let id = byY.get(y);
    if (id === undefined) {
      id = vx.length;
      byY.set(y, id);
      vx.push(x);
      vy.push(y);
    }
    return id;
  };
  let total = 0;
  for (const points of coords) total += points ? points.length : 0;
  const idBase = total + 1;
  const seen = new Set<number>();
  const left: number[] = [];
  const right: number[] = [];
  for (const points of coords) {
    const n = points ? points.length : 0;
    if (n < 2) continue;
    let prev = idOf(points[0][0], points[0][1]);
    for (let j = 1; j < n; j++) {
      const next = idOf(points[j][0], points[j][1]);
      const key = prev < next ? prev * idBase + next : next * idBase + prev;
      if (!seen.has(key)) {
        seen.add(key);
        if (vx[prev] > vx[next]) {
          left.push(next);
          right.push(prev);
        } else {
          left.push(prev);
          right.push(next);
        }
      }
      prev = next;
    }
  }
  const count = left.length;
  if (count < 2) return true;

  const x1 = new Float64Array(count);
  const y1 = new Float64Array(count);
  const x2 = new Float64Array(count);
  const y2 = new Float64Array(count);
  const ylo = new Float64Array(count);
  const yhi = new Float64Array(count);
  let ymin = Infinity;
  let ymax = -Infinity;
  let dySum = 0;
  for (let s = 0; s < count; s++) {
    x1[s] = vx[left[s]];
    y1[s] = vy[left[s]];
    x2[s] = vx[right[s]];
    y2[s] = vy[right[s]];
    ylo[s] = Math.min(y1[s], y2[s]);
    yhi[s] = Math.max(y1[s], y2[s]);
    if (ylo[s] < ymin) ymin = ylo[s];
    if (yhi[s] > ymax) ymax = yhi[s];
    dySum += yhi[s] - ylo[s];
  }

  // 数え上げと同じ目安でストライプ（y の向きの帯）に分ける。線分は、y の範囲に掛かる全部のストライプに入れる。
  // y の範囲が重なる 2 本は、必ず同じストライプに入る
  const yrange = ymax - ymin;
  const stripeCount = stripeCountOf(yrange, dySum / count);
  if (!(stripeCount <= MAX_PRECHECK_STRIPES)) return false;
  const stripes = Math.min(stripeCount, count);
  const stripeId = stripeIdOf(stripes, ymin, yrange);
  const first = new Int32Array(count);
  const last = new Int32Array(count);
  const sizes = new Uint32Array(stripes);
  for (let s = 0; s < count; s++) {
    first[s] = stripeId(ylo[s]);
    last[s] = stripeId(yhi[s]);
    for (let k = first[s]; k <= last[s]; k++) sizes[k]++;
  }
  const starts = new Uint32Array(stripes + 1);
  for (let k = 0; k < stripes; k++) starts[k + 1] = starts[k] + sizes[k];
  // 左の端点の x の順に並べてから配るので、ストライプの中も、その順になる
  const order = new Uint32Array(count);
  for (let s = 0; s < count; s++) order[s] = s;
  order.sort((p, q) => x1[p] - x1[q]);
  const members = new Uint32Array(starts[stripes]);
  const fill = starts.slice(0, stripes);
  for (let o = 0; o < count; o++) {
    const s = order[o];
    for (let k = first[s]; k <= last[s]; k++) members[fill[k]++] = s;
  }

  for (let k = 0; k < stripes; k++) {
    const end = starts[k + 1];
    for (let i = starts[k]; i < end; i++) {
      const s = members[i];
      const sx2 = x2[s];
      const slo = ylo[s];
      const shi = yhi[s];
      for (let j = i + 1; j < end; j++) {
        const t = members[j];
        if (sx2 < x1[t]) break; // x の範囲が離れた（これより後ろも離れている）
        if (shi < ylo[t] || yhi[t] < slo) continue; // y の範囲が離れている
        if (
          segmentIntersection(
            x1[s],
            y1[s],
            x2[s],
            y2[s],
            x1[t],
            y1[t],
            x2[t],
            y2[t],
          )
        ) {
          return false;
        }
      }
    }
  }
  return true;
}

/**
 * 入力座標がすべて有限数（NaN や Infinity でない）であることを検証する
 *
 * 非有限数が混ざると、以降の交差判定のループが終了しなくなる恐れがあるため、
 * 公開関数の入口で受け付けない。
 *
 * @param coords - 検証対象の線分群の座標配列
 * @throws {Error} 有限数でない座標が見つかった場合
 */
function validateCoordinateValues(coords: Position[][]) {
  for (let i = 0, n = coords.length; i < n; i++) {
    const points = coords[i];
    if (!isArrayLike(points)) {
      error(
        "findIntersections() received invalid coordinates:",
        `line=${i}`,
        `points=${points}`,
      );
    }
    for (let j = 0, m = points.length; j < m; j++) {
      const xy = points[j];
      if (
        !isArrayLike(xy) ||
        !Number.isFinite(xy[0]) ||
        !Number.isFinite(xy[1])
      ) {
        error(
          "findIntersections() received non-finite coordinates:",
          `line=${i}`,
          `point=${j}`,
          `coordinates=${JSON.stringify(xy)}`,
        );
      }
    }
  }
}

/**
 * 線分群を管理するクラス
 * 効率的な交差判定のためのデータ構造と機能を提供
 */
class ArcCollection {
  /**
   * 座標データの配列
   * _xx, _yy: Float64Array形式で座標を保持
   * _ii: 各線分の開始インデックス
   * _nn: 各線分の頂点数
   */
  _xx?: Float64Array;
  _yy?: Float64Array; // coordinates data
  _ii?: Uint32Array;
  _nn?: Uint32Array; // indexes, sizes
  _zz: Float64Array | null = null;
  _zlimit = 0; // simplification
  _bb: Float64Array | null = null;
  _allBounds: Bounds | null = null; // bounding boxes
  _arcIter: ArcIter | null = null;
  _filteredArcIter: ArcIter | null = null; // path iterators
  buf?: ArrayBuffer;

  /**
   * 線分群からArcCollectionを初期化
   * @param coords - 線分群の座標配列
   */
  constructor(coords: Position[][]) {
    this.initArcs(coords);
  }

  initArcs(arcs: Position[][]) {
    const xx: number[] = [],
      yy: number[] = [];
    const nn = arcs.map((points) => {
      const n = points ? points.length : 0;
      for (let i = 0; i < n; i++) {
        xx.push(points[i][0]);
        yy.push(points[i][1]);
      }
      return n;
    });
    this.initXYData(nn, xx, yy);
  }

  initXYData(nn: number[], xx: number[], yy: number[]) {
    const size = nn.length;
    this._xx = new Float64Array(xx);
    this._yy = new Float64Array(yy);
    this._nn = new Uint32Array(nn);
    this._zz = null;
    this._zlimit = 0;
    this._filteredArcIter = null;

    // generate array of starting idxs of each arc
    this._ii = new Uint32Array(size);
    let idx = 0;
    for (let j = 0; j < size; j++) {
      this._ii[j] = idx;
      idx += nn[j];
    }

    if (idx != this._xx.length || this._xx.length != this._yy.length) {
      error("ArcCollection#initXYData() Counting error");
    }

    this.initBounds();
    // Pre-allocate some path iterators for repeated use.
    this._arcIter = new ArcIter(this._xx, this._yy);
  }

  initBounds() {
    const data = this.calcArcBounds_(this._xx!, this._yy!, this._nn!);
    this._bb = data.bb;
    this._allBounds = data.bounds;
  }

  /**
   * データの境界を計算
   * @returns バウンディングボックス情報
   */
  calcArcBounds_(xx: Float64Array, yy: Float64Array, nn: Uint32Array) {
    const numArcs = nn.length,
      bb = new Float64Array(numArcs * 4),
      bounds = new Bounds();
    let arcOffs = 0,
      arcLen: number,
      j: number,
      b: number[];
    for (let i = 0; i < numArcs; i++) {
      arcLen = nn[i];
      if (arcLen > 0) {
        j = i * 4;
        b = calcArcBounds(xx, yy, arcOffs, arcLen) as number[];
        bb[j++] = b[0];
        bb[j++] = b[1];
        bb[j++] = b[2];
        bb[j] = b[3];
        arcOffs += arcLen;
        bounds.mergeBounds(b);
      }
    }
    return {
      bb,
      bounds,
    };
  }

  getBounds() {
    return this._allBounds ? this._allBounds.clone() : new Bounds();
  }

  // @cb function(i, j, xx, yy)
  forEachSegment(
    cb: (i: number, j: number, xx: Float64Array, yy: Float64Array) => void,
  ) {
    let count = 0;
    for (let i = 0, n = this.size(); i < n; i++) {
      count += this.forEachArcSegment(i, cb);
    }
    return count;
  }

  size() {
    return (this._ii && this._ii.length) || 0;
  }

  // @cb function(i, j, xx, yy)
  forEachArcSegment(
    arcId: number,
    cb: (i: number, j: number, xx: Float64Array, yy: Float64Array) => void,
  ): number {
    const fw = arcId >= 0,
      absId = fw ? arcId : ~arcId,
      zlim = this.getRetainedInterval(),
      n = this._nn![absId],
      step = fw ? 1 : -1;
    let v1 = fw ? this._ii![absId] : this._ii![absId] + n - 1,
      v2 = v1,
      count = 0;

    for (let j = 1; j < n; j++) {
      v2 += step;
      if (zlim === 0 || this._zz![v2] >= zlim) {
        cb(v1, v2, this._xx!, this._yy!);
        v1 = v2;
        count++;
      }
    }
    return count;
  }

  getRetainedInterval() {
    return this._zlimit;
  }

  // Give access to raw data arrays...
  getVertexData() {
    return {
      xx: this._xx,
      yy: this._yy,
      zz: this._zz,
      bb: this._bb,
      nn: this._nn,
      ii: this._ii,
    };
  }

  getUint32Array(count: number) {
    const bytes = count * 4;
    if (!this.buf || this.buf.byteLength < bytes) {
      this.buf = new ArrayBuffer(bytes);
    }
    return new Uint32Array(this.buf, 0, count);
  }

  // Return average magnitudes of dx, dy (with simplification)
  getAvgSegment2() {
    let dx = 0,
      dy = 0;
    const count = this.forEachSegment(
      (i: number, j: number, xx: Float64Array, yy: Float64Array) => {
        dx += Math.abs(xx[i] - xx[j]);
        dy += Math.abs(yy[i] - yy[j]);
      },
    );
    return [dx / count || 0, dy / count || 0];
  }

  /**
   * 交差判定のためのストライプ数を計算
   * 線分の平均長さに基づいて最適な分割数を決定
   */
  calcSegmentIntersectionStripeCount() {
    return stripeCountOf(
      this.getBounds().height(),
      this.getAvgSegment2()[1],
    );
  }

  /**
   * 線分の交差を検出
   * ストライプ分割による効率的な判定を実装
   *
   * @param limit - 返す交差点の件数の上限（同じ位置の交差は 1 件に数える）
   * @returns 検出された交差点の配列（同じ位置の重複なし）
   */
  findSegmentIntersections(limit = Infinity) {
    const bounds = this.getBounds(),
      ymin = bounds.ymin || 0,
      yrange = (bounds.ymax || 0) - ymin,
      stripeCount = this.calcSegmentIntersectionStripeCount(),
      stripeSizes = new Uint32Array(stripeCount),
      stripeId = stripeIdOf(stripeCount, ymin, yrange);
    // 線分が属するストライプを辿る走査は、高々 stripeCount 回で終わる。
    // 万一の迷走（非有限数に由来する NaN など）に備えて上限を設ける。
    const maxStripeSteps = stripeCount + 1;
    let i;

    // Count segments in each stripe
    this.forEachSegment(
      (id1: number, id2: number, _xx: Float64Array, yy: Float64Array) => {
        let s1 = stripeId(yy[id1]);
        const s2 = stripeId(yy[id2]);
        let steps = 0;
        while (true) {
          stripeSizes[s1] = stripeSizes[s1] + 2;
          if (s1 == s2) break;
          steps++;
          if (steps > maxStripeSteps) {
            error(
              "findSegmentIntersections() exceeded the stripe iteration limit:",
              `stripeCount=${stripeCount}`,
              `s1=${s1}`,
              `s2=${s2}`,
            );
          }
          s1 += s2 > s1 ? 1 : -1;
        }
      },
    );

    // Allocate arrays for segments in each stripe
    const stripeData = this.getUint32Array(utilsSum(stripeSizes));
    let offs = 0;
    const stripes: Uint32Array[] = [];
    utilsForEach(stripeSizes, (stripeSize: number) => {
      const start = offs;
      offs += stripeSize;
      stripes.push(stripeData.subarray(start, offs));
    });
    // Assign segment ids to each stripe
    initializeArray(stripeSizes, 0);

    this.forEachSegment(
      (id1: number, id2: number, _xx: Float64Array, yy: Float64Array) => {
        let s1 = stripeId(yy[id1]);
        const s2 = stripeId(yy[id2]);
        let count, stripe;
        let steps = 0;
        while (true) {
          count = stripeSizes[s1];
          stripeSizes[s1] = count + 2;
          stripe = stripes[s1];
          stripe[count] = id1;
          stripe[count + 1] = id2;
          if (s1 == s2) break;
          steps++;
          if (steps > maxStripeSteps) {
            error(
              "findSegmentIntersections() exceeded the stripe iteration limit:",
              `stripeCount=${stripeCount}`,
              `s1=${s1}`,
              `s2=${s2}`,
            );
          }
          s1 += s2 > s1 ? 1 : -1;
        }
      },
    );

    // Detect intersections among segments in each stripe.
    const raw = this.getVertexData();
    // 同じ線分の組は複数のストライプで見つかることがあり、別の組が同じ位置で
    // 交わることもある。上限は、同じ位置の交差を 1 件に数えた件数に掛ける。
    // 位置が重なる交差ばかりだと、件数の上限に届かないまま数え上げが続く。
    // 見つけた交差の総数（重複を含む）にも上限を置き、時間と seenKeys の大きさを抑える。
    const maxFound = limit * MAX_FOUND_PER_LIMIT;
    let found = 0;
    const seenKeys = new Set<string>();
    const unique = new Map<string, IntersectionPoint>();
    const collect = (o: IntersectionPoint): boolean => {
      found++;
      const key = getIntersectionKey(o);
      if (!seenKeys.has(key)) {
        seenKeys.add(key);
        unique.set(`${o.x}:${o.y}`, o);
      }
      return unique.size >= limit || found >= maxFound;
    };
    if (raw.xx && raw.yy) {
      for (i = 0; i < stripeCount; i++) {
        if (intersectSegments(stripes[i], raw.xx, raw.yy, collect)) break;
      }
    }
    return Array.from(unique.values());
  }
}

/**
 * ストライプ数の目安。y の全体の幅を、線分の y の長さの平均の 20 倍で割る
 *
 * @param yrange - 線分全体の y の幅
 * @param avgDy - 線分の y の長さの平均
 */
function stripeCountOf(yrange: number, avgDy: number): number {
  let count = 1;
  if (avgDy > 0 && yrange > 0) {
    count = Math.ceil(yrange / avgDy / 20);
  }
  return count || 1;
}

/**
 * y からストライプの番号（0 〜 stripeCount - 1）を引く関数を返す
 *
 * @param stripeCount - ストライプ数
 * @param ymin - 線分全体の y の最小
 * @param yrange - 線分全体の y の幅
 */
function stripeIdOf(
  stripeCount: number,
  ymin: number,
  yrange: number,
): (y: number) => number {
  return stripeCount > 1
    ? (y: number) => Math.floor(((stripeCount - 1) * (y - ymin)) / yrange)
    : () => 0;
}

function error(...args: unknown[]) {
  const msg = args.join(" ");
  throw new Error(msg);
}

function isArrayLike(obj: unknown): obj is ArrayLike<unknown> {
  if (!obj) return false;
  if (isArray(obj)) return true;
  if (isString(obj)) return false;
  if ((obj as { length: number }).length === 0) return true;
  return (obj as { length: number }).length > 0;
}

function isString(obj: unknown): obj is string {
  return obj != null && obj.toString === String.prototype.toString;
}

function isArray(obj: unknown): obj is unknown[] {
  return Array.isArray(obj);
}

// Calc sum, skip falsy and NaN values
// Assumes: no other non-numeric objects in array
//
function utilsSum(arr: Uint32Array, info?: { nan: number }) {
  if (!isArrayLike(arr)) error("utils.sum() expects an array, received:", arr);
  let tot = 0,
    nan = 0,
    val;
  for (let i = 0, n = arr.length; i < n; i++) {
    val = arr[i];
    if (val) {
      tot += val;
    } else if (isNaN(val)) {
      nan++;
    }
  }
  if (info) {
    info.nan = nan;
  }
  return tot;
}

// Support for iterating over array-like objects, like typed arrays
// Support for iterating over array-like objects, like typed arrays
function utilsForEach<T>(
  arr: ArrayLike<T>,
  func: (val: T, i: number) => void,
  ctx?: unknown,
) {
  if (!isArrayLike(arr)) {
    throw new Error(`#forEach() takes an array-like argument. ${arr}`);
  }
  for (let i = 0, n = arr.length; i < n; i++) {
    func.call(ctx, arr[i], i);
  }
}

function initializeArray(
  arr: number[] | Uint32Array | Float64Array,
  init: number,
) {
  for (let i = 0, len = arr.length; i < len; i++) {
    arr[i] = init;
  }
  return arr;
}

// Find intersections among a group of line segments
//
// TODO: handle case where a segment starts and ends at the same point (i.e. duplicate coords);
//
// @ids: Array of indexes: [s0p0, s0p1, s1p0, s1p1, ...] where xx[sip0] <= xx[sip1]
// @xx, @yy: Arrays of x- and y-coordinates
//
function intersectSegments(
  ids: Uint32Array,
  xx: Float64Array,
  yy: Float64Array,
  collect: (intersection: IntersectionPoint) => boolean,
): boolean {
  const lim = ids.length - 2;
  let s1p1,
    s1p2,
    s2p1,
    s2p2,
    s1p1x,
    s1p2x,
    s2p1x,
    s2p2x,
    s1p1y,
    s1p2y,
    s2p1y,
    s2p2y,
    hit,
    seg1,
    seg2,
    i,
    j;

  // Sort segments by xmin, to allow efficient exclusion of segments with
  // non-overlapping x extents.
  sortSegmentIds(xx, ids); // sort by ascending xmin

  i = 0;
  while (i < lim) {
    s1p1 = ids[i];
    s1p2 = ids[i + 1];
    s1p1x = xx[s1p1];
    s1p2x = xx[s1p2];
    s1p1y = yy[s1p1];
    s1p2y = yy[s1p2];
    // count++;

    j = i;
    while (j < lim) {
      j += 2;
      s2p1 = ids[j];
      s2p1x = xx[s2p1];

      if (s1p2x < s2p1x) break; // x extent of seg 2 is greater than seg 1: done with seg 1
      //if (s1p2x <= s2p1x) break; // this misses point-segment intersections when s1 or s2 is vertical

      s2p1y = yy[s2p1];
      s2p2 = ids[j + 1];
      s2p2x = xx[s2p2];
      s2p2y = yy[s2p2];

      // skip segments with non-overlapping y ranges
      if (s1p1y >= s2p1y) {
        if (s1p1y > s2p2y && s1p2y > s2p1y && s1p2y > s2p2y) continue;
      } else {
        if (s1p1y < s2p2y && s1p2y < s2p1y && s1p2y < s2p2y) continue;
      }

      // skip segments that are adjacent in a path (optimization)
      // TODO: consider if this eliminates some cases that should
      // be detected, e.g. spikes formed by unequal segments
      if (s1p1 == s2p1 || s1p1 == s2p2 || s1p2 == s2p1 || s1p2 == s2p2) {
        continue;
      }

      // test two candidate segments for intersection
      hit = segmentIntersection(
        s1p1x,
        s1p1y,
        s1p2x,
        s1p2y,
        s2p1x,
        s2p1y,
        s2p2x,
        s2p2y,
      );
      if (hit) {
        seg1 = [s1p1, s1p2];
        seg2 = [s2p1, s2p2];
        // collect() returns true once enough intersections have been found.
        if (collect(formatIntersection(hit, seg1, seg2, xx, yy))) return true;
        if (hit.length == 4) {
          // two collinear segments may have two endpoint intersections
          if (
            collect(formatIntersection(hit.slice(2), seg1, seg2, xx, yy))
          ) {
            return true;
          }
        }
      }
    }
    i += 2;
  }
  return false;
}

/**
 * 2つの2D線分間の交差を判定し、交差点を計算します
 *
 * @param ax, ay - 第1線分の始点座標
 * @param bx, by - 第1線分の終点座標
 * @param cx, cy - 第2線分の始点座標
 * @param dx, dy - 第2線分の終点座標
 *
 * @returns 以下のいずれか：
 * - null: 交差なし
 * - [x, y]: 1点での交差
 * - [x1, y1, x2, y2]: 線分が重なる場合の2点での交差
 *
 * 特殊ケースの扱い：
 * 1. 両線分の端点で接触する場合 → 交差としない
 * 2. T字型に接触する場合 → 交差として扱う
 * 3. 線分が同一直線上で部分的に重なる場合 → 重なる部分の端点を交差点として扱う（1または2点）
 *    - 例: 線分ABとCDが重なる場合、重なり部分の両端点が交差点となる
 *    - [x1, y1, x2, y2] の形式で返される
 */
function segmentIntersection(
  ax: number,
  ay: number,
  bx: number,
  by: number,
  cx: number,
  cy: number,
  dx: number,
  dy: number,
) {
  // 端点を共有する 2 本は、平行（行列式が 0）でなければ、その端点で接するだけで交差ではない。
  // 以降の手順でも必ず null になる（交点は求まり、端点で接する組として捨てられる）ので、
  // 交点を計算せずに返す。三角網は、頂点ごとに、端点を共有する線分が何本もある
  if (
    endpointHit(ax, ay, bx, by, cx, cy, dx, dy) &&
    determinant2D(bx - ax, by - ay, dx - cx, dy - cy) !== 0
  ) {
    return null;
  }
  const hit = segmentHit(ax, ay, bx, by, cx, cy, dx, dy);
  let p = null;
  if (hit) {
    p = crossIntersection(ax, ay, bx, by, cx, cy, dx, dy);
    if (!p) {
      // collinear if p is null
      p = collinearIntersection(ax, ay, bx, by, cx, cy, dx, dy);
    } else if (endpointHit(ax, ay, bx, by, cx, cy, dx, dy)) {
      p = null; // filter out segments that only intersect at an endpoint
    }
  }
  return p;
}

// Source: Sedgewick, _Algorithms in C_
// (Tried various other functions that failed owing to floating point errors)
function segmentHit(
  ax: number,
  ay: number,
  bx: number,
  by: number,
  cx: number,
  cy: number,
  dx: number,
  dy: number,
) {
  return (
    orient2D(ax, ay, bx, by, cx, cy) * orient2D(ax, ay, bx, by, dx, dy) <= 0 &&
    orient2D(cx, cy, dx, dy, ax, ay) * orient2D(cx, cy, dx, dy, bx, by) <= 0
  );
}

// returns a positive value if the points a, b, and c are arranged in
// counterclockwise order, a negative value if the points are in clockwise
// order, and zero if the points are collinear.
// Source: Jonathan Shewchuk http://www.cs.berkeley.edu/~jrs/meshpapers/robnotes.pdf
function orient2D(
  ax: number,
  ay: number,
  bx: number,
  by: number,
  cx: number,
  cy: number,
) {
  return determinant2D(ax - cx, ay - cy, bx - cx, by - cy);
}

/**
 * 2次元の行列式を計算
 *
 * @param a, b - 行列の第1行
 * @param c, d - 行列の第2行
 * @returns 行列式の値
 */
function determinant2D(a: number, b: number, c: number, d: number) {
  return a * d - b * c;
}

// Get intersection point if segments are non-collinear, else return null
// Assumes that segments have been intersect
function crossIntersection(
  ax: number,
  ay: number,
  bx: number,
  by: number,
  cx: number,
  cy: number,
  dx: number,
  dy: number,
) {
  let p = lineIntersection(ax, ay, bx, by, cx, cy, dx, dy);
  let nearest;
  if (p) {
    // Re-order operands so intersection point is closest to a (better precision)
    // Source: Jonathan Shewchuk http://www.cs.berkeley.edu/~jrs/meshpapers/robnotes.pdf
    nearest = nearestPoint(p[0], p[1], ax, ay, bx, by, cx, cy, dx, dy);
    if (nearest == 1) {
      p = lineIntersection(bx, by, ax, ay, cx, cy, dx, dy);
    } else if (nearest == 2) {
      p = lineIntersection(cx, cy, dx, dy, ax, ay, bx, by);
    } else if (nearest == 3) {
      p = lineIntersection(dx, dy, cx, cy, ax, ay, bx, by);
    }
  }
  if (p) {
    clampIntersectionPoint(p, ax, ay, bx, by, cx, cy, dx, dy);
  }
  return p;
}

function lineIntersection(
  ax: number,
  ay: number,
  bx: number,
  by: number,
  cx: number,
  cy: number,
  dx: number,
  dy: number,
) {
  const den = determinant2D(bx - ax, by - ay, dx - cx, dy - cy);
  const eps = 1e-18;
  let p;
  if (den === 0) return null;
  const m = orient2D(cx, cy, dx, dy, ax, ay) / den;
  if (den <= eps && den >= -eps) {
    // tiny denominator = low precision; using one of the endpoints as intersection
    p = findEndpointInRange(ax, ay, bx, by, cx, cy, dx, dy);
    /*if (!p) {
      debug("[lineIntersection()]");
      debugSegmentIntersection([], ax, ay, bx, by, cx, cy, dx, dy);
    }*/
  } else {
    p = [ax + m * (bx - ax), ay + m * (by - ay)];
  }
  return p;
}

function findEndpointInRange(
  ax: number,
  ay: number,
  bx: number,
  by: number,
  cx: number,
  cy: number,
  dx: number,
  dy: number,
) {
  let p = null;
  if (!outsideRange(ax, cx, dx) && !outsideRange(ay, cy, dy)) {
    p = [ax, ay];
  } else if (!outsideRange(bx, cx, dx) && !outsideRange(by, cy, dy)) {
    p = [bx, by];
  } else if (!outsideRange(cx, ax, bx) && !outsideRange(cy, ay, by)) {
    p = [cx, cy];
  } else if (!outsideRange(dx, ax, bx) && !outsideRange(dy, ay, by)) {
    p = [dx, dy];
  }
  return p;
}

/**
 * 点が線分の範囲外にあるかを判定
 *
 * @param a - 判定する点の座標
 * @param b - 線分の一方の端点
 * @param c - 線分のもう一方の端点
 */
function outsideRange(a: number, b: number, c: number) {
  let out;
  if (b < c) {
    out = a < b || a > c;
  } else if (b > c) {
    out = a > b || a < c;
  } else {
    out = a != b;
  }
  return out;
}

// Return id of nearest point to x, y, among x0, y0, x1, y1, ...
function nearestPoint(x: number, y: number, ...args: number[]) {
  let minIdx = -1,
    minDist = Infinity,
    dist;
  for (let i = 0, j = 0, n = args.length; j < n; i++, j += 2) {
    dist = distanceSq(x, y, args[j], args[j + 1]);
    if (dist < minDist) {
      minDist = dist;
      minIdx = i;
    }
  }
  return minIdx;
}

function distanceSq(ax: number, ay: number, bx: number, by: number) {
  const dx = ax - bx,
    dy = ay - by;
  return dx * dx + dy * dy;
}

function clampIntersectionPoint(
  p: number[],
  ax: number,
  ay: number,
  bx: number,
  by: number,
  cx: number,
  cy: number,
  dx: number,
  dy: number,
) {
  // Handle intersection points that fall outside the x-y range of either
  // segment by snapping to nearest endpoint coordinate. Out-of-range
  // intersection points can be caused by floating point rounding errors
  // when a segment is vertical or horizontal. This has caused problems when
  // repeatedly applying bbox clipping along the same segment
  let x = p[0],
    y = p[1];
  // assumes that segment ranges intersect
  x = clampToCloseRange(x, ax, bx);
  x = clampToCloseRange(x, cx, dx);
  y = clampToCloseRange(y, ay, by);
  y = clampToCloseRange(y, cy, dy);
  p[0] = x;
  p[1] = y;
}

function clampToCloseRange(a: number, b: number, c: number) {
  let lim;
  if (outsideRange(a, b, c)) {
    lim = Math.abs(a - b) < Math.abs(a - c) ? b : c;
    if (Math.abs(a - lim) > 1e-15) {
      //debug("[clampToCloseRange()] large clamping interval", a, b, c);
    }
    a = lim;
  }
  return a;
}

// Assume segments s1 and s2 are collinear and overlap; find one or two internal endpoints
function collinearIntersection(
  ax: number,
  ay: number,
  bx: number,
  by: number,
  cx: number,
  cy: number,
  dx: number,
  dy: number,
) {
  const minX = Math.min(ax, bx, cx, dx),
    maxX = Math.max(ax, bx, cx, dx),
    minY = Math.min(ay, by, cy, dy),
    maxY = Math.max(ay, by, cy, dy);
  const useY = maxY - minY > maxX - minX;
  let coords: number[] | null = [];

  if (useY ? inside(ay, minY, maxY) : inside(ax, minX, maxX)) {
    coords.push(ax, ay);
  }
  if (useY ? inside(by, minY, maxY) : inside(bx, minX, maxX)) {
    coords.push(bx, by);
  }
  if (useY ? inside(cy, minY, maxY) : inside(cx, minX, maxX)) {
    coords.push(cx, cy);
  }
  if (useY ? inside(dy, minY, maxY) : inside(dx, minX, maxX)) {
    coords.push(dx, dy);
  }
  if (coords.length != 2 && coords.length != 4) {
    coords = null;
    //debug("Invalid collinear segment intersection", coords);
  } else if (
    coords.length == 4 &&
    coords[0] == coords[2] &&
    coords[1] == coords[3]
  ) {
    // segs that meet in the middle don't count
    coords = null;
  }
  return coords;
}

function endpointHit(
  ax: number,
  ay: number,
  bx: number,
  by: number,
  cx: number,
  cy: number,
  dx: number,
  dy: number,
) {
  return (
    (ax == cx && ay == cy) ||
    (ax == dx && ay == dy) ||
    (bx == cx && by == cy) ||
    (bx == dx && by == dy)
  );
}

function inside(x: number, minX: number, maxX: number) {
  return x > minX && x < maxX;
}

// @xx array of x coords
// @ids an array of segment endpoint ids [a0, b0, a1, b1, ...]
// Sort @ids in place so that xx[a(n)] <= xx[b(n)] and xx[a(n)] <= xx[a(n+1)]
function sortSegmentIds(xx: Float64Array, ids: Uint32Array) {
  orderSegmentIds(xx, ids);
  quicksortSegmentIds(xx, ids, 0, ids.length - 2);
}

function orderSegmentIds(xx: Float64Array, ids: Uint32Array) {
  for (let i = 0, n = ids.length; i < n; i += 2) {
    if (xx[ids[i]] > xx[ids[i + 1]]) {
      swap(ids, i, i + 1);
    }
  }
}

function swap(ids: Uint32Array, i: number, j: number) {
  const tmp = ids[i];
  ids[i] = ids[j];
  ids[j] = tmp;
}

function quicksortSegmentIds(
  a: Float64Array,
  ids: Uint32Array,
  lo: number,
  hi: number,
) {
  let i = lo,
    j = hi,
    pivot,
    tmp;
  while (i < hi) {
    pivot = a[ids[((lo + hi) >> 2) << 1]]; // avoid n^2 performance on sorted arrays
    while (i <= j) {
      while (a[ids[i]] < pivot) i += 2;
      while (a[ids[j]] > pivot) j -= 2;
      if (i <= j) {
        tmp = ids[i];
        ids[i] = ids[j];
        ids[j] = tmp;
        tmp = ids[i + 1];
        ids[i + 1] = ids[j + 1];
        ids[j + 1] = tmp;
        i += 2;
        j -= 2;
      }
    }

    if (j - lo < 40) insertionSortSegmentIds(a, ids, lo, j);
    else quicksortSegmentIds(a, ids, lo, j);
    if (hi - i < 40) {
      insertionSortSegmentIds(a, ids, i, hi);
      return;
    }
    lo = i;
    j = hi;
  }
}

function insertionSortSegmentIds(
  arr: Float64Array,
  ids: Uint32Array,
  start: number,
  end: number,
) {
  let id, id2;
  for (let j = start + 2; j <= end; j += 2) {
    id = ids[j];
    id2 = ids[j + 1];
    let i;
    for (i = j - 2; i >= start && arr[id] < arr[ids[i]]; i -= 2) {
      ids[i + 2] = ids[i];
      ids[i + 3] = ids[i + 1];
    }
    ids[i + 2] = id;
    ids[i + 3] = id2;
  }
}

function formatIntersection(
  xy: number[],
  s1: number[],
  s2: number[],
  xx: Float64Array,
  yy: Float64Array,
) {
  const x = xy[0],
    y = xy[1];
  s1 = formatIntersectingSegment(x, y, s1[0], s1[1], xx, yy);
  s2 = formatIntersectingSegment(x, y, s2[0], s2[1], xx, yy);
  const a = s1[0] < s2[0] ? s1 : s2;
  const b = a == s1 ? s2 : s1;
  return { x, y, a, b };
}

function formatIntersectingSegment(
  x: number,
  y: number,
  id1: number,
  id2: number,
  xx: Float64Array,
  yy: Float64Array,
) {
  let i = id1 < id2 ? id1 : id2,
    j = i === id1 ? id2 : id1;
  if (xx[i] == x && yy[i] == y) {
    j = i;
  } else if (xx[j] == x && yy[j] == y) {
    i = j;
  }
  return [i, j];
}

/**
 * 交差判定結果から重複を除去
 *
 * @param arr - 交差点情報の配列
 * @returns 重複を除去した交差点情報の配列
 */
// Get an indexable key from an intersection object
// Assumes that vertex ids of o.a and o.b are sorted
function getIntersectionKey(o: IntersectionPoint) {
  return `${o.a.join(",")};${o.b.join(",")}`;
}

// Constructor takes arrays of coords: xx, yy, zz (optional)
//
class ArcIter {
  _i = 0;
  _n = 0;
  _inc = 1;
  _xx: Float64Array;
  _yy: Float64Array;
  i = 0;
  x = 0;
  y = 0;

  constructor(xx: Float64Array, yy: Float64Array) {
    this._xx = xx;
    this._yy = yy;
  }
}

function calcArcBounds(
  xx: Float64Array,
  yy: Float64Array,
  start: number,
  len: number,
) {
  let i = start | 0;
  const n = isNaN(len) ? xx.length - i : len + i;
  let x: number,
    y: number,
    xmin: number,
    ymin: number,
    xmax: number,
    ymax: number;
  if (n > 0) {
    xmin = xmax = xx[i];
    ymin = ymax = yy[i];
  } else return [undefined, undefined, undefined, undefined];
  for (i++; i < n; i++) {
    x = xx[i];
    y = yy[i];
    if (x < xmin) xmin = x;
    if (x > xmax) xmax = x;
    if (y < ymin) ymin = y;
    if (y > ymax) ymax = y;
  }
  return [xmin, ymin, xmax, ymax];
}

class Bounds {
  xmin?: number;
  ymin?: number;
  xmax?: number;
  ymax?: number;

  constructor(...args: number[] | [Bounds] | []) {
    if (args.length > 0) {
      this.setBounds(args as number[]);
    }
  }

  // Return a bounding box with the same extent as this one.
  cloneBounds() {
    return this.clone();
  }

  clone() {
    // alias so child classes can override clone()
    return new Bounds(
      this.xmin!,
      this.ymin!,
      this.xmax!,
      this.ymax!,
    );
  }

  width() {
    return this.xmax! - this.xmin! || 0;
  }

  height() {
    return this.ymax! - this.ymin! || 0;
  }

  setBounds(a: number | number[] | Bounds, b?: number, c?: number, d?: number) {
    let xmin: number, ymin: number, xmax: number, ymax: number;

    if (arguments.length == 1) {
      // assume first arg is a Bounds or array
      if (isArrayLike(a)) {
        const arr = a as number[];
        xmin = arr[0];
        ymin = arr[1];
        xmax = arr[2];
        ymax = arr[3];
      } else {
        const bounds = a as Bounds;
        xmin = bounds.xmin!;
        ymin = bounds.ymin!;
        xmax = bounds.xmax!;
        ymax = bounds.ymax!;
      }
    } else {
      xmin = a as number;
      ymin = b!;
      xmax = c!;
      ymax = d!;
    }

    this.xmin = xmin;
    this.ymin = ymin;
    this.xmax = xmax;
    this.ymax = ymax;
    if (xmin > xmax || ymin > ymax) this.update();
    // error("Bounds#setBounds() min/max reversed:", a, b, c, d);
    return this;
  }

  update() {
    let tmp: number;
    if (this.xmin! > this.xmax!) {
      tmp = this.xmin!;
      this.xmin = this.xmax;
      this.xmax = tmp;
    }
    if (this.ymin! > this.ymax!) {
      tmp = this.ymin!;
      this.ymin = this.ymax;
      this.ymax = tmp;
    }
  }

  mergeBounds(bb: number | number[] | Bounds, ...args: number[]) {
    let a: number, b: number, c: number, d: number;
    if (bb instanceof Bounds) {
      a = bb.xmin!;
      b = bb.ymin!;
      c = bb.xmax!;
      d = bb.ymax!;
    } else if (args.length == 3) {
      a = bb as number;
      b = args[0];
      c = args[1];
      d = args[2];
    } else if ((bb as number[]).length == 4) {
      // assume array: [xmin, ymin, xmax, ymax]
      a = (bb as number[])[0];
      b = (bb as number[])[1];
      c = (bb as number[])[2];
      d = (bb as number[])[3];
    } else {
      error("Bounds#mergeBounds() invalid argument:", bb);
    }

    if (this.xmin === void 0) {
      this.setBounds(a!, b!, c!, d!);
    } else {
      if (a! < this.xmin) this.xmin = a!;
      if (b! < this.ymin!) this.ymin = b!;
      if (c! > this.xmax!) this.xmax = c!;
      if (d! > this.ymax!) this.ymax = d!;
    }
    return this;
  }
}
