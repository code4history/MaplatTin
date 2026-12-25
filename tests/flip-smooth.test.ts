/**
 * 辺の反転の探索（#101）が strict に届いた後に続ける、細い三角形を減らす反転（`smoothThinTriangles`）。
 *
 * 入力は、V3 は flip-search.test.ts の部分集合（seed 408・473・508・26）と必須エッジつきの部分集合（seed 18・31）、
 * V2 は flip-search-v2.test.ts の部分集合（seed 179・217・209・186）。どれも今までの手順では strict にならず、
 * 探索で strict になる。探索だけの結果は、`searchStrictFlips(mesh, collapsed, false)` で取り出して比べる。
 */
import { describe, expect, it } from "vitest";
import type { Edge } from "@maplat/transform";
import { Tin, type Options } from "../src/index.ts";
import { FLIP_SMOOTH_STEPS, searchStrictFlips } from "../src/incremental/flip-search.ts";
import { EDGE_REQUIRED, edgeKey } from "../src/incremental/mesh.ts";
import { buildMeshFromTins } from "../src/incremental/rebuild.ts";
import { isCollapsedTriangle } from "../src/strict-overlap.ts";
import { FAMILIES } from "./update-tin-inputs.ts";
import { orientationFlips } from "./supplement-fixtures.ts";
import { REAL_DATA_TIMEOUT_MS } from "./timeouts.ts";

const CASES = [
  ["V3 subset 408", "subset", 408, false],
  ["V3 subset 473", "subset", 473, false],
  ["V3 subset 508", "subset", 508, false],
  ["V3 subset 26", "subset", 26, false],
  ["V3 edged 18", "edged", 18, false],
  ["V3 edged 31", "edged", 31, false],
  ["V2 subset 179", "subset", 179, true],
  ["V2 subset 217", "subset", 217, true],
  ["V2 subset 209", "subset", 209, true],
  ["V2 subset 186", "subset", 186, true]
] as const;

const optionsOf = (family: string, seed: number, v2: boolean, extra: Partial<Options> = {}): Options => ({
  ...FAMILIES[family](seed),
  strictMode: Tin.MODE_STRICT,
  useV2Algorithm: v2,
  ...extra
});

/** 今までの手順で組んだ網（探索は切る）と、それを探索が読む形にした網。 */
function failedMesh(family: string, seed: number, v2: boolean) {
  const tin = new Tin(optionsOf(family, seed, v2, { strictFlipSearch: false }));
  tin.updateTin();
  const built = buildMeshFromTins(tin.pointsSet!.forw.features, tin.tins!.forw!, tin.pointsSet!.edges as Edge[], tin.points.length, -1)!;
  return { tin, mesh: built.mesh };
}

const tripleKey = (t: readonly number[]) => [...t].sort((a, b) => a - b).join(",");

/** 三角形（片方の面）のいちばん小さい角の sin（テストの側で、別に書いたもの）。 */
function minSine(p: number[], q: number[], r: number[]): number {
  const at = (o: number[], u: number[], w: number[]) => {
    const cross = (u[0] - o[0]) * (w[1] - o[1]) - (u[1] - o[1]) * (w[0] - o[0]);
    return Math.abs(cross) / Math.hypot(u[0] - o[0], u[1] - o[1]) / Math.hypot(w[0] - o[0], w[1] - o[1]);
  };
  return Math.min(at(p, q, r), at(q, r, p), at(r, p, q));
}

