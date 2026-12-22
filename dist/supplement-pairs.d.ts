import { Feature, Point, Position } from 'geojson';
import { Edge, Tins } from '@maplat/transform';
/** 候補を試す回の数の上限。 */
export declare const MAX_SUPPLEMENT_PAIR_ROUNDS = 4;
/** 補完点の合計の上限。 */
export declare const MAX_SUPPLEMENT_PAIRS = 32;
/**
 * 補完点の手順に使ってよい手間の上限（最初の三角網の組み立て 1 回分に対する倍数）。辺の近くに対応点が
 * 並ぶ入力では、辺ごとの組み直しが膨らんで時間が桁違いになるので、ここで諦める（諦めたときは、補完点を
 * 足す前の結果）。普通の入力は、まとめて試す 1 回（測る 2 回＋組む 1 回 = 約 1.8）で終わる。
 */
export declare const SUPPLEMENT_BUDGET_FACTOR = 1;
/**
 * まとめて組んだ結果から、strict を壊した点・効かない点が分かり、その点を外して組み直すとき、残りの手間が
 * 足りなくても（上限に達していても）、最初の組み立て 1 回分の手間（`SUPPLEMENT_BUDGET_FACTOR` 倍）を渡して
 * 組む回数の上限（全体で。MaplatTin#97）。外した点の辺が元の凸包の辺に戻り、その辺を制約から外し直すので、
 * 組み直しには最初の組み立てと同じだけの試行が要る。
 */
export declare const MAX_EXTRA_BUILDS = 1;
/** 置き場所を測る試行 1 回の手間（組み立て 1 回を 1 とする。交差を調べず、探索の入れ物も使い回すので軽い）。 */
export declare const SUPPLEMENT_MEASURE_COST = 0.4;
/** 地理の面の高さを核の中に決め直す繰り返しの上限。 */
export declare const MAX_KERNEL_FIT_ITERATIONS = 4;
/** 紙の面で、弦の長さに対して外へ出す割合（弦の上のちょうどには置けない）。 */
export declare const SUPPLEMENT_EPSILON = 0.0001;
/** 地理の面で、出っ張りの高さ（核の下限）に足す割合。 */
export declare const SUPPLEMENT_LAMBDA = 0.25;
/** 地理の面で、弦の長さに対する高さの余裕の下限の割合（出っ張りが無いときに三角形がつぶれない）。 */
export declare const SUPPLEMENT_MU = 0.01;
/** 三角形の頂点の添字（GCP は数、中継点・補完点は "e12"、補助頂点は "b3"）。 */
export type VertexId = number | string;
/** compiled に書く補完点の一覧の 1 件。座標は `edgeNodes[node]` に 1 か所だけ持つ。 */
export interface SupplementPairRecord {
    /** `edgeNodes` の中の位置。三角形の頂点からは `"e{node}"` で指す。 */
    node: number;
    /**
     * 補完点を足した理由。
     * - `"hullEdge"`: strict のために制約から外した凸包の辺（#89）
     * - `"collapsedTriangle"`: 片方の面でつぶれた三角形（#131。置き方は collapse-relief.ts）
     * - `"flippedTriangle"`: 周りは正しいのに 1 つだけ裏返った三角形（#92。置き方は flip-relief.ts）
     */
    kind: "hullEdge" | "collapsedTriangle" | "flippedTriangle";
    /**
     * `"hullEdge"`: 足した凸包の辺の両端。`"collapsedTriangle"`: 補完点で分けた辺（つぶれた三角形の
     * いちばん長い辺）の両端。`"flippedTriangle"`: 補完点で分けた辺（裏返った三角形の、越えられた辺）の両端。
     * 対応点は数、中継点・補完点は "e12"。
     */
    edge: [VertexId, VertexId];
    /**
     * `"hullEdge"`: いちばん凹んだ所の点の添字（弦の範囲に外へ出る点が無いときは省く）。
     * `"collapsedTriangle"`: つぶれた面で `edge` の上に載っていた点の添字。
     * `"flippedTriangle"`: 地理面で `edge` を越えていた点の添字。
     */
    anchor?: VertexId;
}
/** 座標を付けた補完点（`Tin#supplementPairs`）。座標は内部の座標（`edgeNodes` と同じ）。 */
export interface SupplementPair extends SupplementPairRecord {
    /** 紙の面の座標 */
    forw: Position;
    /** 地理の面の座標 */
    bakw: Position;
}
/** 補完の手順の診断（試験・調査用）。 */
export interface SupplementDiagnostics {
    /** 候補を試した回の数 */
    rounds: number;
    /** 三角網を組んだ回数（測る試行と採否の試行の合計） */
    builds: number;
    /** 使った手間（`measure` 1 回 = `SUPPLEMENT_MEASURE_COST`、`build` は組んだ試行の数） */
    cost: number;
    /**
     * 手間の上限（最初の組み立ての手間 × `SUPPLEMENT_BUDGET_FACTOR`）。使った手間は、これに高々 1 を足した値まで。
     * 壊した点・効かない点を外して組み直したとき（`extraBuilds`）は、その 1 回ごとに、もう上限 1 つ分まで
     */
    budget: number;
    /** 外れた辺をまとめて試して採用した回数 */
    batches: number;
    /** 外れた辺ごとに試して採用した回数（1 点の案と複数点の案の合計） */
    perEdge: number;
    /** 複数点の案を採用した回数 */
    multiPoint: number;
    /** まとめて組んで strict にならず、strict を壊した点だけを外して組み直した回数（MaplatTin#97） */
    culpritRetries: number;
    /**
     * 壊した点・効かない点を外した組み直しに、残りの手間に代えて、最初の組み立て 1 回分の手間を渡した回数
     * （`MAX_EXTRA_BUILDS` まで。MaplatTin#97）
     */
    extraBuilds: number;
}
interface MeshPoint {
    id: VertexId;
    paper: Position;
    geo: Position;
}
interface MeshTriangle {
    ids: string[];
    paper: Position[];
    geo: Position[];
    /** 紙の面の向き × 地理の面の向き */
    sign: number;
}
/** 採用した（または測った）三角網の読み取り。 */
export interface MeshAnalysis {
    /** 補助頂点を除いた点（GCP・中継点・補完点）。`hullEdges` の添字はこの並びで引く。 */
    points: MeshPoint[];
    triangles: MeshTriangle[];
    /** 向きの積の多数派（食い違う三角形はこれと違うもの） */
    majority: 1 | -1;
    /** 紙の面の凸包の辺（`points` の添字の組） */
    hullEdges: Edge[];
    /** 凸包の辺のうち、三角網の辺になっていないもの */
    dropped: Edge[];
}
/**
 * 三角網 `forw`（地図面）を読む。`features` は三角網を組んだ点（補助頂点は末尾）、`hullEdges` は
 * 紙の面の凸包の辺の全部（その添字で `features` を引く。測るだけのときは空でよい）。
 */
