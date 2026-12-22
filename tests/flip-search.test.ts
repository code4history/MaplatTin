/**
 * MaplatTin#101: 全部を組んでも strict にならなかった入力を、辺の反転の探索で strict にする。
 *
 * 入力は、MaplatTin#97 と同じ作り方の、6 地図の対応点の部分集合（seed 0〜899・mulberry32・1 回目の乱数で地図・
 * 2 回目で点数 20〜99・Fisher–Yates・必須エッジなし）。900 通りのうち、今までの手順で strict にならないのは
 * 42 通りで、そのうち 35 通りが探索で strict になる。ここでは、その中から seed を固定して確かめる。
 * 実地図の例は、延岡の副層（tests/tin.test.ts・tests/strict-constraint-edge.test.ts・tests/supplement-pairs.test.ts）と、
 * 館林城下町を局所更新で揺らした入力（tests/incremental/restore.test.ts）にある。
 */
import { describe, expect, it } from "vitest";
import { Transform, type Edge } from "@maplat/transform";
import { Tin, type Options } from "../src/index.ts";
import { FLIP_SEARCH_MAX_BAD, FLIP_SEARCH_STEPS, FLIP_SEARCH_TENURES, searchStrictFlips } from "../src/incremental/flip-search.ts";
import { EDGE_REQUIRED, edgeKey } from "../src/incremental/mesh.ts";
import { buildMeshFromTins } from "../src/incremental/rebuild.ts";
import { isCollapsedTriangle } from "../src/strict-overlap.ts";
import { digest } from "./incremental/fixtures.ts";
import { fixtureOptions } from "./supplement-fixtures.ts";
import { REAL_DATA_TIMEOUT_MS } from "./timeouts.ts";

const MAPS = [
  "1932_nobeoka",
  "fushimijo_maplat",
  "miesan_ginza_map",
  "naramachi_yasui_bunko",
  "tatebayashi_castle_akimoto",
  "tatebayashi_kaei_jokamachi"
];

/** MaplatTin#97 と同じ作り方の、対応点の部分集合。 */
function subset(seed: number): Options {
  let state = seed | 0;
  const random = () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const base = fixtureOptions(MAPS[Math.floor(random() * 6)], Tin.MODE_AUTO);
  const size = 20 + Math.floor(random() * 80);
  const all = [...base.points!];
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }
  return { ...base, points: all.slice(0, size), edges: [] };
}

const build = (options: Options): Tin => {
  const tin = new Tin(options);
  tin.updateTin();
  return tin;
};

/** 三角形の集合（頂点の番号の組。並びの順・頂点の順に依らない形）。 */
const triangleSet = (compiled: ReturnType<Tin["getCompiled"]>): string[] =>
  (compiled.tins_points[0] as (number | string)[][]).map((triangle) => triangle.map(String).sort().join("_")).sort();

/** compiled を Transform で読み直し、全部の対応点が両方向に往復することを確かめる。 */
function expectRoundTrip(tin: Tin): void {
  const reader = new Transform();
  reader.setCompiled(JSON.parse(JSON.stringify(tin.getCompiled())));
  for (const [forw, bakw] of tin.points) {
    const geo = reader.transform(forw as number[], false) as number[];
    const paper = reader.transform(bakw as number[], true) as number[];
    expect(Math.hypot(geo[0] - bakw[0], geo[1] - bakw[1])).toBeLessThan(1e-6);
    expect(Math.hypot(paper[0] - forw[0], paper[1] - forw[1])).toBeLessThan(1e-6);
  }
}

// 今までの手順では strict にならず、探索で strict になる seed（1 回目・2 回目・3 回目のやり直しで届くもの）
const REACHED = [408, 473, 95, 508, 26] as const;
// 探索でも strict にならない seed
const UNREACHED = [13, 877] as const;

