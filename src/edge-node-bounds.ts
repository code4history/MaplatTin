/**
 * 必須エッジの中継点の突き合わせで、座標の丸めの誤差を区間で囲う補助計算。
 * 外向き丸め、座標の誤差半径、比の区間、相似と分離の検査。
 *
 * パッケージ入口から公開しない。`edge-nodes.ts` の追加照合だけが使う。
 * ここでの上界は、入力が積・和差・積と平行移動の 1 回丸めだけで作られ、理想の端点間距離の約
 * 6×2^-53 倍（2γ₃）までの誤差しか持ちえない、という前提の下でのみ保証される。`2γ₃C⁺` の項はこの
 * 前提の下で残す。前提より広い誤差（多段の外部変換、未知の測量誤差）は保証の外に置く。
 */
import type { Position } from "geojson";

const f64 = new Float64Array(1);
const u64 = new BigUint64Array(f64.buffer);

/** x より大きい次の表現可能数（外向き丸めの上側）。0 は最小正数、非有限はそのまま。 */
export function nextUp(x: number): number {
  if (Number.isNaN(x) || x === Infinity) return x;
  if (x === 0) return Number.MIN_VALUE;
  f64[0] = x;
  u64[0] += x > 0 ? 1n : -1n;
  return f64[0];
}

/** x より小さい次の表現可能数（外向き丸めの下側）。 */
export function nextDown(x: number): number {
  return -nextUp(-x);
}

/**
 * 丸めを 3 回重ねたときの相対誤差の係数 γ₃ = 3u/(1-3u)（u = 2^-53）。積・和差・積の 3 段で作った
 * 座標の誤差を見込む。上界として使うので、割り算の結果は上向きに丸める（3u と 1-3u は厳密に表せる）。
 */
export const GAMMA3: number = (() => {
  const u = 2 ** -53;
  return nextUp((3 * u) / (1 - 3 * u));
})();

/** 閉区間 [下端, 上端]。 */
export type Interval = [number, number];

/** 区間演算。すべて外向きに丸める。 */
export const iv = {
  add: (a: Interval, b: Interval): Interval => [nextDown(a[0] + b[0]), nextUp(a[1] + b[1])],
  sub: (a: Interval, b: Interval): Interval => [nextDown(a[0] - b[1]), nextUp(a[1] - b[0])],
  mul: (a: Interval, b: Interval): Interval => {
    const c = [a[0] * b[0], a[0] * b[1], a[1] * b[0], a[1] * b[1]];
    return [nextDown(Math.min(...c)), nextUp(Math.max(...c))];
  },
  /** 絶対値の下端。0 を含めば 0。 */
  absLo: (a: Interval): number =>
    a[0] <= 0 && a[1] >= 0 ? 0 : Math.min(Math.abs(a[0]), Math.abs(a[1])),
  absHi: (a: Interval): number => Math.max(Math.abs(a[0]), Math.abs(a[1])),
  has0: (a: Interval): boolean => a[0] <= 0 && a[1] >= 0,
};

/**
 * 実数を一度最近接丸めした座標 p の誤差半径 q(p) = ulp(|p|)/2。
 * 二の冪の境界では大きい側の間隔（次の表現可能数との差）を使う。
 * 0・非正規数・最小の正規数付近で半分が表現できない場合は最小正数に切り上げる。
 */
export function coordinateErrorRadius(p: number): number {
  if (!Number.isFinite(p)) return NaN;
  const abs = Math.abs(p);
  const gap = nextUp(abs) - abs;
  const half = gap / 2;
  return half > 0 ? half : Number.MIN_VALUE;
}

/** 差の区間（中心を外向きに計算し、半径を加減する）。 */
function diffInterval(p: number, q: number, eP: number, eQ: number): Interval {
  const r = nextUp(eP + eQ);
  return [nextDown(nextDown(p - q) - r), nextUp(nextUp(p - q) + r)];
}

