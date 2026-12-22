# MaplatTin コンパイル済みデータ形式仕様

## 概要

MaplatTin の `getCompiled()` / `setCompiled()` で扱うコンパイル済みデータ（以下 **Compiled**）は、
GCP（地上基準点）と境界頂点から構築した TIN（不規則三角網）を JSON シリアライズしたものです。

バージョン番号によって V2（`version: 2.00704`）と V3（`version: 3.00001`）の 2 種類があり、
境界頂点の数え方と一部フィールドの有無が異なります。旧版（`version: 2.00703` / `3`）も読み込めます。

---

## TypeScript 型定義

```typescript
export interface Compiled {
  version?: number;           // 2.00704 = V2, 3.00001 = V3
  wh?: [number, number];     // [width, height]（画像サイズ）
  xy?: [number, number];     // [x, y] 原点オフセット（オプション）

  points: PointSet[];         // GCP 一覧
  centroid_point: PointSet;   // 重心点

  vertices_points: PointSet[];  // 境界頂点
  vertices_params: [number[], number[]]; // 境界頂点の角度パラメータ

  tins_points: TriangleIndex[][][]; // TIN 三角形インデックス

  weight_buffer: WeightBufferBD;  // 重みバッファ

  strict_status?: StrictStatus;   // 厳密性検証結果
  kinks_points?: Position[];      // 自己交差点（strict_error 時のみ）

  edges: EdgeSet[];            // 拘束辺一覧
  edgeNodes?: PointSet[];      // 拘束辺中間点（補完点は末尾に足される）
  supplementPairs?: SupplementPairRecord[]; // 末尾の edgeNode が補完点である理由（V3・省略可）
  meshOrigin?: "incremental";              // 局所更新の網をそのまま保存した印（V3・省略可）

  yaxisMode?: YaxisMode;       // Y 軸方向
  vertexMode?: VertexMode;     // 境界頂点生成モード
  strictMode?: StrictMode;     // 厳密性モード

  bounds?: number[][];         // 明示的境界ポリゴン座標（オプション）
  boundsPolygon?: Feature<Polygon>; // GeoJSON 境界（オプション）
}

// 補助型
type Position      = [number, number];
type PointSet      = [Position, Position];  // [forw座標, bakw座標]
type TriangleIndex = number | string;       // 数値インデックス, "c", "bN", "eN"
type StrictStatus  = "strict" | "strict_error" | "loose";
type YaxisMode     = "invert" | "follow";
type VertexMode    = "birdeye" | "plain";
type StrictMode    = "strict" | "auto" | "loose";

// 補完点の記録（「補完点」の節）: 座標は edgeNodes[node]
type SupplementPairRecord = {
  node: number;                       // edgeNodes の位置（"e{node}" で参照）
  kind: "hullEdge" | "collapsedTriangle" | "flippedTriangle"; // 足した理由（凸包の辺・つぶれた三角形・裏返った三角形）
  edge: [number | string, number | string]; // 足した先の辺の両端（GCP の添字、または "eN"）
  anchor?: number | string;           // 置き場所を決めた点（無ければ省く）
};

// 拘束辺: [forw中間点列, bakw中間点列, [始点インデックス, 終点インデックス]]
type EdgeSet = [Position[], Position[], [number, number]];

type WeightBufferBD = {
  forw?: WeightBuffer;
  bakw?: WeightBuffer;
};
```

---

## フィールド一覧

### 基本情報

| フィールド | 型 | 説明 |
|-----------|---|------|
| `version` | `number` | フォーマットバージョン（2.00704 または 3.00001） |
| `wh` | `[number, number]` | 画像の `[width, height]`（ピクセル）。`setWh()` または `setBounds()` 呼び出し時に存在 |
| `xy` | `[number, number]` | バウンディングボックスの原点 `[x, y]`。`setBounds()` 呼び出し時（サブマップ等）のみ存在。通常の矩形画像では `wh` のみで `xy` は省略される |

`wh` と `xy` の有無は V2/V3 の違いではなく、`setWh()` / `setBounds()` の呼び出し方に依存する：

| 設定方法 | `wh` | `xy` |
|---------|:----:|:----:|
| `setWh(w, h)` 呼び出し（通常の矩形画像） | ✓ | — |
| `setBounds(polygon)` 呼び出し（サブマップ等、明示的境界ポリゴン） | ✓ | ✓ |

---

### 地上基準点（GCP）

#### `points: PointSet[]`

GCP の一覧。各要素は `[[forwX, forwY], [bakwX, bakwY]]` の形式。

- `forw` = 画像（ピクセル）座標
- `bakw` = 地図（Mercator）座標

```json
"points": [
  [[1200.5, 830.2], [15120456.3, 4123890.1]],
  [[2048.0, 1500.0], [15121234.5, 4122567.8]],
  ...
]
```

