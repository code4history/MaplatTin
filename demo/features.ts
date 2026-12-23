/**
 * MaplatTin の三角網の機能を、同じ入力の対比で目で確かめる画面
 *
 * 1. 版（V2 / V3）
 * 2. 凸包の外側（扇形外挿 / world file 外周 / 扇形への切り替え）
 * 3. 補完点（あり / なし）
 * 4. strict の判定（strict / auto / loose と交差）
 *
 * 入力は小さな合成の対応点で、画面を開くたびにブラウザーの中で三角網を組む。
 */

import { Tin } from "../src/index.ts";
import type { Options, PointSet, WorldFile } from "../src/index.ts";

// ─── 型 ──────────────────────────────────────────────────────────────────────

type Pos = [number, number];

interface TriView {
  /** 紙の面の 3 頂点 */
  paper: Pos[];
  /** 地理の面の 3 頂点 */
  geo: Pos[];
  /** 頂点の添字（対応点は数、補助頂点は "b{n}"、中継点・補完点は "e{n}"） */
  ids: (number | string)[];
  /** 補助頂点を含む */
  boundary: boolean;
  /** 向きが多数派と逆か、面積が 0 */
  flipped: boolean;
}

interface Built {
  tin: Tin;
  triangles: TriView[];
  /** 補助頂点（紙・地理） */
  vertices: [Pos, Pos][];
  /** 補完点（紙・地理） */
  supplements: [Pos, Pos][];
  /** 地理の面で独立に組み直した三角網 tins.bakw（strict_status が loose のときだけ。逆変換はこの網を使う） */
  looseGeo: Pos[][];
  /** 地理の面の交差（strict_error のときだけ） */
  kinks: Pos[];
  /** 紙の格子を順変換した折れ線（地理の面） */
  grid: Pos[][];
  /** 「対応点＋補完点」の紙の面の凸包の辺と、三角網の辺になっているか */
  hull: { paper: [Pos, Pos]; geo: [Pos, Pos]; inMesh: boolean }[];
}

interface CaseSpec {
  title: string;
  /** そのまま表示する、Tin に渡したオプションの要点 */
  code: string;
  options: Options;
  /** 表の末尾に足す行（デモ側で計算した値） */
  extraRows?: (built: Built) => [string, string][];
}

// ─── 入力（合成の対応点） ─────────────────────────────────────────────────────

const WH: Pos = [600, 400];
const ROTATION = 0.17;
const SCALE = 2;

/** 紙 → 地理の基準の相似変換（回転 約 10°・縮尺 2 倍。地理の面は y が上向き） */
function similarity([x, y]: Pos): Pos {
  const c = Math.cos(ROTATION);
  const s = Math.sin(ROTATION);
  return [1000 + SCALE * (x * c + y * s), 5000 + SCALE * (x * s - y * c)];
}

/**
 * 相似ではない写し方（縦を 0.7 倍に縮めて斜めにずらし、中央をふくらませる）。
 * 図の全体は 1 つのアフィン変換によく合うが、1 つの縮尺と回転（相似）では表せない。
 */
function distorted(p: Pos): Pos {
  const [gx, gy] = similarity([p[0] + 0.45 * (p[1] - 200), 200 + 0.7 * (p[1] - 200)]);
  const d = Math.exp(-((p[0] - 300) ** 2 + (p[1] - 200) ** 2) / 20000);
  return [gx + 30 * d, gy + 20 * d];
}

const OUTLINE: Pos[] = [
  [100, 100], [300, 90], [500, 100], [510, 200],
  [500, 300], [300, 310], [100, 300], [90, 200],
];
const INNER: Pos[] = [[300, 200], [200, 150], [400, 250], [200, 250], [400, 150]];

/** 版と外側の節で使う 13 組 */
const basePoints = (): PointSet[] => [...OUTLINE, ...INNER].map((p) => [p, distorted(p)]);

/**
 * 補完点の節の 10 組。紙の面では上の辺（y = 100）の内側にある点 P が、地理の面では辺の外へ出ている。
 * 両面で凸包の形が食い違うので、strict を保つには凸包の辺 A–B を制約から外すことになる。
 */
function dentedPoints(): PointSet[] {
  const corners: Pos[] = [[100, 100], [500, 100], [500, 300], [100, 300]];
  const points: PointSet[] = [...corners, ...INNER].map((p) => [p, similarity(p)]);
  points.push([[300, 150], similarity([300, 70])]);
  return points;
}