export interface PointRadii {
  /** 各点・各成分の誤差半径 e[k][h]。 */
  e: number[][];
  /** 端点間距離の理想値の上界 C⁺。 */
  Cplus: number;
}

/**
 * 折れ線（端点込み）の各座標の誤差半径。C⁺ = (D0+Q)/(1-8γ₃)、e = q(p) + 2γ₃C⁺ を使う。
 * 生成モデルは max‖b_k‖ ≤ 2‖b_n−b_0‖（modelFactor はその倍率）。
 */
export function pointRadii(nodes: Position[], modelFactor = 2): PointRadii {
  const n = nodes.length - 1;
  // 端点の L1 距離の上界。成分ごとの差も、和も、上向きに丸める
  const d0 = nextUp(
    nextUp(Math.abs(nodes[n][0] - nodes[0][0])) + nextUp(Math.abs(nodes[n][1] - nodes[0][1])),
  );
  let q = 0;
  for (const p of [nodes[0], nodes[n]]) {
    for (const h of [0, 1]) {
      const r = coordinateErrorRadius(p[h]);
      q = nextUp(q + (Number.isFinite(r) ? r : Infinity));
    }
  }
  const denom = nextDown(1 - nextUp(4 * modelFactor * GAMMA3));
  const Cplus = nextUp(nextUp(d0 + q) / denom);
  const g = nextUp(nextUp(modelFactor * GAMMA3) * Cplus);
  return {
    e: nodes.map((p) => [
      nextUp(coordinateErrorRadius(p[0]) + g),
      nextUp(coordinateErrorRadius(p[1]) + g),
    ]),
    Cplus,
  };
}

export interface RatioBounds {
  /** 各点の理想比が入る区間（端点は [0,0]・[1,1]）。 */
  I: Interval[];
  /** 実測の比から理想比の区間までの距離の上界。 */
  E: number[];
  /** 実行時と同じ順で計算した比。 */
  r: number[];
  /** 各座標の誤差半径。 */
  e: number[][];
  /** 累積比が狭義増加で、区間長の下端が正のときだけ true。 */
  ok: boolean;
}

/** 実行時と同じ順（`Math.pow(x, 2)`・逐次和）の比。 */
function actualRatios(nodes: Position[]): number[] {
  const accum = [0];
  for (let k = 1; k < nodes.length; k++) {
    accum.push(
      accum[k - 1] +
        Math.sqrt(
          Math.pow(nodes[k][0] - nodes[k - 1][0], 2) + Math.pow(nodes[k][1] - nodes[k - 1][1], 2),
        ),
    );
  }
  return accum.map((a) => a / accum[accum.length - 1]);
}

/**
 * 各点の理想比の区間 I と、実測比からの距離の上界 E。
 * 端点は厳密に 0 と 1。実出力の r から区間まで測る。
 */
