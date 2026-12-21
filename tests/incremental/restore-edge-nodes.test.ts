import { describe, expect, it } from "vitest";
import fs from "node:fs";
import type { Position } from "geojson";
import { interpolateEdgeNodesWith, edgeNodeMatchTolerance } from "../../src/edge-nodes.ts";
import { Tin, type CompiledWithSupplement, type Options, type PointSet } from "../../src/index.ts";

// 版をまたぐ復元と方式の保持（6 種）。
//
// fixture（tests/fixtures/edge-nodes-legacy-*.json）は「restoreMesh を含む最初の公開版」の
// npm tarball で作り直す前提の、基準 SHA（旧方式の実装）で作った旧保存物。
// 生成スクリプトは tests/fixtures/gen-legacy-saved.mjs、版と SHA は fixture の generatedWith にある。
// 新版で保存した網を旧版が読むと、該当辺があれば全部組み直しに落ちる（エラーではない）。

const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value));
const read = <T>(name: string): T =>
  JSON.parse(fs.readFileSync(`${__dirname}/../fixtures/${name}`, "utf-8")) as T;

interface SavedFixture {
  note: string;
  generatedWith: { version: string; sha: string; note: string; node: string; platform: string };
  drift?: number;
  prevApproachWidth?: number;
  edgeNodes: { legacy: number; perPoint: number | null; prevApproach?: number };
  options: Options;
  compiled: CompiledWithSupplement;
  incrementalCompiled: CompiledWithSupplement;
  follow?: {
    note: string;
    options: Options;
    compiled: CompiledWithSupplement;
  };
}

const five = read<SavedFixture>("edge-nodes-legacy-5ulp.json");
const split = read<SavedFixture>("edge-nodes-legacy-split.json");

const build = (options: Options): Tin => {
  const tin = new Tin({
    strictMode: "strict",
    vertexMode: "plain",
    ...clone(options),
    incremental: true,
    incrementalBand: true,
  });
  tin.updateTin();
  return tin;
};

/** 網から、方式の違いが観測できる中継点の総数。 */
const generatedNodes = (tin: Tin): number => tin.generatePointsSet().forw.length - tin.points.length;

function countsOf(options: Options): { perPoint: number; legacy: number } {
  let perPoint = 0;
  let legacy = 0;
  const points = options.points!.map(([forw, bakw]): PointSet =>
    options.yaxisMode === "follow" ? [forw, [bakw[0], -bakw[1]]] : [forw, bakw],
  );
  for (const [forwNodes, bakwNodes, [start, end]] of options.edges ?? []) {
    const illst = [points[start][0], ...forwNodes, points[end][0]] as Position[];
    const merc = [points[start][1], ...bakwNodes, points[end][1]] as Position[];
    perPoint += interpolateEdgeNodesWith(illst, merc, "perPoint").length;
    legacy += interpolateEdgeNodesWith(illst, merc, "legacy").length;
  }
  return { perPoint, legacy };
}

/** 帯を更新しなくてよい内側の点を探す（`to` を含めて帯の条件を見る。小さな網のため）。 */
function localEdit(tin: Tin): { ok: true; id: Parameters<Tin["applyEdits"]>[0][number] extends { id: infer I } ? I : never; bakw: [number, number] } | { ok: false } {
  const model = tin.incrementalMesh!;
  const inputs = model.inputs();
  for (let at = 0; at < inputs.points.length; at++) {
    const vertex = model.gcps[at];
    const [forw, bakw] = inputs.points[at];
    const external = tin.yaxisMode === "follow" ? -bakw[1] : bakw[1];
    const to = { forw, bakw: [bakw[0] + 0.5, external + 0.5] as [number, number] };
    if (!model.band()?.keeps(model, [{ vertex, to, gcp: true, counted: true }])) continue;
    return { ok: true, id: inputs.pointIds[at], bakw: to.bakw };
  }
  return { ok: false };
}

