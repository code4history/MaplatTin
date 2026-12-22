# MaplatTin Compiled Data Format Specification

## Overview

The **Compiled** data handled by `getCompiled()` / `setCompiled()` in MaplatTin is a JSON
serialization of the TIN (Triangulated Irregular Network) built from GCPs (Ground Control Points)
and boundary vertices.

There are two format versions:
- **V2** (`version: 2.00704`) — legacy format with exactly 4 boundary vertices
- **V3** (`version: 3.00001`) — current format with variable boundary vertices and improved topology

Older versions (`2.00703` and `3`) remain readable.

---

## TypeScript Type Definitions

```typescript
export interface Compiled {
  version?: number;           // 2.00704 = V2, 3.00001 = V3
  wh?: [number, number];     // [width, height] of the source image
  xy?: [number, number];     // origin offset [x, y] (optional)

  points: PointSet[];         // Ground control points
  centroid_point: PointSet;   // Centroid of all GCPs

  vertices_points: PointSet[];            // Boundary vertices
  vertices_params: [number[], number[]];  // Angular parameters for boundary vertices

  tins_points: TriangleIndex[][][]; // TIN triangle indices

  weight_buffer: WeightBufferBD;    // Weight lookup buffer

  strict_status?: StrictStatus;     // Topology validation result
  kinks_points?: Position[];        // Self-intersection points (strict_error only)

  edges: EdgeSet[];            // Constrained edges
  edgeNodes?: PointSet[];      // Intermediate edge nodes (supplement pairs are appended at the end)
  supplementPairs?: SupplementPairRecord[]; // Why each trailing edgeNode is a supplement pair (V3, optional)
  meshOrigin?: "incremental";              // Marks a mesh saved from an incremental update (V3, optional)

  yaxisMode?: YaxisMode;       // Y-axis direction
  vertexMode?: VertexMode;     // Boundary vertex generation mode
  strictMode?: StrictMode;     // Strictness mode

  bounds?: number[][];         // Explicit boundary polygon (optional)
  boundsPolygon?: Feature<Polygon>; // GeoJSON boundary (optional)
}

// Auxiliary types
type Position      = [number, number];
type PointSet      = [Position, Position];  // [forw coordinate, bakw coordinate]
type TriangleIndex = number | string;       // numeric index, "c", "bN", or "eN"
type StrictStatus  = "strict" | "strict_error" | "loose";
type YaxisMode     = "invert" | "follow";
type VertexMode    = "birdeye" | "plain";
type StrictMode    = "strict" | "auto" | "loose";

// Supplement pair record (see "Supplement pairs"): the coordinates are edgeNodes[node]
type SupplementPairRecord = {
  node: number;                       // position in edgeNodes (referenced as "e{node}")
  kind: "hullEdge" | "collapsedTriangle" | "flippedTriangle"; // why it was added (a hull edge, a collapsed triangle, or a flipped triangle)
  edge: [number | string, number | string]; // the edge it was added to (GCP index, or "eN")
  anchor?: number | string;           // the point that decided its place (omitted if none)
};

// Constrained edge: [forw intermediate points, bakw intermediate points, [startIdx, endIdx]]
type EdgeSet = [Position[], Position[], [number, number]];

type WeightBufferBD = {
  forw?: WeightBuffer;
  bakw?: WeightBuffer;
};
```

---

## Field Reference

### Basic Information

| Field | Type | Description |
|-------|------|-------------|
| `version` | `number` | Format version (2.00704 or 3.00001) |
| `wh` | `[number, number]` | Image `[width, height]` in pixels. Present when `setWh()` or `setBounds()` was called |
| `xy` | `[number, number]` | Bounding box origin `[x, y]`. Present only when `setBounds()` was called (submaps with explicit boundary polygon). Omitted for regular rectangular images |

Presence of `wh` and `xy` depends on initialization method, not V2 vs V3:

| Initialization | `wh` | `xy` |
|---------------|:----:|:----:|
| `setWh(w, h)` — rectangular image | ✓ | — |
| `setBounds(polygon)` — submap / explicit boundary | ✓ | ✓ |

---

### Ground Control Points

#### `points: PointSet[]`

Array of all GCPs. Each element is `[[forwX, forwY], [bakwX, bakwY]]`.

