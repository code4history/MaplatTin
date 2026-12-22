/**
 * 全部を組んでも strict にならなかった網を、辺の反転の探索で strict にする（MaplatTin#101）。
 *
 * 今の重なりの解消（{@link IncrementalMesh#repairBad}・`resolveOverlaps`）は、「反転した後の 2 つの三角形が
 * 両方とも合格する」反転だけを採る。そのため、合格でない三角形の数が同じか、いったん増える反転を挟まないと
 * 届かない網（局所更新を重ねると届く strict な網が、その例）には届かない。
 *
 * ここでは、合格でない三角形の周りの辺を、合格でない三角形の数がいちばん減る（減らなければ、いちばん増えない）
 * 順に反転していく。直前に消した辺は、しばらく張り直さない（同じ所を往復しないため）。届かなければ、
 * その長さと、同じ減り方の候補の選び方を変えて、もとの網からやり直す。
 *
 * 決めごと:
 * - 判定に使うのは、三角形の向きの符号（厳密な述語）と、つぶれの判定（strict の最終判定と同じ関数）だけ。
 *   座標の値そのものは比べないので、座標を平行移動・拡大しても、向きの符号とつぶれの判定が変わらない限り、
 *   同じ結果になる。同じ減り方の候補からは、辺の両端の頂点の id と、何回目の反転・やり直しかだけで決まる番号
 *   （{@link tieOrder}）が小さいものを選ぶ（もとの網の三角形の並びの順に依らない。毎回同じ辺へ寄らないよう、
 *   回ごとに並びが変わる）。乱数も時計も使わないので、同じ網からは同じ結果になる。
 * - 手間の上限は、反転の回数（{@link FLIP_SEARCH_STEPS} × {@link FLIP_SEARCH_TENURES} の数）と、調べた反転の
 *   候補の数（{@link FLIP_SEARCH_WORK}）で決める。時計で打ち切ると、機械の速さで結果が変わるため。
 * - 網の外周の辺（補助頂点の輪）・必須エッジは反転しない。補助頂点だけの三角形・同じ必須エッジの点だけの
 *   三角形を、増やさない。
 * - 網は変えない。届いたら、新しい三角形の並びを返す。
 */
import type { Position } from "geojson";
import { orient2d } from "robust-predicates";
import { BOUNDARY_GROUP, EDGE_REQUIRED, edgeKey, type IncrementalMesh } from "./mesh.ts";

type Triangle = [number, number, number];

/** 1 回の探索の、反転の回数の上限。 */
export const FLIP_SEARCH_STEPS = 1000;
/**
 * 消した辺を張り直さない間の長さ（反転の回数）。この並びの順に、もとの網からやり直す（同じ長さでも、
 * やり直しの回ごとに、同じ減り方の候補の選び方が変わる）。
 *
 * 実測（全部を組んで strict_error になった 152 入力。6 地図の部分集合 42・実地図を局所更新で揺らした 5・
 * 格子の乱数 105）: 届いた 54 件のうち、1 回目で 40 件・2 回目で 12 件・3 回目で 2 件。4 回目より後は、
 * 12 回まで増やしても 3 件しか増えず、届かない入力の時間だけが延びる。
 */
export const FLIP_SEARCH_TENURES: readonly number[] = [5, 5, 12];
/**
 * 合格でない三角形がこの数を超える網は、探さない（対応点そのものが食い違っていて、strict な網が無い入力）。
 * 実測で、届いた入力の合格でない三角形は、多くて 26（必須エッジつきの実地図の部分集合）。
 */
