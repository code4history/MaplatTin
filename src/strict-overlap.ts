import { polygon } from "@turf/turf";
import { orient2d } from "robust-predicates";
import type { PropertyTriKey, TinsBD, Tri } from "@maplat/transform";
import type { Position } from "geojson";
import { counterTri } from "@maplat/transform";
import type { SearchIndex } from "./searchutils.ts";
import { insertSearchIndex, removeSearchIndex } from "./searchutils.ts";

type ConstraintEdges = number[][];

/**
 * pointsSet 内の配列位置 → 頂点 index（properties.target.index）の対応表。
 * GCP は数値、エッジ中間ノードは "e12"、境界頂点は "b3" のような文字列。
 */
export type PointIndices = readonly (number | string)[];

/** Matches the shape of PropertyTri in @maplat/transform (not publicly exported). */
type VertexInfo = {
  prop: { index: number | string; geom: Position };
  geom: Position;
};

type TrisEntry = {
  forw: Tri;
  bakw: Tri;
};

/**
 * bakw 三角形が縮退（面積ゼロ）かどうかを判定する。
 * pointInTriangle は denom=0 のとき false を返すため、縮退三角形を
 * 別途検出してフリップ対象に含める必要がある。
 *
 * 判定は 2×面積 = |cross product| < epsilon で行う。
 * web mercator 座標系（値域 ~1e7）での実用的な最小三角形面積は数 m² 以上であり、
 * epsilon=1e-6 は「実質ゼロ面積」のみを確実に捉える。
 */
function isDegenerate(triangle: [number, number][], epsilon = 1e-6): boolean {
  const [ax, ay] = triangle[0];
  const [bx, by] = triangle[1];
  const [cx, cy] = triangle[2];
  const doubleArea = Math.abs((bx - ax) * (cy - ay) - (cx - ax) * (by - ay));
  return doubleArea < epsilon;
}

/**
 * 制約エッジを searchIndex のキー形式へ正規化した集合を作る。
 *
 * 二つの名前空間が混在している点に注意すること:
 * - `edges` の要素は **pointsSet 内の配列位置**（数値）
 * - searchIndex のキーは **頂点 index**（properties.target.index。
 *   GCP は数値だがエッジ中間ノードは "e58" のような文字列）
 *
 * GCP は「配列位置 == index」なので偶然一致するが、エッジ中間ノードは
 * 配列位置と `e` の連番が別物であり、対応表なしでは一致しない。
 * そのため pointIndices で配列位置を頂点 index へ引き直してからキー化する。
 *
 * キーの作り方は searchutils.ts の calcSearchKeys と厳密に揃える
 * （String 化 → sort（既定の文字列比較）→ "-" 連結）。
 */
export function buildConstraintEdgeKeys(
  edges: ConstraintEdges,
  pointIndices?: PointIndices,
): Set<string> {
  const keys = new Set<string>();
  edges.forEach((edge) => {
    if (edge.length !== 2) return;
    const resolved = edge.map((position) => {
      const index = pointIndices?.[position];
      return `${index ?? position}`;
    });
    keys.add(resolved.sort().join("-"));
  });
  return keys;
}

function extractVertices(tri: Tri) {
  return (["a", "b", "c"] as PropertyTriKey[]).map((key, index) => ({
    prop: tri.properties![key],
    geom: tri.geometry!.coordinates[0][index],
  }));
}

// フリップ後に新規作成された三角形が forw 縮退になる場合があるため、
// 新規キーも処理できるよう反復ループを使用する（上限 MAX_FLIP_ITERATIONS 回）。
const MAX_FLIP_ITERATIONS = 10;

/**
 * 紙の面で「一直線に並ぶ」とみなす幅の係数（丸めの最小単位の何倍までを 0 とみなすか）。
 *
 * 向きの行列式（2×面積）は、各点の座標が丸めの最小単位（ε × 座標の大きさ M）だけ動いても、
 * 16 × ε × M × L までしか動かない（L は 4 点の広がり）。一直線に並ぶように計算で置いた点（必須エッジの
 * 中継点・辺の上に足した補完点）のずれも同じ程度なので、余裕を見て 64 倍までを 0 とみなす。
 * 試験の地図では、重なりの解消が判定した四辺形のうち、一直線に並ぶものの行列式は ε × M × L の 1 倍未満、
 * それ以外は 100 万倍以上で、間に値は無かった。
 */
const COLLINEAR_ULPS = 64;