- `forw` = image (pixel) coordinate
- `bakw` = map (Mercator) coordinate

```json
"points": [
  [[1200.5, 830.2], [15120456.3, 4123890.1]],
  [[2048.0, 1500.0], [15121234.5, 4122567.8]],
  ...
]
```

---

#### `centroid_point: PointSet`

Centroid point. Serialized format `[[forwX, forwY], [bakwX, bakwY]]` and computation are identical across V2 and V3:
the forward side is the turf centroid of the GCPs, and the backward side is that point transformed through the forw TIN.

V3 versions before the hull-edge change used the mean of the 3 vertices of the TIN triangle containing the centroid
for `plain`. When GCPs were laid out symmetrically the centroid coincided with a GCP, the first triangle sharing
that GCP was picked, and the center (and the auxiliary vertices chosen around it) shifted to one side.
Compiled data written by those versions is still read as-is; only regenerating it changes the center.

---

### Boundary Vertices

#### `vertices_points: PointSet[]`

Array of boundary vertices that form the outer hull of the TIN. These correspond to `"b0"`, `"b1"`, ..., `"b(N-1)"` in the triangle index notation.

| Version | Count |
|---------|-------|
| V2 (any mode) | Always **4 points** |
| V3 (any mode) | **Up to 36 points** (4 corners + edge vertices from 10° angular bins). Fewer when `strict` was reachable only after dropping the auxiliary vertices that break it, and **4 points** when only the corners remain (`boundaryDiagnostics.ringRescue`) |

V3 uses `withEdgeVertices=true` for both `plain` and `birdeye` modes. The difference between the
two modes is how the 4 corners are computed (single aggregate ratio vs per-quadrant ratios) — the
edge vertex pass is identical. For well-formed TINs all 32 non-corner bins produce a vertex,
yielding **36 points in practice**.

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

Angular parameters (radians) for each boundary vertex.

- `vertices_params[0]` = angle of each boundary vertex as seen from centroid in **forw** space
- `vertices_params[1]` = angle of each boundary vertex as seen from centroid in **bakw** space

Length equals `vertices_points.length`.

```json
"vertices_params": [
  [-2.977, -2.624, ..., 2.686, 2.877],
  [-0.161, -0.541, ..., 0.505, 0.300]
]
```

---

### TIN Triangles

#### `tins_points: TriangleIndex[][][]`

Three-dimensional array of triangle vertex indices.

**Structure**: `tins_points[dir][triIndex][vertexIndex]`

| Dimension | Meaning |
|-----------|---------|
| `dir = 0` | TIN for forw→bakw transformation (always present) |
| `dir = 1` | TIN for bakw→forw transformation (only when `strict_status === "loose"`) |

Each triangle is an array of **3 vertex indices**.

##### Vertex Index Notation

| Value | Meaning |
|-------|---------|
| Integer `0` to `N-1` | Index into `points` array (GCP or edge node) |
| `"c"` | Centroid point (`centroid_point`) |
| `"bN"` | Boundary vertex N (`vertices_points[N]`) |
| `"eN"` | Edge node N (`edgeNodes[N]`) |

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

> **Note**: `tins_points[1]` exists only when `strict_status === "loose"` and is used for
> bakw→forw transformation. When `strict_status === "strict"`, only `tins_points[0]` is
> used for both directions.

---

### Weight Buffer

#### `weight_buffer: WeightBufferBD`

Always written as an empty object `{}` (from 2.00704 / 3.00001 onwards). The values are ignored on read. The key is kept for compatibility with earlier `@maplat/transform` releases. Values present in compiled data from 2.00703 / 3 or earlier are also ignored.

---

### Topology Validation

#### `strict_status: StrictStatus`

Result of the self-intersection check on the bakw TIN.

| Value | Meaning |
|-------|---------|
| `"strict"` | No self-intersections. Single TIN handles both directions |
| `"strict_error"` | Self-intersections detected; coordinates recorded in `kinks_points` |
| `"loose"` | bakw TIN has issues; `tins_points[1]` is used for bakw→forw |

#### `kinks_points?: Position[]`

Present only when `strict_status === "strict_error"`. List of **bakw TIN** self-intersection coordinates (in bakw/Mercator space).