export const FLIP_SEARCH_MAX_BAD = 32;
/**
 * 探索の全体（やり直しを合わせて）で調べてよい、反転の候補の数の上限。1 回の反転のたびに、合格でない三角形の
 * 周りの辺を全部調べるので、合格でない三角形が多い網ほど、1 回の反転に手間が掛かる。反転の回数だけで
 * 区切ると、届かない入力の時間が、合格でない三角形の数に比例して延びる。
 *
 * 実測（必須エッジつきの実地図の部分集合 274・実地図の対応点を揺らした 160 の、strict_error の入力）:
 * 上限なしで届く 129 件のうち、この上限で 115 件が届く。届かない入力の探索の時間は、最大で 8.7 秒から
 * 0.5 秒になる（中央は 0.2 秒）。
 */
export const FLIP_SEARCH_WORK = 150000;

const sign2 = (p: Position, q: Position, r: Position): number =>
  Math.sign(orient2d(p[0], p[1], q[0], q[1], r[0], r[1]));

/**
 * 同じ減り方の候補の中の順番。辺の両端の頂点の id（小さい方・大きい方）と、何回目の反転か・何回目の
 * やり直しかを混ぜた、32 ビットの整数（`Math.imul` だけで作るので、どの実行環境でも同じ値になる）。
 *
 * 頂点の id の小さい順のような固定の順番にすると、探索が、id の小さい辺の周りを往復して進まない
 * （実測で、届く入力が半分に減った）。
 */
function tieOrder(a: number, b: number, step: number, round: number): number {
  const u = a < b ? a : b;
  const v = a < b ? b : a;
  let h = Math.imul(u + 1, 0x9e3779b1) ^ Math.imul(v + 1, 0x85ebca6b) ^ Math.imul(step + 1, 0xc2b2ae35) ^ Math.imul(round + 1, 0x27d4eb2f);
  h ^= h >>> 15;
  h = Math.imul(h, 0x2c1b3c6d);
  h ^= h >>> 12;
  h = Math.imul(h, 0x297a2d39);
  h ^= h >>> 15;
  return h >>> 0;
}

export interface FlipSearchResult {
  /** 新しい三角形の並び（頂点の id。紙の面での向きは、網の `forwSign`） */
  triangles: Triangle[];
  /** 届いた探索の、反転の回数 */
  flips: number;
  /** 何回目のやり直しで届いたか（0 から） */
  round: number;
}

/**
 * 三角形の頂点の並びを、隣どうしで向きがそろうように直す（共有する辺を、逆向きにたどる）。
 * 網が 1 つにつながった向き付けできる面でなければ undefined。
 */
function consistentTriangles(mesh: IncrementalMesh): Triangle[] | undefined {
  const ids = [...mesh.triangles.keys()];
  if (ids.length === 0) return undefined;
  const oriented = new Map<number, Triangle>();
  const first = ids[0];
  oriented.set(first, [...mesh.triangles.get(first)!] as Triangle);
  const queue = [first];
  for (let i = 0; i < queue.length; i++) {
    const tri = oriented.get(queue[i])!;
    for (let k = 0; k < 3; k++) {
      const u = tri[k],
        v = tri[(k + 1) % 3];
      const owners = mesh.byEdge.get(edgeKey(u, v))!;
      if (owners.length > 2) return undefined;
      for (const other of owners) {
        if (other === queue[i]) continue;
        const raw = mesh.triangles.get(other)!;
        // 隣は、共有する辺を v → u の向きにたどる
        const at = raw.indexOf(v);
        const same = raw[(at + 1) % 3] === u;
        const next: Triangle = same ? ([...raw] as Triangle) : [raw[0], raw[2], raw[1]];
        const known = oriented.get(other);
        if (known) {
          // 既に決めた向きと食い違うなら、向き付けできない
          const j = known.indexOf(v);
          if (known[(j + 1) % 3] !== u) return undefined;
          continue;
        }
        oriented.set(other, next);
        queue.push(other);
      }
    }
  }
  if (oriented.size !== ids.length) return undefined;
  // 全体の向きを、紙の面の多数決が網の向き（forwSign）になるように決める
  let sum = 0;
  for (const [a, b, c] of oriented.values()) {
    sum += sign2(mesh.vertices.get(a)!.forw, mesh.vertices.get(b)!.forw, mesh.vertices.get(c)!.forw);
  }
  const reverse = (sum < 0 ? -1 : 1) !== mesh.forwSign;
  return ids.map((id) => {
    const [a, b, c] = oriented.get(id)!;
    return reverse ? [a, c, b] : [a, b, c];
  });
}