export declare function analyzeMesh(tins: Tins, features: Feature<Point>[], hullEdges: Edge[]): MeshAnalysis;
/** 地理の面の半直線 `foot + height · normal` の上に置く点。紙の面の位置は固定。 */
export interface SupplementRay {
    /** 紙の面の位置 */
    paper: Position;
    /** 半直線の始点（P\* から弦 A′–B′ へ下ろした足、または弦の中点） */
    foot: Position;
    /** 外向きの単位法線（地理の面） */
    normal: Position;
    /** 始点からの高さ */
    height: number;
    /** 弦 A′–B′ の長さ */
    chord: number;
    /** いちばん凹んだ所の出っ張りの高さ */
    protrusion: number;
    /** その点を置く理由になった点の添字 */
    anchor?: VertexId;
}
/** 半直線の上の、地理の面の位置。 */
export declare function rayGeo(ray: SupplementRay): Position;
/** 外れた凸包の辺 1 本に対する候補。 */
export interface SupplementCandidate {
    edge: [VertexId, VertexId];
    /** 試す案。先頭は 1 点の案。弦の範囲で 2 か所以上が出っ張るときは、複数点の案が続く。 */
    variants: SupplementRay[][];
}
/**
 * 外れた凸包の辺 A–B に足す点の候補を決める（設計書 §2.2）。
 * 地理の面で A′–B′ の外へ出る点の集まり S から、いちばん凹んだ所 P\* を取り、P\* から弦へ下ろした足の
 * 紙の面の位置を、弦の長さ × ε だけ外へ出して Q にする。S が空なら弦の中点。
 */
export declare function proposeSupplementCandidate(analysis: MeshAnalysis, [i, j]: Edge, { lambda, epsilon }?: {
    lambda?: number | undefined;
    epsilon?: number | undefined;
}): SupplementCandidate | undefined;
/**
 * 補完点の地理の位置を、紙の面でその点を囲む輪（その点を頂点にする三角形の対辺）の核の中に決め直す
 * （設計書 §2.3）。半直線 `foot + s·normal` の上で、輪の辺ごとの半平面の共通部分 `[lo, hi]` を求め、
 * 下限から少し外の高さを選ぶ。位置が変わると輪が変わるので、変わらなくなるまで（最大
 * `maxIterations` 回、既定は `MAX_KERNEL_FIT_ITERATIONS`）繰り返す。`maxIterations: 1` なら、1 回測って
 * 高さを決めるだけ（確かめの測り直しをしない。決めた高さで組んで通れば、それで足りる）。
 *
 * 核が空の点は、その点だけを外して、残りで続ける（1 点のために全部を捨てて、辺ごとの組み直しに回さない）。
 * 外した点があれば輪が変わるので、続きがあれば測り直す。残りが無ければ undefined。
 *
 * @param rays 決め直す点（紙の面は固定）
 * @param firstNode 先頭の点の `edgeNodes` の位置（`"e{n}"` の n）
 * @param measure 採用済みの補完点に、この点を足して、凸包の辺を全部制約にした三角網を組み、読んだ結果を返す
 * @returns 決まった点と、それが `rays` の何番目か
 */
