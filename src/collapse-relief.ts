/**
 * つぶれた三角形の手当て（MaplatTin#131）: 片方の面でつぶれた三角形を、補完点を 1 点足して消す。
 *
 * 片方の面（つぶれた面）で 3 点 A・B・C が一直線に並び（B が A–C の上）、もう片方の面（面積のある面）では
 * 面積を持つ三角形 T=(A, B, C) を考える。A–C を挟んだ隣の三角形を T2=(A, C, D) とする。
 *
 * - つぶれた面: T と T2 を合わせた形は、三角形 (A, C, D) で、B は辺 A–C の上にある
 * - 面積のある面: T と T2 は、辺 A–C の両側にある
 *
 * 対角線 A–C を B–D に入れ替えられるなら、重なりの解消（`resolveOverlaps`）が済ませている。ここへ来るのは、
 * 入れ替えると面積のある面でつぶれる（または裏返る）形。必須エッジの中継点は、片方の面の折れ点を相手の面の
 * 線分の上へ累積長の比で写した点なので、折れ線に沿った 3 点は、どちらかの面で必ず一直線に並ぶ。そこへ
 * 対応点（GCP）まで一直線に並ぶと、T と T2 の 4 点だけでは、どう組んでもつぶれた三角形が残る。
 *
 * そこで、辺 A–C の上に補完点 X を 1 点足し、T と T2 を、X を囲む 4 つの三角形
 * (X, A, B)・(X, B, C)・(X, C, D)・(X, D, A) に替える。
 *
 * - 面積のある面: X は辺 A–C の上（B がつぶれた面で A–C を分ける比 λ の位置）。T と T2 を、それぞれ 2 つに分ける
 * - つぶれた面: X は線分 B–D の上（B から D へ s だけ進んだ位置）。s は、面積のある面での T の面積 ÷
 *   （T の面積 ＋ T2 の面積）。T が写る範囲の広さを、面積のある面での広さの割合に合わせる
 *
 * どちらの面でも、X は 4 点の作る形の内側（星形の核の中）にあり、4 つの三角形は面積を持ち、向きは T2 と
 * 同じになる。T と T2 の外側の辺（A–B・B–C・C–D・D–A）は変えないので、周りの三角形には触らない。
 *
 * 隣の三角形 T2 の頂点 D は、補助頂点でもよい（必須エッジの折れ点が凸包の際でつぶれる形。MaplatTin#134）。
 * X は補助頂点ではなく、輪の辺（補助頂点どうしの辺）は分けないので、輪は変わらない。
 *
 * 足せないとき（A–C が必須エッジ・A–C の向こうに三角形が無い・つぶれた三角形 T が補助頂点を含む・T2 も
 * つぶれている・作った三角形がつぶれる）は、何もしない。T が補助頂点を含む形（輪の辺が点を通る形。
 * MaplatTin#133）は、呼び出し側（`Tin`）が輪を広げて組み直す。それでも残る網は、strict と報告しない。
 */
import { orient2d } from "robust-predicates";
import type { Position } from "geojson";
import { isCollapsedTriangle } from "./strict-overlap.ts";
import type { VertexId } from "./supplement-pairs.ts";

/** つぶれた三角形の手当てで足す補完点の合計の上限。 */
export const MAX_COLLAPSE_RELIEFS = 32;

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

type Pair = [number, number];
const xy = (position: Position): Pair => [position[0], position[1]];
const orient = (p: Position, q: Position, r: Position): number =>
  orient2d(p[0], p[1], q[0], q[1], r[0], r[1]);
const collapsed = (triangle: Position[]): boolean => isCollapsedTriangle(triangle.map(xy));
const edgeKeyOf = (a: VertexId, b: VertexId): string => {
  const [s, t] = [String(a), String(b)];
  return s < t ? `${s}|${t}` : `${t}|${s}`;
};
const isBoundaryVertex = (id: VertexId): boolean => String(id).startsWith("b");

/** 必須エッジの鍵（{@link relieveCollapsedTriangles} の `requiredEdges` に入れる形）。 */
export function reliefEdgeKey(a: VertexId, b: VertexId): string {
  return edgeKeyOf(a, b);
}

/**
 * 片方の面だけでつぶれた三角形を、補完点を足して消す。
 *
 * @param triangles 三角網（変えない。替えた結果は戻り値）
 * @param requiredEdges 必須エッジ（と、分けてはいけない辺）の鍵（{@link reliefEdgeKey}）
 * @param firstNode 最初に足す点の `edgeNodes` の位置（`"e{n}"` の n）
 * @returns 足した点があれば、替えた三角網と足した点。1 点も足せなければ undefined
 */
export function relieveCollapsedTriangles(
  triangles: readonly ReliefTriangle[],
  requiredEdges: ReadonlySet<string>,
  firstNode: number,
): { triangles: ReliefTriangle[]; added: CollapseRelief[] } | undefined {
  let current = triangles.slice();
  const added: CollapseRelief[] = [];
  // 手当てできなかった三角形（頂点の組）は、二度は試さない
  const skipped = new Set<string>();
  const nameOf = (triangle: ReliefTriangle) => triangle.ids.map(String).sort().join("|");

  while (added.length < MAX_COLLAPSE_RELIEFS) {
    const byEdge = new Map<string, number[]>();
    current.forEach((triangle, index) => {
      for (let k = 0; k < 3; k++) {
        const key = edgeKeyOf(triangle.ids[k], triangle.ids[(k + 1) % 3]);
        const list = byEdge.get(key);
        if (list) list.push(index);
        else byEdge.set(key, [index]);
      }
    });
    let replaced = false;
    for (let index = 0; index < current.length; index++) {
      const triangle = current[index];
      const flatPaper = collapsed(triangle.paper);
      const flatGeo = collapsed(triangle.geo);
      if (!flatPaper && !flatGeo) continue;
      if (skipped.has(nameOf(triangle))) continue;
      const relief = flatPaper !== flatGeo
        ? proposeRelief(current, index, flatPaper ? "paper" : "geo", byEdge, requiredEdges, `e${firstNode + added.length}`)
        : undefined;
      if (!relief) {
        skipped.add(nameOf(triangle));
        continue;
      }
      current = current.filter((_, i) => i !== index && i !== relief.neighbor).concat(relief.triangles);
      added.push(relief.point);
      replaced = true;
      break;
    }
    if (!replaced) break;
  }
  return added.length > 0 ? { triangles: current, added } : undefined;
}

