/**
 * 裏返った三角形の手当て（MaplatTin#92）: 三角網の奥で、周りは正しいのに 1 つだけ向きが食い違う三角形を、
 * 補完点を 1 点足して解く。
 *
 * 紙面の三角形 T=(A, B, P) が地理面で裏返るのは、P の地理面の位置 P′ が、対辺 A′–B′ を越えて向こう側へ
 * 出ているとき。A–B を挟んだ隣の三角形を T2=(A, B, X) とする。
 *
 * - 紙面: P と X は、辺 A–B の両側にある
 * - 地理面: P′ と X′ は、辺 A′–B′ の同じ側にある（P′ が A′–B′ を越えた）
 *
 * 対角線 A–B を P–X に入れ替えられるなら、重なりの解消（`resolveOverlaps`）が済ませている。ここへ来るのは、
 * 紙面の四辺形 A・P・B・X が凸でないなど、入れ替えられない形。
 *
 * P′ が三角形 A′B′X′ の内側にあるなら、地理面で 4 点を紙面の並び（A・P・B・X）でたどった輪は、P′ で凹んだ
 * 矢じり形になる。その核（輪のどの辺も正しい向きに見える範囲）は、P′ と X′ を結ぶ線分を含む。そこで、
 * 辺 A–B の上に補完点 Q を 1 点足し、T と T2 を、Q を囲む 4 つの三角形
 * (Q, X, A)・(Q, B, X)・(Q, P, B)・(Q, A, P) に替える。
 *
 * - 地理面: Q′ は線分 P′–X′ の上（P′ から X′ へ s だけ進んだ位置）。s は、紙面での T の面積 ÷
 *   （T の面積 ＋ T2 の面積）。A′–B′ と P′ の間には何も写らないので、残りの範囲（矢じり形）を、紙面での
 *   広さの割合で T と T2 に分ける
 * - 紙面: Q は辺 A–B の上で、地理面の直線 X′–P′ が A′–B′ を分ける比 t の位置。Q′・P′・X′ が一直線なので、
 *   この比にすると、T を分けた 2 つの三角形は同じ倍率で写り、T2 を分けた 2 つも同じ倍率で写る
 *   （P から A–B へ下ろした足では、足が辺の外へ出る形があり、2 つの倍率も揃わない）
 *
 * どちらの面でも、Q は 4 点の作る形の核の中にあり、4 つの三角形は面積を持ち、向きは T2 と同じになる。
 * T と T2 の外側の辺（A–P・P–B・B–X・X–A）は変えないので、周りの三角形には触らない。
 *
 * 解けるのは、**P′ が A′–B′ を越えた深さが、X′ までの距離に比べて小さいとき**だけ（比が
 * {@link MAX_FLIP_DEPTH_RATIO} 以下）。深く越えているのは、対応点の打ち間違いなど、データの側の食い違いで、
 * 補完点で形だけ strict にすると、T が細い帯に押し込まれる。そういう入力は、今までどおり strict にしない。
 *
 * 裏返った三角形が多い（{@link MAX_FLIP_RELIEFS} を超える）網・裏返った三角形どうしが辺を共有する網
 * （辺そのものが逆を向いた形。2 つの対応点の取り違えなど）・1 つでも解けない三角形が残る網には、1 点も
 * 足さない（全部が解けるときだけ足す）。
 */
import { orient2d } from "robust-predicates";
import type { Position } from "geojson";
import { isCollapsedTriangle } from "./strict-overlap.ts";
import { reliefEdgeKey, type ReliefTriangle } from "./collapse-relief.ts";
import type { VertexId } from "./supplement-pairs.ts";

/** 裏返った三角形の手当てで足す補完点の上限（1 つの網で数か所まで。多い網は、データの誤りとして扱わない）。 */
export const MAX_FLIP_RELIEFS = 8;

/**
 * P′ が A′–B′ を越えた深さ ÷ A′–B′ から X′ までの距離の上限。
 * これより深く越えた三角形は、補完点では解かない。
 */
export const MAX_FLIP_DEPTH_RATIO = 0.5;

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

type Pair = [number, number];
const xy = (position: Position): Pair => [position[0], position[1]];
const orient = (p: Position, q: Position, r: Position): number =>
  orient2d(p[0], p[1], q[0], q[1], r[0], r[1]);