---

#### `centroid_point: PointSet`

重心点。シリアライズ形式 `[[forwX, forwY], [bakwX, bakwY]]` も計算方法も V2/V3 で共通。
紙側は GCP の重心（turf の重心）そのもので、地理側はその点を forw TIN で変換した点。

凸包の辺を制約にする変更より前の V3 は、`plain` で重心を含む TIN 三角形の 3 頂点の平均を使っていた。
GCP が対称に並ぶと重心が GCP に一致し、その GCP を頂点とする最初の三角形が選ばれて、中心（とその周りで選ぶ補助頂点）が
片側へずれた。その版で書き出した compiled はそのまま読める。作り直したときだけ中心が変わる。

---

### 境界頂点

#### `vertices_points: PointSet[]`

TIN の外周を構成する境界頂点の一覧。三角形インデックス中の `"b0"`, `"b1"`, ... `"b(N-1)"` に対応する。

| バージョン | 点数 |
|-----------|------|
| V2（`plain` / `birdeye` 問わず） | 常に **4 点** |
| V3（`plain` / `birdeye` 問わず） | **最大 36 点**（4 隅 + 10° 単位の角度ビンからの辺頂点）。`strict` を壊す補助頂点を外したときだけ `strict` になる入力はそれより少なく、四隅だけにしたときは **4 点**（`boundaryDiagnostics.ringRescue`） |

V3 は plain/birdeye を問わず `withEdgeVertices=true` で計算される。plain と birdeye の違いは
4 隅の計算方法（単一集計 vs 四象限ごとの比率）であり、辺頂点の追加有無は変わらない。
正常な TIN では全 32 辺ビンに頂点が追加され、4 隅 + 32 辺 = **36 点固定**になる。

```json
"vertices_points": [
  [[-706.6, -817.65], [15118175.26, 4124361.15]],
  [[-706.6, 17170.65], [15118789.17, 4118425.45]],
  [[18256.3, 17170.65], [15126543.21, 4118123.45]],
  [[18256.3, -817.65], [15126289.54, 4124012.33]]
]
```

---

#### `vertices_params: [number[], number[]]`

境界頂点の角度パラメータ（ラジアン）。

- `vertices_params[0]` = forw 側での各境界頂点の角度（重心からの方位）
- `vertices_params[1]` = bakw 側での各境界頂点の角度（重心からの方位）

要素数は `vertices_points.length` と一致する。

```json
"vertices_params": [
  [-2.977, -2.624, ..., 2.686, 2.877],
  [-0.161, -0.541, ..., 0.505, 0.300]
]
```

---

### TIN 三角形

#### `tins_points: TriangleIndex[][][]`

TIN を構成する三角形のインデックス配列。

**構造**: `tins_points[dir][triIndex][vertexIndex]`

| 次元 | 意味 |
|------|------|
| `dir = 0` | forw→bakw 変換用の TIN（常に存在） |
| `dir = 1` | bakw→forw 変換用の TIN（`strict_status === "loose"` のみ存在） |

各三角形は **3 要素の配列**で頂点インデックスを表す。

##### 頂点インデックスの種類

| 値 | 意味 |
|----|------|
| 数値 `0` 〜 `N-1` | `points` 配列のインデックス（GCP または edgeNode） |
| `"c"` | 重心点（`centroid_point`） |
| `"bN"` | 境界頂点 N 番目（`vertices_points[N]`） |
| `"eN"` | edgeNode N 番目（`edgeNodes[N]`） |

```json
"tins_points": [
  [
    [197, 410, 406],
    [410, 408, 406],
    ["b2", 197, "c"],
    ["b0", "b1", "c"],
    ...
  ]
]
```

> **注意**: `strict_status === "loose"` の場合のみ `tins_points[1]` が存在し、
> `bakw→forw` の変換に使用される。`strict_status === "strict"` の場合は
> `tins_points[0]` のみで双方向変換を行う。

---

### 重みバッファ

#### `weight_buffer: WeightBufferBD`

常に空オブジェクト `{}` を書く（2.00704 / 3.00001 以降）。値は読み込み側で無視される。以前の `@maplat/transform` との互換のためキーは省略しない。2.00703 / 3 以前の compiled に含まれる値も無視される。

---

### 厳密性情報

#### `strict_status: StrictStatus`

TIN の自己交差検証結果。

| 値 | 意味 |
|----|------|
| `"strict"` | bakw TIN に自己交差なし。forw→bakw・bakw→forw ともに単一 TIN で対応可能 |
| `"strict_error"` | bakw TIN に自己交差あり。`kinks_points` に交差点が記録される |
| `"loose"` | bakw TIN で問題があり `tins_points[1]` を使用して bakw→forw を処理 |

#### `kinks_points?: Position[]`

`strict_status === "strict_error"` の場合のみ存在。**bakw TIN** の自己交差座標の一覧（bakw 座標系）。