/** strict の節の 13 組。fold が true のとき、内側の 2 点の地理側を入れ替えて折り返しを作る。 */
function foldedPoints(fold: boolean): PointSet[] {
  const points: PointSet[] = [...OUTLINE, ...INNER].map((p) => [p, similarity(p)]);
  if (fold) {
    const a = OUTLINE.length + 1;
    const b = OUTLINE.length + 2;
    [points[a][1], points[b][1]] = [points[b][1], points[a][1]];
  }
  return points;
}

// ─── world file（大域のアフィン変換） ─────────────────────────────────────────

/** world file を当てた地理座標。原点は左上画素の中心。 */
function applyWorldFile(w: WorldFile, [x, y]: Pos): Pos {
  return [
    w.xScale * (x - 0.5) + w.xSkew * (y - 0.5) + w.xOrigin,
    w.ySkew * (x - 0.5) + w.yScale * (y - 0.5) + w.yOrigin,
  ];
}

/** 対応点に最小二乗で当てはめた world file */
function fitWorldFile(points: PointSet[]): WorldFile {
  const n = points.length;
  const mean = (side: 0 | 1, axis: number) => points.reduce((t, p) => t + p[side][axis], 0) / n;
  const xm = mean(0, 0);
  const ym = mean(0, 1);
  const rows = points.map(([[x, y], g]) => [x - xm, y - ym, g[0], g[1]]);
  const dot = (a: number, b: number) => rows.reduce((t, r) => t + r[a] * r[b], 0);
  const xx = dot(0, 0);
  const xy = dot(0, 1);
  const yy = dot(1, 1);
  const det = xx * yy - xy * xy;
  const fit = (axis: number) => {
    const p = (yy * dot(0, axis + 2) - xy * dot(1, axis + 2)) / det;
    const q = (xx * dot(1, axis + 2) - xy * dot(0, axis + 2)) / det;
    return [p, q, mean(1, axis) + p * (0.5 - xm) + q * (0.5 - ym)];
  };
  const [xScale, xSkew, xOrigin] = fit(0);
  const [ySkew, yScale, yOrigin] = fit(1);
  return { xScale, xSkew, xOrigin, ySkew, yScale, yOrigin };
}

/** world file を、紙の中央が写る点のまわりに回す（合わない world file を作るため） */
function rotateWorldFile(w: WorldFile, degrees: number): WorldFile {
  const r = (degrees * Math.PI) / 180;
  const c = Math.cos(r);
  const s = Math.sin(r);
  const center: Pos = [WH[0] / 2, WH[1] / 2];
  const pivot = applyWorldFile(w, center);
  const rotated = {
    xScale: c * w.xScale - s * w.ySkew,
    xSkew: c * w.xSkew - s * w.yScale,
    ySkew: s * w.xScale + c * w.ySkew,
    yScale: s * w.xSkew + c * w.yScale,
  };
  return {
    ...rotated,
    xOrigin: pivot[0] - rotated.xScale * (center[0] - 0.5) - rotated.xSkew * (center[1] - 0.5),
    yOrigin: pivot[1] - rotated.ySkew * (center[0] - 0.5) - rotated.yScale * (center[1] - 0.5),
  };
}

/** world file と対応点の地理座標の残差の二乗平均（デモ側の計算。Tin の出力ではない） */
function worldFileResidual(w: WorldFile, points: PointSet[]): number {
  const sum = points.reduce((t, [paper, geo]) => {
    const [gx, gy] = applyWorldFile(w, paper as Pos);
    return t + (gx - geo[0]) ** 2 + (gy - geo[1]) ** 2;
  }, 0);
  return Math.sqrt(sum / points.length);
}

// ─── 三角網を組んで、描くものを取り出す ───────────────────────────────────────

function cross(o: Pos, a: Pos, b: Pos): number {
  return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
}

/** 凸包（頂点の添字を反時計回りで返す） */
function convexHull(points: Pos[]): number[] {
  const order = points.map((_, i) => i).sort((i, j) => points[i][0] - points[j][0] || points[i][1] - points[j][1]);
  const half = (ids: number[]) => {
    const out: number[] = [];
    for (const i of ids) {
      while (out.length >= 2 && cross(points[out[out.length - 2]], points[out[out.length - 1]], points[i]) <= 0) out.pop();
      out.push(i);
    }
    out.pop();
    return out;
  };
  return [...half(order), ...half([...order].reverse())];
}

const GRID_STEP = 50;
const GRID_PAD = 100;