export function ratioBounds(nodes: Position[], modelFactor = 2): RatioBounds {
  const { e } = pointRadii(nodes, modelFactor);
  const n = nodes.length - 1;
  const lo = [0], hi = [0];
  let ok = true;
  for (let k = 1; k <= n; k++) {
    const dx = diffInterval(nodes[k][0], nodes[k - 1][0], e[k][0], e[k - 1][0]);
    const dy = diffInterval(nodes[k][1], nodes[k - 1][1], e[k][1], e[k - 1][1]);
    const xl = iv.absLo(dx), xh = iv.absHi(dx), yl = iv.absLo(dy), yh = iv.absHi(dy);
    // 境界計算の二乗は乗算を使う（実出力の `Math.pow` はそのまま）
    const l = Math.max(0, nextDown(Math.sqrt(nextDown(nextDown(xl * xl) + nextDown(yl * yl)))));
    const h = nextUp(Math.sqrt(nextUp(nextUp(xh * xh) + nextUp(yh * yh))));
    if (!(l > 0) || !Number.isFinite(h)) ok = false;
    lo.push(l);
    hi.push(h);
  }
  const aLo = [0], aHi = [0];
  for (let k = 1; k <= n; k++) {
    aLo.push(nextDown(aLo[k - 1] + lo[k]));
    aHi.push(nextUp(aHi[k - 1] + hi[k]));
  }
  const bLo = new Array<number>(n + 1).fill(0), bHi = new Array<number>(n + 1).fill(0);
  for (let k = n - 1; k >= 0; k--) {
    bLo[k] = nextDown(bLo[k + 1] + lo[k + 1]);
    bHi[k] = nextUp(bHi[k + 1] + hi[k + 1]);
  }
  const r = actualRatios(nodes);
  const I: Interval[] = [], E: number[] = [];
  for (let i = 0; i <= n; i++) {
    if (i === 0) {
      I.push([0, 0]);
      E.push(0);
      continue;
    }
    if (i === n) {
      I.push([1, 1]);
      E.push(0);
      continue;
    }
    const L = Math.max(0, nextDown(aLo[i] / nextUp(aLo[i] + bHi[i])));
    const U = Math.min(1, nextUp(aHi[i] / nextDown(aHi[i] + bLo[i])));
    I.push([L, U]);
    E.push(nextUp(Math.max(Math.abs(r[i] - L), Math.abs(r[i] - U))));
  }
  for (let i = 1; i <= n; i++) if (!(r[i] > r[i - 1])) ok = false;
  return { I, E, r, e, ok };
}

type Complex = [Interval, Interval];

const cplxMul = (a: Complex, b: Complex): Complex => [
  iv.sub(iv.mul(a[0], b[0]), iv.mul(a[1], b[1])),
  iv.add(iv.mul(a[0], b[1]), iv.mul(a[1], b[0])),
];
const conj = (a: Complex): Complex => [a[0], [-a[1][1], -a[1][0]]];

/**
 * 両面の列が、同じ向きか全点で鏡映の相似に整合するか（追加照合の条件 2）。
 * 基準ベクトルは始点から最も遠い点まで（紙の面。同点は小さい添字）に取り、
 * ほぼ閉じた輪で端点差が退化するのを避ける。
 */
export function similarityConsistent(
  P: Position[],
  M: Position[],
  eP: number[][],
  eM: number[][],
): boolean {
  const n = P.length - 1;
  const d = (X: Position[], e: number[][], i: number, j: number): Complex => [
    diffInterval(X[i][0], X[j][0], e[i][0], e[j][0]),
    diffInterval(X[i][1], X[j][1], e[i][1], e[j][1]),
  ];
  let far = 0;
  let farNorm = -1;
  for (let i = 1; i <= n; i++) {
    const norm = Math.hypot(P[i][0] - P[0][0], P[i][1] - P[0][1]);
    if (norm > farNorm) {
      farNorm = norm;
      far = i;
    }
  }
  if (!(farNorm > 0)) return false;
  const U = d(P, eP, far, 0), V = d(M, eM, far, 0);
  // 基準ベクトルが誤差の範囲で 0 と区別できない（実部・虚部の区間がともに 0 を含む）ときは、
  // どの列も等式を満たしてしまい検査にならないので、整合とは認めない
  if (iv.has0(U[0]) && iv.has0(U[1])) return false;
  let direct = true, mirror = true;
  for (let i = 1; i <= n; i++) {
    const mi = d(M, eM, i, 0), pi = d(P, eP, i, 0);
    const a = cplxMul(mi, U), b = cplxMul(pi, V);
    if (!(iv.has0(iv.sub(a[0], b[0])) && iv.has0(iv.sub(a[1], b[1])))) direct = false;
    const a2 = cplxMul(mi, conj(U)), b2 = cplxMul(conj(pi), V);
    if (!(iv.has0(iv.sub(a2[0], b2[0])) && iv.has0(iv.sub(a2[1], b2[1])))) mirror = false;
    if (!direct && !mirror) return false;
  }
  return direct || mirror;
}