const collapsed = (triangle: Position[]): boolean => isCollapsedTriangle(triangle.map(xy));
const isBoundaryVertex = (id: VertexId): boolean => String(id).startsWith("b");
/** 紙面の向き × 地理面の向き（正しい三角形は、網の多数派と同じ符号。0 は、どちらかの面で面積が無い）。 */
const productOf = (triangle: ReliefTriangle): number =>
  Math.sign(orient(triangle.paper[0], triangle.paper[1], triangle.paper[2])) *
  Math.sign(orient(triangle.geo[0], triangle.geo[1], triangle.geo[2]));

/**
 * 周りは正しいのに 1 つだけ裏返った三角形を、補完点を足して解く。
 *
 * @param triangles 三角網（変えない。替えた結果は戻り値）
 * @param requiredEdges 必須エッジ（と、分けてはいけない辺）の鍵（collapse-relief.ts の `reliefEdgeKey`）
 * @param firstNode 最初に足す点の `edgeNodes` の位置（`"e{n}"` の n）
 * @param maxDepthRatio 越えた深さの比の上限（既定は {@link MAX_FLIP_DEPTH_RATIO}）
 * @returns 裏返った三角形の全部が解けたら、替えた三角網と足した点。1 つでも解けなければ undefined
 */
export function relieveFlippedTriangles(
  triangles: readonly ReliefTriangle[],
  requiredEdges: ReadonlySet<string>,
  firstNode: number,
  maxDepthRatio: number = MAX_FLIP_DEPTH_RATIO,
): { triangles: ReliefTriangle[]; added: FlipRelief[] } | undefined {
  let positive = 0;
  let negative = 0;
  const products = triangles.map((triangle) => {
    const product = productOf(triangle);
    if (product > 0) positive++;
    else if (product < 0) negative++;
    return product;
  });
  const majority = positive >= negative ? 1 : -1;
  const flipped = triangles.filter((_, index) => products[index] === -majority);
  if (flipped.length === 0 || flipped.length > MAX_FLIP_RELIEFS) return undefined;
  // 裏返った三角形どうしが辺を共有する網は扱わない。辺の両側が裏返るのは、その辺そのものが逆を向いた形
  // （2 つの対応点を取り違えて打った、など）で、周りが正しい 1 か所だけの食い違いではない
  const flippedEdges = new Set<string>();
  for (const triangle of flipped) {
    for (let k = 0; k < 3; k++) {
      const key = reliefEdgeKey(triangle.ids[k], triangle.ids[(k + 1) % 3]);
      if (flippedEdges.has(key)) return undefined;
      flippedEdges.add(key);
    }
  }

  let current = triangles.slice();
  const added: FlipRelief[] = [];
  for (const target of flipped) {
    const byEdge = new Map<string, number[]>();
    current.forEach((triangle, index) => {
      for (let k = 0; k < 3; k++) {
        const key = reliefEdgeKey(triangle.ids[k], triangle.ids[(k + 1) % 3]);
        const list = byEdge.get(key);
        if (list) list.push(index);
        else byEdge.set(key, [index]);
      }
    });
    const index = current.indexOf(target);
    if (index < 0) return undefined;
    const relief = proposeRelief(
      current,
      index,
      majority,
      byEdge,
      requiredEdges,
      `e${firstNode + added.length}`,
      maxDepthRatio,
    );
    if (!relief) return undefined;
    current = current.filter((_, i) => i !== index && i !== relief.neighbor).concat(relief.triangles);
    added.push(relief.point);
  }
  // 替えた後に、裏返った三角形が 1 つも残らないこと
  if (current.some((triangle) => productOf(triangle) === -majority)) return undefined;
  return { triangles: current, added };
}

interface Proposal {
  neighbor: number;
  triangles: ReliefTriangle[];
  point: FlipRelief;
  ratio: number;
}

function proposeRelief(
  triangles: readonly ReliefTriangle[],
  index: number,
  majority: number,
  byEdge: ReadonlyMap<string, number[]>,
  requiredEdges: ReadonlySet<string>,
  id: string,
  maxDepthRatio: number,
): Proposal | undefined {
  const T = triangles[index];
  if (T.ids.some(isBoundaryVertex)) return undefined;
  if (collapsed(T.paper) || collapsed(T.geo)) return undefined;

  // 裏返った三角形は、どの頂点も対辺を越えている。越えた深さの比がいちばん小さい頂点を P にする
  let best: Proposal | undefined;
  for (let p = 0; p < 3; p++) {
    const proposal = proposeAt(triangles, index, p, majority, byEdge, requiredEdges, id);
    if (proposal && proposal.ratio <= maxDepthRatio && (!best || proposal.ratio < best.ratio)) best = proposal;
  }
  return best;
}

