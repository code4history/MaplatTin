#!/usr/bin/env node
// 旧保存物の fixture（tests/fixtures/edge-nodes-legacy-*.json）の生成スクリプト。
//
// 【版について】`restoreMesh` と `meshOrigin: "incremental"` はまだ未公開で、これらを含む最初の
// 公開版（1.2.0）が出た後は、**npm の tarball から入れたその版**でこのスクリプトを実行し直して
// fixture を作り直すこと。いまは基準 SHA（旧方式の実装）のソースで作った。
// fixture の `generatedWith` に、使った版と SHA と手順を記録する。
//
// 実行例（基準 SHA のソースを別に置いたとき）:
//   MAPLAT_TIN_SRC=/path/to/MaplatTin-<sha>/src node tests/fixtures/gen-legacy-saved.mjs
// 省略時はこのリポジトリの ../../src を使う（新方式が既定のソースでは、5 ULP の方は作れるが、
// 分離例は旧方式でしか組めないため、必ず基準 SHA か 1.2.0 以前の版のソースで実行すること）。
// 記録する版と SHA は、使ったソースの側のもの（`MAPLAT_TIN_SRC` の 1 つ上の package.json と
// git の HEAD）。git の作業ツリーでないソース（tarball など）では `MAPLAT_TIN_SRC_SHA` で渡す。
// ソースの置き場所（手元のパス）は fixture に書かない。
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync, readFileSync } from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const srcRoot = process.env.MAPLAT_TIN_SRC ?? path.resolve(here, "../../src");
const repoRoot = path.resolve(here, "../..");

const { Tin } = await import(pathToFileURL(path.join(srcRoot, "index.ts")).href);
const edgeNodesModule = await import(pathToFileURL(path.join(srcRoot, "edge-nodes.ts")).href);
// 旧方式のソースには方式の指定が無い。そのときは両方式とも同じ（旧方式）を指す
const hasModes = typeof edgeNodesModule.interpolateEdgeNodesWith === "function";
const interpolateEdgeNodesWith =
  edgeNodesModule.interpolateEdgeNodesWith ??
  ((illst, merc) => edgeNodesModule.interpolateEdgeNodes(illst, merc));

// 版と SHA は、使ったソースの側から取る（このリポジトリの HEAD ではない）
const srcRepo = path.resolve(srcRoot, "..");
const external = process.env.MAPLAT_TIN_SRC !== undefined;
const pkgPath = existsSync(path.join(srcRepo, "package.json"))
  ? path.join(srcRepo, "package.json")
  : path.join(repoRoot, "package.json");
const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
let sha = process.env.MAPLAT_TIN_SRC_SHA ?? "unknown";
if (!process.env.MAPLAT_TIN_SRC_SHA) {
  try {
    const git = (...args) => execFileSync("git", args, { cwd: srcRepo, encoding: "utf8" }).trim();
    // ソースが、その git の作業ツリーの最上位に置かれているときだけ HEAD を採る
    // （別のリポジトリの中に写しただけのソースで、外側の HEAD を誤って記録しない）
    if (path.resolve(git("rev-parse", "--show-toplevel")) === srcRepo) sha = git("rev-parse", "HEAD");
  } catch {
    /* tarball 由来なら SHA が無い */
  }
}
const generatedWith = {
  version: pkg.version,
  sha,
  source: external ? "MAPLAT_TIN_SRC" : "src",
  note:
    "restoreMesh を含む最初の公開版（1.2.0）の npm tarball で作り直すこと。" +
    "いまは基準 SHA（旧方式の実装）のソースで作った。手順: cp ci/pnpm-workspace.ci.yaml pnpm-workspace.yaml && " +
    "pnpm install --frozen-lockfile && node scripts/ci/link-upstreams.mjs && node tests/fixtures/gen-legacy-saved.mjs",
  node: process.version,
  platform: `${process.platform}-${process.arch}`,
};

const clone = (value) => JSON.parse(JSON.stringify(value));

