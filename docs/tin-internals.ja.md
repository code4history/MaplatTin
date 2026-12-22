# MaplatTin TIN 構築メモ

本メモは `Tin` 実装がどのように三角網を構成しているかを整理したものです。とくに分かりづらい境界補完ノード（`b0`〜`b3`）に注目しています。

## 更新フローの概要

1. `Tin.updateTin()`（`src/tin.ts:656`）はまず入力を準備します。V3（既定）は GCP から処理対象の外接矩形を求めます（`computeGcpBbox`、`src/tin.ts:681`–`682`）。V2（`useV2Algorithm`）は `validateAndPrepareInputs()`（`src/tin.ts:599`）で、全ての前面 GCP が `wh` を基にした処理対象領域に入っているかを検証します。
2. `generatePointsSet()`（`src/tin.ts:430`）で各 GCP を GeoJSON Point に変換し、制約エッジを分割します。途中のノードには `e0`, `e1` といった ID が与えられ、後段の三角分割に参加します。
3. `constrainedTin()` を使って前面・背面の制約付き三角網を生成します（`src/tin.ts:699`–`708`）。背面は、strict モードが維持できず loose になったときだけ独立に再生成されます。
4. 重心点 `c` は前面の GCP の重心（`src/tin.ts:714`）で、背面の位置は前面の三角網で変換して求めます（`src/tin.ts:757`–`760`）。前面・背面の凸包を `convexBuf` に集め（`src/tin.ts:715`–`752`）、`calculatePlainVertices()` または `calculateBirdeyeVertices()`（選択は `src/tin.ts:838`）で境界ノードを合成します。
5. V3 は余白を変えながら境界ノードを探し（`searchBoundary`、`src/boundary-search.ts`）、凸包の辺を全部制約にして三角網を組み、strict を壊す凸包の辺だけを外します（`buildWithHull`、`src/tin.ts:915`）。生成したノードを点群に追加し、TIN の検索用インデックスを整備します。
6. V3 は、それでも外すことになった凸包の辺に**補完点**を足します（`buildWithSupplements`、`src/tin.ts`。置き場所の計算と試行の繰り返しは `src/supplement-pairs.ts`）。下の「補完点」を参照。

## 補完点（V3、#89）

`strict` のために外した凸包の辺 A–B は、A–B を辺にする内側の三角形（A・B・P）が地理の面で裏返る（P′ が A′–B′ の外へ出る）所です。補助頂点を含む三角形が凸包の内側へ食い込むのは、このためです。A–B のすぐ外に点 Q を置き、A–Q・Q–B を制約にすれば、Q′ を「Q を頂点にする三角形が全部、多数派と同じ向きに見える所」に置く限り、問題は無くなります。

