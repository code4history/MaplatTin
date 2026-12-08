# Changelog

このプロジェクトの主な変更を記録します。版数は [Semantic Versioning](https://semver.org/) に従います。

## [Unreleased]

### Added
- V3 の四辺形の外を world file で変換する `outerTransform: "worldFile"` と `worldFile` を追加した。上限までに成立しないときは扇形で作り直し、`Tin.boundaryDiagnostics` に要求方式・採用方式・理由を返す (#82)
  - Added world file transformation outside the V3 quadrilateral, with automatic fallback to fan extrapolation and diagnostics (#82)

- 制約付き三角網（`Constrain`）に `forbidGroupTriangles(groupsOf, planes?)` を足した。同じ群（四辺形の補助頂点の全体・必須エッジごとの端点と中継点など）に属する点だけでできた三角形を、制約でない辺の反転で解消する（禁止制約）。反転は、反転後の三角形がすべての面で三角網と同じ向きの、面積 0 でない三角形になるときだけ行い、反転した辺は制約として扱う。

- V3 の生成時に採用した余白、補助頂点の三角形の反転数、禁止制約の残数を `Tin.boundaryDiagnostics` で参照できるようにした (#82)
  - Added `Tin.boundaryDiagnostics` for the selected V3 margin, boundary triangle flips, and remaining forbidden triangles (#82)

- V3 に補完点（`supplementPairs`）を足した (#89)。`strict` のために制約から外した凸包の辺 A–B に、システムが対応点を 1 点（Q）足して、補助頂点を含む三角形の凸包への食い込みを解く。Q は紙の面で A–B のすぐ外（弦の長さの 1e-4）、地理の面で「Q を頂点にする三角形の輪が全部、多数派と同じ向きに見える範囲（核）」の中の、いちばん凹んだ GCP の少し外（出っ張りの 0.25 倍・弦の 0.01 倍の余裕）に置く。足した後の三角網が `strict` で、足した点が全部凸包の頂点として効いているときだけ採用するので、`strict` を失わない（回数 4・合計 32 点・同じ辺は一度だけ）。紙の面の食い込みは、延岡 7.53→0.00%（補完点 4）、館林城 4.89→0.00%（4）、奈良町 3.61→0.00%（6）、三重山 0.05→0.00%（3）、館林城下町 0.04→0.00%（2）、伏見 0.0003→0.00%（1）。補完点は**入力ではなく**、`updateTin()` のたびに人間の GCP と必須エッジだけから作り直す（同じ入力から同じ結果・溜まらない・人間が同じ位置に GCP を打てば足されない）。`tin.points`・重心・扇形外挿の推定には入れない
  - V3 now adds **supplement pairs** (`supplementPairs`, #89): for a hull edge A–B dropped to keep `strict`, the system adds one GCP-like point Q just outside A–B on the paper plane (1e-4 of the chord), with its geographic position inside the kernel of the ring of triangles around Q (every triangle keeps the majority orientation), slightly outside the most-dented GCP. A result is accepted only if it is `strict` and every added point is an effective hull vertex, so `strict` is never lost (4 rounds, 32 points, each edge tried once). Paper-plane intrusion: Nobeoka 7.53→0.00% (4 pairs), Tatebayashi castle 4.89→0.00% (4), Naramachi 3.61→0.00% (6), Miesan 0.05→0.00% (3), Tatebayashi Jokamachi 0.04→0.00% (2), Fushimi 0.0003→0.00% (1). Supplement pairs are **not input**: `updateTin()` recomputes them from the human GCPs and edges every time (same input, same output; nothing accumulates; none is added where a human GCP already sits). They are excluded from `tin.points`, the centroid and the fan estimate

- `getCompiled()`（V3）は、補完点を `edgeNodes` の**末尾**に足し（三角形の頂点は `"e{n}"`。今の `@maplat/transform` はそのまま読める。版は 3.00001 のまま）、省略可の項目 `supplementPairs`（`{ node, kind: "hullEdge", edge, anchor? }[]`）に理由を持つ。補完点が無いときは項目ごと書かない（外れた凸包の辺が無い地図の compiled は変わらない）。`Tin.setCompiled()` は一覧を読み戻す。型は `CompiledWithSupplement`。V2 は変わらない
  - `getCompiled()` (V3) appends supplement pairs at the **end of `edgeNodes`** (referenced as `"e{n}"`, so the current `@maplat/transform` reads them unchanged; the format version stays 3.00001) and records why in the optional `supplementPairs` field (`{ node, kind: "hullEdge", edge, anchor? }[]`). The field is omitted when there is none (compiled data of maps without a dropped hull edge is unchanged). `Tin.setCompiled()` restores the list. Typed as `CompiledWithSupplement`. V2 is unchanged

- `new Tin({ supplementPairs: false })` で補完点を切れる（#91 と同じ結果になる。既定は `true`）。フラグはインスタンスのオプションで、`compiled` には書かない（`setCompiled()` のあと `updateTin()` するとインスタンスの設定に戻る）。`tin.supplementPairs`（今の補完点の一覧・読み取り専用）と `tin.supplementDiagnostics`（試した回数・手間）を足した。`strict` で外れた辺がある地図の `updateTin()` は、およそ 1.3〜3 倍かかる（外れた辺が無い地図は変わらない）。手順には手間の上限（最初の組み立て 1 回分）があり、辺の近くに対応点が並ぶ入力（揺らぎを付けた格子）では、10〜33 倍になっていたのを、上限で諦めて補完点なしの結果に戻すことで 3 倍程度に抑える（外した辺が多い入力では補完点を諦めることがあり、その結果は #91 と同じ）。**`loose` 指定には足さない**（出力は #91 と同じ。MaplatTin#95）
  - Added `new Tin({ supplementPairs: false })` to turn it off (identical to #91's result; default `true`). The flag is an instance option and is not written to `compiled` (after `setCompiled()` then `updateTin()` the instance's setting applies), plus the read-only `tin.supplementPairs` list and `tin.supplementDiagnostics`. `updateTin()` takes about 1.3–3× longer for maps with a dropped hull edge (no change otherwise). The procedure has an effort budget (the first triangulation's worth); on inputs whose hull edges have many nearby points (jittered grids), which used to cost 10–33×, it gives up and keeps the result without supplement pairs, keeping the time to about 3× (the result is then identical to #91's). **`loose` gets no supplement pairs** (output identical to #91; MaplatTin#95)

### Changed
- V3 は GCP と必須エッジの中継点の凸包の辺（凸包の辺の上に並ぶ点は隣り合う点どうし）を、まず全部制約の辺にして三角網を組む。`strict`（地理面へ写した三角網）が壊れるときは、重なりや反転に関わる凸包の辺だけを外して組み直し、`strict` に戻るか外す辺が無くなるまで繰り返す。外した辺のうち `strict` を保てるものは 1 本ずつ戻す。`strict` に戻せないとき（凸包の辺を外しても strict にならない）は、外して得るものが無いので、凸包の辺を全部制約にした三角網を採る（凸包の辺を全部外すと strict になるときだけ、その三角網）。補助頂点を含む三角形が凸包の内側に食い込むのを減らすが、`strict` を保つことを優先するので、両面で凸包の形が食い違う所には食い込みが残ることがある。V2 は変えない。食い込み（補助頂点を含む三角形が凸包の内側に入る面積 / 凸包の面積、地図面）は、延岡 10.94→3.80%、伏見 16.09→0%、三重山 6.30→0.05%、奈良町 5.59→3.61%（`strict_error` が `strict` になる）、館林城 9.33→4.98%、館林城下町 10.19→0.04%。`strict` の判定は悪くならない。`loose` は組み直さず、凸包の辺を全部制約にするので、地図面の三角網で地理側の向きが逆になる三角形が増えることがある（`loose` は元から一対一を保証しない）(#86)
  - V3 now first constrains every edge of the convex hull of the GCPs and points on constrained edges (between neighbouring points, including those on a hull side). If that breaks `strict`, only the hull edges involved in the overlap or flip are dropped and the triangulation is rebuilt until `strict` holds; dropped edges that `strict` tolerates are restored one by one. If `strict` cannot be restored, the triangulation with every hull edge constrained is used (dropping edges gains nothing), unless dropping all of them yields `strict`. `loose` is not rebuilt, so it can have more triangles whose orientation differs between planes (`loose` never guaranteed one-to-one). This reduces, but does not always remove, auxiliary-vertex triangles cutting into the hull: `strict` takes priority, so some intrusion can remain where the hulls of the two planes disagree. V2 is unchanged. Intrusion (area of auxiliary-vertex triangles inside the hull / hull area, map plane): Nobeoka 10.94→3.80%, Fushimi 16.09→0%, Miesan 6.30→0.05%, Naramachi 5.59→3.61% (`strict_error` becomes `strict`), Tatebayashi castle 9.33→4.98%, Tatebayashi Jokamachi 10.19→0.04%. `strict` outcomes do not get worse (#86)

- V3 の扇形の中心を、V2 と同じく GCP の重心そのもの（地理側は三角網で変換した点）にした。以前は重心を含む三角形の 3 頂点の平均で、GCP が対称に並ぶと中心が片側へずれ、補助頂点が片側に詰まった。10° の区分の境界の方向（真東など）にある GCP は両側の区分に入れ、同じ位置の補助頂点（四隅の頂点との重複も）は 1 つにまとめる。既存の compiled はそのまま読める（作り直したときだけ変わる）(#87)
  - V3 now uses the GCP centroid itself as the fan center (the geographic side is transformed through the triangulation), as V2 does, instead of the mean of the containing triangle's vertices, which shifted the center when GCPs were laid out symmetrically. GCPs exactly on a 10° bin boundary count for both neighbouring bins. Existing compiled data is read as-is; only regenerating it changes the center (#87)

- V3 の plain（`vertexMode` が birdeye でないとき）は、扇形外挿の縮尺と回転を、凸包の点の比の最小値と角度の平均ではなく、重心から遠い凸包の点（重心からの紙の距離が最遠の点の 0.6 倍以上。3 点に満たないときは凸包の全点）に、重心を固定した相似を当てはめる最小二乗で決める。重心に近い凸包の点の打ち誤差が極値として拾われ、紙の隅で増幅されるのを避ける。正しい CRS・誤差 3 画素の GCP 24 組で、凸包の外側の最大が 109.5 km → 18.7 km、誤差の無い GCP では変わらず、中心を大きく描いた図では外側の二乗平均が 1.16 倍（lcc の平面距離）。当てはまりが悪いとき（一致度 `|Σ F·conj(B)| / √(Σ|F|²·Σ|B|²)` が 0.5 未満。地理側が紙に対して裏返しの入力など）、点が空・全点が重心と一致するときは、従来の推定に戻る（最小二乗だけだと、鏡像に近い入力で補助頂点が際限なく遠くへ飛ぶ）。V2（`useV2Algorithm`）と birdeye は変えない。同じ GCP から作り直した compiled は、補助頂点の地理側の位置が変わり、`strict` を保つために外す凸包の辺が増えて内側の三角網も変わることがある（延岡の食い込み 3.80→7.53%）。保存済みの compiled は変わらない (#90)
  - V3 plain (`vertexMode` other than birdeye) now fixes the scale and rotation of the fan extrapolation by a least-squares, centroid-fixed similarity fitted to the hull points far from the centroid (paper distance ≥ 0.6 × the farthest; all hull points if fewer than 3), instead of the minimum ratio and mean angle over all hull points, which let the pointing error of hull points near the centroid be picked as an extreme and amplified at the paper corners. With 24 GCPs on the correct CRS and 3 px error, the outer maximum drops from 109.5 km to 18.7 km; error-free GCPs are unchanged; for a map drawn with an enlarged centre the outer RMS is 1.16× (planar lcc distance). It falls back to the legacy estimate when the fit is poor (agreement `|Σ F·conj(B)| / √(Σ|F|²·Σ|B|²)` below 0.5, e.g. a geographic plane mirrored relative to the paper) or when the samples are empty or all coincide with the centroid (a bare least-squares fit lets the vertices fly arbitrarily far on near-mirrored input). V2 (`useV2Algorithm`) and birdeye are unchanged. Regenerated compiled data has different auxiliary-vertex positions on the geographic side, and more hull edges may be dropped to keep `strict`, which can change the inner triangulation (Nobeoka intrusion 3.80→7.53%). Stored compiled data is unchanged (#90)

- V3 は GCP の外接矩形に 10〜50% の余白を試し、地図面・地理面の三角網に補助頂点と必須エッジの禁止制約を適用する (#82)
  - V3 tries margins of 10–50% around the GCP bounding box and applies the auxiliary vertex and constrained edge group rules to triangulations in both planes (#82)

- `Tin.getCompiled()` の戻り値の型を `Compiled` から `CompiledTransformData`（`Compiled` と world file 外周の `CompiledWorldFileOuter` の和）に変えた。`const c: Compiled = tin.getCompiled()` と書く TypeScript の利用者は型の調整が必要
  - Changed the return type of `Tin.getCompiled()` from `Compiled` to `CompiledTransformData` (the union of `Compiled` and the world file outer `CompiledWorldFileOuter`). TypeScript users writing `const c: Compiled = tin.getCompiled()` need to adjust their types

- ビルドで `@maplat/transform` を外部依存（external）にした
  - Marked `@maplat/transform` as an external dependency in the build

### Fixed
- V3 の補助頂点が GCP や必須エッジの中継点と同じ位置になり、Delaunator がその点を三角網から落として `updateTin()` が `Invalid edge ... is not part of the triangulation` で失敗することがあったのを直した。GCP の外接矩形の高さや幅が 0 のとき、余白を広げた矩形からの補助頂点の位置が内点に一致することがあった。補助頂点は内点・他の補助頂点と位置が重なるものを除いて作るようにした
- V2 では `strict` になるのに、V3 の 36 区分の補助頂点では `strict_error`（`auto` なら `loose`）になる入力を直した (#98)。紙の面と地理の面で凸包の形が食い違う所（打ち誤差のある GCP が一方の凸包の頂点になる）で、外挿した補助頂点が内側の三角形と重なり、辺の反転でも、凸包の辺を外しても、補完点でも直らない。`strictMode` が `strict` または `auto` で、最初の組み立てで外周が成立したのに、凸包の辺の組み直しと補完点のあとも `strict` にならないときだけ、補助頂点の輪を手当てする（外周が成立しなかったとき、たとえば world file 外周が成立せず扇形に落ちた入力は、手当てしない）。第 1 段は、strict を壊す補助頂点（地理面で向きが逆か、内側の三角形と重なる三角形のもの）だけを両隣の 10° の区分とともに外して組み直し、`strict` になるまで繰り返す（4 回まで。外す区分が 36 のうち 24 に届くか、外して外周が成立しなくなったら諦める）。`strict` になったら、外した区分をかたまりごとに 1 回ずつ戻し、`strict` を保てる分は戻す。第 2 段は、それでもだめなら四隅だけにする（縮尺と回転の推定は V3 のまま）。`strict` になったときだけ採り、ならなければ最初の結果をそのまま返す。手間（三角網を組んだ試行の数）は、最初の組み立ての試行数の、探索（第 2 段まで）で 4 倍、外した区分を戻す試行まで含めて 8 倍に達したら、次の試行を始めない（上限は試行を始める前にだけ見るので、最後の 1 試行の分は超えることがある。小さな入力では最大 11 倍の実測がある。world file 外周が扇形に落ちた入力は、扇形の最初の組み立てを基準にする）。`Tin.boundaryDiagnostics.ringRescue`（`"thinned"` / `"corners"`）に手当ての種類を返し、`vertices_points` には採用した輪の全部を書く。world file 外周（`outerTransform: "worldFile"`）が成立しても `strict` にならないときも、同じ手当てをする。実地図の 2 層（広島の `kaisei_hiroshima_jissoku` の `sub_maps[1]`、奈良町の `naramachi_yasui_bunko` の鳥瞰図）が `strict` になる（輪は 29 点）。**救えない入力もある**（乱数 1,500 件のうち V2 が `strict` の 1,044 件で、手当て前の V3 は 27 件が `strict` でなく、手当てで 24 件が `strict` になり、3 件は残る。その出力は手当て前と同じ）。**出力が変わるのは、36 区分で `strict` にならず、手当てで `strict` になる入力だけ**（`vertices_points` が減るか 4 点になり、`auto` では `loose` が `strict` になる）。ほかの入力の出力は変わらない。外した区間では、四隅だけにしたときより大きくずれることがある（第 1 段を先にする理由は、補助頂点の三角形の凸包への食い込みが 0%、地理面の食い込みが小さい、外した区間以外は 36 区分と同じ変換になること）。点の並び順で結果が変わる入力があるのは、#94 以前からで、この変更でも変わらない。手当てを試して救えない入力は、`updateTin()` の時間が増える（負荷の無い手元で、uno_bus strict 0.50 → 0.94 秒（1.9 倍）・auto 0.31 → 0.59 秒（1.9 倍）、奈良町八水文庫図の world file 外周 strict 1.5 → 4.9 秒（3.3 倍）・auto 1.4 → 3.3 秒（2.3 倍））。紙の面の食い込みは、広島・奈良町とも 0.00%（V2 は 24.08%・2.65%）。V2 は変えない
  - Fixed inputs that are `strict` under V2 but `strict_error` (or `loose` under `auto`) with V3's 36-bin auxiliary vertices (#98). Where the hulls of the two planes disagree (a mispointed GCP is a hull vertex in one plane only), the extrapolated auxiliary vertices overlap interior triangles, which neither edge flips, dropping hull edges nor supplement pairs can undo. Only when `strictMode` is `strict` or `auto`, the first build established an outer boundary, and the result is still not `strict` after the hull-edge rebuild and supplement pairs, Tin repairs the ring (when no boundary was established, e.g. a world file outer ring that falls back to the fan, it does not). Stage 1 drops only the auxiliary vertices of triangles that flip or overlap in the geographic plane (with their two neighbouring 10° bins) and rebuilds, up to 4 times (it gives up when 24 of 36 bins would be dropped, or when dropping makes the boundary fail); once `strict`, each dropped run of bins is put back once if `strict` holds. Stage 2 keeps only the four corners (V3's scale/rotation estimate is kept). A repair is adopted only if it is `strict`; otherwise the first result is returned unchanged. The effort (mesh builds) is capped at 4× the first attempt's for the search including stage 2, and 8× including the put-back trials; the cap is checked only before a trial starts, so the last trial can exceed it (up to 11× measured on small inputs) (a world file ring that falls back to the fan uses the fan's first build as the base). `Tin.boundaryDiagnostics.ringRescue` (`"thinned"` / `"corners"`) reports the kind, and `vertices_points` lists the whole adopted ring. The same repair applies when a world file outer ring is established but not `strict`. Two real layers (Hiroshima `kaisei_hiroshima_jissoku` `sub_maps[1]`, the Naramachi bird's-eye view) become `strict` (29 ring points). **Some inputs cannot be rescued** (of 1,044 random inputs that are `strict` under V2, 27 were not `strict` in V3 before, 24 become `strict`, 3 stay with their previous output). **Output changes only for inputs that were not `strict` with 36 bins and become `strict` by the repair** (fewer `vertices_points`, or 4; under `auto`, `loose` becomes `strict`); other output is unchanged. Within the dropped runs the result can deviate from the 36-bin extrapolation more than the four corners would; thinning goes first because auxiliary triangles then do not intrude into the hull (0%), the geographic-plane intrusion is small, and everything outside the dropped runs equals the 36-bin result. Inputs whose result depends on the order of the points exist since before #94 and are unchanged. Inputs that cannot be rescued take longer in `updateTin()` (idle machine: uno_bus strict 0.50 → 0.94 s (1.9×) and auto 0.31 → 0.59 s (1.9×); the Naramachi Yasui collection with a world file outer ring: strict 1.5 → 4.9 s (3.3×), auto 1.4 → 3.3 s (2.3×)). Paper-plane intrusion is 0.00% for both layers (V2: 24.08% and 2.65%). V2 is unchanged

## [1.1.2] - 2026-12-07

1.1.2-rc.3 と同じ内容の正式版です（版番号と、内部依存の指定を RC から正式版（^1.1.1）へ戻したことだけが違います）。変更点は 1.1.2-rc.3 までの各項を参照してください。

## [1.1.2-rc.3] - 2026-11-28

### Fixed
- 必須エッジの折れ点の比の突き合わせで、座標が大きく辺が短いとき（地理面 1.5e7 付近・辺 30 px 以内など）に中継点が重なって `updateTin()` が失敗するのを直した（#106）。許容幅を `256 * Number.EPSILON` の固定値から、折れ線ごとの `256 * Number.EPSILON + 4 * (ulp(紙面の最大絶対座標) / 紙面の折れ線の全長 + ulp(地理面の最大絶対座標) / 地理面の折れ線の全長)` にした（座標の量子化によるずれを覆う。係数 4 は実測で決めた）。片方の面の折れ線が極端に短いときにもう片方の別の折れ点までまとめないよう、許容幅には上限 `MAX_RATIO_MATCH_TOLERANCE = 1e-9` を置いた。あわせて、突き合わせを比の順序を保つ最大の対応づけ（比の差の合計が最小）にして、許容幅内に折れ点が複数あっても地理面の折れ線が逆戻りしないようにした。許容幅内の対応づけで余った折れ点が、相手面の折れ点と許容幅内で一致するときは、同じ位置とみなして中継点を作らない（従来も比が厳密に同じときは黙って作られなかったのを、許容幅内まで広げて明文化した）。重ならない通常の入力では出力は変わらない（実地図 48 通り＝tests/maps の GCP つき 5 件と tests/compiled の points を持つ 19 件を、それぞれ v2・v3 のアルゴリズムで組んだ `getCompiled()` と `edgeNodes` が、従来の実装の値とバイト一致することを `tests/edge-nodes-real-maps.test.ts` で固定した） (#108)

## [1.1.2-rc.2] - 2026-11-27

### Fixed
- 必須エッジの中継点を、両面の折れ線の累積長比が厳密一致するときだけまとめていたのを直した。`Math.sqrt` と加算・除算の丸めで対応する折れ点どうしの比が数 ULP ずれると中継点が 2 件作られて点が重なり、`updateTin()` が `Invalid edge ... is not part of the triangulation` で失敗することがあった。比の差が `256 * Number.EPSILON` 以内の折れ点は最も近いもの 1 つと組み合わせて 1 つの中継点にまとめ、両側を対応確定にして重複を作らせない。これまで失敗せずに中継点が 2 件作られていたデータでも、中継点が 1 件にまとまり、三角網の頂点が 1 つ減る。相手面の端点（GCP の位置）とは組み合わせず、端点付近の内点と GCP が重なるのを防ぐ。中継点の並び替えの同値時の比較も安定するようにした。中継点の生成は `src/edge-nodes.ts` の `interpolateEdgeNodes` に切り出した (#105)

## [1.1.2-rc.1] - 2026-11-26

### Fixed
- dist の型定義が参照する `geojson` の型が `hoist: false` の利用者で解決できない不具合を直した（`@types/geojson` を dependencies へ移動）(#76)
- 制約線（edge）の端点の添字を検査するようにした。GCP の範囲に無い添字・整数でない添字の edge と、位置が重なって三角網に入らなかった点を端点にする edge は、`updateTin()`（と `constrainedTin`）が `Error` を投げる。制約線の処理に反復の上限（辺の数の 2 乗）を置いた
- 対応が大きく乱れた制御点で、交差（kinks）の数え上げが時間とメモリを使い切るのを直した。`strictMode` が `auto` のときは交差を 1 件見つけた時点で `loose` へ切り替え、`strict` のときは `kinks` を 1 方向あたり 10 万件（同じ位置の交差を 1 件に数えた件数）までにし、位置が重なる交差ばかりのときは見つけた総数がその 16 倍に届いた時点で数え上げをやめる。公開関数 `findIntersections` の結果は変わらない

## [1.1.1] - 2026-11-02

1.1.1-rc.1 と同じ内容の正式版です（版番号のみ変更）。変更点は 1.1.1-rc.1 までの各項を参照してください。

## [1.1.1-rc.1] - 2026-10-26

- 版の種別: patch（1.1.1）。`WeightBuffer` の非推奨は公開の entry から届かないため、minor（1.2.0）にはしなかった

### Fixed
- 公開の型定義を、利用側の `skipLibCheck: false` で検査できるようにした。`dist/index.d.ts` が指す `./types/kinks.d`・`./types/tin.d` が `dist` に無かったのを直し、`dist` の型定義の相対 import に `.js` を付けた（`moduleResolution: node16` で必要）。公開している型の名前は変えていない

### Deprecated
- 内部の型 `WeightBuffer`（`src/types/tin.ts`）を非推奨にした。1.1.0 で weight_buffer の算出を廃止して以降使っておらず、代わりの型は無い。公開の entry（`@maplat/tin`）から export されていない型のため、次のメジャー（2.0.0）で削除する（MaplatTin#48）

## [1.1.0] - 2026-10-05

1.1.0-rc.1 と同じ内容の正式版です。版番号と、依存 `@maplat/transform` の指定を RC から正式版（`^1.1.0`）へ戻したことだけが違います。変更点は 1.1.0-rc.1 までの各項を参照してください。

## [1.1.0-rc.1] - 2026-09-28

### Changed
- 三角形内の重み付き補間 `weight_buffer` の算出を廃止し、空の `{}` を書き出すようにした（重み付き補間が変換品質を下げていたため）。compiled のフォーマット版を 2.00704／3.00001 へ更新
- `@maplat/transform` を 1.1.0-rc.1 へ追随
- 依存関係を更新