// 旧方式のソースでは新方式の件数を測れない。そのときだけ、fixture に理由を書く
const perPointNote = hasModes
  ? {}
  : {
      perPointNote:
        "旧方式のソース（基準 SHA）で生成したため未計測。復元試験が現在の実装で新方式の件数を確かめる",
    };

/** 局所編集（帯に触れない内側の点の移動）を 1 回当て、帯を更新して証拠を集める。 */
function evidenceOf(tin) {
  const model = tin.incrementalMesh;
  if (!model) throw new Error("incrementalMesh is missing");
  // 帯を更新しなくてよい内側の点を探す（tests/incremental/restore.test.ts の localMove と同じ）
  const inputs = model.inputs();
  for (let at = 0; at < inputs.points.length; at++) {
    const vertex = model.gcps[at];
    const [forw, bakw] = inputs.points[at];
    const external = tin.yaxisMode === "follow" ? -bakw[1] : bakw[1];
    const to = { forw, bakw: [bakw[0] + 0.5, external + 0.5] };
    // 小さな網では、`to` を付けないと算術平均の条件（C7）で弾かれる
    if (!model.band()?.keeps(model, [{ vertex, to, gcp: true, counted: true }])) continue;
    const applied = tin.applyEdits([{ type: "movePoint", id: inputs.pointIds[at], bakw: to.bakw }]);
    if (applied.mode !== "local") continue;
    tin.refreshBand();
    const evidence = tin.collectIncrementalEvidence();
    if (!evidence.eligible) {
      throw new Error(`evidence not eligible: ${JSON.stringify(evidence.failed)}`);
    }
    return evidence;
  }
  throw new Error("no locally editable interior point (帯に触れない内側の点が無い)");
}

function build(label, options, expectNodes) {
  const tin = new Tin({
    strictMode: "strict",
    vertexMode: "plain",
    incremental: true,
    incrementalBand: true,
    ...clone(options),
  });
  tin.updateTin();
  if (tin.strict_status !== "strict") {
    throw new Error(`${label}: expected strict, got ${tin.strict_status}`);
  }
  const compiled = tin.getCompiled();
  const edgeNodes = compiled.edgeNodes?.length ?? 0;
  if (edgeNodes !== expectNodes) {
    throw new Error(`${label}: expected ${expectNodes} edgeNodes, got ${edgeNodes}`);
  }
  const evidence = evidenceOf(tin);
  const legacyNodes = countLegacy(options);
  console.log(
    `${label}: edgeNodes ${edgeNodes} (legacy ${legacyNodes}), evidence compiled edgeNodes ${evidence.compiled.edgeNodes?.length ?? 0}`,
  );
  return { compiled, evidence: { eligible: evidence.eligible, failed: evidence.failed, compiled: evidence.compiled } };
}

/** 特例の保存（meshOrigin）なしの、全部組み直しの保存物を作る（帯に触れない点が無い配置用）。 */
function buildMarkless(label, options) {
  const tin = new Tin({
    strictMode: "strict",
    vertexMode: "plain",
    incremental: true,
    incrementalBand: true,
    ...clone(options),
  });
  tin.updateTin();
  if (tin.strict_status !== "strict") {
    throw new Error(`${label}: expected strict, got ${tin.strict_status}`);
  }
  const compiled = tin.getCompiled();
  const edgeNodes = compiled.edgeNodes?.length ?? 0;
  const legacy = countLegacy(options);
  if (edgeNodes !== legacy) {
    throw new Error(`${label}: expected legacy count ${legacy}, got ${edgeNodes}`);
  }
  console.log(`${label}: edgeNodes ${edgeNodes} (legacy ${legacy})`);
  return compiled;
}

/** follow では対応点の外部 CRS の Y が反転している。数えるときは内部の形へ戻す。 */
function internalPoints(options) {
  if (options.yaxisMode !== "follow") return options.points;
  return options.points.map(([forw, bakw]) => [forw, [bakw[0], -bakw[1]]]);
}

