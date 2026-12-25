/**
 * MaplatTin#101: 辺の反転の探索は、V2（`useV2Algorithm: true`）でも試す。
 *
 * V3 の試験は flip-search.test.ts にある。ここでは、V2 でも次が成り立つことを確かめる。
 * - 今までの手順で strict_error（auto は loose）になった入力が、strict になる。対応点・補助頂点（四隅）・
 *   重心は変わらず、三角形の張り方だけが変わる
 * - 届かない入力・もともと strict になる入力の出力は、1 ビットも変わらない
 * - `strictFlipSearch: false`・`incrementalRebuild: false` では試さない
 *
 * 入力は、flip-search.test.ts と同じ作り方の、6 地図の対応点の部分集合（update-tin-inputs.ts の
 * `FAMILIES.subset`）。V2 は座標系を設定していない地図の作り方で、V3 より strict にならない入力が多い
 * （seed 0〜249 の 250 通りのうち、strict_error になるのは 61 通りで、探索で 47 通りが strict になる）。
 */
import { describe, expect, it } from "vitest";
import { Transform } from "@maplat/transform";
import { Tin, type Options } from "../src/index.ts";
import { FLIP_SEARCH_STEPS, FLIP_SEARCH_TENURES } from "../src/incremental/flip-search.ts";
import { FAMILIES, realMapInput } from "./update-tin-inputs.ts";
import { REAL_DATA_TIMEOUT_MS } from "./timeouts.ts";

const v2 = (seed: number, extra: Partial<Options> = {}): Options => ({
  ...FAMILIES.subset(seed),
  useV2Algorithm: true,
  strictMode: Tin.MODE_STRICT,
  ...extra,
});

const build = (options: Options): Tin => {
  const tin = new Tin(options);
  tin.updateTin();
  return tin;
};

const triangleSet = (compiled: ReturnType<Tin["getCompiled"]>): string[] =>
  (compiled.tins_points[0] as (number | string)[][]).map((triangle) => triangle.map(String).sort().join("_")).sort();

// 今までの手順では strict にならず、探索で strict になる seed（1 回目のやり直しで届くものと、2 回目のもの）
const REACHED = [186, 188, 209, 179, 217] as const;
// 探索でも strict にならない seed
const UNREACHED = [191, 244] as const;