Internally, kinks are detected and stored for **both forw and bakw** directions
(`this.kinks = { forw: ..., bakw: ... }`), but only bakw kinks are serialized to the compiled format.

> **Naming inconsistency**: In `scripts/dev-server.ts`, the API uses
> `kinks_points` = **forw** kinks and `kinks_bakw` = **bakw** kinks — the opposite of
> the compiled format where `kinks_points` means **bakw** kinks.

---

### Constrained Edges

#### `edges: EdgeSet[]`

List of constrained edges (fixed edges in the Constrained Delaunay Triangulation).

Each element format:

```
[
  [[forwX0, forwY0], [forwX1, forwY1], ...],  // forw intermediate points
  [[bakwX0, bakwY0], [bakwX1, bakwY1], ...],  // bakw intermediate points
  [startIndex, endIndex]                       // start/end indices into points[]
]
```

- `startIndex` / `endIndex` are indices into the `points` array
- Intermediate points are stored in `edgeNodes` and referenced via `"eN"` in `tins_points`

#### `edgeNodes?: PointSet[]`

Intermediate points of constrained edges. Correspond to `"eN"` indices in `tins_points`.
Each element is `[[forwX, forwY], [bakwX, bakwY]]`.

Since V3 with supplement pairs, the **trailing** entries may be supplement pairs (see below). Readers that only
use `edgeNodes` and `"eN"` need no change.

The rule that pairs bends of the two planes into intermediate nodes changed with #109: corresponding bends on a
densely sampled edge used to split into two nodes when rounding nudged their ratios apart, and are now merged
under a per-point width (capped at 1e-9). The saved list is still a plain array of pairs; only which bends land
in one pair can differ. Readers (`@maplat/transform`) need no change.

- `Tin#restoreMesh()` regenerates the nodes with both the current and the previous rule and accepts a saved list
  that matches either exactly, so meshes saved by the previous rule are restored (and locally edited) unchanged.
- **A mesh saved by the new rule, read by an older version, falls back to a full rebuild if it has such an edge**
  (the older regeneration no longer matches the saved list). This is not an error: `updateTin()` builds the mesh
  again from `points` and `edges`.

#### `meshOrigin?: "incremental"` (V3, optional)