/** 旧方式（第 3 引数を明示した呼び出し）で数えた中継点の総数。 */
function countLegacy(options) {
  const points = internalPoints(options);
  let total = 0;
  for (const edge of options.edges ?? []) {
    const [forwNodes, bakwNodes, [start, end]] = edge;
    const illst = [points[start][0], ...forwNodes, points[end][0]];
    const merc = [points[start][1], ...bakwNodes, points[end][1]];
    total += interpolateEdgeNodesWith(illst, merc, "legacy").length;
  }
  return total;
}

function perPointNodes(options) {
  const points = internalPoints(options);
  let total = 0;
  for (const edge of options.edges ?? []) {
    const [forwNodes, bakwNodes, [start, end]] = edge;
    const illst = [points[start][0], ...forwNodes, points[end][0]];
    const merc = [points[start][1], ...bakwNodes, points[end][1]];
    total += interpolateEdgeNodesWith(illst, merc, "perPoint").length;
  }
  return total;
}

// ---- 5 ULP の例: 全長 4096・折れ点 2 個・地理面を 2^24 付近へ平行移動・2 個目を 5 ULP ずらす ----
// 紙面の横方向の距離列 0、1024、2048、4096。地理面は x に O を足し、二つ目の内点だけ 5U 足す。
// y は各面で一定。辺の両端を内側の GCP にし、同じ平行移動と地理面の y 反転で整合した非対称の外枠を置く。
const O = 2 ** 24;
const U = 2 ** -28;
const geo5 = ([x, y]) => [O + x, -O - y];
const paperEdge = [
  [0, 0],
  [1024, 0],
  [2048, 0],
  [4096, 0],
];
const geoEdge = [
  geo5(paperEdge[0]),
  geo5(paperEdge[1]),
  [geo5(paperEdge[2])[0] + 5 * U, geo5(paperEdge[2])[1]],
  geo5(paperEdge[3]),
];
const frame5 = [
  [-800, -600],
  [5000, -400],
  [4900, 700],
  [-600, 900],
  [100, -300],
  [3800, -250],
  [200, 500],
  [3600, 450],
  [1500, -550],
  [2500, 650],
];
const options5 = {
  wh: [6000, 2000],
  points: [
    ...frame5.map((p) => [p, geo5(p)]),
    [paperEdge[0], geoEdge[0]],
    [paperEdge[3], geoEdge[3]],
  ],
  edges: [[paperEdge.slice(1, -1), geoEdge.slice(1, -1), [frame5.length, frame5.length + 1]]],
};

// ---- 分離例（旧方式と新方式の生成列が違う strict な旧保存物） ----
// まず Issue #109 の縮小した反例（折れ点 13 個）を旧版で構築したが、strict にならなかったため、
// 合成候補（16 区間のジグザグ。紙面 y・端点 GCP 含む。中央のずれ 4.125U/1280 が旧幅 4.020U/1280 を
// わずかに超える）を使う。旧方式は中継点 16 個・新方式は 15 個に分かれ、復元は新方式では不一致・
// 旧方式で一致する。
const d = (11 * U) / 32;
const zigzag = [];
for (let k = 0; k <= 16; k++) {
  const x = 1024 + 48 * k;
  const sign = k < 8 ? 1 : k > 8 ? -1 : 0;
  zigzag.push([x, (k % 2 ? 1088 : 1024) + sign * (k % 2 ? -d : d)]);
}
const optionsSplit = {
  wh: [4096, 4096],
  points: [
    [zigzag[0], geo5(zigzag[0])],
    [zigzag[16], geo5(zigzag[16])],
    ...[
      [100, 150], [3900, 200], [250, 3800], [3700, 3950], [2000, 100],
      [1400, 2600], [3000, 2000], [600, 1900],
      // 帯に触れない内側の点（局所編集と特例の保存のため）
      [1800, 1800], [1750, 1750],
    ].map((p) => [p, geo5(p)]),
  ],
  edges: [[zigzag.slice(1, -1), zigzag.slice(1, -1).map(geo5), [0, 1]]],
};

