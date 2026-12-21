import { describe, expect, it } from "vitest";
import fs from "node:fs";
import { orient2d } from "robust-predicates";
import type { Tri } from "@maplat/transform";
import { Tin, type Options } from "../src/index.ts";
import { isCollapsedTriangle } from "../src/strict-overlap.ts";
import { REAL_DATA_TIMEOUT_MS } from "./timeouts.ts";

// MaplatTin#131: 地理面でつぶれた三角形（3 点が一直線）が残る網を strict と報告していた。
// つぶれた三角形の線の上では、線の両側の三角形が別の紙面の位置へ写すので、逆変換が 1 つに定まらない。
// strict の最終判定は「交差が無い」だけでは足りず、「地理面・紙面でつぶれた三角形が残っていないこと」
// を含む。つぶれの判定は、向きを厳密（robust-predicates）に取り、幅を座標の大きさと広がりに比例させる
// （strict-overlap.ts の重なりの解消と同じ。絶対値の固定の幅は使わない）。
//
// 再現（Issue #131）: tests/compiled/naramachi_yasui_revised_v3.json の points（972 件）・edges・wh・
// strictMode・vertexMode・yaxisMode をそのまま渡し、useV2Algorithm: false で updateTinAsync() する。
// 三角形 e908|e907|953 が、地理面で最長辺 35.7 m に対し高さ 3e-10 m までつぶれる（紙面の面積は 201 px²）。
// 同じ地図の 1002 点の版（tests/maps/naramachi_yasui_bunko_core.json）でも、同じ場所の
// 983|e1054|e1053 が残る。入力は正当（地理面でまっすぐな道が、紙面では曲がっている）。

const read = (path: string) => JSON.parse(fs.readFileSync(`${__dirname}/${path}`, "utf-8"));

function collapsedTriangles(tin: Tin): string[] {
  const out: string[] = [];
  for (const direction of ["forw", "bakw"] as const) {
    for (const tri of (tin.tins?.[direction]?.features ?? []) as Tri[]) {
      const coords = tri.geometry!.coordinates[0] as [number, number][];
      if (!isCollapsedTriangle(coords)) continue;
      const ids = (["a", "b", "c"] as const).map((key) => String(tri.properties![key].index)).join("|");
      out.push(`${direction}:${ids}`);
    }
  }
  return out;
}

describe("MaplatTin#131: つぶれた三角形が残る網を strict と報告しない", () => {
  it(
    "naramachi_yasui_revised_v3（972 点・Issue #131 の再現）: strict なら両面につぶれた三角形が無い",
    async () => {
      const c = read("compiled/naramachi_yasui_revised_v3.json");
      const tin = new Tin({
        points: c.points,
        edges: c.edges,
        wh: c.wh,
        strictMode: c.strictMode,
        vertexMode: c.vertexMode,
        yaxisMode: c.yaxisMode,
        useV2Algorithm: false,
      } as Options);
      await tin.updateTinAsync();
      const collapsed = collapsedTriangles(tin);
      if (tin.strict_status === Tin.STATUS_STRICT) {
        expect(collapsed).toEqual([]);
      } else {
        // つぶれが残るなら strict と報告しない（strict_error か loose）
        expect(tin.strict_status).not.toBe(Tin.STATUS_STRICT);
      }
    },
    REAL_DATA_TIMEOUT_MS * 3,
  );

  it(
    "naramachi_yasui_bunko_core（1002 点）: strict なら両面につぶれた三角形が無い",
    async () => {
      const m = read("maps/naramachi_yasui_bunko_core.json");
      const tin = new Tin({
        wh: [m.width, m.height],
        strictMode: m.strictMode,
        vertexMode: m.vertexMode,
        yaxisMode: m.yaxisMode,
        useV2Algorithm: false,
      } as Options);
      tin.setPoints(m.gcps);
      tin.setEdges(m.edges);
      await tin.updateTinAsync();
      const collapsed = collapsedTriangles(tin);
      if (tin.strict_status === Tin.STATUS_STRICT) {
        expect(collapsed).toEqual([]);
      } else {
        expect(tin.strict_status).not.toBe(Tin.STATUS_STRICT);
      }
    },
    REAL_DATA_TIMEOUT_MS * 3,
  );

  it(
    "同じ入力の incrementalRebuild: false でも、strict なら両面につぶれた三角形が無い",
    async () => {
      const m = read("maps/naramachi_yasui_bunko_core.json");
      const tin = new Tin({
        wh: [m.width, m.height],
        strictMode: m.strictMode,
        vertexMode: m.vertexMode,
        yaxisMode: m.yaxisMode,
        useV2Algorithm: false,
        incrementalRebuild: false,
      } as Options);
      tin.setPoints(m.gcps);
      tin.setEdges(m.edges);
      await tin.updateTinAsync();
      const collapsed = collapsedTriangles(tin);
      if (tin.strict_status === Tin.STATUS_STRICT) {
        expect(collapsed).toEqual([]);
      } else {
        expect(tin.strict_status).not.toBe(Tin.STATUS_STRICT);
      }
    },
    REAL_DATA_TIMEOUT_MS * 3,
  );
});

describe("isCollapsedTriangle: つぶれの判定は座標の大きさに依らない", () => {
  const shift = (triangle: [number, number][], dx: number, dy: number): [number, number][] =>
    triangle.map(([x, y]) => [x + dx, y + dy]) as [number, number][];
  const scale = (triangle: [number, number][], k: number): [number, number][] =>
    triangle.map(([x, y]) => [x * k, y * k]) as [number, number][];

  // 一直線（高さが丸めの幅より十分小さい）の三角形と、はっきり面積を持つ三角形
  const collapsed: [number, number][] = [[0, 0], [1, 0], [2, 1e-15]];
  const fine: [number, number][] = [[0, 0], [1, 0], [0.5, 1e-2]];

  it("一直線に並ぶ三角形はつぶれ、面積のあるものはつぶれていない", () => {
    expect(isCollapsedTriangle(collapsed)).toBe(true);
    expect(isCollapsedTriangle(fine)).toBe(false);
  });

  it("平行移動しても判定は変わらない", () => {
    for (const [dx, dy] of [[1e7, 4e6], [-1e7, -4e6], [1e10, 1e10]] as const) {
      expect(isCollapsedTriangle(shift(collapsed, dx, dy))).toBe(true);
      expect(isCollapsedTriangle(shift(fine, dx, dy))).toBe(false);
    }
  });

  it("何倍にしても判定は変わらない", () => {
    for (const k of [1e-6, 1e6, 1e12] as const) {
      expect(isCollapsedTriangle(scale(collapsed, k))).toBe(true);
      expect(isCollapsedTriangle(scale(fine, k))).toBe(false);
    }
  });

  it("Issue #131 の三角形（高さ 3e-10 m・最長辺 35.7 m）をつぶれと判定する", () => {
    const tri: [number, number][] = [
      [15121449.399074096, 4122531.448782813],
      [15121453.551073525, 4122534.756307781],
      [15121477.35248411, 4122553.716753503],
    ];
    const doubleArea = Math.abs(orient2d(tri[0][0], tri[0][1], tri[1][0], tri[1][1], tri[2][0], tri[2][1]));
    expect(doubleArea).toBeLessThan(1.3e-8);
    expect(isCollapsedTriangle(tri)).toBe(true);
  });
});