/** 追加照合の採否。 */
export type AdditionalApproval =
  | {
      ok: true;
      /** 旧方式の許容幅（固定の分＋量子化の項）。 */
      T0: number;
      /** 対角ごとの追加幅の上界 E_i^P+E_i^M。 */
      bounds: number[];
    }
  | { ok: false; reason: "count" | "degenerate" | "allOld" | "disjoint" | "cap" | "notSimilar" | "separation" | "offDiagonal"; T0?: number };

/**
 * 追加照合の対象となる対角組を認めるか。認めるときは全対角が候補になる。
 *
 * @param illstNodes 紙の面の折れ線（始点・折れ点・終点）
 * @param mercNodes 地理面の折れ線（始点・折れ点・終点）
 * @param tolerance 旧方式の許容幅（`edgeNodeMatchTolerance`）
 * @param cap 追加幅の上限（既定 1e-9。上限超の差は追加しない）
 */
export function approveAdditionalPairs(
  illstNodes: Position[],
  mercNodes: Position[],
  tolerance: number,
  cap = 1e-9,
): AdditionalApproval {
  const n = illstNodes.length - 2;
  if (n !== mercNodes.length - 2 || n < 1) return { ok: false, reason: "count" };
  const bp = ratioBounds(illstNodes);
  const bm = ratioBounds(mercNodes);
  if (!bp.ok || !bm.ok) return { ok: false, reason: "degenerate", T0: tolerance };
  let allOld = true;
  let epMax = 0, emMax = 0;
  for (let i = 1; i <= n; i++) {
    const diff = Math.abs(bp.r[i] - bm.r[i]);
    if (!(diff <= tolerance)) allOld = false;
    epMax = Math.max(epMax, bp.E[i]);
    emMax = Math.max(emMax, bm.E[i]);
  }
  if (allOld) return { ok: false, reason: "allOld", T0: tolerance };
  const bounds: number[] = [0];
  for (let i = 1; i <= n; i++) {
    // 全添字で I_i^P ∩ I_i^M ≠ ∅
    if (bp.I[i][1] < bm.I[i][0] || bm.I[i][1] < bp.I[i][0]) {
      return { ok: false, reason: "disjoint", T0: tolerance };
    }
    const bound = Math.min(nextUp(bp.E[i] + bm.E[i]), cap);
    bounds.push(bound);
    // 対角組が旧幅または追加幅に入る（差は外向きに計算した上端で比べる）
    const diff = nextUp(Math.abs(bp.r[i] - bm.r[i]));
    if (!(diff <= tolerance || diff <= bound)) {
      return { ok: false, reason: "cap", T0: tolerance };
    }
  }
  if (!similarityConsistent(illstNodes, mercNodes, bp.e, bm.e)) {
    return { ok: false, reason: "notSimilar", T0: tolerance };
  }
  // 分離（保守的な最大値はこの検査だけ。候補ごとの幅には使わない）
  const bMax = nextUp(epMax + emMax);
  let gap = Infinity;
  for (let i = 0; i <= n; i++) {
    const sup = Math.max(bp.I[i][1], bm.I[i][1]);
    const inf = Math.min(bp.I[i + 1][0], bm.I[i + 1][0]);
    gap = Math.min(gap, nextDown(inf - sup));
  }
  const w = Math.max(tolerance, Math.min(bMax, cap));
  if (!(gap > nextUp(w + bMax))) return { ok: false, reason: "separation", T0: tolerance };
  // 旧判定で非対角候補が一つでもあれば追加を禁止する
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= n; j++) {
      if (i !== j && Math.abs(bp.r[i] - bm.r[j]) <= tolerance) {
        return { ok: false, reason: "offDiagonal", T0: tolerance };
      }
    }
  }
  return { ok: true, T0: tolerance, bounds };
}