/**
 * 紙の面の 4 点の、「一直線に並ぶ」とみなす 2×面積の上限。
 *
 * 面積は座標の 2 次の量なので、固定の幅（1e-9 など）では、座標が大きい図（大きな画像・原点から遠い
 * 範囲）で丸めの誤差に負ける。ここでは、座標の大きさ M（絶対値の最大）と 4 点の広がり L（最初の点
 * からの距離の最大）の積に比例させる。座標を一律に平行移動しても、何倍にしても、幅が丸めの誤差と
 * 同じ割合で変わるので、判定は変わらない。
 */
function collinearTolerance(points: readonly [number, number][]): number {
  let magnitude = 0;
  let spread = 0;
  for (const [x, y] of points) {
    magnitude = Math.max(magnitude, Math.abs(x), Math.abs(y));
    spread = Math.max(spread, Math.hypot(x - points[0][0], y - points[0][1]));
  }
  return COLLINEAR_ULPS * Number.EPSILON * magnitude * spread;
}

/** 3 点の向きの行列式（2×面積・符号つき）。符号は厳密（robust-predicates）。 */
function signedDoubleArea(
  a: readonly [number, number],
  b: readonly [number, number],
  c: readonly [number, number],
): number {
  return orient2d(a[0], a[1], b[0], b[1], c[0], c[1]);
}

/**
 * 紙の面で、共有辺 `shared` を、向かいの 2 頂点を結ぶ対角線 `opposite` に入れ替えてよいか。
 *
 * 入れ替えた後の 2 つの三角形（`shared[i]`・`opposite[0]`・`opposite[1]`）が、どちらも面積を持ち、
 * 新しい対角線の両側に分かれるときだけ true（＝ 4 点が、つぶれていない凸な四辺形を作る。または、
 * 元の三角形の片方がつぶれていて、その頂点が共有辺の途中にある）。
 *
 * 次の入れ替えは false にする。どれも、紙の面に面積 0 か裏返しの三角形を作る。
 * - 共有辺の端点が、新しい対角線の上にある（一直線に並ぶ。丸めの幅の内側を含む）
 * - 共有辺の 2 端点が、新しい対角線の同じ側にある（凹な四辺形）
 * - 元の 2 つの三角形が、共有辺の同じ側で重なっている
 *
 * 以前は、4 点の凸包の面積と 2 つの三角形の面積の和を、固定の幅 1e-9 で比べていた。座標が大きいと
 * 丸めの誤差がこの幅を超え、凸な四辺形も拒んでいた（MaplatTin#96）。面積の差は「凸か」と「一直線か」を
 * 区別できない（どちらも差が 0）ので、向きの符号で直接判定する。
 */
export function canFlipOnPaper(
  shared: readonly [[number, number], [number, number]],
  opposite: readonly [[number, number], [number, number]],
): boolean {
  const tolerance = collinearTolerance([shared[0], shared[1], opposite[0], opposite[1]]);
  // 新しい対角線から見た、共有辺の 2 端点の側
  const end0 = signedDoubleArea(opposite[0], opposite[1], shared[0]);
  const end1 = signedDoubleArea(opposite[0], opposite[1], shared[1]);
  const splits = (end0 > tolerance && end1 < -tolerance) || (end0 < -tolerance && end1 > tolerance);
  if (!splits) return false;
  // 共有辺から見た、向かいの 2 頂点の側（同じ側にはっきり並ぶなら、元の 2 つの三角形が重なっている）
  const side0 = signedDoubleArea(shared[0], shared[1], opposite[0]);
  const side1 = signedDoubleArea(shared[0], shared[1], opposite[1]);
  const overlapping = (side0 > tolerance && side1 > tolerance) || (side0 < -tolerance && side1 < -tolerance);
  return !overlapping;
}

/**
 * 三角形がつぶれているか（3 点が一直線に並ぶ。丸めの幅の内側を含む）。
 *
 * 向きの判定は厳密（robust-predicates）で、幅は {@link collinearTolerance}（座標の大きさと広がりに
 * 比例）を使う。紙の面・地理の面のどちらでも、同じ式で測る。strict の最終判定（MaplatTin#131）と、
 * 紙の面で対角線を入れ替えてよいかの判定の両方から使う。
 */
export function isCollapsedTriangle(triangle: [number, number][]): boolean {
  return Math.abs(signedDoubleArea(triangle[0], triangle[1], triangle[2])) <= collinearTolerance(triangle);
}