1. **見つける。** `buildWithHull` の結果が `strict` のとき、外れた辺 = 紙の面の凸包の辺（`boundary.forwHull.all`）のうち、採用した三角網の辺になっていないもの（`analyzeMesh`）。無ければ何もせず、この機能が無い版と 1 ビットも変わらない。`strict` でなければ足さない。
2. **紙の面の位置**（`proposeSupplementCandidate`）。S = 地理の面で A′–B′ の外へ出て、弦への足が両面で弦の内側にある点。P\* = S のうち A′–B′ から最も遠い点。Q = P\* から弦 A–B へ下ろした足を、弦の長さ × `SUPPLEMENT_EPSILON`（1e-4）だけ外へ出した点（弦のちょうど上の点は、計算機の数では内か外へずれる）。S が空なら弦の中点。
3. **地理の面の位置**（`fitToKernel`）。Q′ は半直線 `F′ + s·n`（F′ は P\*′ から弦 A′–B′ へ下ろした足、n は外向きの単位法線）の上。凸包の辺を全部制約にした三角網（`buildWithHull` の最初の試行。交差は調べない）を組み、Q を頂点にする三角形ごとの「向きが多数派と同じ」という半平面の共通部分を `s` で取り、区間 `[lo, hi]`（核を半直線で切ったもの）を得る。`s = max(lo, 0) + m`、`m = min(max(λ·max(lo, d\*), μ·|A′B′|), (hi − lo)/2)`。λ = `SUPPLEMENT_LAMBDA`（0.25）、μ = `SUPPLEMENT_MU`（0.01）、d\* = P\* の出っ張りの高さ。Q′ が動くと輪が変わるので、最大 `MAX_KERNEL_FIT_ITERATIONS`（4）回繰り返す。核が空ならその辺は置けない。
4. **試す**（`addSupplementPairs`）。外れた辺ごとの候補（各 1 点。核が空の点は外す）を全部まとめて足し、結果が `strict` で、足した点が全部「凸包の頂点で、付く凸包の辺が 2 本とも三角網の辺」なら採用。だめなら辺ごとに（1 点の案、次に弦に沿った出っ張りの上側の凸包から取る複数点の案）、採用後も残る辺があれば繰り返す。上限は、回数 `MAX_SUPPLEMENT_PAIR_ROUNDS`（4）・点数 `MAX_SUPPLEMENT_PAIRS`（32）・同じ辺（紙の両端の座標）は一度だけ。何も採用しなかったときは、足す前の状態へ戻す。**手間の上限:** 手順が使ってよい手間は、最初の三角網の組み立て（`buildWithHull` の試行の数）の `SUPPLEMENT_BUDGET_FACTOR`（1）倍まで。置き場所を測る試行は `SUPPLEMENT_MEASURE_COST`（0.4）と数え、組み直しは残りを超えそうなら（高々 1 試行の超過で）諦める。辺の近くに対応点が並ぶ入力（揺らぎを付けた格子）では、辺ごとの組み直しで 10〜33 倍になっていたが、ここで諦めて補完点なしの結果を保つ。核が空の点があっても、全部を捨てずにその点だけを外してまとめて試す。置き場所は 1 回測って決め、すぐ組む（確かめの測り直しは、組んで通らなかったときだけ）。まとめて組んで strict でも一部の点だけ効いていないときは、その点だけを外してもう一度まとめて組む。**外した辺が多い入力（密な格子など）では、この上限のために補完点を諦めることがある。諦めたときの結果は、補完点を足さない版（#91）と同じ。**
5. **入力にしない。** 補完点は `rawPointsSet`・`allGcps`・`this.edgeNodes` の中継点の続きに `e{n}` で足すが、`pointsSetFC`・`convexBuf` には入れないので、重心と扇形外挿の推定は人間の GCP と中継点だけで決まる。`generatePointsSet()` が `updateTin()` のたびに `edgeNodes` を作り直すので、前回の結果は引き継がない。`loose` は手順に入らない（MaplatTin#95。先に `strict` の試行が要り、時間が 4〜14 倍になる）。`supplementPairs: false` でも手順に入らない。

## つぶれた三角形の手当て（V3、#131）

`updateTin()` は、三角網を組む手順（`rebuildAll`）が全部済んでから、次の 2 つを順に行います。

1. **手当て**（`relieveCollapsedTriangles`。置き方は `src/collapse-relief.ts`）。`strict` の網に、片方の面でだけつぶれた三角形 T=(A, B, C)（B が A–C の上。つぶれの判定は `isCollapsedTriangle`。向きは厳密、幅は `64 × ε × 座標の大きさ × 広がり`）があれば、A–C を挟んだ隣の三角形 T2=(A, C, D) と合わせて、補完点 X を囲む 4 つの三角形 (X, A, B)・(X, B, C)・(X, C, D)・(X, D, A) に替える。X は、面積のある面では `A + λ(C − A)`（λ は B がつぶれた面で A–C を分ける比）、つぶれた面では `B + s(D − B)`（s は面積のある面での T の面積 ÷（T ＋ T2 の面積））。どちらの面でも X は 4 点の作る形の核の中にあり、4 つの三角形は面積を持ち、向きは T2 と同じ。A–C が必須エッジ・A–C の向こうに三角形が無い・T の頂点のどれかが補助頂点・T2 もつぶれている・作った三角形がつぶれる、のどれかなら足さない（D は補助頂点でもよい。A・C は補助頂点ではないので、輪の辺は分けない。#134）。足した点は `edgeNodes` の末尾（補助頂点の手前）に入り、`supplementPairs` に `kind: "collapsedTriangle"`・`edge: [A, C]`・`anchor: B` で載る。上限は `MAX_COLLAPSE_RELIEFS`（32）点。`supplementPairs: false`・V2・`strict` でない網には足さない。
2. **輪を広げる手当て**（`retryWithRingClearance`。#133）。補助頂点を含むつぶれた三角形が残るとき（world file 外周を除く）。輪は、地理面でいちばん外の点をちょうど通るまで広げ（`checkAndAdjustVerticesN`）、辺の上の補助頂点は、広げた四隅の多角形の辺の上に置くので、その点と、同じ辺の上の補助頂点は一直線に並ぶ。外周の辺の上なので、補完点では消せない。四隅を広げる比に `1 + RING_CLEARANCE`（1/256）を掛けて（`BoundaryVerticesParams.clearance`。広げない頂点は動かさない）、`rebuildAll` と 1. をやり直す。`strict` で、つぶれた三角形が無い網になったときだけ採り、`boundaryDiagnostics.ringClearance` を `true` にする。ならなければ、余裕を取らない網へ戻す（`strict` 指定は組み直して戻す。`auto` は、そのまま `loose` で組み直す）。つぶれた三角形が残らない入力では走らないので、その出力は変わらない。
3. **最終判定**（`finalizeStrictStatus`）。それでもつぶれた三角形が残る網は、`strict` と報告しない。`strictMode: "strict"` は網をそのままに `strict_error`、`"auto"` は `loose` 指定と同じ手順で組み直す。V2 は変えない。

