import { describe, expect, it } from "vitest";
import fs from "node:fs";
import type { Tri } from "@maplat/transform";
import { Tin, type CollapsedTriangle, type Options } from "../src/index.ts";
import { findCollapsedTriangles } from "../src/collapsed-triangles.ts";
import { isCollapsedTriangle } from "../src/strict-overlap.ts";
import { REAL_DATA_TIMEOUT_MS } from "./timeouts.ts";

// 残ったつぶれた三角形の一覧（`Tin#collapsedTriangles`）。
// 交差が無いのに strict_error になる（MaplatTin#131 の最終判定）とき、交差の一覧 `kinks` は空で、
// 呼び出し側（編集ツール）は理由と場所を知る手段が無かった。判定を呼び出し側で写して持たせないために、
// Tin が一覧を出す。判定は最終判定と同じ関数（isCollapsedTriangle）。

const read = (path: string) => JSON.parse(fs.readFileSync(`${__dirname}/${path}`, "utf-8"));
const V3: Partial<Options> = {
  useV2Algorithm: false,
  yaxisMode: "invert",
  outerTransform: "extrapolate",
  strictMode: "strict",
};
const KEYS = ["a", "b", "c"] as const;
const xy = (position: number[]): [number, number] => [position[0], position[1]];
const nameOf = (vertices: readonly (number | string)[]) => vertices.map(String).sort().join("|");
const names = (list: CollapsedTriangle[]) => list.map(({ vertices }) => nameOf(vertices)).sort();

/**
 * 保存してある compiled（strict 指定・交差 0 件・strict_error）。補助頂点の輪の辺が、地理面でいちばん外の
 * 対応点 2 をちょうど通り、その点と輪の上の補助頂点が一直線に並ぶ（対応点 7 点。MaplatTin#133 の入力を
 * #131 の版で組んだもの）。読み込むだけで、三角形分割はしない。
 */
const savedCompiled = () => read("fixtures/collapsed_ring_side_strict_error.json");

function restore(extra: Partial<Options> = {}): Tin {
  const tin = new Tin({ ...V3, ...extra } as Options);
  tin.setCompiled(savedCompiled());
  return tin;
}

function buildRevised(extra: Partial<Options> = {}): Tin {
  const c = read("compiled/naramachi_yasui_revised_v3.json");
  const tin = new Tin({
    points: c.points,
    edges: c.edges,
    wh: c.wh,
    strictMode: c.strictMode,
    vertexMode: c.vertexMode,
    yaxisMode: c.yaxisMode,
    useV2Algorithm: false,
    ...extra,
  } as Options);
  tin.updateTin();
  return tin;
}