export declare function fitToKernel(rays: readonly SupplementRay[], firstNode: number, measure: (pairs: Position[][]) => MeshAnalysis | undefined, { lambda, mu, maxIterations }?: {
    lambda?: number | undefined;
    mu?: number | undefined;
    maxIterations?: number | undefined;
}): {
    rays: SupplementRay[];
    kept: number[];
} | undefined;
/**
 * 足した補完点（`firstNode` 以降の "e{n}"）のうち、効いていないものの `edgeNodes` の位置。
 * 効いている = 紙の面の凸包の頂点で、その点に付く凸包の辺が全部、三角網の辺になっている。
 */
export declare function ineffectiveSupplements(analysis: MeshAnalysis, firstNode: number): Set<number>;
/** 足した補完点が全部効いているか（`ineffectiveSupplements` が空）。 */
export declare function supplementsTakeEffect(analysis: MeshAnalysis, firstNode: number): boolean;
/** 呼び出し側（Tin）が持つ、三角網の組み立てと状態の保存。 */
export interface SupplementHost<T, H> {
    /** `edgeNodes` の、補完点を除いた数（最初の補完点の `node`） */
    edgeBase: number;
    /** 最初の三角網（補完点を足す前）の組み立ての手間（三角網を組んだ試行の数）。手間の上限の基準 */
    baseCost: number;
    /** `build` に使った手間の合計（三角網を組んだ試行の数）。呼ぶたびに増える */
    buildCost(): number;
    /** 今の三角網の状態と補完点の並びを控える */
    snapshot(): H;
    /** 控えた状態に戻す */
    restore(handle: H): void;
    /**
     * 補完点 `pairs`（`[紙, 地理][]`、採用済みを含む全部）で、凸包の辺を全部制約にした最初の三角網を組んで読む。
     * 外周が見つからなければ undefined。
     */
    measure(pairs: Position[][]): MeshAnalysis | undefined;
    /**
     * 補完点 `pairs`（採用済みを含む全部）で三角網を組み直し（凸包の辺を外して strict を探す）、strict に
     * なったときだけ、結果と読んだ三角網を返す。strict にならなければ、strict を壊した補完点（分かるとき）を
     * 返す。三角網を組む試行が `maxAttempts` 回を超えたら、そこで諦める（手間の上限。strict にならなかった
     * ときと同じ形で返す）。
     */
    build(pairs: Position[][], maxAttempts: number): {
        result: T;
        analysis: MeshAnalysis;
    } | SupplementFailure | undefined;
}
/** 補完点を足した三角網が strict にならなかったときの、原因の読み取り。 */
export interface SupplementFailure {
    /**
     * strict を壊した補完点の `edgeNodes` の位置。凸包の辺を全部制約にした最初の試行で、向きの食い違い・重なりに
     * 関わる三角形が接する凸包の辺（`findHullCulprits`）の端点になっている補完点。
     */
    culprits: number[];
}
export interface SupplementOutcome<T> {
    /** 採用した補完点（`[紙, 地理]`） */
    pairs: Position[][];
    records: SupplementPairRecord[];
    /** 採用した試行の結果（補完点が無ければ、渡された最初の結果） */
    result: T;
    diagnostics: SupplementDiagnostics;
}
/**
 * 外れた凸包の辺に補完点を足して、strict の三角網を組み直す（設計書 §2.4）。
 *
 * 1. 外れた辺ごとの候補（各 1 点）を全部足して試す。strict になり、足した点が全部効いていれば採用。
 *    strict を壊した点・効かない点が分かるときは、その点だけを外して、残りをもう一度まとめて試す。
 * 2. だめなら辺ごとに、1 点の案・複数点の案の順に試し、条件を満たした案を採る。
 * 3. 採用後も外れた辺が残れば、同じ手順を繰り返す。
 *
 * 終わることの保証: 回は最大 `MAX_SUPPLEMENT_PAIR_ROUNDS`、1 本の辺（両端の紙の座標）は一度しか試さず、
 * 補完点の合計は最大 `MAX_SUPPLEMENT_PAIRS`、手間は上限（`SUPPLEMENT_BUDGET_FACTOR`）＋ 1 ＋ `MAX_EXTRA_BUILDS` × 上限まで。採用は strict で足した点が全部効くときだけなので、strict を
 * 失うことは無い。何も採用しなかったときは、渡された状態へ戻す。
 *
 * @param initial 補完点を足す前の結果（strict）と、その三角網の読み取り（`dropped` が空でないこと）
 */
export declare function addSupplementPairs<T, H>(host: SupplementHost<T, H>, initial: {
    result: T;
    analysis: MeshAnalysis;
}): SupplementOutcome<T>;
export {};