describe("V2: 辺の反転の探索（MaplatTin#101）", { timeout: REAL_DATA_TIMEOUT_MS * 2 }, () => {
  it.each(REACHED)("seed %i: 今までの手順は strict_error（auto は loose）、既定では strict になる", (seed) => {
    for (const [mode, before] of [
      [Tin.MODE_STRICT, Tin.STATUS_ERROR],
      [Tin.MODE_AUTO, Tin.STATUS_LOOSE],
    ] as const) {
      const old = build(v2(seed, { strictMode: mode, strictFlipSearch: false }));
      expect(old.strict_status).toBe(before);
      expect(old.rebuildDiagnostics!.flipSearch).toBeUndefined();

      const tin = build(v2(seed, { strictMode: mode }));
      expect(tin.strict_status).toBe(Tin.STATUS_STRICT);
      expect(tin.kinks).toBeUndefined();
      const { flips, round } = tin.rebuildDiagnostics!.flipSearch!;
      expect(flips).toBeGreaterThan(0);
      expect(flips).toBeLessThanOrEqual(FLIP_SEARCH_STEPS);
      expect(round).toBeLessThan(FLIP_SEARCH_TENURES.length);
      const compiled = tin.getCompiled();
      expect(compiled.strict_status).toBe("strict");
      expect(compiled.kinks_points).toBeUndefined();
      expect(compiled.version).toBe(old.getCompiled().version);
      // 対応点・補助頂点（V2 は四隅）・重心は、今までの手順の結果のまま（三角形の張り方だけが変わる）
      const oldCompiled = old.getCompiled();
      expect(compiled.points).toEqual(oldCompiled.points);
      expect(compiled.vertices_points).toHaveLength(4);
      expect(compiled.vertices_points).toEqual(oldCompiled.vertices_points);
      expect(compiled.centroid_point).toEqual(oldCompiled.centroid_point);
      expect(compiled.vertices_params).toEqual(oldCompiled.vertices_params);
      expect(compiled.tins_points[0]).toHaveLength((oldCompiled.tins_points[0] as unknown[]).length);
      // compiled を読み直して、全部の対応点が両方向に往復する
      const reader = new Transform();
      reader.setCompiled(JSON.parse(JSON.stringify(compiled)));
      for (const [forw, bakw] of tin.points) {
        const geo = reader.transform(forw as number[], false) as number[];
        const paper = reader.transform(bakw as number[], true) as number[];
        expect(Math.hypot(geo[0] - bakw[0], geo[1] - bakw[1])).toBeLessThan(1e-6);
        expect(Math.hypot(paper[0] - forw[0], paper[1] - forw[1])).toBeLessThan(1e-6);
      }
      // 同じ入力からは、同じ結果になる
      expect(JSON.stringify(build(v2(seed, { strictMode: mode })).getCompiled())).toBe(JSON.stringify(compiled));
    }
  });

  it("strict と auto は、同じ三角形の集合になる", () => {
    for (const seed of REACHED) {
      const strict = build(v2(seed, { strictMode: Tin.MODE_STRICT }));
      const auto = build(v2(seed, { strictMode: Tin.MODE_AUTO }));
      expect(triangleSet(auto.getCompiled())).toEqual(triangleSet(strict.getCompiled()));
      expect(auto.rebuildDiagnostics!.flipSearch).toEqual(strict.rebuildDiagnostics!.flipSearch);
    }
  });

  it.each(UNREACHED)("seed %i: 探索でも届かない入力は、今までの結果のまま（1 ビットも変わらない）", (seed) => {
    for (const [mode, status] of [
      [Tin.MODE_STRICT, Tin.STATUS_ERROR],
      [Tin.MODE_AUTO, Tin.STATUS_LOOSE],
    ] as const) {
      const old = build(v2(seed, { strictMode: mode, strictFlipSearch: false }));
      const tin = build(v2(seed, { strictMode: mode }));
      expect(tin.strict_status).toBe(status);
      expect(tin.rebuildDiagnostics!.flipSearch).toBeUndefined();
      expect(JSON.stringify(tin.getCompiled())).toBe(JSON.stringify(old.getCompiled()));
      if (mode === Tin.MODE_STRICT) expect(tin.kinks).toEqual(old.kinks);
    }
  });

  it("strictFlipSearch: false・incrementalRebuild: false・loose 指定では、V2 でも探索を試さない", () => {
    const seed = REACHED[0];
    for (const extra of [
      { strictMode: Tin.MODE_STRICT, strictFlipSearch: false },
      { strictMode: Tin.MODE_AUTO, strictFlipSearch: false },
      { strictMode: Tin.MODE_STRICT, incrementalRebuild: false },
      { strictMode: Tin.MODE_AUTO, incrementalRebuild: false },
      { strictMode: Tin.MODE_LOOSE },
    ] as Partial<Options>[]) {
      const tin = build(v2(seed, extra));
      expect(tin.rebuildDiagnostics?.flipSearch).toBeUndefined();
      expect(tin.strict_status).not.toBe(Tin.STATUS_STRICT);
    }
    // 探索の有無で結果が分かれる入力であること（上の比べ方が意味を持つ）
    expect(build(v2(seed)).strict_status).toBe(Tin.STATUS_STRICT);
  });

  it("もともと strict になる V2 の入力には、探索を試さない（出力は 1 ビットも変わらない）", () => {
    let strict = 0;
    for (let seed = 0; seed < 40; seed++) {
      for (const mode of [Tin.MODE_STRICT, Tin.MODE_AUTO]) {
        const old = build(v2(seed, { strictMode: mode, strictFlipSearch: false }));
        if (old.strict_status !== Tin.STATUS_STRICT) continue;
        strict++;
        const tin = build(v2(seed, { strictMode: mode }));
        expect(tin.rebuildDiagnostics!.flipSearch).toBeUndefined();
        expect(JSON.stringify(tin.getCompiled())).toBe(JSON.stringify(old.getCompiled()));
      }
    }
    expect(strict).toBeGreaterThan(30);
  });

  it("同梱の実地図を V2 で組んだ結果は、探索の有無で変わらない（strict の地図も、届かない地図も）", () => {
    // 2 つ目は、探索を試しても届かない（strict_error・loose のまま）地図
    for (const [name, mode, status] of [
      ["1932_nobeoka", Tin.MODE_STRICT, Tin.STATUS_STRICT],
      ["tatebayashi_castle_akimoto", Tin.MODE_AUTO, Tin.STATUS_STRICT],
      ["tatebayashi_kaei_jokamachi", Tin.MODE_STRICT, Tin.STATUS_STRICT],
      ["naramachi_yasui_revised", Tin.MODE_STRICT, Tin.STATUS_ERROR],
      ["naramachi_yasui_revised", Tin.MODE_AUTO, Tin.STATUS_LOOSE],
      ["uno_bus_gtfs_error", Tin.MODE_AUTO, Tin.STATUS_LOOSE],
    ] as const) {
      const options = { ...realMapInput(name), useV2Algorithm: true, strictMode: mode };
      const old = build({ ...options, strictFlipSearch: false });
      const tin = build(options);
      expect(old.strict_status).toBe(status);
      expect(tin.strict_status).toBe(status);
      expect(JSON.stringify(tin.getCompiled())).toBe(JSON.stringify(old.getCompiled()));
    }
  });
});
