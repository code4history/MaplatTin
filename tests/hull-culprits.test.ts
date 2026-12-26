import { describe, expect, it } from "vitest";
import type { Position } from "geojson";
import type { Edge, Tins } from "@maplat/transform";
import { findHullCulprits } from "../src/hull-culprits.ts";

type Id = number | string;

/** 三角形の頂点（添字・紙の面の座標・地理面の座標）から、三角網を作る。 */
const tins = (
  triangles: { ids: [Id, Id, Id]; paper: [Position, Position, Position]; geo: [Position, Position, Position] }[]
): Tins =>
  ({
    type: "FeatureCollection",
    features: triangles.map(({ ids, paper, geo }) => ({
      type: "Feature",
      properties: {
        a: { geom: geo[0], index: ids[0] },
        b: { geom: geo[1], index: ids[1] },
        c: { geom: geo[2], index: ids[2] },
      },
      geometry: { type: "Polygon", coordinates: [[...paper, paper[0]]] },
    })),
  }) as unknown as Tins;

// 紙の面の正方形 0(0,0)・1(10,0)・2(10,10)・3(0,10) を、対角線 0-2 で 2 枚に分ける。
// 地理面では、三角形 (0, 2, 3) だけ 3 点が一直線に並ぶ（面積 0。向きの積が 0 になる）
const paper = { 0: [0, 0], 1: [10, 0], 2: [10, 10], 3: [0, 10] } as Record<number, Position>;
const collapsed = (id3: Id) =>
  tins([
    { ids: [0, 1, 2], paper: [paper[0], paper[1], paper[2]], geo: [[0, 0], [10, 0], [10, 10]] },
    { ids: [0, 2, id3], paper: [paper[0], paper[2], paper[3]], geo: [[0, 0], [10, 10], [5, 5]] },
  ]);

describe("findHullCulprits", () => {
  it("凸包の辺に接する、つぶれた三角形がある辺を返す（添字が数と文字列の混在でも）", () => {
    const culprits = findHullCulprits(collapsed("e3"), [[0, 3]], [0, 1, 2, "e3"]);
    expect(culprits).toEqual([[0, 3]]);
  });

  it("つぶれた三角形に接しない凸包の辺は返さない", () => {
    const hull: Edge[] = [[0, 1], [0, 3]];
    expect(findHullCulprits(collapsed("e3"), hull, [0, 1, 2, "e3"])).toEqual([[0, 3]]);
  });

  it("直接接する辺が無いときは、関わる三角形の頂点を端点にする辺を返す", () => {
    // 地理面で重なる 2 枚（片方は補助頂点 b0 を持つ）。凸包の辺 0-3 の頂点 3 は三角網に無いが、端点 0 は重なる三角形の頂点
    const overlapping = tins([
      { ids: [0, 1, 2], paper: [paper[0], paper[1], paper[2]], geo: [[0, 0], [10, 0], [10, 10]] },
      { ids: [1, 2, "b0"], paper: [paper[1], paper[2], [20, 5]], geo: [[10, 0], [10, 10], [5, 5]] },
    ]);
    expect(findHullCulprits(overlapping, [[0, 3]], [0, 1, 2, "e9"])).toEqual([[0, 3]]);
    // どの端点も、関わる三角形の頂点でない辺は返さない
    expect(findHullCulprits(overlapping, [[3, 4]], [0, 1, 2, "e9", "e8"])).toEqual([]);
  });

  it("向きが全部そろった三角網と、凸包の辺が無い入力は、空を返す", () => {
    const sound = tins([
      { ids: [0, 1, 2], paper: [paper[0], paper[1], paper[2]], geo: [[0, 0], [10, 0], [10, 10]] },
      { ids: [0, 2, 3], paper: [paper[0], paper[2], paper[3]], geo: [[0, 0], [10, 10], [0, 10]] },
    ]);
    expect(findHullCulprits(sound, [[0, 3]], [0, 1, 2, 3])).toEqual([]);
    expect(findHullCulprits(collapsed(3), [], [0, 1, 2, 3])).toEqual([]);
  });

  it("補助頂点を含む三角形が重なるときは、その三角形に接する辺を返す", () => {
    // 地理面で重なる 2 枚（片方は補助頂点 b0 を持つ）。凸包の辺 1-2 は、重なる三角形に接する
    const overlapping = tins([
      { ids: [0, 1, 2], paper: [paper[0], paper[1], paper[2]], geo: [[0, 0], [10, 0], [10, 10]] },
      { ids: [1, 2, "b0"], paper: [paper[1], paper[2], [20, 5]], geo: [[10, 0], [10, 10], [5, 5]] },
    ]);
    expect(findHullCulprits(overlapping, [[1, 2]], [0, 1, 2])).toEqual([[1, 2]]);
  });
});