describe("細い三角形を減らす段（#101）", { timeout: REAL_DATA_TIMEOUT_MS * 3 }, () => {
  const ONE_DEGREE = Math.sin(Math.PI / 180);
  let thinBefore = 0;
  let thinAfter = 0;

  it.each(CASES)("%s: 探索だけの結果と比べて、strict・外周・必須エッジが同じで、細い三角形が増えない", (_label, family, seed, v2) => {
    const { mesh } = failedMesh(family, seed, v2);
    const original = new Set([...mesh.triangles.values()].map(tripleKey));
    const plain = searchStrictFlips(mesh, isCollapsedTriangle, false)!;
    const smooth = searchStrictFlips(mesh, isCollapsedTriangle)!;
    expect(plain).toBeDefined();
    expect(smooth).toBeDefined();
    // 探索そのものは同じ（細い三角形を減らす段は、そのあとに続く）
    expect(smooth.flips).toBe(plain.flips);
    expect(smooth.round).toBe(plain.round);
    expect(plain.smoothed).toBe(0);
    expect(smooth.smoothed).toBeLessThanOrEqual(FLIP_SMOOTH_STEPS);
    expect(smooth.triangles).toHaveLength(plain.triangles.length);

    const owners = (triangles: readonly (readonly number[])[]) => {
      const map = new Map<number, number>();
      for (const [a, b, c] of triangles) {
        for (const key of [edgeKey(a, b), edgeKey(b, c), edgeKey(c, a)]) map.set(key, (map.get(key) ?? 0) + 1);
      }
      return map;
    };
    const after = owners(smooth.triangles);
    // どの辺も 3 つ以上の三角形に持たれず、外周の辺（1 つだけが持つ辺）は同じ
    expect(Math.max(...after.values())).toBe(2);
    const outer = (map: Map<number, number>) => [...map].filter(([, count]) => count === 1).map(([key]) => key).sort();
    expect(outer(after)).toEqual(outer(owners([...mesh.triangles.values()])));
    // 必須エッジは残る
    for (const [key, flags] of mesh.edgeFlags) if (flags & EDGE_REQUIRED) expect(after.has(key)).toBe(true);
    // 全部の三角形が、両面で同じ向きに並び、つぶれていない
    for (const [a, b, c] of smooth.triangles) {
      expect(mesh.ok(a, b, c)).toBe(true);
      const corners = [a, b, c].map((vertex) => mesh.vertices.get(vertex)!);
      expect(isCollapsedTriangle(corners.map(({ forw }) => [forw[0], forw[1]]))).toBe(false);
      expect(isCollapsedTriangle(corners.map(({ bakw }) => [bakw[0], bakw[1]]))).toBe(false);
    }
    // 探索で入れ替わった三角形のうち、いちばん小さい角が 1 度未満のものの数は、増えない
    const thin = (triangles: readonly (readonly number[])[]) =>
      triangles.filter((t) => {
        if (original.has(tripleKey(t))) return false;
        const [p, q, r] = t.map((vertex) => mesh.vertices.get(vertex)!);
        return Math.min(minSine(p.forw, q.forw, r.forw), minSine(p.bakw, q.bakw, r.bakw)) < ONE_DEGREE;
      }).length;
    const before = thin(plain.triangles);
    const now = thin(smooth.triangles);
    expect(now).toBeLessThanOrEqual(before);
    thinBefore += before;
    thinAfter += now;
  });

  it("細い三角形が、全体として減る（V3 の seed 473・508 は、1 度未満が無くなる）", () => {
    expect(thinBefore).toBeGreaterThan(0);
    expect(thinAfter).toBeLessThan(thinBefore);
    for (const seed of [473, 508]) {
      const { mesh } = failedMesh("subset", seed, false);
      const original = new Set([...mesh.triangles.values()].map(tripleKey));
      const plain = searchStrictFlips(mesh, isCollapsedTriangle, false)!;
      const smooth = searchStrictFlips(mesh, isCollapsedTriangle)!;
      const thin = (triangles: readonly (readonly number[])[]) =>
        triangles.filter((t) => {
          if (original.has(tripleKey(t))) return false;
          const [p, q, r] = t.map((vertex) => mesh.vertices.get(vertex)!);
          return Math.min(minSine(p.forw, q.forw, r.forw), minSine(p.bakw, q.bakw, r.bakw)) < ONE_DEGREE;
        }).length;
      expect(thin(plain.triangles)).toBeGreaterThan(0);
      expect(thin(smooth.triangles)).toBe(0);
    }
  });

  it.each(CASES)("%s: Tin としては strict のまま・往復する・同じ入力から同じ結果になる", (_label, family, seed, v2) => {
    const tin = new Tin(optionsOf(family, seed, v2));
    tin.updateTin();
    expect(tin.strict_status).toBe(Tin.STATUS_STRICT);
    expect(tin.kinks).toBeUndefined();
    expect(tin.collapsedTriangles).toEqual([]);
    expect(orientationFlips(tin)).toBe(0);
    const { flips, round, smoothed } = tin.rebuildDiagnostics!.flipSearch!;
    expect(flips).toBeGreaterThan(0);
    expect(round).toBeGreaterThanOrEqual(0);
    expect(smoothed).toBeLessThanOrEqual(FLIP_SMOOTH_STEPS);
    const again = new Tin(optionsOf(family, seed, v2));
    again.updateTin();
    expect(JSON.stringify(again.getCompiled())).toBe(JSON.stringify(tin.getCompiled()));
  });

  it.each(CASES)("%s: 三角形の並びを入れ替えた網から探しても、同じ三角形の集合になる", (_label, family, seed, v2) => {
    const { tin, mesh } = failedMesh(family, seed, v2);
    const result = searchStrictFlips(mesh, isCollapsedTriangle)!;
    const features = [...tin.tins!.forw!.features];
    // 決まった並べ替え（後ろから前・偶数番と奇数番を入れ替え）
    const shuffled = [...features.filter((_, i) => i % 2 === 1).reverse(), ...features.filter((_, i) => i % 2 === 0)];
    const other = buildMeshFromTins(
      tin.pointsSet!.forw.features,
      { ...tin.tins!.forw!, features: shuffled },
      tin.pointsSet!.edges as Edge[],
      tin.points.length,
      -1
    )!;
    const moved = searchStrictFlips(other.mesh, isCollapsedTriangle)!;
    expect(moved).toBeDefined();
    const keys = (triangles: readonly (readonly number[])[]) => triangles.map(tripleKey).sort();
    expect(keys(moved.triangles)).toEqual(keys(result.triangles));
    expect(moved.smoothed).toBe(result.smoothed);
  });

  it("座標を拡大・平行移動しても、同じ三角形の集合になる（丸めの範囲で）", () => {
    // 2 の冪の拡大は、座標の丸めを変えない。平行移動は丸めが変わりうるが、角の比べには相対 1e-7 の余裕がある
    for (const [family, seed, v2] of [["subset", 473, false], ["subset", 508, false], ["subset", 179, true], ["subset", 186, true]] as const) {
      const options = optionsOf(family, seed, v2);
      const triangles = (tin: Tin) =>
        (tin.getCompiled().tins_points[0] as (number | string)[][]).map((t) => t.map(String).sort().join("_")).sort();
      const base = new Tin(options);
      base.updateTin();
      // V2 は、紙の面の対応点が wh の内側にあることを求めるので、平行移動は V3 だけ
      const moves = v2 ? ([[2, false]] as const) : ([[2, false], [1, true], [2, true]] as const);
      for (const [scale, shift] of moves) {
        const moved = new Tin({
          ...options,
          wh: [options.wh![0] * scale, options.wh![1] * scale],
          points: options.points!.map(([forw, bakw]) => [
            [forw[0] * scale + (shift ? 1024 : 0), forw[1] * scale + (shift ? 2048 : 0)],
            [bakw[0] * scale * 2 + (shift ? 65536 : 0), bakw[1] * scale * 2 - (shift ? 131072 : 0)]
          ])
        });
        moved.updateTin();
        expect(moved.strict_status).toBe(Tin.STATUS_STRICT);
        expect(moved.rebuildDiagnostics!.flipSearch).toEqual(base.rebuildDiagnostics!.flipSearch);
        expect(triangles(moved)).toEqual(triangles(base));
      }
    }
  });
});
