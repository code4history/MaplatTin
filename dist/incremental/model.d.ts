import { Position } from 'geojson';
import { Edge, EdgeSet, PointSet } from '@maplat/transform';
import { BandStats } from "./band.js";
import { SupplementPair, SupplementPairRecord } from "../supplement-pairs.js";
import { CompiledWithSupplement } from "../tin.js";
import { IncrementalMesh, EdgeId, PointId } from "./mesh.js";
/** 網を取り込めない理由。 */
export type ImportFailure = 
/** V2 のアルゴリズムの網（補助頂点が四隅だけ） */
"v2"
/** loose の網（両面で独立の三角網） */
 | "loose"
/** 網の向きが、設定から決まる向きと合わない */
 | "orientation"
/** compiled の中身が食い違っている（三角形が、無い頂点を指している、など） */
 | "inconsistent";
/** 必須エッジ（人間の入力）と、その中継点。 */
export interface MeshEdge {
    id: EdgeId;
    start: number;
    end: number;
    forwNodes: Position[];
    bakwNodes: Position[];
    /** 中継点の頂点の id（必須エッジの中での順） */
    nodes: number[];
}
/** 補完点（システムが足した点）と、足した理由。頂点は網の id で持つ。 */
export interface MeshSupplement {
    vertex: number;
    kind: SupplementPairRecord["kind"];
    edge: [number, number];
    anchor?: number;
}
/** 網からは決まらない、compiled の項目（取り込んだときの値）。 */
interface MeshContext {
    version: CompiledWithSupplement["version"];
    yaxisMode: CompiledWithSupplement["yaxisMode"];
    vertexMode: CompiledWithSupplement["vertexMode"];
    strictMode: CompiledWithSupplement["strictMode"];
    bounds: CompiledWithSupplement["bounds"];
    boundsPolygon: CompiledWithSupplement["boundsPolygon"];
    xy: CompiledWithSupplement["xy"];
    wh: CompiledWithSupplement["wh"];
    hasXy: boolean;
    hasWh: boolean;
    outer: {
        outerTransform: "worldFile";
        worldFile: unknown;
    } | {
        outerTransform: "extrapolate";
    } | undefined;
    /** 取り込んだときの strict の状態と交差（網を編集するまでは、これを書き出す） */
    strict_status: CompiledWithSupplement["strict_status"];
    kinks_points: CompiledWithSupplement["kinks_points"];
}
type VertexIndex = number | string;
/**
 * 補助頂点の扇形の角度を「同じ角度」とみなす許容幅のうち、絶対の分。
 *
 * `Math.atan2` の結果は −π 以上 π 以下で、その 1 ULP は最大 ulp(π) = 2^-51 ≈ 4.4e-16。
 * `Math.atan2` は ECMA-262 で implementation-approximated（実装に任される近似）の関数と
 * 定められており、JavaScript エンジンやその版によって最下位の桁が変わりうる。実際、別の版の
 * エンジンで書いた compiled（`vertices_params`）は、ビット一致の照合では角度の不一致として
 * 断られ、特例の保存をした網を戻せなかった。最下位の桁の差（1〜数 ULP）を吸収するため、
 * ulp(π) の 1024 倍（約 1000 ULP の余裕）を絶対の許容幅にする。
 *
 * 本物の食い違いはこの幅より十分に大きい。外で書き換えた角度の 1e-9 の差は拒む（試験で固定）。
 * 補助頂点や重心の座標が動いたときの角度の変化は、それよりさらに大きい。ビット一致の照合に
 * 比べて緩むのは、この幅（絶対・相対とも 1e-12 弧度の桁）より小さい差だけ。
 */
export declare const ANGLE_MATCH_ABS_TOLERANCE: number;
/**
 * 補助頂点の扇形の角度の許容幅のうち、相対の分（`ANGLE_MATCH_ABS_TOLERANCE` と合わせる）。
 * 角度の絶対値は π 以下なので、絶対の分とあわせても最大 約 1.2e-12 弧度。
 */