組み直しの手順の中で判定しないのは、消せないつぶれのために補完点・輪の手当てが空回りして、出力が変わるためです。

局所の編集（`applyEdits`）の結果にも、同じ最終判定を掛けます（#134）。局所の編集は、新しい三角形を面積の絶対値（2×面積 ≥ 1e-6）で受け入れるので、座標が大きい図では、最終判定の幅の内側でつぶれた三角形が残りえます。編集を当てた網につぶれた三角形があれば（`MeshModel#hasCollapsedTriangles`）、全部組み直しへ落とします（`fallbackReason: "notStrict"`）。保存物を戻したときからある、両面でほぼ同じ位置にある 2 頂点（距離が、両面とも、辺の長さの 100 万分の 1 以下）の組を持つ針の三角形は数えません（古い版が保存した compiled の、数 ULP だけ離れた中継点が作る。両面で同じように細く、片方の面だけでつぶれた形ではない。数えると、保存物を戻して編集を続け、保存し直す経路が使えなくなる。`restoreMesh` が戻した時点の組だけを控える（`MeshModel#markLegacyNeedles`）ので、編集で新しくできた針は数える。全部組み直しの最終判定は、この針も数える）。`refreshBand()` は、差し替えた後の網につぶれが残れば `strict_error` を返し、`collectIncrementalEvidence()` は `badTriangles` に数えます（そのまま保存してよい網ではない）。

補完点の記録の歯止め: 補完点が `edge`・`anchor` として指している中継点を張り替える編集と、消える補完点を、残る補完点が `edge`・`anchor` として指している編集（`removeSupplementsOf`。#134）は、全部組み直しへ落とします（`fallbackReason: "unsupported"`）。編集を当てた後に、指す先の無い記録が残っていれば（`MeshModel#hasDanglingSupplements`）、同じく全部組み直しへ落とします。

## 境界ノード補完（`calculatePlainVertices`）

`Tin` では前面・背面の空間を共通の多角形で包むために、仮想制御点を挿入します（bbox の四隅が `b0`〜`b3`。V3 はさらに bbox の辺の上に最大 32 点）。実装は `src/boundary-vertices.ts:427`–`616` の `calculateVerticesCore()` です。

