/**
 * loose 指定の補完点（MaplatTin#95）。
 *
 * loose の紙の面の三角網は、紙の面の座標だけで決まる（地理の面へ写して直す手順が無い）。凸包の辺 A–B の
 * 内側の点が、地理の面で A′–B′ の外へ出ていると、その辺の近くの三角形は地理の面で裏返る。辺のすぐ外に
 * 補完点 Q を置き、地理の面の位置 Q′ を出っ張りの外に決めると、Q を頂点にする三角形に組み替わって、
 * 裏返りが消える。
 *
 * strict の手順（supplement-pairs.ts の `addSupplementPairs`）は、置き場所を決めるために三角網を何度も
 * 組み直す。loose では、Q を足したときに組み替わる範囲が紙の面の座標だけで分かるので、対応点だけの紙の面の
 * 三角網（重心を求めるために必ず作るもの）の上で、Q の挿入を計算でなぞり、三角網を 1 回も余分に組まずに
 * 置き場所を決める。
 */
import { incircle, orient2d } from "robust-predicates";
import type { Feature, Point, Position } from "geojson";
import type { Edge, Tins } from "@maplat/transform";
import {
  MAX_SUPPLEMENT_PAIRS,
  proposeSupplementCandidate,
  rayGeo,
  SUPPLEMENT_LAMBDA,
  SUPPLEMENT_MU,
  type SupplementPairRecord,
  type VertexId
} from "./supplement-pairs.ts";

/** 外接円の内側にあるときの `incircle × orient2d` の符号（robust-predicates は y 軸が下向きの約束）。 */
const INSIDE = Math.sign(incircle(0, 0, 1, 0, 0, 1, 0.25, 0.25) * orient2d(0, 0, 1, 0, 0, 1));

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
 * 2. 三角網の外周の辺（紙の面の凸包の辺）ごとに、地理の面で弦の外へ出る点があれば、候補 Q を 1 点作る
 *    （置き方は strict と同じ `proposeSupplementCandidate`）。
 * 3. Q を三角網に挿入したときに消える三角形（外接円が Q を含み、必須エッジを越えずにつながる範囲）を
 *    求める。その中に裏返った三角形が無い候補は、足しても何も直らないので捨てる。必須エッジに重なる
 *    外周の辺にも足さない。
 * 4. 消える範囲の縁の辺と Q で新しい三角形ができる。それが全部正しい向きに見える高さの範囲（核）から、
 *    Q′ の高さを決める（式は strict の `fitToKernel` と同じ）。核が空の候補は捨てる。
 *
 * 候補どうしで消える範囲が重なるときは、先の候補を残す。合計は `MAX_SUPPLEMENT_PAIRS` まで。
 * 三角網は組まない。手間は、三角形の数と、外周の辺の数 × 点の数に比例する。
 *
 * @param tins 対応点（と必須エッジの中継点）だけの、紙の面の制約付き三角網
 * @param features その三角網を組んだ点（`tins` の頂点の `index` で引ける）
 * @param edges 必須エッジ（`features` の添字の組）
 * @param edgeBase 最初の補完点の `edgeNodes` の位置
 */