describe("旧保存物の fixture の前提", () => {
  it("generatedWith に、作り直す前提の版と SHA が記録されている", () => {
    for (const fixture of [five, split]) {
      expect(fixture.generatedWith.sha).toMatch(/^[0-9a-f]{40}$/);
      expect(fixture.generatedWith.note).toContain("1.2.0");
    }
  });

  it("5 ULP: 比の差が旧幅より大きく、幅を区間数に比例させる案（#125）の幅より小さい（旧方式 3 個・その案では 2 個）", () => {
    expect(five.edgeNodes.legacy).toBe(3);
    expect(five.edgeNodes.prevApproach).toBe(2);
    const paper = five.options.points!.slice(-2).map((p) => p[0]);
    const geo = five.options.points!.slice(-2).map((p) => p[1]);
    const illst = [paper[0], ...five.options.edges![0][0], paper[1]] as Position[];
    const merc = [geo[0], ...five.options.edges![0][1], geo[1]] as Position[];
    const oldWidth = edgeNodeMatchTolerance(illst, merc);
    expect(five.drift).toBeGreaterThan(oldWidth);
    expect(five.drift).toBeLessThan(five.prevApproachWidth!);
  });

  it("分離例: 新方式と旧方式で中継点の数が違う（復元は旧方式でしか一致しない）", () => {
    const { perPoint, legacy } = countsOf(split.options);
    expect(legacy).toBe(split.edgeNodes.legacy);
    expect(perPoint).not.toBe(legacy);
    expect(perPoint).toBeLessThan(legacy);
  });
});

describe("5 ULP の旧保存物", () => {
  it("印なしの旧 compiled が restoreMesh で戻り、getCompiled が 1 ビットも変わらない", () => {
    const tin = new Tin({ incremental: true, incrementalBand: true });
    expect(tin.restoreMesh(clone(five.compiled), { points: five.options.points, edges: five.options.edges })).toEqual({ ok: true });
    expect(tin.strict_status).toBe("strict");
    expect(tin.meshOrigin).toBeUndefined();
    expect(JSON.stringify(tin.getCompiled())).toBe(JSON.stringify(five.compiled));
    // 所有辺と区間: 中継点が必須エッジに 1 つずつ属し、区間が両面でつながる
    const model = tin.incrementalMesh!;
    const nodeTotal = model.edges.reduce((sum, edge) => sum + edge.nodes.length, 0);
    expect(nodeTotal + model.supplements.length).toBe((five.compiled.edgeNodes ?? []).length);
    for (const edge of model.edges) {
      const chain = [edge.start, ...edge.nodes, edge.end];
      for (let i = 0; i + 1 < chain.length; i++) {
        expect(model.mesh.hasEdge(chain[i], chain[i + 1])).toBe(true);
      }
    }
    // 再復元
    const again = new Tin({ incremental: true, incrementalBand: true });
    expect(again.restoreMesh(clone(tin.getCompiled()) as CompiledWithSupplement)).toEqual({ ok: true });
  });

  it("特例の保存（meshOrigin つき）も戻り、印が付く", () => {
    const tin = new Tin({ incremental: true, incrementalBand: true });
    // 特例の保存は局所編集後の状態なので、入力照合は付けない（呼び出し側の入力は編集後のもの）
    expect(tin.restoreMesh(clone(five.incrementalCompiled))).toEqual({ ok: true });
    expect(tin.meshOrigin).toBe("incremental");
    // 再保存した JSON
    expect(JSON.stringify(tin.getCompiled())).toBe(JSON.stringify(five.incrementalCompiled));
  });

  it("局所編集が続けられ、再保存→再復元も通る", () => {
    const tin = new Tin({ incremental: true, incrementalBand: true });
    expect(tin.restoreMesh(clone(five.incrementalCompiled))).toEqual({ ok: true });
    const edit = localEdit(tin);
    expect(edit.ok).toBe(true);
    if (!edit.ok) return;
    const applied = tin.applyEdits([{ type: "movePoint", id: edit.id, bakw: edit.bakw }]);
    expect(applied.mode).toBe("local");
    tin.refreshBand();
    const evidence = tin.collectIncrementalEvidence();
    expect(evidence.eligible).toBe(true);
    const saved = evidence.compiled!;
    const again = new Tin({ incremental: true, incrementalBand: true });
    expect(again.restoreMesh(clone(saved))).toEqual({ ok: true });
    expect(again.strict_status).toBe("strict");
    // 2 周目
    const edit2 = localEdit(again);
    expect(edit2.ok).toBe(true);
    if (!edit2.ok) return;
    const applied2 = again.applyEdits([{ type: "movePoint", id: edit2.id, bakw: edit2.bakw }]);
    expect(applied2.mode).toBe("local");
  });
});