function build(options: Options): Built {
  const tin = new Tin(options);
  tin.updateTin();

  const features = tin.tins?.forw?.features ?? [];
  const signs: number[] = [];
  const triangles: TriView[] = features.map((feature) => {
    const { a, b, c } = feature.properties;
    const paper = feature.geometry.coordinates[0].slice(0, 3) as Pos[];
    const geo = [a.geom, b.geom, c.geom] as Pos[];
    const ids = [a.index, b.index, c.index];
    signs.push(Math.sign(cross(paper[0], paper[1], paper[2])) * Math.sign(cross(geo[0], geo[1], geo[2])));
    return { paper, geo, ids, boundary: ids.some((id) => typeof id === "string" && id.startsWith("b")), flipped: false };
  });
  const majority = signs.filter((s) => s > 0).length >= signs.filter((s) => s < 0).length ? 1 : -1;
  triangles.forEach((t, i) => { t.flipped = signs[i] !== majority; });

  const compiled = tin.getCompiled();
  const vertices = compiled.vertices_points.map(([paper, geo]) => [paper, geo] as [Pos, Pos]);
  const supplements = tin.supplementPairs.map((pair) => [pair.forw, pair.bakw] as [Pos, Pos]);
  const looseGeo = tin.strict_status === Tin.STATUS_LOOSE
    ? (tin.tins?.bakw?.features ?? []).map((f) => f.geometry.coordinates[0].slice(0, 3) as Pos[])
    : [];
  const kinks = (tin.kinks?.bakw?.features ?? []).map((f) => f.geometry.coordinates as Pos);

  // 紙の格子を順変換する。外周の外まで引いて、凸包の外側の扱いが見えるようにする
  const grid: Pos[][] = [];
  const forward = (p: Pos): Pos | undefined => {
    try {
      const out = tin.transform(p, false, true);
      return out ? (out as Pos) : undefined;
    } catch {
      return undefined;
    }
  };
  const addLine = (from: Pos, to: Pos) => {
    const line: Pos[] = [];
    for (let i = 0; i <= 80; i++) {
      const t = i / 80;
      const p = forward([from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t]);
      if (p) line.push(p);
    }
    grid.push(line);
  };
  for (let x = -GRID_PAD; x <= WH[0] + GRID_PAD; x += GRID_STEP) addLine([x, -GRID_PAD], [x, WH[1] + GRID_PAD]);
  for (let y = -GRID_PAD; y <= WH[1] + GRID_PAD; y += GRID_STEP) addLine([-GRID_PAD, y], [WH[0] + GRID_PAD, y]);

  // 「対応点＋補完点」の凸包の辺が、三角網の辺になっているか
  const outer: { id: number | string; paper: Pos; geo: Pos }[] = [
    ...(options.points ?? []).map(([paper, geo], i) => ({ id: i as number | string, paper: paper as Pos, geo: geo as Pos })),
    ...tin.supplementPairs.map((pair) => ({ id: `e${pair.node}` as number | string, paper: pair.forw as Pos, geo: pair.bakw as Pos })),
  ];
  const meshEdges = new Set<string>();
  for (const t of triangles) {
    for (let i = 0; i < 3; i++) {
      meshEdges.add(`${t.ids[i]}|${t.ids[(i + 1) % 3]}`);
      meshEdges.add(`${t.ids[(i + 1) % 3]}|${t.ids[i]}`);
    }
  }
  const ring = convexHull(outer.map((p) => p.paper));
  const hull = ring.map((i, k) => {
    const from = outer[i];
    const to = outer[ring[(k + 1) % ring.length]];
    return {
      paper: [from.paper, to.paper] as [Pos, Pos],
      geo: [from.geo, to.geo] as [Pos, Pos],
      inMesh: meshEdges.has(`${from.id}|${to.id}`),
    };
  });

  return { tin, triangles, vertices, supplements, looseGeo, kinks, grid, hull };
}

// ─── 描画 ────────────────────────────────────────────────────────────────────

const CANVAS_W = 300;
const CANVAS_H = 228;
const PAD = 14;

class View {
  private readonly scale: number;
  private readonly offX: number;
  private readonly offY: number;

  constructor(
    private readonly min: Pos,
    private readonly max: Pos,
    private readonly flipY: boolean,
  ) {
    const w = max[0] - min[0] || 1;
    const h = max[1] - min[1] || 1;
    this.scale = Math.min((CANVAS_W - PAD * 2) / w, (CANVAS_H - PAD * 2) / h);
    this.offX = (CANVAS_W - w * this.scale) / 2;
    this.offY = (CANVAS_H - h * this.scale) / 2;
  }