/** 紙の面の三角形が、つぶれているか（3 点が一直線に並ぶ。丸めの幅の内側を含む）。 */
function isCollapsedOnPaper(triangle: [number, number][]): boolean {
  return isCollapsedTriangle(triangle);
}

/**
 * bakw 縮退三角形のフリップ事前チェック:
 * 縮退 T_deg=(A,B,C) の C は辺 A-B 上にある。
 * フリップ後 T0_new=(A,C,D), T1_new=(B,C,D) が、
 * 隣接三角形 T2=(A,C,E), T3=(B,C,F) と重ならないことを確認する。
 * D と E が辺 AC の同じ側 → 重なり発生 → フリップ不可。同様に D と F で辺 BC を確認。
 */
function checkBakwDegenerateFlip(
  bakwDegen0: boolean,
  bakwDegen1: boolean,
  nonSharedBakw: (VertexInfo | undefined)[],
  sharedBakw: (VertexInfo | undefined)[],
  searchIndex: SearchIndex,
  trises: TrisEntry[],
): boolean {
  if (!bakwDegen0 && !bakwDegen1) return false;

  const degIdx = bakwDegen0 ? 0 : 1;           // 縮退している三角形のインデックス
  const otherIdx = 1 - degIdx;
  const degNonShared = nonSharedBakw[degIdx];  // C（辺 AB 上の縮退頂点）
  const otherNonShared = nonSharedBakw[otherIdx]; // D（正常三角形の非共有頂点）

  if (!degNonShared || !otherNonShared) return false;

  const D = toXY(otherNonShared.geom as Position);
  // 隣接三角形が少なくとも1つ見つかり、かつ全て干渉なし → フリップ有効
  // 隣接三角形がない場合はフリップ不要（干渉なし）と判断して false のまま
  let anyNeighborFound = false;
  let flipBlockedByNeighbor = false;

  // 共有頂点 A, B それぞれについて隣接三角形を確認
  for (let shIdx = 0; shIdx <= 1; shIdx++) {
    const sh = sharedBakw[shIdx];
    if (!sh) continue;

    // 辺 (A, C) または (B, C) の searchIndex キーを構築
    // calcSearchKeys と同じ文字列ソートを使うこと（prop.index は number | string 混在）
    const edgeKey = [String(sh.prop.index), String(degNonShared.prop.index)]
      .sort()
      .join("-");
    const neighborTris = searchIndex[edgeKey];
    if (!neighborTris || neighborTris.length < 2) continue;

    // 縮退三角形自身を除いた隣接三角形
    const neighbor = neighborTris.find(
      (t) => t.bakw !== trises[degIdx].bakw,
    );
    if (!neighbor) continue;

    const neighborVerts = extractVertices(neighbor.bakw);
    const neighborNonShared = neighborVerts.find(
      (v) =>
        String(v.prop.index) !== String(sh.prop.index) &&
        String(v.prop.index) !== String(degNonShared.prop.index),
    );
    if (!neighborNonShared) continue;

    anyNeighborFound = true;

    const E = toXY(neighborNonShared.geom as Position);
    const A_pos = toXY(sh.geom as Position);
    const C_pos = toXY(degNonShared.geom as Position);

    // D と E が辺 A-C の同じ側かを符号付き外積で判定
    // cross(A→C, A→D) と cross(A→C, A→E) の符号が同じ → 同じ側 → フリップ不可
    const acx = C_pos[0] - A_pos[0], acy = C_pos[1] - A_pos[1];
    const crossD = acx * (D[1] - A_pos[1]) - acy * (D[0] - A_pos[0]);
    const crossE = acx * (E[1] - A_pos[1]) - acy * (E[0] - A_pos[0]);

    if (crossD * crossE > 0) {
      // 同じ側 → フリップ後に T0_new/T1_new が隣接三角形と重なる
      flipBlockedByNeighbor = true;
      break;
    }
  }

  return anyNeighborFound && !flipBlockedByNeighbor;
}

/**
 * forw 縮退三角形のフリップ事前チェック:
 * forw 縮退の場合、bakw 空間の非共有2頂点が共有辺の両側にあるか確認し、
 * フリップ後に bakw TIN が壊れないことを保証する。
 * 面積比較は bakw 座標値（~1e7）で精度劣化するため、符号付き外積で凸性を直接判定する。
 */