describe("方式の保持", () => {
  it("1. 辺ごとの方式混在の改変は edgeNodes で拒む", () => {
    // 2 本の辺（どちらも旧 16 個・新 15 個）の網を新方式で組み、片方だけ旧方式の中継点に
    // 差し替えた保存物は、どちらの方式の再生成とも一致しない
    const zigzag = (x0: number): Position[] => {
      const nodes: Position[] = [];
      const d = (11 * 2 ** -28) / 32;
      for (let k = 0; k <= 16; k++) {
        const x = x0 + 48 * k;
        const sign = k < 8 ? 1 : k > 8 ? -1 : 0;
        nodes.push([x, (k % 2 ? 1088 : 1024) + sign * (k % 2 ? -d : d)]);
      }
      return nodes;
    };
    const geo = ([x, y]: Position): Position => [2 ** 24 + x, -(2 ** 24) - y];
    const A = zigzag(1024);
    const B = zigzag(2100);
    const frame: Position[] = [
      [100, 150], [3900, 200], [250, 3800], [3700, 3950], [2000, 100],
      [1400, 2600], [3000, 2000], [600, 1900], [1800, 1800], [1750, 1750],
    ];
    const options: Options = {
      wh: [4096, 4096],
      strictMode: "strict",
      vertexMode: "plain",
      points: [
        [A[0], geo(A[0])], [A[16], geo(A[16])],
        [B[0], geo(B[0])], [B[16], geo(B[16])],
        ...frame.map((p) => [p, geo(p)] as PointSet),
      ],
      edges: [
        [A.slice(1, -1), A.slice(1, -1).map(geo), [0, 1]],
        [B.slice(1, -1), B.slice(1, -1).map(geo), [2, 3]],
      ],
    };
    const source = build(options);
    expect(source.strict_status).toBe("strict");
    const compiled = source.getCompiled() as CompiledWithSupplement;
    const { perPoint, legacy } = countsOf(options);
    expect([perPoint, legacy]).toEqual([30, 32]);
    // 全辺が同じ方式の保存物は戻る
    const clean = new Tin({ incremental: true, incrementalBand: true });
    expect(clean.restoreMesh(clone(compiled), { points: options.points, edges: options.edges })).toEqual({ ok: true });
    // 辺ごとに方式を混ぜた中継点列（1 本目は旧方式 16 個・2 本目は新方式 15 個）は断る
    const legacyA = interpolateEdgeNodesWith(
      [options.points![0][0], ...options.edges![0][0], options.points![1][0]],
      [options.points![0][1], ...options.edges![0][1], options.points![1][1]],
      "legacy",
    );
    const perPointB = interpolateEdgeNodesWith(
      [options.points![2][0], ...options.edges![1][0], options.points![3][0]],
      [options.points![2][1], ...options.edges![1][1], options.points![3][1]],
      "perPoint",
    );
    expect([legacyA.length, perPointB.length]).toEqual([16, 15]);
    const mixed = clone(compiled);
    mixed.edgeNodes = [...legacyA, ...perPointB].map(([forw, bakw]) => [forw, bakw]) as CompiledWithSupplement["edgeNodes"];
    const tampered = new Tin({ incremental: true, incrementalBand: true });
    expect(tampered.restoreMesh(mixed, { points: options.points, edges: options.edges })).toEqual({ ok: false, reason: "edgeNodes" });
    expect(tampered.incrementalMesh).toBeUndefined();
    // 逆の混ぜ方（1 本目は新方式・2 本目は旧方式）も断る
    const perPointA = interpolateEdgeNodesWith(
      [options.points![0][0], ...options.edges![0][0], options.points![1][0]],
      [options.points![0][1], ...options.edges![0][1], options.points![1][1]],
      "perPoint",
    );
    const legacyB = interpolateEdgeNodesWith(
      [options.points![2][0], ...options.edges![1][0], options.points![3][0]],
      [options.points![2][1], ...options.edges![1][1], options.points![3][1]],
      "legacy",
    );
    const mixed2 = clone(compiled);
    mixed2.edgeNodes = [...perPointA, ...legacyB].map(([forw, bakw]) => [forw, bakw]) as CompiledWithSupplement["edgeNodes"];
    const tampered2 = new Tin({ incremental: true, incrementalBand: true });
    expect(tampered2.restoreMesh(mixed2, { points: options.points, edges: options.edges })).toEqual({ ok: false, reason: "edgeNodes" });
    // 新方式の中継点の座標を 1 ULP だけ書き換えた保存物も、どちらの方式とも一致しない
    const nudged = clone(compiled);
    const x = nudged.edgeNodes![3][1][0];
    nudged.edgeNodes![3][1][0] = x + 2 ** -28;
    expect(nudged.edgeNodes![3][1][0]).not.toBe(x);
    const tampered3 = new Tin({ incremental: true, incrementalBand: true });
    expect(tampered3.restoreMesh(nudged, { points: options.points, edges: options.edges })).toEqual({ ok: false, reason: "edgeNodes" });
    // 中継点の並びを入れ替えた保存物も断る（1 本目の辺の 3 番目と 4 番目）
    const swapped = clone(compiled);
    [swapped.edgeNodes![2], swapped.edgeNodes![3]] = [swapped.edgeNodes![3], swapped.edgeNodes![2]];
    const tampered4 = new Tin({ incremental: true, incrementalBand: true });
    expect(tampered4.restoreMesh(swapped, { points: options.points, edges: options.edges })).toEqual({ ok: false, reason: "edgeNodes" });
  });

  it("2. 旧方式一致網の編集後 2 周保存復元", () => {
    const { perPoint } = countsOf(split.options);
    let saved: CompiledWithSupplement = split.incrementalCompiled;
    for (let round = 0; round < 2; round++) {
      const tin = new Tin({ incremental: true, incrementalBand: true });
      // 特例の保存は局所編集後の状態なので、入力照合は付けない
      expect(tin.restoreMesh(clone(saved))).toEqual({ ok: true });
      // 復元直後は旧方式の並びのまま（新方式では 1 個少ない）
      expect(generatedNodes(tin)).toBe(split.edgeNodes.legacy);
      expect(generatedNodes(tin)).not.toBe(perPoint);
      const edit = localEdit(tin);
      expect(edit.ok).toBe(true);
      if (!edit.ok) return;
      const applied = tin.applyEdits([{ type: "movePoint", id: edit.id, bakw: edit.bakw }]);
      expect(applied.mode).toBe("local");
      // 編集後も旧方式のまま（未編集辺と編集辺を同じ方式で保つ）
      expect(generatedNodes(tin)).toBe(split.edgeNodes.legacy);
      tin.refreshBand();
      const evidence = tin.collectIncrementalEvidence();
      expect(evidence.eligible).toBe(true);
      saved = evidence.compiled!;
      expect((saved.edgeNodes ?? []).length).toBe(split.edgeNodes.legacy);
    }
  });

  it("3. 全体再構築・設定変更後は新方式", () => {
    const tin = new Tin({ ...clone(split.options), incremental: true, incrementalBand: true });
    tin.updateTin();
    const compiled = clone(split.incrementalCompiled);
    expect(tin.restoreMesh(compiled)).toEqual({ ok: true });
    expect(generatedNodes(tin)).toBe(split.edgeNodes.legacy);
    // 全体再構築（updateTin）で新方式に戻る
    tin.updateTin();
    const { perPoint } = countsOf(split.options);
    expect(generatedNodes(tin)).toBe(perPoint);
    // 設定の変更（vertexMode）でも新方式
    expect(tin.restoreMesh(clone(split.incrementalCompiled))).toEqual({ ok: true });
    expect(generatedNodes(tin)).toBe(split.edgeNodes.legacy);
    tin.setVertexMode("plain");
    tin.updateTin();
    expect(generatedNodes(tin)).toBe(perPoint);
  });

  it("4. 同じ Tin に旧→新 restore しても方式を持ち越さない", () => {
    // 新方式の保存物（15 個）を同じ入力から作る
    const source = build(split.options);
    const { perPoint } = countsOf(split.options);
    expect(source.getCompiled().edgeNodes?.length).toBe(perPoint);
    const perPointCompiled = clone(source.getCompiled()) as CompiledWithSupplement;

    const tin = new Tin({ incremental: true, incrementalBand: true });
    // 旧方式の保存物（16 個）で復元 → 旧方式
    expect(tin.restoreMesh(clone(split.incrementalCompiled))).toEqual({ ok: true });
    expect(generatedNodes(tin)).toBe(split.edgeNodes.legacy);
    // 同じ Tin に新方式の保存物を復元 → 新方式に切り替わる
    expect(tin.restoreMesh(perPointCompiled)).toEqual({ ok: true });
    expect(generatedNodes(tin)).toBe(perPoint);
  });

  it("5. 新旧一致の保存物の復元後に差の出る辺を作って保存復元", () => {
    // 折れ点 2 個の辺（新旧どちらでも同じ中継点 2 個）を持つ網を保存し、復元する（両方式が一致するので
    // 新方式の網になる）。その辺の折れ点を、方式の差が出るジグザグ（旧 16 個・新 15 個）へ局所で
    // 差し替え、保存→復元する。網が大きいので、差し替えは局所で済む
    const zigzag = split.options.edges![0][0] as Position[];
    const start = split.options.points![0][0] as Position;
    const end = split.options.points![1][0] as Position;
    const geo = ([x, y]: Position): Position => [2 ** 24 + x, -(2 ** 24) - y];
    const grid: Position[] = [];
    for (let gx = 0; gx <= 8; gx++) {
      for (let gy = 0; gy <= 8; gy++) {
        const x = 100 + gx * 480 + ((gx * 7 + gy * 13) % 11) * 5;
        const y = 120 + gy * 470 + ((gx * 5 + gy * 3) % 7) * 6;
        // 辺のまわりは空けておく
        if (x > 900 && x < 1920 && y > 900 && y < 1220) continue;
        grid.push([x, y]);
      }
    }
    const plain: Position[] = [[1280, 1056], [1536, 1056]];
    const options: Options = {
      wh: [4096, 4096],
      strictMode: "strict",
      vertexMode: "plain",
      points: [[start, geo(start)], [end, geo(end)], ...grid.map((p) => [p, geo(p)] as PointSet)],
      edges: [[plain, plain.map(geo), [0, 1]]],
    };
    expect(countsOf(options)).toEqual({ perPoint: 2, legacy: 2 });
    const source = build(options);
    expect(source.strict_status).toBe("strict");
    const tin = new Tin({ incremental: true, incrementalBand: true });
    expect(tin.restoreMesh(clone(source.getCompiled()) as CompiledWithSupplement, { points: options.points, edges: options.edges })).toEqual({ ok: true });
    expect(tin.incrementalMesh!.edges[0].nodes.length).toBe(2);
    // 方式の差が出る折れ点へ差し替える
    const replaced = tin.applyEdits([
      { type: "replaceEdgeNodes", id: 0, forwNodes: zigzag, bakwNodes: zigzag.map(geo) },
    ]);
    expect(replaced.mode).toBe("local");
    const differing: Options = { ...options, edges: [[zigzag, zigzag.map(geo), [0, 1]]] };
    const { perPoint, legacy } = countsOf(differing);
    expect([perPoint, legacy]).toEqual([15, 16]);
    // 新方式の網なので、局所編集も新方式（15 個）
    expect(tin.incrementalMesh!.edges[0].nodes.length).toBe(perPoint);
    tin.refreshBand();
    const evidence = tin.collectIncrementalEvidence();
    expect(evidence.eligible).toBe(true);
    const saved = evidence.compiled!;
    expect((saved.edgeNodes ?? []).length).toBe(perPoint);
    // 保存→復元で壊れず、新方式のまま
    const again = new Tin({ incremental: true, incrementalBand: true });
    expect(again.restoreMesh(clone(saved))).toEqual({ ok: true });
    expect(again.strict_status).toBe("strict");
    expect(generatedNodes(again)).toBe(perPoint);
    expect(JSON.stringify(again.getCompiled())).toBe(JSON.stringify(saved));
  });

  it("6. yaxisMode follow の旧保存物も同じ経路で通る", () => {
    const follow = split.follow!;
    const tin = new Tin({ incremental: true, incrementalBand: true });
    expect(tin.restoreMesh(clone(follow.compiled), { points: follow.options.points, edges: follow.options.edges })).toEqual({ ok: true });
    expect(tin.strict_status).toBe("strict");
    expect(tin.yaxisMode).toBe("follow");
    expect(JSON.stringify(tin.getCompiled())).toBe(JSON.stringify(follow.compiled));
    const { perPoint, legacy } = countsOf(follow.options);
    expect(legacy).toBe(split.edgeNodes.legacy);
    expect(generatedNodes(tin)).toBe(legacy);
    expect(generatedNodes(tin)).not.toBe(perPoint);
  });
});
