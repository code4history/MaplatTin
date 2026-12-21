import { describe, expect, it } from "vitest";
import type { Position } from "geojson";
import fs from "node:fs";
import { interpolateEdgeNodes } from "../src/edge-nodes.ts";
import { Tin } from "../src/index.ts";

// Issue #109 の縮小した反例。生成型の試験（similarity seed=20261128 case=300）の入力を、
// 対応する内点を同時に削って縮小したもので、紙面は 8000 付近の短いジグザグに折れ点 13 個。
// 生成時に対応していた折れ点どうしの比の差の最大は 4.7473e-12 で、修正前の許容幅
// 4.6868e-12 をわずかに超える。このため修正前は、対応する折れ点 1 つが中継点 2 つに
// 割れて（片側を補間した中継点が両面に 1 つずつ）、中継点 14 個になっていた。
//
// メタデータの tolerance と drift は、縮小時（修正前）に測った値。実装の演算結果をこの
// 小数に固定しない（独立した集計値）。
const fixture = JSON.parse(
  fs.readFileSync(
    `${__dirname}/fixtures/edge-nodes-dense-counterexample.json`,
    "utf-8",
  ),
) as {
  source: string;
  expected: number;
  tolerance: number;
  drift: number;
  a: number[][];
  b: number[][];
};
const illst = fixture.a as Position[];
const merc = fixture.b as Position[];

// 反例の生成時の変換（similarity seed=20261128 case=300 len=0.5 scale=0.25）。
// 外枠の GCP の地理面の位置は、この変換で作って紙面の範囲と整合させる。
const GENERATOR_ANGLE = 0.7972562233218127;
const GENERATOR_SCALE = 0.25;
const generatorSimilarity = (p: Position): Position => {
  const x = p[0] - 8000;
  const y = p[1] - 8000;
  return [
    GENERATOR_SCALE * (Math.cos(GENERATOR_ANGLE) * x - Math.sin(GENERATOR_ANGLE) * y),
    GENERATOR_SCALE * (Math.sin(GENERATOR_ANGLE) * x + Math.cos(GENERATOR_ANGLE) * y),
  ];
};

describe("interpolateEdgeNodes: 折れ点が密な短い必須エッジ（#109 の縮小した反例）", () => {
  it("生成時に対応していた折れ点 13 個が、中継点 2 つに割れない", () => {
    const nodes = interpolateEdgeNodes(illst, merc);
    expect(nodes.length).toBe(fixture.expected);
    nodes.forEach((node, i) => {
      expect(node[0]).toEqual(illst[i + 1]);
      expect(node[1]).toEqual(merc[i + 1]);
    });
  });

  it("向きを反転しても割れない", () => {
    const nodes = interpolateEdgeNodes([...illst].reverse(), [...merc].reverse());
    expect(nodes.length).toBe(fixture.expected);
    nodes.forEach((node, i) => {
      expect(node[0]).toEqual(illst[illst.length - 2 - i]);
      expect(node[1]).toEqual(merc[merc.length - 2 - i]);
    });
  });

  it("両面を入れ替えても割れない", () => {
    const nodes = interpolateEdgeNodes(merc, illst);
    expect(nodes.length).toBe(fixture.expected);
    nodes.forEach((node, i) => {
      expect(node[1]).toEqual(illst[i + 1]);
      expect(node[0]).toEqual(merc[i + 1]);
    });
  });

  it("外枠の GCP つきの updateTin() が通る", () => {
    const outer: Position[] = [
      [1000, 1000],
      [15000, 1100],
      [14800, 15000],
      [1200, 14800],
    ];
    const tin = new Tin({ wh: [16000, 16000], stateFull: false });
    tin.setPoints([
      ...outer.map((p) => [p, generatorSimilarity(p)] as [Position, Position]),
      [illst[0], merc[0]] as [Position, Position],
      [illst[illst.length - 1], merc[merc.length - 1]] as [Position, Position],
    ]);
    tin.setEdges([[illst.slice(1, -1), merc.slice(1, -1), [4, 5]]]);
    const pointsSet = tin.generatePointsSet();
    // 割れていないときは、折れ点 13 個ぶんの中継点だけが作られる
    expect(tin.edgeNodes!.length).toBe(fixture.expected);
    expect(() => tin.updateTin()).not.toThrow();
    // 三角網の検査: 制約辺の欠落・有限でない座標・面積 0 の三角形が無いこと
    for (const side of ["forw", "bakw"] as const) {
      const triangles = tin.tins![side]!.features;
      expect(triangles.length).toBeGreaterThan(0);
      const keys = new Set<string>();
      for (const tri of triangles) {
        const ids = (["a", "b", "c"] as const).map((k) => String(tri.properties![k].index));
        for (const [i, j] of [[0, 1], [1, 2], [2, 0]]) {
          keys.add([ids[i], ids[j]].sort().join("-"));
        }
        const ring = tri.geometry!.coordinates[0];
        expect(ring.flat().every(Number.isFinite)).toBe(true);
        const [p, q, r] = ring;
        // 大きな座標の桁落ちを避けるため、辺の差の外積で面積を見る
        const area = (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
        expect(Number.isFinite(area)).toBe(true);
        expect(Math.abs(area)).toBeGreaterThan(0);
      }
      for (const edge of pointsSet.edges) {
        const ids = edge.map((i) => String(pointsSet[side][i].properties!.target.index));
        expect(keys.has(ids.sort().join("-"))).toBe(true);
      }
    }
  });
});