function checkForwDegenerateFlip(
  forwDegen0: boolean,
  forwDegen1: boolean,
  nonSharedBakw: (VertexInfo | undefined)[],
  sharedBakw: (VertexInfo | undefined)[],
): boolean {
  if (!forwDegen0 && !forwDegen1) return false;

  if (nonSharedBakw[0] && nonSharedBakw[1] && sharedBakw[0] && sharedBakw[1]) {
    const sBakw = sharedBakw.map((item) => toXY(item!.geom as Position)) as [number, number][];
    const nsBakw = nonSharedBakw.map((item) => toXY(item!.geom as Position)) as [number, number][];
    // 共有辺方向ベクトル
    const dx = sBakw[1][0] - sBakw[0][0];
    const dy = sBakw[1][1] - sBakw[0][1];
    // 各非共有頂点の共有辺に対する外積（符号 = どちら側にあるか）
    const cross0 = dx * (nsBakw[0][1] - sBakw[0][1]) - dy * (nsBakw[0][0] - sBakw[0][0]);
    const cross1 = dx * (nsBakw[1][1] - sBakw[0][1]) - dy * (nsBakw[1][0] - sBakw[0][0]);
    // 符号が異なる（逆側にある）→ 凸四角形 → フリップ安全
    return cross0 * cross1 < 0;
  }
  return false;
}

/**
 * 辺を共有する 2 つの三角形が地理の面（bakw）で重なるとき、紙の面（forw）で対角線を入れ替えてよい
 * 四辺形なら、対角線を入れ替えて重なりを解消する。必須エッジは入れ替えない。
 *
 * @param legacyTolerances V2 用。紙の面の判定（対角線を入れ替えてよいか・三角形がつぶれているか）を、
 *   従来の固定の幅（面積の差 1e-9・2×面積 1e-6）のままにする。V2 の出力を変えないため
 * @returns 対角線を 1 本でも入れ替えたら true
 */
export function resolveOverlaps(
  tins: TinsBD,
  searchIndex: SearchIndex,
  edges: ConstraintEdges,
  pointIndices?: PointIndices,
  legacyTolerances?: boolean,
): boolean {
  // 外した三角形は、入れ替えのたびに三角形の配列から除かず（1 回ごとに三角形の数だけの手間が掛かる）、
  // 控えておいて、最後（例外のときも）に 1 回でまとめて除く。残る三角形の並びは、1 回ごとに除くのと同じになる
  const removed = new Set<Tri>();
  try {
    return flipOverlaps(
      tins,
      searchIndex,
      edges,
      removed,
      pointIndices,
      legacyTolerances,
    );
  } finally {
    if (removed.size > 0) {
      for (const collection of [tins.forw, tins.bakw]) {
        if (collection) {
          collection.features = collection.features.filter((tri) => !removed.has(tri));
        }
      }
    }
  }
}

/**
 * {@link resolveOverlaps} の本体。外した三角形は `removed` に足すだけで、`tins` の配列からは除かない。
 */