describe("辺の反転の探索: 全部を組んでも strict にならなかった入力を strict にする（MaplatTin#101）", { timeout: REAL_DATA_TIMEOUT_MS * 2 }, () => {
  it.each(REACHED)("seed %i: 今までの手順は strict_error（auto は loose）、既定では strict になる", (seed) => {
    const options = subset(seed);
    for (const [mode, before] of [
      [Tin.MODE_STRICT, Tin.STATUS_ERROR],
      [Tin.MODE_AUTO, Tin.STATUS_LOOSE]
    ] as const) {
      const old = build({ ...options, strictMode: mode, strictFlipSearch: false });
      expect(old.strict_status).toBe(before);
      expect(old.rebuildDiagnostics!.flipSearch).toBeUndefined();

      const tin = build({ ...options, strictMode: mode, incremental: true, incrementalBand: true });
      expect(tin.strict_status).toBe(Tin.STATUS_STRICT);
      expect(tin.kinks).toBeUndefined();
      expect(tin.collapsedTriangles).toEqual([]);
      const { flips, round } = tin.rebuildDiagnostics!.flipSearch!;
      expect(flips).toBeGreaterThan(0);
      expect(flips).toBeLessThanOrEqual(FLIP_SEARCH_STEPS);
      expect(round).toBeLessThan(FLIP_SEARCH_TENURES.length);
      const compiled = tin.getCompiled();
      expect(compiled.strict_status).toBe("strict");
      expect(compiled.kinks_points).toBeUndefined();
      // 対応点・補助頂点・重心は、今までの手順の結果のまま（三角形の張り方だけが変わる）
      const oldCompiled = old.getCompiled();
      expect(compiled.points).toEqual(oldCompiled.points);
      expect(compiled.vertices_points).toEqual(oldCompiled.vertices_points);
      expect(compiled.centroid_point).toEqual(oldCompiled.centroid_point);
      expect(compiled.vertices_params).toEqual(oldCompiled.vertices_params);
      expect(compiled.tins_points[0]).toHaveLength((oldCompiled.tins_points[0] as unknown[]).length);
      expectRoundTrip(tin);
      // 別の経路（局所更新の網へ取り込み、網の全部を数え直す）でも、strict の条件を全部満たす
      expect(tin.incrementalFailure).toBeUndefined();
      expect(tin.collectIncrementalEvidence()).toMatchObject({
        eligible: true, failed: [], badTriangles: 0, forwFolds: 0, boundarySimple: true, boundaryOnlyTriangles: 0, sweepKinks: 0
      });
      // 同じ入力からは、同じ結果になる
      expect(digest(build({ ...options, strictMode: mode }).getCompiled())).toBe(digest(build({ ...options, strictMode: mode }).getCompiled()));
    }
  });

  it("strict と auto は、同じ三角形の集合になる（auto が loose へ切り替えた網の、紙の面の三角網から探す）", () => {
    for (const seed of REACHED) {
      const options = subset(seed);
      const strict = build({ ...options, strictMode: Tin.MODE_STRICT });
      const auto = build({ ...options, strictMode: Tin.MODE_AUTO });
      expect(triangleSet(auto.getCompiled())).toEqual(triangleSet(strict.getCompiled()));
      expect(auto.rebuildDiagnostics!.flipSearch).toEqual(strict.rebuildDiagnostics!.flipSearch);
    }
  });

  it.each(UNREACHED)("seed %i: 探索でも届かない入力は、今までの結果のまま（1 ビットも変わらない）", (seed) => {
    const options = subset(seed);
    for (const [mode, status] of [
      [Tin.MODE_STRICT, Tin.STATUS_ERROR],
      [Tin.MODE_AUTO, Tin.STATUS_LOOSE]
    ] as const) {
      const old = build({ ...options, strictMode: mode, strictFlipSearch: false });
      const tin = build({ ...options, strictMode: mode });
      expect(tin.strict_status).toBe(status);
      expect(tin.rebuildDiagnostics!.flipSearch).toBeUndefined();
      expect(JSON.stringify(tin.getCompiled())).toBe(JSON.stringify(old.getCompiled()));
      if (mode === Tin.MODE_STRICT) expect(tin.kinks).toEqual(old.kinks);
    }
  });

  it("今までの手順で strict になる入力には、探索を試さない（出力は 1 ビットも変わらない）", () => {
    let strict = 0;
    for (let seed = 0; seed < 12; seed++) {
      const options = subset(seed);
      for (const mode of [Tin.MODE_STRICT, Tin.MODE_AUTO]) {
        const old = build({ ...options, strictMode: mode, strictFlipSearch: false });
        if (old.strict_status !== Tin.STATUS_STRICT) continue;
        strict++;
        const tin = build({ ...options, strictMode: mode });
        expect(tin.rebuildDiagnostics!.flipSearch).toBeUndefined();
        expect(JSON.stringify(tin.getCompiled())).toBe(JSON.stringify(old.getCompiled()));
      }
    }
    expect(strict).toBeGreaterThan(10);
  });

  it("loose 指定・V2・incrementalRebuild: false では、探索を試さない", () => {
    const options = subset(408);
    for (const extra of [
      { strictMode: Tin.MODE_LOOSE },
      { strictMode: Tin.MODE_STRICT, useV2Algorithm: true },
      { strictMode: Tin.MODE_AUTO, useV2Algorithm: true },
      { strictMode: Tin.MODE_STRICT, incrementalRebuild: false },
      { strictMode: Tin.MODE_AUTO, incrementalRebuild: false }
    ] as Partial<Options>[]) {
      const old = build({ ...options, ...extra, strictFlipSearch: false });
      const tin = build({ ...options, ...extra });
      expect(tin.rebuildDiagnostics?.flipSearch).toBeUndefined();
      expect(JSON.stringify(tin.getCompiled())).toBe(JSON.stringify(old.getCompiled()));
    }
    // 探索の有無で結果が分かれる入力であること（上の比べ方が意味を持つ）
    expect(build({ ...options, strictMode: Tin.MODE_STRICT, incrementalRebuild: false }).strict_status).toBe(Tin.STATUS_ERROR);
  });

  it("座標を拡大・平行移動しても、同じ三角形の集合になる", () => {
    // 2 の冪の拡大は、座標の丸めを変えない。平行移動は丸めが変わりうるが、この seed では向きの符号が変わらない
    for (const seed of [408, 473, 508, 26]) {
      const options = subset(seed);
      const base = build({ ...options, strictMode: Tin.MODE_STRICT });
      const move = (scale: number, shift: boolean): Options => ({
        ...options,
        strictMode: Tin.MODE_STRICT,
        wh: [options.wh![0] * scale, options.wh![1] * scale],
        points: options.points!.map(([forw, bakw]) => [
          [forw[0] * scale + (shift ? 1024 : 0), forw[1] * scale + (shift ? 2048 : 0)],
          [bakw[0] * scale * 2 + (shift ? 65536 : 0), bakw[1] * scale * 2 - (shift ? 131072 : 0)]
        ])
      });
      for (const [scale, shift] of [[2, false], [1, true], [2, true]] as const) {
        const moved = build(move(scale, shift));
        expect(moved.strict_status).toBe(Tin.STATUS_STRICT);
        expect(moved.rebuildDiagnostics!.flipSearch).toEqual(base.rebuildDiagnostics!.flipSearch);
        expect(triangleSet(moved.getCompiled())).toEqual(triangleSet(base.getCompiled()));
      }
    }
  });
});