export declare const ANGLE_MATCH_REL_TOLERANCE: number;
/** 局所更新の網と、compiled を書き出すのに要る表。 */
export declare class MeshModel {
    /** 対応点の頂点の id（compiled の `points` の並び） */
    gcps: number[];
    /** 対応点の id（`PointId`）から、頂点の id を引く表 */
    pointVertex: Map<number, number>;
    /** 必須エッジ（compiled の `edges` の並び） */
    edges: MeshEdge[];
    /** 補完点（compiled の `edgeNodes` の、中継点の後ろの並び） */
    supplements: MeshSupplement[];
    /** 補助頂点の頂点の id（輪の中の順） */
    ring: number[];
    /** 扇形の中心（最後に帯を作ったときの値。world file 外周では持たない） */
    centroid?: {
        forw: Position;
        bakw: Position;
    };
    /** 補完点の鍵の続き番号 */
    nextSupplement: number;
    /**
     * 保存物を戻したときに、両面でほぼ同じ位置にあった 2 頂点の組（頂点の id の鍵。{@link markLegacyNeedles}）。
     * 戻した保存物だけが持つ。{@link hasCollapsedTriangles} は、この組を持つ三角形のつぶれだけを数えない。
     */
    private legacyNeedles?;
    private bandStats?;
    /**
     * 帯（補助頂点・重心）を更新しなくてよいかを判定するための量（設計書 §6.3）。最初に要るときに 1 回だけ作る。
     * 判定できない網（world file 外周・補助頂点の輪が閉じなかった網）では null。
     */
    band(): BandStats | null;
    /** world file 外周の網か（補助頂点の地理面の位置を、world file から直接決める。扇形の中心を持たない）。 */
    get isWorldFile(): boolean;
    /**
     * world file 外周の網の、紙の面から地理面（網の内部の座標系）への写像。world file 外周でなければ undefined。
     * follow では、GCP と同じく、地理面の Y を反転する。
     */
    worldFileProjection(): ((forw: Position) => Position) | undefined;
    /**
     * world file 外周の網で、地理面の位置が world file の値（`worldFileProjection()(forw)`）と違う補助頂点の数。
     * world file 外周でなければ 0。全部組み直した compiled では、差は 0（同じ式で計算した値を、そのまま持つ）。
     * 照合はビット一致のままでよい: world file の変換は四則だけで、`Math.atan2` のような実装近似の
     * 関数を経ないので、エンジンや版が違っても同じ値になる。
     */
    worldFileMismatches(): number;
    /** 補完点の一覧（compiled の `supplementPairs` に、座標を付けたもの。`Tin#supplementPairs` と同じ形）。 */
    supplementPairs(): SupplementPair[];
    /**
     * 補完点の記録に、指す先の無いもの（補完点そのもの・分けた辺の端・載っていた点のどれかが、網に無い）が
     * あるか。局所の編集の歯止め（MaplatTin#134）: あれば、その網は書き出せないので、全部組み直しへ落とす。
     */
    hasDanglingSupplements(): boolean;
    /**
     * 保存物を戻した網の、今ある針（両面でほぼ同じ位置にある 2 頂点の組。{@link needlePairs}）を控える。
     * 古い版が保存した compiled には、必須エッジの同じ折れ点から、数 ULP だけ離れた中継点が 2 つできているものがあり、
     * その 2 点を持つ三角形は、座標の大きい面では、つぶれの幅の内側に入る（{@link hasCollapsedTriangles}）。
     * 控えるのは、戻した時点にある組だけ。編集で新しくできた組（対応点を、既にある点のごく近くへ足した、など）は、
     * 控えないので、つぶれと数える。
     */
    markLegacyNeedles(): void;
    /**
     * 片方の面でつぶれた三角形（3 点が一直線。丸めの幅の内側を含む）が、網にあるか。`Tin#updateTin()` の
     * strict の最終判定（MaplatTin#131）と同じ判定（幅は座標の大きさと広がりに比例）。局所の編集は、新しい
     * 三角形を面積の絶対値（2×面積 ≥ 1e-6）で受け入れるので、編集の後にこれで確かめる（MaplatTin#134）。
     *
     * 保存物を戻したときからある針（{@link markLegacyNeedles}）の三角形だけは数えない。古い版が保存した compiled
     * には、必須エッジの同じ折れ点から、数 ULP だけ離れた中継点が 2 つできているものがあり、その 2 点を持つ三角形は、
     * 両面で同じように細い（片方の面だけでつぶれた形ではなく、向きも両面で合う）が、座標の大きい面では、つぶれの
     * 幅の内側に入る。これを数えると、そういう保存物を戻した網への局所の編集が毎回全部組み直しへ落ち、保存物を戻して
     * 編集を続け、そのまま保存し直す経路（`collectIncrementalEvidence`）が使えなくなる。編集で新しくできた針は数える
     * （対応点を既にある点のごく近くへ足すと、局所では strict と報告され、全部組み直しは strict_error になる食い違いが
     * 出るため）。全部組み直し（`updateTin()`）の最終判定は、今までどおり、この針も数える。
     */
    hasCollapsedTriangles(): boolean;
    /** 帯の判定のための量を捨てる（帯・凸包が変わったとき。次に要るときに作り直す）。 */
    resetBand(): void;
    /** 補助頂点の扇形の角度（compiled の `vertices_params`。紙の面・地理面）。world file 外周では undefined。 */
    verticesParams(): number[][] | undefined;
    /**
     * 保存した扇形の角度（compiled の `vertices_params`）が、今の網から作り直した角度と同じかを
     * 許容幅つきで照合し、違う角の数を返す（0 なら同じ）。
     *
     * 形（面の数・面ごとの角の数）が違う、数値でない角があるときは、全部違うものとして数える。
     * world file 外周（角度を持たない）では常に 0。
     */
    verticesParamsMismatch(saved: number[][] | undefined): number;
    /** 対応点と必須エッジ（`setPoints`・`setEdges` に入れる形。座標は内部の座標系）と、その id の並び。 */
    inputs(): {
        points: PointSet[];
        edges: EdgeSet[];
        pointIds: PointId[];
        edgeIds: EdgeId[];
    };
    readonly mesh: IncrementalMesh;
    private readonly context;
    constructor(mesh: IncrementalMesh, context: MeshContext);
    /** 中継点と補完点の頂点の id（compiled の `edgeNodes` の並び）。 */
    nodeOrder(): number[];
    /** 頂点の id から、compiled の番号（対応点は添字、中継点・補完点は `e{n}`、補助頂点は `b{n}`）を引く表。 */
    indexTable(): Map<number, VertexIndex>;
    /** 網から compiled を書き出す（項目の並びは `Tin#getCompiled` と同じ）。 */
    toCompiled(): CompiledWithSupplement;
}
/**
 * 全部組み直した結果（compiled）から、局所更新の網を作る。三角形分割はしない
 * （三角形の頂点の番号から、頂点表と索引を作るだけ）。
 *
 * - 座標は、compiled の値を反転せずにそのまま入れる（compiled は内部の座標系で書かれている）。
 * - 網の向き σ は、設定から決まる向き（扇形の外挿は −1、world file 外周は follow なら 1）にし、
 *   全部の三角形の符号の多数決と合わなければ取り込まない（最初の三角形 1 つからは取らない）。
 * - `hull` の印は、内側の点（対応点・中継点・補完点）の紙の面の凸包の辺のうち、網の辺にあるものに付ける
 *   （compiled には、どの凸包の辺を制約にしたかが残らない。制約から外した辺でも、網の辺に残っていれば
 *   印が付く。strict には影響せず、差し替えの自由度が少し減るだけ）。
 * - `protect` の印は付けない（compiled に残らない。差し替えの範囲の中では、もともと外して組み直す印）。
 *
 * @param compiled 全部組み直した結果
 * @param segments 必須エッジの区間（`pointsSet.edges`。点群の配列位置の組。対応点が先、その後ろに中継点と補完点）
 * @param ids 対応点・必須エッジの id（compiled の並び）。省略時は、配列の添字を id にする
 */
export declare function meshFromCompiled(compiled: CompiledWithSupplement, segments: readonly Edge[], ids?: {
    points?: readonly PointId[];
    edges?: readonly EdgeId[];
}): {
    model: MeshModel;
} | {
    reason: ImportFailure;
};
export {};