  c([x, y]: Pos): Pos {
    return [
      this.offX + (x - this.min[0]) * this.scale,
      this.flipY ? this.offY + (this.max[1] - y) * this.scale : this.offY + (y - this.min[1]) * this.scale,
    ];
  }
}

function boundsOf(points: Pos[]): [Pos, Pos] {
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  return [[Math.min(...xs), Math.min(...ys)], [Math.max(...xs), Math.max(...ys)]];
}

const COLOR = {
  inner: "rgba(58,123,213,0.10)",
  boundary: "rgba(243,156,18,0.22)",
  flipped: "rgba(192,57,43,0.45)",
  edge: "rgba(40,60,100,0.55)",
  grid: "rgba(0,0,0,0.16)",
  gcp: "#1a2744",
  vertex: "#e67e22",
  supplement: "#c2185b",
  hull: "#27ae60",
  hullMissing: "#c0392b",
  loose: "#8e44ad",
  kink: "#c0392b",
};

function path(ctx: CanvasRenderingContext2D, view: View, points: Pos[], close: boolean) {
  ctx.beginPath();
  points.forEach((p, i) => {
    const [x, y] = view.c(p);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  if (close) ctx.closePath();
}

function drawPlane(canvas: HTMLCanvasElement, built: Built, view: View, side: "paper" | "geo", gcps: PointSet[]) {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = CANVAS_W * dpr;
  canvas.height = CANVAS_H * dpr;
  canvas.style.width = `${CANVAS_W}px`;
  canvas.style.height = `${CANVAS_H}px`;
  const ctx = canvas.getContext("2d")!;
  ctx.scale(dpr, dpr);
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
  const k = side === "paper" ? 0 : 1;

  if (side === "paper") {
    // 紙（画像）の範囲と、順変換する格子
    ctx.strokeStyle = COLOR.grid;
    ctx.lineWidth = 1;
    for (let x = -GRID_PAD; x <= WH[0] + GRID_PAD; x += GRID_STEP) {
      path(ctx, view, [[x, -GRID_PAD], [x, WH[1] + GRID_PAD]], false);
      ctx.stroke();
    }
    for (let y = -GRID_PAD; y <= WH[1] + GRID_PAD; y += GRID_STEP) {
      path(ctx, view, [[-GRID_PAD, y], [WH[0] + GRID_PAD, y]], false);
      ctx.stroke();
    }
    ctx.setLineDash([2, 3]);
    ctx.strokeStyle = "rgba(0,0,0,0.5)";
    path(ctx, view, [[0, 0], [WH[0], 0], [WH[0], WH[1]], [0, WH[1]]], true);
    ctx.stroke();
    ctx.setLineDash([]);
  } else {
    ctx.strokeStyle = COLOR.grid;
    ctx.lineWidth = 1;
    for (const line of built.grid) {
      path(ctx, view, line, false);
      ctx.stroke();
    }
  }

  for (const t of built.triangles) {
    path(ctx, view, t[side], true);
    ctx.fillStyle = t.flipped ? COLOR.flipped : t.boundary ? COLOR.boundary : COLOR.inner;
    ctx.fill();
    ctx.strokeStyle = COLOR.edge;
    ctx.lineWidth = 0.7;
    ctx.stroke();
  }

  if (side === "geo") {
    // loose: 地理の面で組み直した網（逆変換に使う）を、紙の面から写した網の上に重ねる
    ctx.strokeStyle = COLOR.loose;
    ctx.lineWidth = 1.6;
    for (const t of built.looseGeo) {
      path(ctx, view, t, true);
      ctx.stroke();
    }
  }

  for (const edge of built.hull) {
    path(ctx, view, edge[side], false);
    ctx.strokeStyle = edge.inMesh ? COLOR.hull : COLOR.hullMissing;
    ctx.lineWidth = edge.inMesh ? 1.6 : 2.4;
    ctx.setLineDash(edge.inMesh ? [] : [5, 3]);
    ctx.stroke();
  }
  ctx.setLineDash([]);

  ctx.fillStyle = COLOR.vertex;
  for (const v of built.vertices) {
    const [x, y] = view.c(v[k]);
    ctx.fillRect(x - 2.5, y - 2.5, 5, 5);
  }
  ctx.fillStyle = COLOR.gcp;
  for (const p of gcps) {
    const [x, y] = view.c(p[k] as Pos);
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  for (const s of built.supplements) {
    const [x, y] = view.c(s[k]);
    ctx.beginPath();
    ctx.moveTo(x, y - 6);
    ctx.lineTo(x + 6, y);
    ctx.lineTo(x, y + 6);
    ctx.lineTo(x - 6, y);
    ctx.closePath();
    ctx.fillStyle = COLOR.supplement;
    ctx.fill();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  if (side === "geo") {
    ctx.strokeStyle = COLOR.kink;
    ctx.lineWidth = 2.5;
    for (const p of built.kinks) {
      const [x, y] = view.c(p);
      ctx.beginPath();
      ctx.moveTo(x - 6, y - 6);
      ctx.lineTo(x + 6, y + 6);
      ctx.moveTo(x + 6, y - 6);
      ctx.lineTo(x - 6, y + 6);
      ctx.stroke();
    }
  }

  ctx.fillStyle = "rgba(0,0,0,0.6)";
  ctx.font = "11px sans-serif";
  ctx.fillText(side === "paper" ? "紙の面（入力の画像座標）" : "地理の面（出力）", 6, 13);
}

// ─── 表 ──────────────────────────────────────────────────────────────────────

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className?: string, text?: string): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function factRows(built: Built): [string, string][] {
  const { tin } = built;
  const compiled = tin.getCompiled();
  const d = tin.boundaryDiagnostics;
  const rows: [string, string][] = [
    ["getFormatVersion()", String(tin.getFormatVersion())],
    ["strict_status", String(tin.strict_status)],
    ["kinks（地理の面の交差）", String(built.kinks.length)],
    ["補助頂点 vertices_points", `${compiled.vertices_points.length} 点`],
    ["三角形 tins.forw", `${built.triangles.length} 枚（向きが逆: ${built.triangles.filter((t) => t.flipped).length}）`],
    ...(built.looseGeo.length ? [["地理の面で組み直した tins.bakw", `${built.looseGeo.length} 枚`] as [string, string]] : []),
    ["supplementPairs", `${tin.supplementPairs.length} 点`],
  ];
  if (d) {
    rows.push(["boundaryDiagnostics.margin", String(d.margin)]);
    if (d.requestedOuterTransform) rows.push(["…requestedOuterTransform", d.requestedOuterTransform]);
    if (d.outerTransform) rows.push(["…outerTransform（採用）", d.outerTransform]);
    if (d.fallbackReason) rows.push(["…fallbackReason", d.fallbackReason]);
    if (d.ringRescue) rows.push(["…ringRescue", d.ringRescue]);
  } else {
    rows.push(["boundaryDiagnostics", "undefined（V2）"]);
  }
  return rows;
}

function renderSection(host: HTMLElement, cases: CaseSpec[]) {
  host.replaceChildren();
  const results = cases.map((spec) => {
    try {
      return { spec, built: build(spec.options) };
    } catch (error) {
      return { spec, error: error instanceof Error ? error.message : String(error) };
    }
  });

  // 節の中のパネルは、同じ縮尺と範囲で描く（見比べられるように）
  const ok = results.flatMap((r) => (r.built ? [r.built] : []));
  const paperAll: Pos[] = [[-GRID_PAD, -GRID_PAD], [WH[0] + GRID_PAD, WH[1] + GRID_PAD]];
  const geoAll: Pos[] = [];
  for (const b of ok) {
    for (const v of b.vertices) { paperAll.push(v[0]); geoAll.push(v[1]); }
    for (const t of b.triangles) geoAll.push(...t.geo);
    for (const line of b.grid) geoAll.push(...line);
  }
  const paperView = new View(...boundsOf(paperAll), false);
  const geoView = geoAll.length ? new View(...boundsOf(geoAll), true) : paperView;

  for (const r of results) {
    const card = el("div", "card");
    card.dataset.case = r.spec.title;
    card.appendChild(el("h3", undefined, r.spec.title));
    card.appendChild(el("code", "opts", r.spec.code));
    if (!r.built) {
      card.appendChild(el("p", "error", `エラー: ${r.error}`));
      host.appendChild(card);
      continue;
    }
    const planes = el("div", "planes");
    for (const side of ["paper", "geo"] as const) {
      const canvas = el("canvas");
      drawPlane(canvas, r.built, side === "paper" ? paperView : geoView, side, r.spec.options.points ?? []);
      planes.appendChild(canvas);
    }
    card.appendChild(planes);
    const table = el("table");
    for (const [key, value] of [...factRows(r.built), ...(r.spec.extraRows?.(r.built) ?? [])]) {
      const tr = el("tr");
      tr.appendChild(el("th", undefined, key));
      tr.appendChild(el("td", undefined, value));
      table.appendChild(tr);
    }
    card.appendChild(table);
    host.appendChild(card);
  }
}

// ─── 節 ──────────────────────────────────────────────────────────────────────

/** 1. 版: 同じ 13 組を V2 と V3 で組む */
function renderVersions() {
  const points = basePoints();
  renderSection(document.getElementById("cases-version")!, [
    {
      title: "V2（useV2Algorithm: true）",
      code: "new Tin({ points, wh, useV2Algorithm: true })",
      options: { points, wh: WH, useV2Algorithm: true },
    },
    {
      title: "V3（既定）",
      code: "new Tin({ points, wh })",
      options: { points, wh: WH },
    },
  ]);
}

/** 2. 凸包の外側: 扇形外挿 / 合う world file / 合わない world file */
function renderOuter(degrees: number) {
  const points = basePoints();
  const fitted = fitWorldFile(points);
  const rotated = rotateWorldFile(fitted, degrees);
  const residual = (w: WorldFile) => (): [string, string][] => [
    ["world file と対応点の残差（デモ側の計算）", `${worldFileResidual(w, points).toFixed(1)}（地理の単位）`],
  ];
  renderSection(document.getElementById("cases-outer")!, [
    {
      title: "扇形外挿（既定）",
      code: "new Tin({ points, wh })",
      options: { points, wh: WH },
    },
    {
      title: "world file 外周（対応点に合う world file）",
      code: 'new Tin({ points, wh, outerTransform: "worldFile", worldFile: fitted })',
      options: { points, wh: WH, outerTransform: "worldFile", worldFile: fitted },
      extraRows: residual(fitted),
    },
    {
      title: `world file 外周（${degrees}° 回した world file）`,
      code: 'new Tin({ points, wh, outerTransform: "worldFile", worldFile: rotated })',
      options: { points, wh: WH, outerTransform: "worldFile", worldFile: rotated },
      extraRows: residual(rotated),
    },
  ]);
}

/** 3. 補完点: あり / なし */
function renderSupplement() {
  const points = dentedPoints();
  const missing = (built: Built): [string, string][] => [
    ["凸包の辺のうち三角網に無いもの（デモ側の計算）", `${built.hull.filter((e) => !e.inMesh).length} 本`],
  ];
  renderSection(document.getElementById("cases-supplement")!, [
    {
      title: "補完点なし（supplementPairs: false）",
      code: 'new Tin({ points, wh, strictMode: "strict", supplementPairs: false })',
      options: { points, wh: WH, strictMode: "strict", supplementPairs: false },
      extraRows: missing,
    },
    {
      title: "補完点あり（既定）",
      code: 'new Tin({ points, wh, strictMode: "strict" })',
      options: { points, wh: WH, strictMode: "strict" },
      extraRows: missing,
    },
  ]);
}

/** 4. strict の判定: strict / auto / loose */
function renderStrict(fold: boolean) {
  const points = foldedPoints(fold);
  const probe = similarity([300, 200]);
  const backward = (built: Built): [string, string][] => {
    let text: string;
    try {
      const out = built.tin.transform(probe, true);
      text = out ? `[${out.map((v) => v.toFixed(1)).join(", ")}]` : "false";
    } catch (error) {
      text = `例外: ${error instanceof Error ? error.message : String(error)}`;
    }
    return [["逆変換 transform(中央の地理座標, true)", text]];
  };
  renderSection(
    document.getElementById("cases-strict")!,
    (["strict", "auto", "loose"] as const).map((mode) => ({
      title: `strictMode: "${mode}"`,
      code: `new Tin({ points, wh, strictMode: "${mode}" })`,
      options: { points, wh: WH, strictMode: mode },
      extraRows: backward,
    })),
  );
}

// ─── エントリポイント ─────────────────────────────────────────────────────────

function main() {
  renderVersions();

  const slider = document.getElementById("outer-rotation") as HTMLInputElement;
  const sliderValue = document.getElementById("outer-rotation-value")!;
  const updateOuter = () => {
    sliderValue.textContent = `${slider.value}°`;
    renderOuter(Number(slider.value));
  };
  slider.addEventListener("input", updateOuter);
  updateOuter();

  renderSupplement();

  const fold = document.getElementById("strict-fold") as HTMLInputElement;
  const updateStrict = () => renderStrict(fold.checked);
  fold.addEventListener("change", updateStrict);
  updateStrict();

  document.body.dataset.ready = "true";
}

main();