function flipOverlaps(
  tins: TinsBD,
  searchIndex: SearchIndex,
  edges: ConstraintEdges,
  removed: Set<Tri>,
  pointIndices?: PointIndices,
  legacyTolerances?: boolean,
): boolean {
  const constraintEdgeKeys = buildConstraintEdgeKeys(edges, pointIndices);
  const processedKeys = new Set<string>();
  let repaired = false;

  for (let iter = 0; iter < MAX_FLIP_ITERATIONS; iter++) {
    let anyFlippedThisIter = false;

    for (const key of Object.keys(searchIndex)) {
      if (processedKeys.has(key)) continue;
      processedKeys.add(key);

      const trises = searchIndex[key];
      if (!trises || trises.length < 2) continue;

      const sharedKeys = key.split("-");
      if (sharedKeys.length !== 2) continue;

      if (constraintEdgeKeys.has(key)) continue;

      const tri0Bakw = extractVertices(trises[0].bakw);
      const tri1Bakw = extractVertices(trises[1].bakw);
      const tri0Forw = extractVertices(trises[0].forw);
      const tri1Forw = extractVertices(trises[1].forw);

      const sharedBakw = sharedKeys.map((vertexKey) =>
        tri0Bakw.find((info) => `${info.prop.index}` === vertexKey) ||
        tri1Bakw.find((info) => `${info.prop.index}` === vertexKey),
      );
      const sharedForw = sharedKeys.map((vertexKey) =>
        tri0Forw.find((info) => `${info.prop.index}` === vertexKey) ||
        tri1Forw.find((info) => `${info.prop.index}` === vertexKey),
      );

      if (sharedBakw.some((vertex) => !vertex) || sharedForw.some((vertex) => !vertex)) {
        continue;
      }

      const nonSharedBakw = [tri0Bakw, tri1Bakw].map((vertices) =>
        vertices.find((info) => !sharedKeys.includes(`${info.prop.index}`)),
      );
      const nonSharedForw = [tri0Forw, tri1Forw].map((vertices) =>
        vertices.find((info) => !sharedKeys.includes(`${info.prop.index}`)),
      );

      if (
        nonSharedBakw.some((vertex) => !vertex) ||
        nonSharedForw.some((vertex) => !vertex)
      ) {
        continue;
      }

      const triangle0Bakw = trises[0].bakw.geometry!.coordinates[0]
        .slice(0, 3)
        .map((coord) => toXY(coord as Position)) as [number, number][];
      const triangle1Bakw = trises[1].bakw.geometry!.coordinates[0]
        .slice(0, 3)
        .map((coord) => toXY(coord as Position)) as [number, number][];

      const triangle0Forw = trises[0].forw.geometry!.coordinates[0]
        .slice(0, 3)
        .map((coord) => toXY(coord as Position)) as [number, number][];
      const triangle1Forw = trises[1].forw.geometry!.coordinates[0]
        .slice(0, 3)
        .map((coord) => toXY(coord as Position)) as [number, number][];

      // 縮退三角形（面積ゼロ）の検出: pointInTriangle は denom=0 のとき false を返すため
      // 別途面積チェックを行い、縮退三角形もフリップ候補に含める。
      // ただしフリップが有効か事前に隣接チェックを行う（後述）。
      const bakwDegen0 = isDegenerate(triangle0Bakw); // T0 が縮退（bakw）
      const bakwDegen1 = isDegenerate(triangle1Bakw); // T1 が縮退（bakw）

      // forw 側の縮退検出（forw kink の原因）
      // V3 は、座標の大きさに比例する幅で測る（固定の幅 1e-6 は、座標を何倍かすると判定が変わる）
      const collapsed = legacyTolerances ? isDegenerate : isCollapsedOnPaper;
      const forwDegen0 = collapsed(triangle0Forw); // T0 が縮退（forw）
      const forwDegen1 = collapsed(triangle1Forw); // T1 が縮退（forw）

      const degenerateFlipValid = checkBakwDegenerateFlip(
        bakwDegen0,
        bakwDegen1,
        nonSharedBakw,
        sharedBakw,
        searchIndex,
        trises,
      );
      const forwDegenerateFlipValid = checkForwDegenerateFlip(
        forwDegen0,
        forwDegen1,
        nonSharedBakw,
        sharedBakw,
      );

      const overlaps =
        (degenerateFlipValid) ||
        (forwDegenerateFlipValid) ||
        pointInTriangle(
          toXY(nonSharedBakw[0]!.geom as Position),
          triangle1Bakw,
        ) ||
        pointInTriangle(
          toXY(nonSharedBakw[1]!.geom as Position),
          triangle0Bakw,
        );

      if (!overlaps) {
        continue;
      }

      const sharedForwPositions = sharedForw.map((item) =>
        toXY(item!.geom as Position)
      ) as [number, number][];
      const nonSharedForwPositions = nonSharedForw.map((item) =>
        toXY(item!.geom as Position)
      ) as [number, number][];

      // 紙の面で、対角線を入れ替えてよいか（つぶれていない凸な四辺形か）。
      // V2（legacyTolerances）は、出力を変えないために、従来の面積の比較（固定の幅 1e-9）のままにする。
      if (legacyTolerances) {
        const hull = convexHull([
          ...sharedForwPositions,
          ...nonSharedForwPositions,
        ]);
        const hullArea = polygonArea(hull);
        const unionArea = triangleArea(
          sharedForwPositions[0],
          sharedForwPositions[1],
          nonSharedForwPositions[0],
        ) + triangleArea(
          sharedForwPositions[0],
          sharedForwPositions[1],
          nonSharedForwPositions[1],
        );
        if (!almostEqual(hullArea, unionArea)) {
          continue;
        }
      } else if (
        !canFlipOnPaper(
          sharedForwPositions as [[number, number], [number, number]],
          nonSharedForwPositions as [[number, number], [number, number]],
        )
      ) {
        continue;
      }

      for (const tris of [trises[0], trises[1]]) {
        removeSearchIndex(searchIndex, tris);
        removed.add(tris.forw);
        removed.add(tris.bakw);
      }

      sharedBakw.forEach((shared) => {
        if (!shared) return;
        const newCoords = [
          shared.geom,
          nonSharedBakw[0]!.geom,
          nonSharedBakw[1]!.geom,
          shared.geom,
        ];
        const newProps = {
          a: shared.prop,
          b: nonSharedBakw[0]!.prop,
          c: nonSharedBakw[1]!.prop,
        } as Tri["properties"];
        const newBakTri = polygon([newCoords], newProps) as Tri;
        const newForTri = counterTri(newBakTri);

        insertSearchIndex(searchIndex, {
          forw: newForTri,
          bakw: newBakTri,
        }, tins);
      });

      anyFlippedThisIter = true;
      repaired = true;
    }

    if (!anyFlippedThisIter) break;
  }

  return repaired;
}