function proposeAt(
  triangles: readonly ReliefTriangle[],
  index: number,
  p: number,
  majority: number,
  byEdge: ReadonlyMap<string, number[]>,
  requiredEdges: ReadonlySet<string>,
  id: string,
): Proposal | undefined {
  const T = triangles[index];
  const a = (p + 1) % 3;
  const b = (p + 2) % 3;
  type Corner = { id: VertexId; paper: Position; geo: Position };
  const corner = (triangle: ReliefTriangle, k: number): Corner => ({
    id: triangle.ids[k],
    paper: triangle.paper[k],
    geo: triangle.geo[k],
  });
  const A = corner(T, a);
  const B = corner(T, b);
  const P = corner(T, p);

  const key = reliefEdgeKey(A.id, B.id);
  if (requiredEdges.has(key)) return undefined;
  const around = byEdge.get(key) ?? [];
  if (around.length !== 2) return undefined;
  const neighbor = around[0] === index ? around[1] : around[0];
  const T2 = triangles[neighbor];
  const x = T2.ids.findIndex((vertex) => vertex !== A.id && vertex !== B.id);
  if (x < 0) return undefined;
  // 隣の三角形は、正しい向きで、面積を持つこと（裏返った三角形が隣り合う形は扱わない）。X は補助頂点でもよい
  // （A・B は補助頂点ではないので、A–B は輪の辺ではない）
  if (collapsed(T2.paper) || collapsed(T2.geo)) return undefined;
  const make = (q: Corner, r: Corner, s: Corner): ReliefTriangle => ({
    ids: [q.id, r.id, s.id],
    paper: [q.paper, r.paper, s.paper],
    geo: [q.geo, r.geo, s.geo],
  });
  const X = corner(T2, x);
  const reference = make(A, B, X);
  const signOf = (triangle: ReliefTriangle, side: "paper" | "geo") =>
    Math.sign(orient(triangle[side][0], triangle[side][1], triangle[side][2]));
  if (signOf(reference, "paper") * signOf(reference, "geo") !== majority) return undefined;

  // 紙面: P と X は A–B の両側
  const paperP = orient(A.paper, B.paper, P.paper);
  const paperX = orient(A.paper, B.paper, X.paper);
  if (!(paperP * paperX < 0)) return undefined;
  // 地理面: P′ は、三角形 A′B′X′ の内側（A′–B′ を越えて X′ の側にあり、A′–X′・X′–B′ は越えていない）
  const geoX = orient(A.geo, B.geo, X.geo);
  const geoP = orient(A.geo, B.geo, P.geo);
  const fromBX = orient(B.geo, X.geo, P.geo);
  const fromXA = orient(X.geo, A.geo, P.geo);
  if (!(geoX * geoP > 0 && geoX * fromBX > 0 && geoX * fromXA > 0)) return undefined;
  const ratio = Math.abs(geoP) / Math.abs(geoX);
  if (!(ratio > 0 && ratio < 1)) return undefined;

  // 地理面で T と T2 に分ける割合（紙面での広さの割合）
  const share = Math.abs(paperP) / (Math.abs(paperP) + Math.abs(paperX));
  if (!(share > 0 && share < 1)) return undefined;
  // 地理面の直線 X′–P′ が A′–B′ を分ける比（A′ から）。P′ が三角形の内側なので 0 と 1 の間
  const t = Math.abs(fromXA) / (Math.abs(fromXA) + Math.abs(fromBX));
  if (!(t > 0 && t < 1)) return undefined;

  const Q: Corner = {
    id,
    paper: [A.paper[0] + t * (B.paper[0] - A.paper[0]), A.paper[1] + t * (B.paper[1] - A.paper[1])],
    geo: [P.geo[0] + share * (X.geo[0] - P.geo[0]), P.geo[1] + share * (X.geo[1] - P.geo[1])],
  };
  const created = [make(Q, X, A), make(Q, B, X), make(Q, P, B), make(Q, A, P)];
  // 作った三角形が、両面で面積を持ち、向きが T2 と同じであること
  for (const triangle of created) {
    if (collapsed(triangle.paper) || collapsed(triangle.geo)) return undefined;
    if (signOf(triangle, "paper") !== signOf(reference, "paper")) return undefined;
    if (signOf(triangle, "geo") !== signOf(reference, "geo")) return undefined;
  }
  return {
    neighbor,
    triangles: created,
    point: { id, paper: Q.paper, geo: Q.geo, edge: [A.id, B.id], anchor: P.id },
    ratio,
  };
}
