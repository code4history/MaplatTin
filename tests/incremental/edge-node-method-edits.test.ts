import { beforeEach, describe, expect, it, vi } from "vitest";
import fs from "node:fs";
import type { Position } from "geojson";

// 局所編集（必須エッジの折れ点の差し替え）が、網ごとに覚えた突き合わせの方式で中継点を作ること。
// 旧方式でしか一致しなかった網の辺を新方式で作り直すと、未編集の辺と方式が混ざり、次の復元で
// どちらの方式にも一致しなくなる。どの方式で呼んだかを、呼び出しの記録で確かめる。
vi.mock("../../src/edge-nodes.ts", async (importOriginal) => {
  const original = await importOriginal<typeof import("../../src/edge-nodes.ts")>();
  return { ...original, interpolateEdgeNodesWith: vi.fn(original.interpolateEdgeNodesWith) };
});

import { interpolateEdgeNodesWith } from "../../src/edge-nodes.ts";
import { Tin, type CompiledWithSupplement, type Options, type PointSet } from "../../src/index.ts";

const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value));
const split = JSON.parse(
  fs.readFileSync(`${__dirname}/../fixtures/edge-nodes-legacy-split.json`, "utf-8"),
) as { options: Options; incrementalCompiled: CompiledWithSupplement; edgeNodes: { legacy: number } };

const calls = () => vi.mocked(interpolateEdgeNodesWith).mock.calls.map((call) => call[2]);

describe("局所編集の中継点の方式", () => {
  beforeEach(() => {
    vi.mocked(interpolateEdgeNodesWith).mockClear();
  });

  it("旧方式でしか一致しなかった網では、折れ点の差し替えも旧方式で中継点を作る", () => {
    const tin = new Tin({ incremental: true, incrementalBand: true });
    expect(tin.restoreMesh(clone(split.incrementalCompiled))).toEqual({ ok: true });
    // 復元の照合は、新方式（不一致）→ 旧方式（一致）の順に全辺を作り直す
    expect(calls()).toEqual(["perPoint", "legacy"]);
    const model = tin.incrementalMesh!;
    expect(model.edges[0].nodes.length).toBe(split.edgeNodes.legacy);
    vi.mocked(interpolateEdgeNodesWith).mockClear();

    const inputs = model.inputs();
    const result = tin.applyEdits([
      { type: "replaceEdgeNodes", id: inputs.edgeIds[0], forwNodes: inputs.edges[0][0], bakwNodes: inputs.edges[0][1] },
    ]);
    // 局所の差し替え（範囲を変えて何度か試す）は、この網の方式（旧方式）で中継点を作る。
    // この小さな網では差し替えの範囲が大きすぎて全部組み直しに落ち、最後の組み直しだけが新方式になる
    expect(result.mode).toBe("full");
    const modes = calls();
    expect(modes.length).toBeGreaterThanOrEqual(2);
    expect(modes.slice(0, -1).every((mode) => mode === "legacy")).toBe(true);
    expect(modes[modes.length - 1]).toBe("perPoint");
    expect(tin.incrementalMesh).not.toBe(model);
    expect(tin.incrementalMesh!.edges[0].nodes.length).toBe(split.edgeNodes.legacy - 1);
    // 全部組み直した網は、保存→復元で新方式に一致する
    const again = new Tin({ incremental: true, incrementalBand: true });
    vi.mocked(interpolateEdgeNodesWith).mockClear();
    expect(again.restoreMesh(clone(tin.getCompiled()) as CompiledWithSupplement)).toEqual({ ok: true });
    expect(calls()).toEqual(["perPoint"]);
  });

  it("新方式の網では、折れ点の差し替えも新方式で中継点を作る", () => {
    const zigzag = split.options.edges![0][0] as Position[];
    const start = split.options.points![0][0] as Position;
    const end = split.options.points![1][0] as Position;
    const geo = ([x, y]: Position): Position => [2 ** 24 + x, -(2 ** 24) - y];
    const grid: Position[] = [];
    for (let gx = 0; gx <= 8; gx++) {
      for (let gy = 0; gy <= 8; gy++) {
        const x = 100 + gx * 480 + ((gx * 7 + gy * 13) % 11) * 5;
        const y = 120 + gy * 470 + ((gx * 5 + gy * 3) % 7) * 6;
        if (x > 900 && x < 1920 && y > 900 && y < 1220) continue;
        grid.push([x, y]);
      }
    }
    const tin = new Tin({
      wh: [4096, 4096],
      strictMode: "strict",
      vertexMode: "plain",
      incremental: true,
      incrementalBand: true,
      points: [[start, geo(start)], [end, geo(end)], ...grid.map((p) => [p, geo(p)] as PointSet)],
      edges: [[zigzag, zigzag.map(geo), [0, 1]]],
    });
    tin.updateTin();
    expect(calls()).toEqual(["perPoint"]);
    vi.mocked(interpolateEdgeNodesWith).mockClear();
    const result = tin.applyEdits([
      { type: "replaceEdgeNodes", id: 0, forwNodes: zigzag, bakwNodes: zigzag.map(geo) },
    ]);
    expect(result.mode).toBe("local");
    expect(calls()).toEqual(["perPoint"]);
    expect(tin.incrementalMesh!.edges[0].nodes.length).toBe(split.edgeNodes.legacy - 1);
  });
});