function toXY(position: Position): [number, number] {
  return [position[0], position[1]];
}

function pointInTriangle(
  point: [number, number],
  triangle: [number, number][],
): boolean {
  const [ax, ay] = triangle[0];
  const [bx, by] = triangle[1];
  const [cx, cy] = triangle[2];

  const v0x = cx - ax;
  const v0y = cy - ay;
  const v1x = bx - ax;
  const v1y = by - ay;
  const v2x = point[0] - ax;
  const v2y = point[1] - ay;

  const dot00 = v0x * v0x + v0y * v0y;
  const dot01 = v0x * v1x + v0y * v1y;
  const dot02 = v0x * v2x + v0y * v2y;
  const dot11 = v1x * v1x + v1y * v1y;
  const dot12 = v1x * v2x + v1y * v2y;

  const denom = dot00 * dot11 - dot01 * dot01;
  if (denom === 0) return false;

  const invDenom = 1 / denom;
  const u = (dot11 * dot02 - dot01 * dot12) * invDenom;
  const v = (dot00 * dot12 - dot01 * dot02) * invDenom;

  const epsilon = 1e-9;
  return u >= -epsilon && v >= -epsilon && u + v <= 1 + epsilon;
}

function convexHull(points: [number, number][]): [number, number][] {
  const unique = points
    .map((point) => point.slice() as [number, number])
    .filter(
      (point, index, arr) =>
        arr.findIndex(
          (candidate) =>
            almostEqual(candidate[0], point[0]) &&
            almostEqual(candidate[1], point[1]),
        ) === index,
    );

  if (unique.length <= 1) return unique;

  const sorted = unique.sort((a, b) =>
    a[0] === b[0] ? a[1] - b[1] : a[0] - b[0]
  );

  const cross = (
    origin: [number, number],
    p1: [number, number],
    p2: [number, number],
  ) => (p1[0] - origin[0]) * (p2[1] - origin[1]) -
    (p1[1] - origin[1]) * (p2[0] - origin[0]);

  const lower: [number, number][] = [];
  for (const point of sorted) {
    while (lower.length >= 2 && cross(
      lower[lower.length - 2],
      lower[lower.length - 1],
      point,
    ) <= 0) {
      lower.pop();
    }
    lower.push(point);
  }

  const upper: [number, number][] = [];
  for (let i = sorted.length - 1; i >= 0; i--) {
    const point = sorted[i];
    while (upper.length >= 2 && cross(
      upper[upper.length - 2],
      upper[upper.length - 1],
      point,
    ) <= 0) {
      upper.pop();
    }
    upper.push(point);
  }

  upper.pop();
  lower.pop();

  return lower.concat(upper);
}

function polygonArea(points: [number, number][]): number {
  if (points.length < 3) return 0;
  let area = 0;
  for (let i = 0; i < points.length; i++) {
    const [x1, y1] = points[i];
    const [x2, y2] = points[(i + 1) % points.length];
    area += x1 * y2 - x2 * y1;
  }
  return Math.abs(area) / 2;
}

function triangleArea(
  a: [number, number],
  b: [number, number],
  c: [number, number],
): number {
  return Math.abs(
    (a[0] * (b[1] - c[1]) +
      b[0] * (c[1] - a[1]) +
      c[0] * (a[1] - b[1])) / 2,
  );
}

function almostEqual(a: number, b: number, epsilon = 1e-9): boolean {
  return Math.abs(a - b) <= epsilon;
}