export function proposeLooseSupplements(
  tins: Tins,
  features: Feature<Point>[],
  edges: Edge[],
  edgeBase: number
): LooseSupplements {
  const count = features.length;
  const points = features.map((feature) => ({
    id: feature.properties!.target.index as VertexId,
    paper: feature.geometry.coordinates,
    geo: feature.properties!.target.geom as Position
  }));
  // 頂点の `index` → `features` の位置。対応点は `index` が位置そのもの。中継点（"e{n}"）は表で引く
  let named: Map<VertexId, number> | undefined;
  const positionOf = (id: VertexId): number | undefined => {
    if (typeof id === "number" && points[id]?.id === id) return id;
    if (!named) {
      named = new Map();
      points.forEach((point, k) => named!.set(point.id, k));
    }
    return named.get(id);
  };

  // 1. 三角形ごとの頂点・紙の面の向き・向きの積
  const total = tins.features.length;
  const corners = new Int32Array(total * 3);
  const paperSign = new Int8Array(total);
  const product = new Int8Array(total);
  let positive = 0;
  let negative = 0;
  for (let t = 0; t < total; t++) {
    const { a, b, c } = tins.features[t].properties!;
    const ia = positionOf(a.index as VertexId);
    const ib = positionOf(b.index as VertexId);
    const ic = positionOf(c.index as VertexId);
    if (ia === undefined || ib === undefined || ic === undefined) return { pairs: [], records: [], flips: 0 };
    corners[t * 3] = ia;
    corners[t * 3 + 1] = ib;
    corners[t * 3 + 2] = ic;
    const p = points[ia];
    const q = points[ib];
    const r = points[ic];
    paperSign[t] = Math.sign(orient2d(p.paper[0], p.paper[1], q.paper[0], q.paper[1], r.paper[0], r.paper[1]));
    product[t] = paperSign[t] * Math.sign(orient2d(p.geo[0], p.geo[1], q.geo[0], q.geo[1], r.geo[0], r.geo[1]));
    if (product[t] > 0) positive++;
    else if (product[t] < 0) negative++;
  }
  const majority = positive >= negative ? 1 : -1;
  const flips = total - (majority > 0 ? positive : negative);
  const result: LooseSupplements = { pairs: [], records: [], flips };
  if (flips === 0) return result;

  // 頂点 → その頂点を持つ三角形（辺の向こうの三角形を、端点の周りから探す）
  const offset = new Int32Array(count + 1);
  for (let n = 0; n < corners.length; n++) offset[corners[n] + 1]++;
  for (let v = 0; v < count; v++) offset[v + 1] += offset[v];
  const incident = new Int32Array(corners.length);
  const fill = offset.slice(0, count);
  for (let n = 0; n < corners.length; n++) incident[fill[corners[n]]++] = Math.floor(n / 3);
  /** 三角形 t の辺 i–j の向こうの三角形。無ければ（外周の辺なら）-1。 */
  const across = (t: number, i: number, j: number): number => {
    for (let n = offset[i]; n < offset[i + 1]; n++) {
      const u = incident[n];
      if (u !== t && (corners[u * 3] === j || corners[u * 3 + 1] === j || corners[u * 3 + 2] === j)) return u;
    }
    return -1;
  };
  let constrained: Set<number> | undefined;
  const isConstrained = (i: number, j: number) => {
    if (edges.length === 0) return false;
    if (!constrained) {
      constrained = new Set<number>();
      for (const [a, b] of edges) constrained.add(a < b ? a * count + b : b * count + a);
    }
    return constrained.has(i < j ? i * count + j : j * count + i);
  };

  const claimed = new Uint8Array(total);
  // 消える範囲に入れた三角形の印（候補の番号）
  const visited = new Int32Array(total);
  let serial = 0;
  // 2. 外周の辺（向こうに三角形が無い辺）ごとに候補を作る
  for (let corner = 0; corner < corners.length; corner++) {
    if (result.pairs.length >= MAX_SUPPLEMENT_PAIRS) break;
    const start = Math.floor(corner / 3);
    const startSide = corner % 3;
    const h0 = corners[corner];
    const h1 = corners[start * 3 + ((startSide + 1) % 3)];
    if (across(start, h0, h1) >= 0) continue;
    // 必須エッジに重なる外周の辺は、外に点を足しても内側が組み替わらない（必須エッジを越えられない）
    if (isConstrained(h0, h1)) continue;
    const candidate = proposeSupplementCandidate({ points, majority }, [h0, h1]);
    const ray = candidate?.variants[0][0];
    // 地理の面で外へ出る点が弦の範囲に無い辺には、足さない
    if (ray?.anchor === undefined) continue;
    const [qx, qy] = ray.paper;
    const contains = (t: number) => {
      const p = points[corners[t * 3]].paper;
      const q = points[corners[t * 3 + 1]].paper;
      const r = points[corners[t * 3 + 2]].paper;
      return Math.sign(incircle(p[0], p[1], q[0], q[1], r[0], r[1], qx, qy)) * paperSign[t] === INSIDE;
    };
    // 3. Q を挿入すると消える三角形（辺に接する三角形から、必須エッジを越えずにたどる）
    if (!contains(start)) continue;
    const cavity = [start];
    visited[start] = ++serial;
    let lo = -Infinity;
    let hi = Infinity;
    let flipped = false;
    let usable = true;
    for (let n = 0; n < cavity.length && usable; n++) {
      const t = cavity[n];
      if (claimed[t]) usable = false;
      if (product[t] !== majority) flipped = true;
      for (let k = 0; k < 3 && usable; k++) {
        const i = corners[t * 3 + k];
        const j = corners[t * 3 + ((k + 1) % 3)];
        const neighbor = across(t, i, j);
        // 候補の辺そのもの（始めの三角形の外周の辺）には、縁の三角形を作らない
        if (neighbor < 0 && t === start && k === startSide) continue;
        if (neighbor >= 0 && !isConstrained(i, j)) {
          if (visited[neighbor] === serial) continue;
          if (contains(neighbor)) {
            visited[neighbor] = serial;
            cavity.push(neighbor);
            continue;
          }
        }
        // 4. 縁の辺 i–j と Q の三角形が、正しい向きに見える高さの範囲
        const N1 = points[i];
        const N2 = points[j];
        const paper = Math.sign(orient2d(N1.paper[0], N1.paper[1], N2.paper[0], N2.paper[1], qx, qy));
        // Q から見えない縁（消える範囲が Q から見て星形でない）は、扱わない
        if (paper !== paperSign[t]) {
          usable = false;
          break;
        }
        // f(s) = orient(N1, N2, foot + s·normal) = f0 + s·f1 が、paper × majority と同じ符号であること
        const f0 = orient2d(N1.geo[0], N1.geo[1], N2.geo[0], N2.geo[1], ray.foot[0], ray.foot[1]);
        const f1 =
          orient2d(
            N1.geo[0], N1.geo[1], N2.geo[0], N2.geo[1],
            ray.foot[0] + ray.normal[0], ray.foot[1] + ray.normal[1]
          ) - f0;
        const want = paper * majority;
        if (f1 === 0) {
          if (f0 * want <= 0) lo = Infinity;
          continue;
        }
        const crossing = -f0 / f1;
        if (f1 * want > 0) lo = Math.max(lo, crossing);
        else hi = Math.min(hi, crossing);
      }
    }
    if (!usable || !flipped || !(lo < hi)) continue;
    const margin = Math.min(
      Math.max(SUPPLEMENT_LAMBDA * Math.max(lo, ray.protrusion), SUPPLEMENT_MU * ray.chord),
      (hi - lo) / 2
    );
    for (const t of cavity) claimed[t] = 1;
    result.records.push({
      node: edgeBase + result.pairs.length,
      kind: "hullEdge",
      edge: candidate!.edge,
      anchor: ray.anchor
    });
    result.pairs.push([ray.paper, rayGeo({ ...ray, height: Math.max(lo, 0) + margin })]);
  }
  return result;
}

/** 三角網の全部の三角形のうち、相手の面の向きが多数派と逆（または面積 0）のものの数。 */
export function countOrientationFlips(tins: Tins): number {
  let positive = 0;
  let negative = 0;
  for (const triangle of tins.features) {
    const { a, b, c } = triangle.properties!;
    const [p, q, r] = triangle.geometry!.coordinates[0];
    const sign =
      Math.sign(orient2d(p[0], p[1], q[0], q[1], r[0], r[1])) *
      Math.sign(orient2d(a.geom[0], a.geom[1], b.geom[0], b.geom[1], c.geom[0], c.geom[1]));
    if (sign > 0) positive++;
    else if (sign < 0) negative++;
  }
  return tins.features.length - Math.max(positive, negative);
}