describe("Tin#collapsedTriangles: 残ったつぶれた三角形の一覧", () => {
  it("交差が無い strict_error の網で、つぶれた三角形の頂点・両面の座標・つぶれた面を返す", () => {
    const tin = restore();
    expect(tin.strict_status).toBe(Tin.STATUS_ERROR);
    expect(tin.kinks).toBeUndefined();
    const list = tin.collapsedTriangles;
    // 対応点 2 と、同じ輪の辺の上で隣り合う補助頂点 2 つ（3 組）
    expect(names(list)).toEqual(["2|b22|b23", "2|b23|b24", "2|b24|b25"]);
    const features = tin.tins!.forw!.features as Tri[];
    for (const triangle of list) {
      expect(triangle.planes).toEqual(["bakw"]);
      expect(isCollapsedTriangle(triangle.bakw.map(xy))).toBe(true);
      expect(isCollapsedTriangle(triangle.forw.map(xy))).toBe(false);
      // 座標は、三角網（tins.forw）の同じ三角形の、同じ頂点の座標
      const feature = features.find((tri) =>
        nameOf(KEYS.map((key) => tri.properties![key].index)) === nameOf(triangle.vertices)
      )!;
      KEYS.forEach((key, i) => {
        expect(triangle.vertices[i]).toBe(feature.properties![key].index);
        expect(triangle.forw[i]).toEqual(feature.geometry!.coordinates[0][i]);
        expect(triangle.bakw[i]).toEqual(feature.properties![key].geom);
      });
    }
  });

  it("strict の最終判定と同じ三角形を返す（三角網の全部を、同じ判定で数えたものと一致する）", () => {
    const tin = restore();
    const expected = (tin.tins!.forw!.features as Tri[])
      .filter((tri) =>
        isCollapsedTriangle(tri.geometry!.coordinates[0].slice(0, 3).map(xy)) ||
        isCollapsedTriangle(KEYS.map((key) => xy(tri.properties![key].geom)))
      )
      .map((tri) => nameOf(KEYS.map((key) => tri.properties![key].index)))
      .sort();
    expect(names(tin.collapsedTriangles)).toEqual(expected);
  });

  it("返した座標を書き換えても、三角網は変わらない（写しを返す）", () => {
    const tin = restore();
    const before = JSON.stringify(tin.getCompiled());
    const [triangle] = tin.collapsedTriangles;
    triangle.forw[0][0] += 1;
    triangle.bakw[0][1] += 1;
    triangle.vertices[0] = "x";
    expect(JSON.stringify(tin.getCompiled())).toBe(before);
    expect(tin.collapsedTriangles[0].vertices[0]).not.toBe("x");
  });

  it("三角網がまだ無い Tin・V2 の指定の Tin・loose の網では空", () => {
    expect(new Tin({ ...V3 } as Options).collapsedTriangles).toEqual([]);
    expect(restore({ useV2Algorithm: true }).collapsedTriangles).toEqual([]);
    // loose の網は面ごとに独立に組むので、片方の面のつぶれは逆変換を妨げない
    const loose = new Tin({ ...V3 } as Options);
    loose.setCompiled({ ...savedCompiled(), strict_status: "loose" });
    expect(loose.collapsedTriangles).toEqual([]);
  });

  it("紙の面でつぶれた三角形も返す（つぶれた面を planes で区別する）", () => {
    const triangle = (paper: number[][], geo: number[][], ids: (number | string)[]) =>
      ({
        type: "Feature",
        geometry: { type: "Polygon", coordinates: [[...paper, paper[0]]] },
        properties: Object.fromEntries(KEYS.map((key, i) => [key, { geom: geo[i], index: ids[i] }])),
      }) as unknown as Tri;
    const area = [[0, 0], [10, 0], [5, 8]];
    const flat = [[0, 0], [10, 0], [5, 0]];
    const list = findCollapsedTriangles([
      triangle(area, area, [0, 1, 2]),
      triangle(area, flat, [3, 4, 5]),
      triangle(flat, area, [6, "e0", "b1"]),
      triangle(flat, flat, [7, 8, 9]),
    ]);
    expect(list.map(({ vertices, planes }) => [vertices, planes])).toEqual([
      [[3, 4, 5], ["bakw"]],
      [[6, "e0", "b1"], ["forw"]],
      [[7, 8, 9], ["forw", "bakw"]],
    ]);
  });

  it("組んだ網でも、strict の報告と食い違わない（strict なら空・交差の無い strict_error なら 1 件以上）", () => {
    // 無作為に置いた対応点（紙は 100 四方の整数・地理は相似に誤差を足して整数に丸める）
    let state = 12345;
    const random = () => (state = (state * 1664525 + 1013904223) >>> 0) / 2 ** 32;
    let strict = 0;
    for (let n = 0; n < 30; n++) {
      const count = 6 + Math.floor(random() * 20);
      const used = new Set<string>();
      const points: number[][][] = [];
      while (points.length < count) {
        const p = [Math.floor(random() * 101), Math.floor(random() * 101)];
        if (used.has(p.join(","))) continue;
        used.add(p.join(","));
        const noise = () => Math.round((random() - 0.5) * 20);
        points.push([p, [p[0] + noise(), -p[1] + noise()]]);
      }
      const tin = new Tin({ ...V3, wh: [100, 100] } as Options);
      tin.setPoints(points as never);
      try {
        tin.updateTin();
      } catch {
        continue; // 組めない入力は対象外
      }
      const list = tin.collapsedTriangles;
      if (tin.strict_status === Tin.STATUS_STRICT) {
        expect(list).toEqual([]);
        strict++;
      } else if (tin.strict_status === Tin.STATUS_ERROR && !tin.kinks) {
        expect(list.length).toBeGreaterThan(0);
      }
    }
    expect(strict).toBeGreaterThan(0);
  }, REAL_DATA_TIMEOUT_MS * 3);

  it(
    "奈良町: 補完点を切った指定では e908|e907|953 を返し、読み込み直した Tin・局所更新を当てた後の網でも同じ。既定は空",
    () => {
      const off = buildRevised({ supplementPairs: false, incremental: true });
      expect(off.strict_status).toBe(Tin.STATUS_ERROR);
      expect(off.kinks).toBeUndefined();
      expect(names(off.collapsedTriangles)).toEqual(["953|e907|e908"]);
      expect(off.collapsedTriangles[0].planes).toEqual(["bakw"]);

      // compiled を読み込んだ Tin（三角形分割をしない）でも、同じ一覧
      const restored = new Tin({ useV2Algorithm: false } as Options);
      restored.setCompiled(JSON.parse(JSON.stringify(off.getCompiled())));
      expect(restored.collapsedTriangles).toEqual(off.collapsedTriangles);

      // 対応点を 1 つ少し動かしても、つぶれた三角形は残る（つぶれが残る網への局所の編集は、全部組み直しへ
      // 落ちる。#134）。編集の後の網について返す
      const move = (tin: Tin) => {
        const inputs = tin.incrementalMesh!.inputs();
        const [paper] = inputs.points[0];
        const forw = [paper[0] + 0.5, paper[1]];
        return { forw, patch: tin.applyEdits([{ type: "movePoint", id: inputs.pointIds[0], forw }], tin.revision) };
      };
      move(off);
      expect(off.strict_status).toBe(Tin.STATUS_ERROR);
      expect(names(off.collapsedTriangles)).toEqual(["953|e907|e908"]);
      expect(off.collapsedTriangles).toEqual(findCollapsedTriangles(off.tins!.forw!.features as Tri[]));

      // 既定（補完点あり）は strict で、一覧は空
      const on = buildRevised({ incremental: true });
      expect(on.strict_status).toBe(Tin.STATUS_STRICT);
      expect(on.collapsedTriangles).toEqual([]);
      // 局所更新を当てた後は、当てた後の網について返す（三角網を、網から作り直してから数える）
      const { forw, patch } = move(on);
      expect(patch.mode).toBe("local");
      expect(on.collapsedTriangles).toEqual([]);
      const moved = (on.tins!.forw!.features as Tri[]).some((tri) =>
        tri.geometry!.coordinates[0].some((position) => position[0] === forw[0] && position[1] === forw[1])
      );
      expect(moved).toBe(true);
    },
    REAL_DATA_TIMEOUT_MS * 6,
  );
});