function proposeRelief(
  triangles: readonly ReliefTriangle[],
  index: number,
  flat: "paper" | "geo",
  byEdge: ReadonlyMap<string, number[]>,
  requiredEdges: ReadonlySet<string>,
  id: string,
): { neighbor: number; triangles: ReliefTriangle[]; point: CollapseRelief } | undefined {
  const full = flat === "paper" ? "geo" : "paper";
  const T = triangles[index];
  if (T.ids.some(isBoundaryVertex)) return undefined;

  // つぶれた面でいちばん長い辺が A–C、残りの頂点が B（A–C の上に載る点）
  let b = 0;
  let longest = -1;
  for (let k = 0; k < 3; k++) {
    const p = T[flat][(k + 1) % 3];
    const q = T[flat][(k + 2) % 3];
    const length = Math.hypot(q[0] - p[0], q[1] - p[1]);
    if (length > longest) {
      longest = length;
      b = k;
    }
  }
  const a = (b + 2) % 3;
  const c = (b + 1) % 3;
  const A = { id: T.ids[a], flat: T[flat][a], full: T[full][a] };
  const B = { id: T.ids[b], flat: T[flat][b], full: T[full][b] };
  const C = { id: T.ids[c], flat: T[flat][c], full: T[full][c] };
  if (!(longest > 0)) return undefined;
  // B が A–C を分ける比。端点に重なる形（長さ 0 の辺）は扱わない
  const lambda =
    ((B.flat[0] - A.flat[0]) * (C.flat[0] - A.flat[0]) + (B.flat[1] - A.flat[1]) * (C.flat[1] - A.flat[1])) /
    (longest * longest);
  if (!(lambda > 0 && lambda < 1)) return undefined;

  const key = edgeKeyOf(A.id, C.id);
  if (requiredEdges.has(key)) return undefined;
  const around = byEdge.get(key) ?? [];
  if (around.length !== 2) return undefined;
  const neighbor = around[0] === index ? around[1] : around[0];
  const T2 = triangles[neighbor];
  const d = T2.ids.findIndex((vertex) => vertex !== A.id && vertex !== C.id);
  // 隣の三角形の残りの頂点 D は、補助頂点でもよい（MaplatTin#134）。A・C は補助頂点ではないので、A–C は輪の
  // 辺ではなく、作る三角形 (X, C, D)・(X, D, A) が持つ補助頂点は D だけ。輪の辺・輪の点の並びは変わらない
  if (d < 0) return undefined;
  if (collapsed(T2.paper) || collapsed(T2.geo)) return undefined;
  const D = { id: T2.ids[d], flat: T2[flat][d], full: T2[full][d] };

  // 面積のある面で、T と T2 が A–C の両側にあること（同じ側なら、網が折り返している）
  const sideB = orient(A.full, C.full, B.full);
  const sideD = orient(A.full, C.full, D.full);
  if (!(sideB * sideD < 0)) return undefined;
  const share = Math.abs(sideB) / (Math.abs(sideB) + Math.abs(sideD));
  if (!(share > 0 && share < 1)) return undefined;

  const X = {
    id,
    full: [A.full[0] + lambda * (C.full[0] - A.full[0]), A.full[1] + lambda * (C.full[1] - A.full[1])] as Position,
    flat: [B.flat[0] + share * (D.flat[0] - B.flat[0]), B.flat[1] + share * (D.flat[1] - B.flat[1])] as Position,
  };
  type Corner = { id: VertexId; flat: Position; full: Position };
  const make = (p: Corner, q: Corner, r: Corner): ReliefTriangle => {
    const sides = { [flat]: [p.flat, q.flat, r.flat], [full]: [p.full, q.full, r.full] } as Record<
      "paper" | "geo",
      [Position, Position, Position]
    >;
    return { ids: [p.id, q.id, r.id], paper: sides.paper, geo: sides.geo };
  };
  const created = [make(X, A, B), make(X, B, C), make(X, C, D), make(X, D, A)];

  // 作った三角形が、両面で面積を持ち、向きが T2 と同じであること
  const signOf = (triangle: ReliefTriangle, side: "paper" | "geo") =>
    Math.sign(orient(triangle[side][0], triangle[side][1], triangle[side][2]));
  const reference = make(A, C, D);
  for (const triangle of created) {
    if (collapsed(triangle.paper) || collapsed(triangle.geo)) return undefined;
    if (signOf(triangle, "paper") !== signOf(reference, "paper")) return undefined;
    if (signOf(triangle, "geo") !== signOf(reference, "geo")) return undefined;
  }
  const sides = { [flat]: X.flat, [full]: X.full } as Record<"paper" | "geo", Position>;
  return {
    neighbor,
    triangles: created,
    point: { id, paper: sides.paper, geo: sides.geo, edge: [A.id, C.id], anchor: B.id },
  };
}