describe("searchStrictFlips: 網への探索そのもの", { timeout: REAL_DATA_TIMEOUT_MS }, () => {
  /** 今までの手順で組んだ網（探索は切る）を、探索が読む形で取り出す。 */
  const meshOf = (seed: number) => {
    const tin = build({ ...subset(seed), strictMode: Tin.MODE_STRICT, strictFlipSearch: false });
    const built = buildMeshFromTins(tin.pointsSet!.forw.features, tin.tins!.forw!, tin.pointsSet!.edges as Edge[], tin.points.length, -1)!;
    return { tin, mesh: built.mesh };
  };
  const edgesOf = (triangles: Iterable<readonly number[]>) => {
    const owners = new Map<number, number>();
    for (const [a, b, c] of triangles) {
      for (const key of [edgeKey(a, b), edgeKey(b, c), edgeKey(c, a)]) owners.set(key, (owners.get(key) ?? 0) + 1);
    }
    return owners;
  };

  it("届いた網は、三角形の数・外周の辺が同じで、全部の三角形が両面で同じ向きに並ぶ。もとの網は変えない", () => {
    const { tin, mesh } = meshOf(408);
    expect(tin.strict_status).toBe(Tin.STATUS_ERROR);
    const before = JSON.stringify([...mesh.triangles]);
    const found = searchStrictFlips(mesh, isCollapsedTriangle)!;
    expect(found).toBeDefined();
    expect(JSON.stringify([...mesh.triangles])).toBe(before);
    expect(found.triangles).toHaveLength(mesh.triangles.size);
    // 外周の辺（三角形 1 つだけが持つ辺）は同じ。どの辺も、3 つ以上の三角形に持たれない
    const outer = (owners: Map<number, number>) => [...owners].filter(([, count]) => count === 1).map(([key]) => key).sort();
    const after = edgesOf(found.triangles);
    expect(outer(after)).toEqual(outer(edgesOf(mesh.triangles.values())));
    expect(Math.max(...after.values())).toBe(2);
    // 必須エッジは残る
    for (const [key, flags] of mesh.edgeFlags) {
      if (flags & EDGE_REQUIRED) expect(after.has(key)).toBe(true);
    }
    for (const [a, b, c] of found.triangles) {
      expect(mesh.ok(a, b, c)).toBe(true);
      const corners = [a, b, c].map((vertex) => mesh.vertices.get(vertex)!);
      expect(isCollapsedTriangle(corners.map(({ forw }) => [forw[0], forw[1]]))).toBe(false);
      expect(isCollapsedTriangle(corners.map(({ bakw }) => [bakw[0], bakw[1]]))).toBe(false);
    }
  });

  it("合格でない三角形が無い網・多すぎる網は、探さない", () => {
    const strict = build({ ...subset(0), strictMode: Tin.MODE_STRICT });
    expect(strict.strict_status).toBe(Tin.STATUS_STRICT);
    const clean = buildMeshFromTins(strict.pointsSet!.forw.features, strict.tins!.forw!, strict.pointsSet!.edges as Edge[], strict.points.length, -1)!;
    expect(searchStrictFlips(clean.mesh, isCollapsedTriangle)).toBeUndefined();
    // 全部の三角形を「つぶれている」と判定させると、合格でない三角形が上限を超える
    const { mesh } = meshOf(408);
    expect(mesh.triangles.size).toBeGreaterThan(FLIP_SEARCH_MAX_BAD);
    expect(searchStrictFlips(mesh, () => true)).toBeUndefined();
  });
});
