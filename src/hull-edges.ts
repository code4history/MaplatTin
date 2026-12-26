import { orient2d } from "robust-predicates";
import type { Position } from "geojson";
import type { Edge } from "@maplat/transform";

/**
 * 点群の凸包の辺を、点の添字の組で返す。凸包の辺の上に一直線に並ぶ点も含め、
 * 隣り合う点どうしの区間を 1 本ずつの辺にする。
 *
 * 座標が同じ点は最初の添字だけを使う。一直線に並ぶ点しか無いとき（凸包が面を持たないとき）は空。
 * 「一直線」は正確な判定（orient2d が 0）で、わずかに内側にある点は辺の途中の点として扱わない
 * （その点は凸包の内側の点で、辺は隣り合う凸包の頂点どうしになる）。
 */
export function convexHullEdges(coordinates: readonly Position[]): Edge[] {
  // 組み立ての試行は、同じ点群で何度も凸包の辺を求める。直近の入力と座標が 1 つも違わなければ、その結果を複製して返す
  const flat = new Float64Array(coordinates.length * 2);
  coordinates.forEach(([x, y], i) => {
    flat[i * 2] = x;
    flat[i * 2 + 1] = y;
  });
  const known = RECENT.find((entry) => sameCoordinates(entry.flat, flat));
  if (known) return known.edges.map(([a, b]): Edge => [a, b]);
  const edges = computeConvexHullEdges(coordinates);
  RECENT.unshift({ flat, edges });
  if (RECENT.length > RECENT_LIMIT) RECENT.pop();
  return edges.map(([a, b]): Edge => [a, b]);
}

/** 直近に求めた凸包の辺（入力の座標と結果）。面ごと・試行ごとの呼び出しが、同じ点群を繰り返し渡す。 */
const RECENT: { flat: Float64Array; edges: Edge[] }[] = [];
const RECENT_LIMIT = 4;

function sameCoordinates(a: Float64Array, b: Float64Array): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) if (!Object.is(a[i], b[i])) return false;
  return true;
}

function computeConvexHullEdges(coordinates: readonly Position[]): Edge[] {
  // 同じ座標の点は、最初の添字だけを使う。座標の順に並べて（同じ座標は添字の順に並ぶ）、隣り合う点と比べる
  const all = coordinates.map(([x, y], i) => ({ i, x, y }));
  const ordered = [...all].sort((a, b) => a.x - b.x || a.y - b.y);
  const duplicate = new Uint8Array(all.length);
  const sorted: typeof all = [];
  for (const item of ordered) {
    const last = sorted[sorted.length - 1];
    if (last && last.x === item.x && last.y === item.y) duplicate[item.i] = 1;
    else sorted.push(item);
  }
  const items = all.filter(({ i }) => !duplicate[i]);
  if (items.length < 3) return [];

  const turn = (a: (typeof items)[number], b: (typeof items)[number], c: (typeof items)[number]) =>
    orient2d(a.x, a.y, b.x, b.y, c.x, c.y);

  // 凸包の頂点（一直線上の点を含まない）を単調鎖で求める
  const chain = (points: typeof sorted) => {
    const out: typeof sorted = [];
    for (const p of points) {
      while (out.length >= 2 && turn(out[out.length - 2], out[out.length - 1], p) <= 0) out.pop();
      out.push(p);
    }
    out.pop();
    return out;
  };
  const hull = [...chain(sorted), ...chain([...sorted].reverse())];
  if (hull.length < 3) return [];

  const edges: Edge[] = [];
  for (let k = 0; k < hull.length; k++) {
    const p = hull[k];
    const q = hull[(k + 1) % hull.length];
    const dx = q.x - p.x;
    const dy = q.y - p.y;
    const length2 = dx * dx + dy * dy;
    // 辺 p-q の上にある点を、p からの距離の順に並べる。辺の上（p と q の間）の点は、p と q の外接矩形の中に
    // ある。全部の点に正確な向きの判定を掛けず（辺の数 × 点の数）、矩形の外の点を先に除く
    const loX = Math.min(p.x, q.x);
    const hiX = Math.max(p.x, q.x);
    const loY = Math.min(p.y, q.y);
    const hiY = Math.max(p.y, q.y);
    const between = items
      .filter(
        (r) =>
          r.x >= loX && r.x <= hiX && r.y >= loY && r.y <= hiY &&
          r !== p && r !== q && turn(p, q, r) === 0,
      )
      .map((r) => ({ r, t: ((r.x - p.x) * dx + (r.y - p.y) * dy) / length2 }))
      .filter(({ t }) => t > 0 && t < 1)
      .sort((a, b) => a.t - b.t)
      .map(({ r }) => r);
    const line = [p, ...between, q];
    for (let m = 0; m + 1 < line.length; m++) edges.push([line[m].i, line[m + 1].i]);
  }
  return edges;
}

/** 凸包の辺の鍵（向きによらない）。外す辺の集合に使う。 */
export function hullEdgeKey([a, b]: Edge): string {
  return a < b ? `${a}-${b}` : `${b}-${a}`;
}