内部では forw/bakw **両方向** の kinks が検出・保持されるが（`this.kinks = { forw: ..., bakw: ... }`）、
compiled 形式には bakw kinks のみシリアライズされる。

> **注意（命名の不一致）**: `scripts/dev-server.ts` の API では
> `kinks_points` = forw kinks、`kinks_bakw` = bakw kinks という逆の命名になっており、
> compiled 形式の `kinks_points`（= bakw kinks）と意味が異なる。

---

### 拘束辺

#### `edges: EdgeSet[]`

GCP 間の拘束辺（Constrained Delaunay Triangulation における固定辺）の一覧。

各要素の形式:

```
[
  [[forwX0, forwY0], [forwX1, forwY1], ...],  // forw 側の中間点列
  [[bakwX0, bakwY0], [bakwX1, bakwY1], ...],  // bakw 側の中間点列
  [startIndex, endIndex]                       // points[] の始点・終点インデックス
]
```

- `startIndex` / `endIndex` は `points` 配列のインデックス
- 中間点は `edgeNodes` に格納されており、`tins_points` からも参照される

#### `edgeNodes?: PointSet[]`

拘束辺の中間点の一覧。`tins_points` 内の `"eN"` インデックスに対応する。
各要素は `[[forwX, forwY], [bakwX, bakwY]]`。

補完点がある V3 では、**末尾**の要素が補完点のことがある（下記）。`edgeNodes` と `"eN"` だけで読む読み手は、
変更が要らない。

両面の折れ点を中間点へ突き合わせる規則は #109 で変わった: 密な必須エッジで、対応する折れ点どうしの比が
座標の丸めでわずかにずれると 2 つの中継点に分かれていたのを、点ごとの許容幅（上限 1e-9）で 1 つにまとめる。
保存される一覧は今までと同じ座標対の配列で、変わるのはどの折れ点どうしが 1 組になるかだけ。読み手
（`@maplat/transform`）の変更は要らない。

- `Tin#restoreMesh()` は、今の規則と従来の規則の両方で中継点を作り直し、どちらかに完全一致すれば保存物を
  受け入れる。従来の規則で保存した網は、そのまま（局所編集も続けられる形で）戻せる。
- **新版の規則で保存した網を旧版が読むと、該当する辺があれば全部組み直しに落ちる**（旧版の作り直しが
  保存物と一致しなくなるため）。エラーではない: `updateTin()` が `points` と `edges` から三角網を組み直す。

#### `meshOrigin?: "incremental"`（V3・省略可）

無ければ、三角網は、`points`・`edges` から全部を組み直した産物（通常）。`"incremental"` は、局所更新
（MaplatTin #100）で編集した網を、そのまま保存した印: 編集した後の入力を全部組み直すと `strict` にならず、
局所更新の網は `strict` だったときに、Tin の `collectIncrementalEvidence()` が付ける。

- 読み手（`@maplat/transform`・MaplatCore）は、この項目を無視してよい。`tins_points` などは通常の compiled と
  同じ形で、版（`version`）も変わらない。
- **同じ `points`・`edges` から全部を組み直しても、同じ三角網にはならない**（`strict` にならない）。編集ツールは、
  この印のあるデータを、`updateTin()` ではなく Tin の `restoreMesh()` で開く。
- 全部を組み直した結果が `strict` になった時点で、印の無い compiled に置き換わる。

#### `supplementPairs?: SupplementPairRecord[]`（V3・省略可）

補完点: `strict` を保つために制約から外した凸包の辺に、システムが足す点（MaplatTin #89）。補助頂点を含む三角形が
凸包の内側へ食い込むのを防ぐ。**人間の GCP ではない**: `points`・`edges` には入らず、Tin は `updateTin()` のたびに
GCP から作り直す（保存した一覧は読み手のための写しで、入力にはしない）。

- 座標は `edgeNodes[node]` に 1 か所だけ持ち、三角形からは `tins_points` の `"e{node}"` で指す。補完点は
  `edgeNodes` の最後の `supplementPairs.length` 件で、`node` の順に並ぶ。
- `kind` が `"hullEdge"` のとき、`edge` は足した先の凸包の辺 A–B、`anchor` は置き場所を決めた、いちばん凹んだ点。
- `kind` が `"collapsedTriangle"`（MaplatTin #131）のとき、片方の面で 3 点が一直線に並ぶ（つぶれた）三角形を
  消すために足した点。`edge` は補完点で分けた辺（つぶれた三角形のいちばん長い辺）A–C、`anchor` はつぶれた面で
  A–C の上に載っていた点 B。補完点は、面積のある面では A–C の上、つぶれた面では B と向かいの頂点の間にあり、
  4 つの三角形の頂点になる。