function ulpOf(x) {
  const view = new DataView(new ArrayBuffer(8));
  view.setFloat64(0, Math.abs(x));
  const exponentField = (view.getUint32(0) >>> 20) & 0x7ff;
  return Math.pow(2, Math.max(exponentField, 1) - 1023 - 52);
}

mkdirSync(here, { recursive: true });

const five = build("edge-nodes-legacy-5ulp", options5, 3);
const fiveDrift = (5 * U) / 4096;
const fivePrevWidth =
  256 * Number.EPSILON +
  4 * ((3 / 2) * (ulpOf(4096) / 4096) + (3 / 2) * (ulpOf(O + 4096) / 4096));
writeFileSync(
  path.join(here, "edge-nodes-legacy-5ulp.json"),
  JSON.stringify(
    {
      note:
        "旧保存データと 5 ULP。全長 4096・折れ点 2 個・地理面を 2^24 付近へ平行移動・" +
        "2 個目を 5 ULP ずらす入力。旧方式で中継点 3 個、許容幅をセグメント数に比例させる案（#125）では 2 個になる。" +
        "新版の新方式でも 3 個（5 ULP は 半 ULP の誤差モデルの外なので分離したまま）。" +
        "新版で保存した網を旧版が読むと全部組み直しに落ちる想定の題材でもある。",
      generatedWith,
      drift: fiveDrift,
      prevApproachWidth: fivePrevWidth,
      edgeNodes: {
        legacy: countLegacy(options5),
        perPoint: hasModes ? perPointNodes(options5) : null,
        prevApproach: 2,
        ...perPointNote,
      },
      options: options5,
      compiled: five.compiled,
      incrementalCompiled: five.evidence.compiled,
    },
    null,
    1,
  ) + "\n",
);
console.log("5ulp: drift", fiveDrift, "prevApproachWidth", fivePrevWidth, "perPoint", perPointNodes(options5));

// yaxisMode: "follow"（地理面の Y 反転）の版（復元と方式の保持の試験の 6 種目の題材）
// follow では対応点の外部 CRS の Y だけを反転して渡す（必須エッジの折れ点は内部のまま。
// setPoints が戻すため、内部の幾何は非 follow と同じになる）
const optionsSplitFollow = {
  ...optionsSplit,
  yaxisMode: "follow",
  points: optionsSplit.points.map(([forw, bakw]) => [forw, [bakw[0], -bakw[1]]]),
};
const splitFollow = buildMarkless("edge-nodes-legacy-split-follow", optionsSplitFollow);

const split = build("edge-nodes-legacy-split", optionsSplit, 16);
writeFileSync(
  path.join(here, "edge-nodes-legacy-split.json"),
  JSON.stringify(
    {
      note:
        "旧方式と新方式の生成列が違う旧保存物（互換経路の空振りを防ぐ）。" +
        "16 区間のジグザグで、旧方式は中継点 16 個・新方式は 15 個に分かれる。" +
        "復元は新方式では不一致・旧方式で一致することを前提に、旧方式の復元経路を通す。",
      generatedWith,
      edgeNodes: {
        legacy: countLegacy(optionsSplit),
        // 旧方式のソースでは測れない。新方式の件数は復元試験が現在の実装で確かめる
        perPoint: hasModes ? perPointNodes(optionsSplit) : null,
        ...perPointNote,
      },
      options: optionsSplit,
      compiled: split.compiled,
      incrementalCompiled: split.evidence.compiled,
      follow: {
        note:
          "yaxisMode: follow（地理面の Y 反転）の同じ入力。復元の経路は同じ。" +
          "この版は帯に触れない内側の点が無い配置なので、印なしの保存物だけを固定する",
        options: optionsSplitFollow,
        compiled: splitFollow,
      },
    },
    null,
    1,
  ) + "\n",
);
console.log("split: legacy", countLegacy(optionsSplit), "perPoint", perPointNodes(optionsSplit));
