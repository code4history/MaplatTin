<!-- SECTION 1: Header (logo, badges, title) -->
<h1 align="center">MaplatTin</h1>

<p align="center">
  <a href="https://github.com/code4history/MaplatTin/actions/workflows/ci.yml"><img src="https://github.com/code4history/MaplatTin/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/npm/l/@maplat/tin" alt="License" /></a>
</p>

<!-- SECTION 2: Elevator Pitch -->
## About MaplatTin

MaplatTin is a JavaScript library that defines and executes homeomorphic
conversion between two plane coordinate systems based on control points. It
guarantees a nonlinear but topology-preserving (homeomorphic) bidirectional
mapping, which is the core property that lets the
[Maplat](https://github.com/code4history/Maplat) viewer overlay historical
maps on accurate modern maps **without distorting the original images**.

MaplatTin is open-source under the Apache License 2.0 (from version 0.14.2).

<!-- SECTION 3: Language switch link -->
**[Read this document in Japanese / 日本語で読む](README.ja.md)**

<!-- SECTION 4: Key Features -->
## Key Features

- **Generate Transformation Definitions** — create coordinate transformation
  definitions based on control points and edge constraints
- **Bidirectional Coordinate Transformation** — convert coordinates between
  two planes in both directions
- **Topology Preservation** — maintains homeomorphic properties during
  transformation
- **Flexible Configuration** — vertex handling modes (normal / bird's-eye
  view), topology check modes (strict / auto / loose), Y-axis direction control
- **Edge Constraints** — specify constrained edges for more accurate transform
- **State Management** — save and restore transformation definitions
- Open-source (Apache 2.0 from version 0.14.2) — part of the Maplat ecosystem

<!-- SECTION 5: Quick Start -->
## Quick Start

<!-- release-pinned:start -->
> **Current release: `1.1.2`**. This block is the only place in
> this repository that carries a release version; everything outside it is
> written against the 1.0 release.
> npm: [`@maplat/tin`](https://www.npmjs.com/package/@maplat/tin)
> [![npm](https://img.shields.io/npm/v/@maplat/tin)](https://www.npmjs.com/package/@maplat/tin)

### Install

```bash
# pnpm (recommended)
pnpm add @maplat/tin

# npm
npm install @maplat/tin
```

### Minimal usage

```typescript
import Tin from '@maplat/tin';

// Create a new instance with basic configuration
const tin = new Tin({
  wh: [500, 500], // Width and height of the source plane
  yaxisMode: Tin.YAXIS_FOLLOW,
});

// Set control points: Array of [source, target] coordinates
tin.setPoints([
  [[100, 100], [200, 200]],
  [[200, 200], [400, 400]],
  [[150, 150], [320, 350]],
  [[200, 100], [420, 220]],
]);

// Initialize the TIN network
tin.updateTin();

// Forward transform: source to target
const transformed = tin.transform([160, 160], false);

// Backward transform: target to source
const restored = tin.transform(transformed, true);
```

Input checks: `updateTin()` throws an `Error` before triangulating when a GCP or a bend of a
constrained edge does not have a pair of finite numbers with absolute values at most 1e12 as coordinates
(`MAX_ABS_COORDINATE`), or when one constrained edge has more than 500 bends on either plane
(`MAX_EDGE_BENDS`). Inputs over these limits throw even if they built with earlier versions. Both constants
are exported so that callers can check before calling Tin.

### CDN (jsDelivr)

```html
<!-- MaplatTin (UMD) -->
<script src="https://cdn.jsdelivr.net/npm/@maplat/tin@1.1.2/dist/maplat_tin.umd.js"></script>
<script>
  const mapTin = new tin.Tin({ wh: [500, 500] });
</script>
```

Or using ES modules:

```html
<script type="module">
  import Tin from 'https://cdn.jsdelivr.net/npm/@maplat/tin@1.1.2/dist/maplat_tin.js';
  const tin = new Tin({ wh: [500, 500] });
</script>
```

*Note: Make sure to use the latest compatible versions.*

### V3 world file outside the boundary

Use `new Tin({ points, outerTransform: "worldFile", worldFile })` to apply an
affine world file outside the quadrilateral surrounding the TIN. The auxiliary
vertices are projected with the same world file, which keeps the transformation
continuous across each boundary edge. Supply coefficients in the same CRS as the
geographic GCPs, with the origin at the center of the upper-left pixel.
Tin rejects missing or invalid coefficients and rejects `"worldFile"` with
`useV2Algorithm: true`. The default is `"extrapolate"`.

Tin tries the V3 margins in order and accepts a world file boundary when every
triangle touching an auxiliary vertex has the expected winding and nonzero area
in the meshes selected for transformation. With `strict`, the reverse mesh is
derived from the forward mesh. With `loose`, the reverse mesh is triangulated
independently. The default `auto` judges with the `strict` meshes when the inner
transform has no crossings, and with the `loose` meshes when it does. If the
search reaches 50% without a usable boundary, Tin rebuilds with `"extrapolate"`.

`getCompiled()` returns `CompiledTransformData`. A world file result stores
`outerTransform: "worldFile"`, `worldFile`, and all auxiliary vertices in
`vertices_points`. When Tin falls back, it stores `outerTransform: "extrapolate"`
and the fan parameters. Reading either result requires a compatible
`@maplat/transform` with world file outer transforms. When loading this build
directly in a browser, load Transform's UMD script first or use an import map
that resolves the ES module specifier `@maplat/transform`.

### V3 boundary diagnostics

After `updateTin()` or `updateTinAsync()`, `tin.boundaryDiagnostics` exposes the
selected GCP bounding box margin and two counts from the triangulations built
independently in the map and geographic planes. Its type is `BoundaryDiagnostics`.

| Field | Meaning |
|---|---|
| `margin` | Fraction of the GCP bounding box width or height added on each side. |
| `boundaryTriangleFlips` | Sum, over the triangulation built in the map plane and the one built independently in the geographic plane, of the triangles containing an auxiliary vertex that reverse orientation between the planes or have zero area. In `strict` mode the geographic triangulation actually used is copied from the map plane, so this search-time count can differ from the flips of the final mesh. When a local attempt of `incrementalRebuild` (on by default) is adopted (`tin.rebuildDiagnostics.adoptedLocal`), it is instead the number of such triangles in the adopted mesh itself. |
| `remainingForbiddenTriangles` | Number of triangles that still consist entirely of vertices from one group after flipping edges. A group contains all auxiliary vertices or the endpoints and intermediate vertices of one constrained edge. When a local attempt of `incrementalRebuild` is adopted, it is counted on the adopted mesh. |
| `requestedOuterTransform` | `"worldFile"` when a world file boundary was requested. |
| `outerTransform` | The method selected for a world file request, `"worldFile"` or `"extrapolate"`. |
| `fallbackReason` | `"boundaryFlips"` when no world file candidate passed and Tin rebuilt with extrapolation. |
| `ringRescue` | Present only when the 36-bin auxiliary vertices did not give `strict` (nor `auto`'s strict attempt) and Tin repaired the ring: `"thinned"` drops only the auxiliary vertices (and their neighbouring bins) that break `strict`; `"corners"` keeps only the four corner vertices, with V3's scale/rotation estimate. Absent otherwise. |
| `ringClearance` | `true` only when a side of the ring passed exactly through the outermost point on the geographic plane, leaving a collapsed triangle with an auxiliary vertex, and Tin expanded the ring with a clearance beyond that point (1/256 of the ratio at which the ring passes through it). Absent otherwise. |

V3 first constrains every edge of the convex hull of the GCPs and the points on constrained edges (between
neighbouring points, including GCPs lying on a hull side) in both planes, so triangles containing an
auxiliary vertex do not cut into the hull. If that breaks `strict` (the triangulation copied to the
geographic plane overlaps itself), only the hull edges involved in the overlap are dropped and the
triangulation is rebuilt, repeating until `strict` holds or no more edges are involved; dropped edges that
`strict` tolerates are restored one by one. If `strict` cannot be restored, the triangulation with every hull
edge constrained is used (dropping edges gains nothing). `loose` is not rebuilt. `strict` takes priority over the hull edges: where the convex hull
of the two planes disagree, a part of an auxiliary-vertex triangle may remain inside the hull (a small
fraction of the hull area in the bundled data, see the CHANGELOG). The fan center is the centroid of the
GCPs itself, as in V2.

### V3 supplement pairs (`supplementPairs`)

A hull edge dropped to keep `strict` lets auxiliary-vertex triangles cut into the hull. For such a hull edge
A–B, V3 adds one **supplement pair** Q: a system-generated GCP-like point on the paper plane just outside
A–B (1e-4 of the chord length), whose geographic position is chosen inside the kernel of the ring of
triangles around Q (every triangle keeps the majority orientation), a little outside the most-dented
GCP of A–B. A–Q and Q–B then replace A–B as constrained hull edges and `strict` holds. In the bundled data
(Nobeoka, Tatebayashi castle, Naramachi, Miesan, Tatebayashi Jokamachi, Fushimi) the intrusion drops to 0.00% with
4, 4, 6, 3, 2 and 1 supplement pairs; the result never loses `strict`.

- Supplement pairs are **not input**: `updateTin()` recomputes them from the human GCPs and edges every time,
  without reading the previous result (same input, same output; nothing accumulates; pairs that are no longer
  needed are not produced). If a human GCP already sits where a supplement pair would go, none is added.
- They are not in `tin.points`, are not used for the centroid or the fan extrapolation, but take part in the
  triangulation and the hull edges. Limits: 4 rounds, 32 pairs in total, each hull edge tried once.
- Only for V3 (V4 inherits it) with `strict` or `auto` that ends in `strict`. Nothing is added when the
  triangulation cannot be made `strict` (the hull-edge triangulation is kept). `loose` gets supplement pairs by a
  separate procedure (see "Supplement pairs for `loose`" below). V2 is unchanged.
- `new Tin({ ..., supplementPairs: false })` turns it off (the result equals the version without the feature).
  The flag is an option of the instance: it is **not written to `compiled`**, so after `setCompiled()` followed by
  `updateTin()` the instance's own setting applies (default `true`). Where a map stores the flag is the editor's business.
  `tin.supplementPairs` lists the current pairs (`{ node, forw, bakw, kind, edge, anchor }`, internal coordinates);
  `kind` is `"hullEdge"` (this section) or `"collapsedTriangle"` (next section).
- Cost: about 1.3–3× `updateTin()` for maps that have a dropped hull edge; no change otherwise. The procedure has an
  effort budget (the effort of the first triangulation × 1, counting a placement trial as 0.4): when it is reached, for
  example for dense, jittered grids whose hull edges have many nearby points, it gives up and keeps the result without
  supplement pairs, so the time stays within about 3.5× in the worst case. Only when the batch build tells which
  points broke `strict` (or are ineffective), those points are dropped and the batch is built once more even if the
  budget is reached (with up to the effort of one first triangulation).
  **Inputs with many dropped hull edges (a dense jittered grid, for example) may therefore get no supplement pairs
  because of this time limit; in that case the result is exactly the same as without the feature (#91).**
- `getCompiled()` appends the pairs at the **end of `edgeNodes`** (triangle vertices use `"e{n}"`, so existing
  `@maplat/transform` reads them as they are) and lists them in the optional `supplementPairs` array
  ([compiled format](docs/compiled-format.md)). Editors show them as "supplement points" (補完点), distinct from the
  GCPs people place.

#### Supplement pairs for `loose`

The paper-plane triangulation of `loose` (used by the forward transform) is never repaired against the geographic
plane, so where a point inside a hull edge falls outside that edge on the geographic plane, triangles with reversed
geographic orientation appear. With `loose`, too, Tin adds one supplement pair just outside such a hull edge to
reduce them (MaplatTin #95).

- The position is decided by tracing the insertion of the point on the paper-plane triangulation of the GCPs alone
  (the one that is always built to find the centroid). The `strict` procedure is not run and the triangulation is
  built only once: `updateTin()` takes 1.0–1.2× the time without supplement pairs (deciding them by running the
  `strict` procedure first would take 4–20×).
- A pair is added only to a hull edge that has a point falling outside it on the geographic plane and whose
  re-triangulated triangles include a reversed one. The geographic position is chosen inside the kernel where every
  triangle around the point keeps the majority orientation (the same formula as for `strict`). At most 32 pairs
  (and at most 32 hull edges are examined). The output of an input with no such edge is bit-identical.
- The margin of the auxiliary-vertex ring is chosen without counting the reversed triangles that have a supplement
  pair as a vertex (counting them would make the pairs lengthen the margin search). `boundaryDiagnostics
  .boundaryTriangleFlips` does count them, so it can be non-zero for the chosen margin.
- Safeguard: the reversed triangles are counted again on the result. If the paper-plane triangulation has more of
  them than before, or the total of the two triangulations grows, the pairs are removed and the triangulation is
  built again (the same result as without them; only then the time is about 2×; 3 of 900 GCP subsets of the
  bundled maps). The baseline is the count on the GCP-only triangulation before the pairs are added, so with
  constrained edges the total can rarely end up larger than the triangulation built without the pairs.
- In the bundled data the reversed triangles of the paper-plane triangulation go from 6 to 2 (Nobeoka), 1 to 0
  (Fushimi), 3 to 0 (Miesan), 8 to 1 (Naramachi), 7 to 0 (Tatebayashi castle) and 2 to 0 (Tatebayashi Jokamachi), with
  3, 1, 3, 5, 4 and 2 pairs. The geographic-plane triangulation (used by the inverse transform and triangulated
  independently) is re-triangulated around the pairs, so its count may go either way (Naramachi 137 to 141,
  Tatebayashi castle 29 to 26, the other four unchanged). The total of the two decreases on every map.
- `supplementPairs: false` turns it off (the output equals the previous `loose`). `kind` is `"hullEdge"`.
  `supplementDiagnostics` is `undefined` (it reports the `strict` procedure).
- Nothing is added to the triangulation that `auto` switches to `loose` after crossings remain in its `strict`
  attempt (that triangulation is the output of the `strict` procedure and already differs from the one of `loose`).

#### Relief for collapsed triangles (`kind: "collapsedTriangle"`)

If a `strict` triangulation keeps a triangle whose three points are collinear on one plane only (a collapsed
triangle), the inverse transform is not single-valued on that line. Intermediate nodes of a constrained edge are
bend points of one plane mapped onto a straight segment of the other, so three consecutive points along the edge
are always collinear on one of the planes. When a GCP is collinear with them as well (a GCP in the middle of a road
that is straight on the ground but bends there on the paper, for example), a collapsed triangle remains that no
diagonal swap can remove.

V3 replaces the collapsed triangle (A, B, C) (B on A–C) and its neighbour across A–C, (A, C, D), with four
triangles around a supplement pair X. On the plane where the triangle has area, X lies on A–C at the ratio at which
B divides A–C on the collapsed plane; on the collapsed plane, X lies on B–D at "area of the collapsed triangle ÷
sum of the two triangles' areas" (measured on the plane with area) from B. No other triangle, auxiliary vertex or
the centroid changes. `tin.supplementPairs` lists it with `kind: "collapsedTriangle"`, `edge: [A, C]` and
`anchor: B` (one pair for Naramachi in the bundled data).

- Like hull-edge supplement pairs it is not input and is recomputed on every `updateTin()`. It is not added with
  `supplementPairs: false` or for V2.
- The remaining vertex D of the neighbour may be an auxiliary vertex (a bend of a constrained edge collapsing
  next to the convex hull). Neither end of the split edge A–C is an auxiliary vertex, so the auxiliary ring is
  unchanged.
- When the collapsed triangle itself contains an auxiliary vertex (a side of the auxiliary-vertex ring passes
  exactly through the outermost GCP, or a hull-edge supplement pair, on the geographic plane), a supplement pair
  cannot remove it (it lies on the outer boundary). Tin then expands the ring with a clearance beyond that point
  (1/256 of the ratio at which the ring passes through it) and rebuilds everything
  (`boundaryDiagnostics.ringClearance` is `true`). The rebuilt triangulation is adopted only if it is `strict` and
  has no collapsed triangle. Inputs without such a triangle keep the ring expanded exactly up to the point, as
  before (their output is unchanged). A world-file outer ring is never expanded.
- Where it still cannot be added (A–C is a constrained edge, there is no triangle across A–C, and so on) the
  collapsed triangle stays. **A triangulation that keeps a collapsed triangle is not reported as `strict`**:
  `strictMode: "strict"` gives `strict_error` (the inverse transform is refused) and `"auto"` gives the `loose`
  triangulation.
- The same verdict applies to the result of local edits (`applyEdits`): if a collapsed triangle remains, the edit
  falls back to a full rebuild (`mode: "full"`, `fallbackReason: "notStrict"`). Needle triangles with two vertices
  at almost the same position on both planes that were already there when saved data was restored (made by
  intermediate nodes a few ULPs apart in compiled data saved by older releases) are not counted by the local
  verdict; needles made by an edit are.

For extrapolation, V3 tries margins of 10%, 15%, 22.5%, 34%, and 50% in order. It takes the first
margin with zero boundary triangle flips and a star-shaped fan around the
centroid in both planes. If no margin passes, it prefers margins whose ring closes
(star-shaped fan) in both planes, then the fewest flips, breaking ties in favor
of the smaller margin. If a world file request falls back to extrapolation,
the reported diagnostics come from the extrapolation search.
`getCompiled()` omits these diagnostics. The property is `undefined` for V2
and after loading a compiled TIN.

### Remaining collapsed triangles (`tin.collapsedTriangles`)

When `strict_status` is `strict_error` although there is no crossing at all, a triangle whose three points are
collinear on one plane only (a collapsed triangle) could not be removed, even with a supplement pair. The list of
crossings (`kinks`) is empty in that case, so read the reason and the place from `tin.collapsedTriangles`.

```ts
for (const { vertices, forw, bakw, planes } of tin.collapsedTriangles) {
  // vertices: indices of the 3 vertices (a number for a GCP, "e{n}" for an intermediate node or a
  //           supplement pair, "b{n}" for an auxiliary vertex)
  // forw / bakw: the 3 vertices on the paper plane / the geographic plane (internal coordinates, as in compiled)
  // planes: the plane(s) on which the 3 points are collinear ("forw", "bakw")
}
```

- The test is the one the final `strict` verdict uses (exact orientation, width
  `64 × ε × coordinate magnitude × spread`). Callers do not need to re-implement it.
- It works on a mesh built by `updateTin()`, a mesh loaded with `setCompiled()`, and a mesh after local edits.
  It counts the way the final verdict of `updateTin()` does, so it also lists the needle triangles that the
  verdict on local edits skips (two intermediate nodes a few ULPs apart in compiled data saved by older
  versions). On a mesh loaded from such compiled data it can be non-empty even when the mesh is `strict`.
- It is an empty array when no collapsed triangle remains. It is also empty for V2 (`useV2Algorithm: true`), for a
  `loose` mesh, and before any mesh exists (a `loose` mesh is triangulated independently on each plane, so a collapse
  on one plane does not break the inverse transform).
- `getCompiled()` does not write it (it can always be derived from the mesh).

### Edge-flip search for inputs that did not reach `strict` (`strictFlipSearch`)

When `updateTin()` (V3 and V2) has built everything and intersections still remain (`strict_error` under
`strictMode: "strict"`, `loose` under `"auto"`), it finally tries an edge-flip search (MaplatTin #101).

The procedure so far (overlap resolution, dropping hull edges, supplement pairs, thinning the ring) only
accepts a flip when both resulting triangles pass (same orientation on both planes). It therefore cannot
reach a `strict` triangulation that needs a flip which does not reduce the number of failing triangles.
An example is an input that stays `strict` while GCPs are nudged one by one in an editor (incremental
updates) but becomes `strict_error` when the same GCPs are built from scratch. The search accepts such
flips too, and avoids going back and forth by not re-creating an edge it has just removed for a while.

- **Output of inputs that are already `strict` is unchanged.** The search only runs when the procedure so
  far ended in `strict_error` or `loose`. If it does not succeed, the result stays as before (bit-identical).
- When it succeeds, GCPs, auxiliary vertices and the centroid stay as before; only the triangles change.
  Before adopting, the result is checked with the intersection sweep and the final `strict` verdict (no
  collapsed triangles).
- Once the search reaches `strict`, it keeps going with flips that only thin out thin triangles. Around the
  triangles the search created, it flips an edge only when both resulting triangles still pass, the edge is
  not a constrained edge or an outer edge, and the smallest angle of the two triangles (over both planes)
  grows by more than a relative 1e-7. `strict` therefore holds throughout, and the triangles the search
  produced end up less thin (angles are compared by their sine, with arithmetic and square roots only). On
  GCPs moved by hand to make `strict` fail, the share of triangles the search created with an angle under 1°
  fell sharply (see CHANGELOG).
- The same input always gives the same result. The search decides with triangle orientation signs and the
  collapsed-triangle test, and the thin-triangle step with the sine of the smallest angle; no random numbers and no clock. The effort is bounded by the number of flips
  (1,000 per run, at most 3 runs) and the number of flip candidates examined (150,000 in total). On inputs
  the search cannot fix, it added about 0.15 s (median) and up to about 0.7 s to `updateTin()` in our measurements.
- It does not run for inputs with no intersections but a remaining collapsed triangle (see the section above).
- Pass `strictFlipSearch: false` to skip it (same output as before). It never runs with
  `incrementalRebuild: false`, `loose` or a requested world-file outer.
- It works the same way on V2 (`useV2Algorithm: true`). V2 has only the four corner auxiliary vertices; the
  search never flips the edges of that ring. Output of V2 inputs that are already `strict` is unchanged too.
  This matters for GCPs without a CRS, which Maplat Editor builds with V2.
- When the search made the result `strict`, `tin.rebuildDiagnostics.flipSearch` holds `{ flips, round, smoothed }`
  (number of flips, which restart succeeded, and the number of flips of the thin-triangle step).

### Incremental updates (`incremental` and `incrementalBand` off by default)

Editing one GCP normally rebuilds the whole triangulation in `updateTin()`. The incremental
update (MaplatTin #100) replaces only the part of the mesh an edit affects, while keeping the
`strict` guarantee: a replacement is accepted only if every new triangle keeps the same
orientation on both planes. It is meant for editors (MaplatEditor); **`incremental` and
`incrementalBand` are off by default and change nothing unless you turn them on
(`incrementalRebuild` is on by default; pass `false` to turn it off).**

| Option (`new Tin({...})`) | Default | What it turns on |
| --- | --- | --- |
| `incremental` | `false` | After `updateTin()`, keeps the adopted mesh (`tin.incrementalMesh`) so that `applyEdits()` can apply interior edits locally. Without it, `applyEdits()` always rebuilds. |
| `incrementalBand` | `false` | `applyEdits()` also applies edits that touch the band (auxiliary vertices and centroid) locally, by replacing the band afterwards. Needs `incremental`. Also required by `refreshBand()`. |
| `incrementalRebuild` | `true` | On by default. Inside `updateTin()`, replaces the rebuild loops (dropping hull edges, supplement pairs, thinning the ring) with local band replacements. Much faster on large maps; the result is strict whenever the current procedure's is, but the triangle set can differ. Pass `false` to turn it off and keep the current procedure. Independent of the other two. |

```ts
const tin = new Tin({ points, edges, wh, incremental: true, incrementalBand: true });
tin.updateTin();

// Apply edits. Coordinates use the same system as setPoints(); ids are array indices at first.
const patch = tin.applyEdits([{ type: "movePoint", id: 12, bakw: [x, y] }], tin.revision);
if (patch.mode === "local") {
  // patch.movedVertices / addedTriangles / removedTriangles ... describe what changed
} else {
  // "full": everything was rebuilt (patch.fallbackReason says why); read tin.getCompiled()
}
```

- `applyEdits(edits, baseRevision?)` accepts `addPoint`, `removePoint`, `movePoint`, `addEdge`,
  `removeEdge` and `replaceEdgeNodes`. It either applies all edits locally or rebuilds everything;
  it throws (changing nothing) on unknown ids, and returns `fallbackReason: "revisionMismatch"`
  (changing nothing) when `baseRevision` is stale. If the full rebuild itself throws (required
  edges that cross, collinear points, ...), `applyEdits()` throws the same error; the input is
  then the edited one and there is no triangulation, as after a failed `updateTin()`.
- After local edits, `getCompiled()` and `transform()` return the up-to-date state; `updateTin()`
  rebuilds everything from the edited input.
- **Saving a locally updated mesh as-is.** A full rebuild of the edited input can fail to be
  strict while the locally updated mesh is strict. In that case call `tin.refreshBand()`, then
  `tin.collectIncrementalEvidence()`; if `evidence.eligible`, save `evidence.compiled`, which
  carries `meshOrigin: "incremental"`. Open such data with `tin.restoreMesh(compiled)` instead
  of `updateTin()` (a rebuild would lose strictness), on a `Tin` created with
  `incremental: true` (otherwise `restoreMesh()` returns `"disabled"`). `tin.meshOrigin` tells whether the current
  mesh comes from such data. If a full rebuild is strict, just save its compiled data.

See [`docs/api/`](docs/api/) for the signatures and
[`docs/compiled-format.md`](docs/compiled-format.md) for `meshOrigin`.

### API reference

- **API signatures** (release-dependent): see [`docs/api/`](docs/api/)
- **Conceptual guide** (release-independent): see the
  [Wiki API-Reference](https://github.com/code4history/MaplatTin/wiki/API-Reference)

### Development

#### Setup
Clone the repository and install dependencies.

```bash
git clone https://github.com/code4history/MaplatTin.git
cd MaplatTin
pnpm install
```

#### Development Server
Start the development server with hot reload.

```bash
pnpm dev
```

#### Build

```bash
pnpm build         # Build library (dist/)
pnpm build:demo    # Build demo site (dist-demo/)
```

#### Test

```bash
pnpm test          # Run unit tests (Vitest)
pnpm typecheck     # Run type checks (TypeScript)
pnpm lint          # Run linter and formatter (ESLint/Prettier)
```

Test coverage:

- `tests/edgebound/` — internal EdgeBound constraint engine tests (455 tests)
- `tests/tin.test.ts` — TIN transformation tests with real map data
- `tests/transform.test.ts` — coordinate transformation tests
<!-- release-pinned:end -->

<!-- SECTION 6: Prerequisites -->
## Prerequisites

> Derived from the `engines` field in `package.json` (release-dependent).

- Node.js: `>=20.0.0` (LTS tested via GitHub Actions)
- pnpm: 12.x (required; `package.json` enforces pnpm, and CI is pinned to 12.x)

<!-- SECTION 7 Peer Dependencies: omitted (no OpenLayers dependency) -->

<!-- SECTION 8: Ecosystem / Related Repositories -->
## Ecosystem

MaplatTin is part of the Maplat ecosystem by [Code for History](https://github.com/code4history).
See the full ecosystem map (8 repositories + product/corporate sites):

📖 **Ecosystem Map** — *(the diagram is currently kept in a private planning
repository; the Sister repositories table below is the public substitute)*

### Sister repositories

| Repository | License | npm | Role |
|---|---|---|---|
| [Maplat](https://github.com/code4history/Maplat) | Apache 2.0 | `@maplat/ui` | Main viewer |
| [MaplatCore](https://github.com/code4history/MaplatCore) | Apache 2.0 | `@maplat/core` | Core library |
| [MaplatTin](https://github.com/code4history/MaplatTin) | Apache 2.0 | `@maplat/tin` | TIN conversion |
| [MaplatTransform](https://github.com/code4history/MaplatTransform) | Apache 2.0 | `@maplat/transform` | Coordinate transform |
| [MaplatEditor](https://github.com/code4history/MaplatEditor) | Apache 2.0 | — | Data authoring tool (desktop) |
| [Chuci](https://github.com/code4history/Chuci) | MIT | `@c4h/chuci` | Multimedia swiper & viewer Web Components |
| [Quyuan](https://github.com/code4history/Quyuan) | MIT | `@c4h/quyuan` | GeoJSON template engine + multimedia viewer Web Components |
| [Weiwudi](https://github.com/code4history/Weiwudi) | MIT | `@c4h/weiwudi` | Service Worker for tile cache |

> MaplatEditor is the data authoring tool used to create the maps and POIs
> that the viewers above render. The Maplat ecosystem is end-to-end:
> author with MaplatEditor, serve with any of the viewer libraries.

<!-- SECTION 9: Nayuta links -->
## Links

| Audience | Link | Purpose |
|---|---|---|
| Project info / features / cases | <https://www.maplat.jp/en/> | Product site |
| Sponsor / business inquiry | <https://www.nayuta-inc.co.jp/en/> | Corporate site (Nayuta, Inc.) |

> Apache-licensed repositories (this one) link to both sites.
> MIT-licensed sister repos (Weiwudi / Quyuan / Chuci) carry no Nayuta link.

<!-- SECTION 10: License -->
## License

Apache License 2.0 — see [LICENSE](LICENSE).

```
Copyright 2019-2026 Kohei Otsuka, Code for History / Nayuta, Inc.

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
```

> **Patent notice**: The Maplat coordinate-transform technology is patented
> in Japan (Patent No. 6684776).

> **Past versions**: Versions before 0.14.2 were distributed under the
> Maplat Limited License 1.1. The license restoration to Apache 2.0 takes
> effect from version 1.0.0-rc1 onward. Earlier versions available on npmjs.com
> remain under their original limited-license terms.

<!-- SECTION 11: Contributors / Sponsors -->
## Contributors

- Kohei Otsuka
- Code for History

We welcome your contributions! Feel free to submit
[issues and pull requests](https://github.com/code4history/MaplatTin/issues).