1. **凸包サンプルの収集。** `convexBuf` は各凸包頂点（前面座標）と、その点を三角網で変換した背面座標のペアを保持します。前面・背面双方の凸包から取得することで極端な変形にも耐えるようにしています（`src/tin.ts:718`–`752`）。`collectSamples()`（`src/boundary-vertices.ts:41`）が各ペアを、重心からの 2 本のベクトル（背面は y を反転）にします。
2. **縮尺と回転の推定。** `buildVertexRatio()`（`src/boundary-vertices.ts:167`）がサンプルを、plain なら 1 組、birdeye なら象限ごとの `[scale, theta]` にまとめます。推定の方法は形式で違います。
   - **V3 の plain（`"farLsq"`、`reduceSamplesFar()`、`src/boundary-vertices.ts:160`）。** 重心からの紙の距離が最遠の点の 0.6 倍以上（`FAN_FIT_FAR_RATIO`）の凸包の点だけを使い、重心を固定した相似 `F ≈ z·B` を最小二乗で当てはめます（`F`・`B` は重心からの紙・地理の差を複素数にしたもの。`z = Σ F·conj(B) / Σ |B|²`。縮尺は `|z|`、回転は `arg z`）。重みが `|B|²` になるので、重心に近い凸包の点の打ち誤差は効きにくくなります。従来の最小値は、重心に近い凸包の点の最も負に振れた誤差を拾い、紙の隅まで増幅していました（デモの素材の GCP 24 組・誤差 3 画素で、凸包の外側の最大が 109.5 km → 18.7 km）。
     - **遠い点が 3 点に満たないとき**（`FAN_FIT_MIN_POINTS`。GCP が 4〜6 組の図など）: 凸包の全点に同じ最小二乗を当てはめます。
     - **従来の推定に戻るとき**（当てはめがデータを説明できない場合）: 一致度 `|Σ F·conj(B)| / √(Σ|F|²·Σ|B|²)`（0〜1。相似に完全に乗れば 1）が 0.5（`FAN_FIT_MIN_AGREEMENT`）に満たないとき、またはサンプルが空・全点が重心と一致するとき。地理側が紙に対して裏返し（鏡像）だと `Σ F·conj(B)` が打ち消し合い、`|z|` が 0 に近い正の値になって補助頂点が際限なく遠くへ飛びます。そのとき一致度は 0 に近くなります。正常な入力の一致度の実測は、デモの素材が 0.9996 以上、実地図が 0.90〜1.00、実地図を間引いた 4〜6 組（234 組）が最小 0.79・中央値 0.9986 です。
   - **V2 と birdeye（`"min"`、`reduceSamples()`、`src/boundary-vertices.ts:78`）。** 変更なし。縮尺は紙と地理の距離比の最小値、回転は重みなしの平均角度差です（birdeye は象限ごと。サンプルが無い象限は共通の値へ戻します。`src/boundary-vertices.ts:167`–`190`）。
   - 推定を新しいものにするか（`RatioEstimator`）と、辺の上に補助頂点を作るか（`withEdgeVertices`）は別の引数です。`calculatePlainVertices(params, v3)` は V3 のときだけ `"farLsq"` を使い、`calculateWorldFileVertices()` は推定しません（地理側は world file で固定）。
3. **四隅の配置。** `computeVertexBakwFromRatio()`（`src/boundary-vertices.ts:212`）で、各 bbox の隅について、前面の重心からの距離を縮尺で割り、角度を `theta` だけ回転させて背面座標を得ます。
4. **全ての点を包むための広げ直し。** `checkAndAdjustVerticesN()`（`src/boundary-vertices.ts:347`）は、重心から各 GCP・エッジノードへの線分が背面の多角形の外に出ないかを調べ、出る場合は横切る辺の 2 頂点を、点が収まるまで外側へ広げます。四隅で 1 回、全頂点で 1 回行います。縮尺の推定が楽観的でも、GCP が輪の外に出ないようにします。
5. **V3 のみ: 辺の上の補助頂点。** 四隅を含まない 10° の区分ごとに、区分内の最も遠い点で bbox 境界上の前面の点を決め、背面は補間した向きで四隅が作る多角形の上に置きます（`src/boundary-vertices.ts:520`–`602`）。最後に前面の角度で並べ替えます（`src/boundary-vertices.ts:604`–`614`）。

*Birdseye モード:* `vertexMode` が `Tin.VERTEX_BIRDEYE` のときに 4 象限すべてから凸包サンプルが得られれば、その象限専用のスケール・回転を適用します。いずれかの象限が欠けていても、共通のスケールへフォールバックして変換を安定させます（`src/boundary-vertices.ts:167`–`190`）。

こうして、すべての変換後ジオメトリを安全に包含しつつ、局所的な回転やアスペクト比も概ね維持した境界ノードが得られます。

## 重みバッファ（廃止）

廃止（2.00704）: 三角形内の補間は純アフィン。

## 補足事項

- strict モードは前面三角網を逆変換にも使おうとします。エッジ交差が検出されると `STATUS_ERROR` となり、背面三角網を再生成します。
- strict モードでは、旧バージョン同様に検索インデックスを使って共有辺の三角形を組み替え、解決可能な重なりであれば `STATUS_STRICT` のまま維持するようになりました（`src/strict-overlap.ts`。`resolveOverlaps` の呼び出しは `src/tin.ts:393`–`400`）。
- テストから呼ばれる `updateTinAsync()` は `updateTin()` を Promise でラップしているだけで、実際には非同期要素を持ちません。次のイテレーションで Promise/async の整理対象になる予定です。

これらの知見を踏まえることで、境界ノード計算のドキュメント化・リファクタリング・非同期処理の簡素化を安心して進められます。