- `kind` が `"flippedTriangle"`（MaplatTin #92）のとき、周りは正しいのに 1 つだけ地理面で裏返った三角形を解く
  ために足した点。`edge` は補完点で分けた辺（裏返った三角形の、越えられた辺）A–B、`anchor` は地理面で A′–B′ を
  越えていた点 P。補完点は、紙面では A–B の上、地理面では P と向かいの頂点の間にあり、4 つの三角形の頂点になる。
- 読み手は `kind` で分岐しなくてよい（知らない `kind` は、そのまま読み飛ばす）。
- 無いときは項目ごと省く（外れた凸包の辺が無い地図は、従来と同じ）。`@maplat/transform` は読まず、
  `edgeNodes` 経由で補完点を読むので、読み手の変更も版（`version` は 3.00001 のまま）の更新も要らない。V2 には無い。
- 補完点を `"a0"` のような新しい添字にしない: Transform の `indexesToTri` は、数・`"c"`・`"bN"`・`"eN"` 以外の
  添字を `Bad index value` で止める。

---

### 動作モード

| フィールド | 型 | 説明 |
|-----------|---|------|
| `yaxisMode` | `"invert" \| "follow"` | `"invert"`: Y 軸を上向きに反転（画像座標系）、`"follow"`: Y 軸をそのまま使用 |
| `vertexMode` | `"birdeye" \| "plain"` | 境界頂点の **コーナー比率計算方式**。V2/V3 どちらでも使用可能。`"birdeye"`: 象限ごとの個別比率（遠近感のある地図に適切）、`"plain"`: 全 GCP の集計比率（平面図に適切）。V3 では両モードとも最大 36 点の角度ビン処理が走る |
| `strictMode` | `"strict" \| "auto" \| "loose"` | `"strict"`: 厳密性を強制、`"auto"`: 自動判定、`"loose"`: 緩いモード |

---

## V2 と V3 の主な違い

| 項目 | V2 | V3 |
|------|----|----|
| `version` | `2.00704` | `3.00001` |
| `vertices_points` 点数 | 常に 4 点 | `plain`/`birdeye` 問わず最大 36 点（実質 36 点固定） |
| `vertices_params` 要素数 | 4 | `vertices_points.length` と同数 |
| `centroid_point` の計算 | turf 重心を TIN 変換 | 同左 |
| `wh` / `xy` フィールド | `setWh()`/`setBounds()` 依存（V3 と同条件） | 同左 |
| `weight_buffer` | 常に空オブジェクト `{}`（V3 と同条件） | 同左 |
| 境界頂点の生成アルゴリズム | 画像の4隅を投影（4点固定） | GCP の角度分布に基づく（`plain` では多点） |
| `strict_status` の傾向 | 4点境界のため `strict_error` になりやすい | `plain` では多点境界で `strict` を達成しやすい |

> **補足**: `wh`/`xy` の有無は V2/V3 の違いではなく、`setBounds()` 呼び出しの有無に依存する。`weight_buffer` は上記のとおり常に空オブジェクト `{}` で、版に依存しない。

---

## 実データ例（naramachi_yasui_revised）

| 指標 | V2 | V3 |
|-----|----|----|
| `version` | `2.00704` | `3.00001` |
| `points.length` | 972 | 972 |
| `vertices_points.length` | 4 | 36 |
| `tins_points[0].length`（三角形数） | 3898 | 3898 |
| `edges.length` | 818 | 818 |
| `edgeNodes.length` | 976 | 976 |
| `strict_status` | `"strict_error"` | `"strict"` |
| `kinks_points` | あり | なし |

---

## ファイル配置（テスト・デモ用）

```
tests/
  maps/
    <map_name>.json              ← 元のマップデータ（GCP + edges の入力）
  compiled/
    <map_name>_v2.json           ← V2 コンパイル済みデータ
    <map_name>_v3.json           ← V3 コンパイル済みデータ
    <map_name>.json              ← spec テスト用（通常 V3 と同一）
  cases/
    <map_name>_v2.json           ← V2 変換テストケース（100 点）
    <map_name>_v3.json           ← V3 変換テストケース（100 点）
```

生成スクリプト:
- `scripts/generate-compiled.ts` → `tests/compiled/` を更新
- `scripts/generate-cases.ts` → `tests/cases/` を更新

---

## 関連ソースファイル

| ファイル | 役割 |
|---------|------|
| `src/tin.ts` | `getCompiled()` / `setCompiled()` の実装 |
| `src/transform-v3.ts` | V3 形式のリストア処理（`restoreV3State()`）。設計上は「コンパイル済みデータから座標変換する処理」は `@maplat/transform` の担当だが、V3 開発効率のため一時的に `@maplat/tin` にまとめた。V3 開発完了後、この処理を `@maplat/transform` に移す際の境界となるファイル |
| `@maplat/transform` | `Compiled` 型定義 |