When absent, the triangulation is the product of a full build from `points` and `edges` (the normal case).
`"incremental"` marks a mesh edited by incremental updates (MaplatTin #100) and saved as-is: Tin's
`collectIncrementalEvidence()` sets it when a full rebuild of the edited input is not `strict` while the
incrementally updated mesh is.

- Readers (`@maplat/transform`, MaplatCore) may ignore this field. `tins_points` and the rest have the usual
  shape, and the format `version` is unchanged.
- **Rebuilding from the same `points` and `edges` does not give the same triangulation** (it is not `strict`).
  Editors open such data with Tin's `restoreMesh()` instead of `updateTin()`.
- Once a full rebuild becomes `strict`, the data is replaced by compiled data without the mark.

#### `supplementPairs?: SupplementPairRecord[]` (V3, optional)

Supplement pairs: points the system adds (MaplatTin #89) to a convex-hull edge that had to be dropped to keep
`strict`, so that auxiliary-vertex triangles do not cut into the hull. They are **not** human GCPs: they are not in
`points` or `edges`, and Tin recomputes them from the GCPs on every `updateTin()` (the stored list is a copy for
readers, never an input).

- The coordinates live only in `edgeNodes[node]`; triangles reference them as `"e{node}"` in `tins_points`. The
  supplement pairs are the last `supplementPairs.length` entries of `edgeNodes`, in `node` order.
- With `kind: "hullEdge"`, `edge` is the hull edge A–B it was added to and `anchor` the most-dented point.
- With `kind: "collapsedTriangle"` (MaplatTin #131), the point was added to remove a triangle whose three points
  are collinear on one plane (a collapsed triangle). `edge` is the edge A–C the point splits (the longest side of
  the collapsed triangle) and `anchor` the point B that lay on A–C on the collapsed plane. The point sits on A–C on
  the plane where the triangle has area, and between B and the opposite vertex on the collapsed plane; it is a
  vertex of four triangles.
- With `kind: "flippedTriangle"` (MaplatTin #92), the point was added to solve a single triangle flipped on the
  geographic plane while its surroundings are correct. `edge` is the edge A–B the point splits (the edge of the
  flipped triangle that was crossed) and `anchor` the point P that lay beyond A′–B′ on the geographic plane. The
  point sits on A–B on the paper plane, and between P and the opposite vertex on the geographic plane; it is a
  vertex of four triangles.
- Readers need not branch on `kind` (skip kinds they do not know).
- The field is omitted when there is none (maps without a dropped hull edge are unchanged from before).
  `@maplat/transform` ignores it and reads the pairs through `edgeNodes`, so no reader change or format version
  bump is needed (`version` stays 3.00001). V2 never has it.
- Do not store the pairs as new index kinds such as `"a0"`: Transform's `indexesToTri` rejects every index other than
  a number, `"c"`, `"bN"` and `"eN"` with `Bad index value`.

---

### Operation Modes

| Field | Type | Description |
|-------|------|-------------|
| `yaxisMode` | `"invert" \| "follow"` | `"invert"`: flip Y axis upward (image coordinate system); `"follow"`: use Y as-is |
| `vertexMode` | `"birdeye" \| "plain"` | **Corner ratio computation method** for boundary vertices. Available in both V2 and V3. `"birdeye"`: per-quadrant ratios (suited for perspective/aerial maps); `"plain"`: aggregate ratio from all GCPs (suited for flat maps). In V3, both modes run the full 36-bin angular pass for up to 36 vertices |
| `strictMode` | `"strict" \| "auto" \| "loose"` | `"strict"`: enforce strict topology; `"auto"`: auto-detect; `"loose"`: relaxed mode |

---

## Key Differences: V2 vs V3

| Aspect | V2 | V3 |
|--------|----|----|
| `version` | `2.00704` | `3.00001` |
| `vertices_points` count | Always 4 | Up to 36 regardless of mode (36 in practice) |
| `vertices_params` element count | 4 | Same as `vertices_points.length` |
| `centroid_point` computation | turf centroid → TIN transform | Same |
| `wh` / `xy` presence | Depends on `setWh()`/`setBounds()` (same rule as V3) | Same |
| `weight_buffer` | Always empty object `{}` (same rule as V3) | Same |
| Boundary vertex algorithm | Fixed 4 corners (image rectangle) | `plain`: angular bins from GCP distribution |
| `strict_status` tendency | Prone to `"strict_error"` (only 4 corners) | `plain` achieves `"strict"` more readily |

> **Note**: `wh`/`xy` presence is NOT a difference between V2 and V3 — it depends on `setBounds()` usage. `weight_buffer` is always an empty object `{}` regardless of version.

---

## Sample Statistics (naramachi_yasui_revised)

| Metric | V2 | V3 |
|--------|----|----|
| `version` | `2.00704` | `3.00001` |
| `points.length` | 972 | 972 |
| `vertices_points.length` | 4 | 36 |
| `tins_points[0].length` (triangle count) | 3898 | 3898 |
| `edges.length` | 818 | 818 |
| `edgeNodes.length` | 976 | 976 |
| `strict_status` | `"strict_error"` | `"strict"` |
| `kinks_points` present | Yes | No |

---

## File Layout (Tests & Demo)

```
tests/
  maps/
    <map_name>.json              ← Source map data (GCPs + edges input)
  compiled/
    <map_name>_v2.json           ← V2 compiled data
    <map_name>_v3.json           ← V3 compiled data
    <map_name>.json              ← Spec test copy (usually same as V3)
  cases/
    <map_name>_v2.json           ← V2 transform test cases (100 points)
    <map_name>_v3.json           ← V3 transform test cases (100 points)
```

Generation scripts:
- `scripts/generate-compiled.ts` → regenerates `tests/compiled/`
- `scripts/generate-cases.ts` → regenerates `tests/cases/`

---

## Related Source Files

| File | Role |
|------|------|
| `src/tin.ts` | `getCompiled()` / `setCompiled()` implementation |
| `src/transform-v3.ts` | V3 format restore logic (`restoreV3State()`). By design, "transform from compiled data" belongs in `@maplat/transform`, but was placed here temporarily for V3 development efficiency. This file represents the migration boundary: when V3 development is complete, its contents will move to `@maplat/transform` |
| `@maplat/transform` | `Compiled` type definition |