/**
 * 辺の反転の探索で、全部の三角形が合格する網を探す。
 *
 * 合格は、紙の面の向きが網の向きで、両面の向きの積が σ で、両面ともつぶれておらず、補助頂点だけの三角形で
 * ないこと。外周（補助頂点の輪）は変えないので、外周が両面で単純な網なら、届いた網は両面で重なりが無い。
 *
 * @param collapsed 三角形（片方の面の 3 点）がつぶれているか（strict の最終判定と同じ関数を渡す）
 * @returns 届かなければ undefined
 */
export function searchStrictFlips(
  mesh: IncrementalMesh,
  collapsed: (triangle: [number, number][]) => boolean
): FlipSearchResult | undefined {
  if (!mesh.boundarySimple) return undefined;
  const initial = consistentTriangles(mesh);
  if (!initial) return undefined;
  const vertexAt = (id: number) => mesh.vertices.get(id)!;
  const isBoundary = new Map<number, boolean>();
  for (const [id, vertex] of mesh.vertices) isBoundary.set(id, vertex.groups.includes(BOUNDARY_GROUP));
  const xy = (p: Position): [number, number] => [p[0], p[1]];
  const goodCache = new Map<string, boolean>();
  const good = (t: Triangle): boolean => {
    // 頂点の並びを回しても同じ鍵になるように、いちばん小さい id を先頭にする
    const m = Math.min(t[0], t[1], t[2]);
    const k = t.indexOf(m);
    const key = `${t[k]},${t[(k + 1) % 3]},${t[(k + 2) % 3]}`;
    const cached = goodCache.get(key);
    if (cached !== undefined) return cached;
    const p = vertexAt(t[0]),
      q = vertexAt(t[1]),
      r = vertexAt(t[2]);
    const forw = sign2(p.forw, q.forw, r.forw);
    const result =
      forw === mesh.forwSign &&
      forw * sign2(p.bakw, q.bakw, r.bakw) === mesh.sigma &&
      !(isBoundary.get(t[0]) && isBoundary.get(t[1]) && isBoundary.get(t[2])) &&
      !collapsed([xy(p.forw), xy(q.forw), xy(r.forw)]) &&
      !collapsed([xy(p.bakw), xy(q.bakw), xy(r.bakw)]);
    goodCache.set(key, result);
    return result;
  };
  /** 同じ必須エッジの点だけの三角形か（禁止制約。補助頂点だけの三角形は、合格でない三角形として数える）。 */
  const forbidden = (t: Triangle): boolean => {
    const group = mesh.forbiddenGroup(t[0], t[1], t[2]);
    return group !== undefined && group !== BOUNDARY_GROUP;
  };
  const initialBad = initial.reduce((count, t) => count + (good(t) ? 0 : 1), 0);
  if (initialBad === 0 || initialBad > FLIP_SEARCH_MAX_BAD) return undefined;

  let work = 0;
  for (let round = 0; round < FLIP_SEARCH_TENURES.length && work < FLIP_SEARCH_WORK; round++) {
    const tenure = FLIP_SEARCH_TENURES[round];
    // もとの網から、表を作り直す
    const triangles = new Map<number, Triangle>();
    const byEdge = new Map<number, number[]>();
    const byVertex = new Map<number, Set<number>>();
    const bad = new Set<number>();
    let nextId = 0;
    const add = (t: Triangle): void => {
      const id = nextId++;
      triangles.set(id, t);
      for (let k = 0; k < 3; k++) {
        const key = edgeKey(t[k], t[(k + 1) % 3]);
        const list = byEdge.get(key);
        if (list) list.push(id);
        else byEdge.set(key, [id]);
        let set = byVertex.get(t[k]);
        if (!set) byVertex.set(t[k], (set = new Set()));
        set.add(id);
      }
      if (!good(t)) bad.add(id);
    };
    const remove = (id: number): void => {
      const t = triangles.get(id)!;
      triangles.delete(id);
      for (let k = 0; k < 3; k++) {
        const key = edgeKey(t[k], t[(k + 1) % 3]);
        const list = byEdge.get(key)!;
        if (list.length === 1) byEdge.delete(key);
        else list.splice(list.indexOf(id), 1);
        byVertex.get(t[k])!.delete(id);
      }
      bad.delete(id);
    };
    for (const t of initial) add([...t] as Triangle);

    /** 辺 → その辺を張り直してよくなる回 */
    const tabu = new Map<number, number>();
    let best = bad.size;
    let flips = 0;
    for (let step = 0; step < FLIP_SEARCH_STEPS && bad.size > 0 && work < FLIP_SEARCH_WORK; step++) {
      // 候補は、合格でない三角形と、その頂点を持つ三角形の辺
      const zone = new Set<number>();
      for (const id of bad) {
        for (const v of triangles.get(id)!) {
          for (const t of byVertex.get(v)!) zone.add(t);
        }
      }
      const seen = new Set<number>();
      let pick:
        | { delta: number; order: number; first: number; second: number; after: [Triangle, Triangle]; key: number }
        | undefined;
      for (const id of zone) {
        const t = triangles.get(id)!;
        for (let k = 0; k < 3; k++) {
          const a = t[k],
            b = t[(k + 1) % 3],
            p = t[(k + 2) % 3];
          const key = edgeKey(a, b);
          if (seen.has(key)) continue;
          seen.add(key);
          work++;
          const pair = byEdge.get(key)!;
          // 網の外周の辺・必須エッジは反転しない
          if (pair.length !== 2 || (mesh.edgeFlags.get(key) ?? 0) & EDGE_REQUIRED) continue;
          const other = pair[0] === id ? pair[1] : pair[0];
          const old = triangles.get(other)!;
          const q = old.find((w) => w !== a && w !== b)!;
          const diagonal = edgeKey(p, q);
          // 新しい対角線が、既に網の辺にある（反転すると、同じ辺を 3 つの三角形が持つ）
          if (byEdge.has(diagonal)) continue;
          const after: [Triangle, Triangle] = [
            [a, q, p],
            [q, b, p]
          ];
          const violations =
            (forbidden(after[0]) ? 1 : 0) + (forbidden(after[1]) ? 1 : 0) - (forbidden(t) ? 1 : 0) - (forbidden(old) ? 1 : 0);
          if (violations > 0) continue;
          const delta =
            (good(after[0]) ? 0 : 1) + (good(after[1]) ? 0 : 1) - (bad.has(id) ? 1 : 0) - (bad.has(other) ? 1 : 0);
          // 張り直さない間の辺でも、今までの最少より減るなら採る
          if ((tabu.get(diagonal) ?? 0) > step && bad.size + delta >= best) continue;
          // 同じ減り方なら、辺と回から決まる番号（tieOrder）が小さい方。もとの網の三角形の並びの順に依らない
          const order = tieOrder(a, b, step, round);
          if (!pick || delta < pick.delta || (delta === pick.delta && order < pick.order)) {
            pick = { delta, order, first: id, second: other, after, key };
          }
        }
      }
      if (!pick) break;
      remove(pick.first);
      remove(pick.second);
      add(pick.after[0]);
      add(pick.after[1]);
      flips++;
      tabu.set(pick.key, step + tenure);
      if (bad.size < best) best = bad.size;
    }
    if (bad.size === 0) return { triangles: [...triangles.values()], flips, round };
  }
  return undefined;
}
