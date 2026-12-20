import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { Tin } from "../src/index.ts";

// 全入力の新旧比較。基準 SHA のソースと修正後のソースで、
// 同じ入力を同じ Node・同じ依存で v2・v3 の両方について組み、次をバイト比較する:
// - `generatePointsSet()` 直後の中継点列（この変更が守る範囲）
// - `updateTin()` 後の `getCompiled()` 全体
// 例外の新発生・ジョブの欠落・値の差は不合格。成功数は固定値にせず、その場で両方を組んで比べる。
//
// 実行方法（基準 SHA のソースを別に置く）:
//   EDGE_NODES_COMPARE_BASE=/path/to/MaplatTin-<sha>/src node_modules/.bin/vitest run tests/edge-nodes-map-comparison.test.ts
// 通常の試験では環境変数が無いため飛ぶ（期待値を書き換えない）。採取と比較は同じ実行の中に行う。

const BASE = process.env.EDGE_NODES_COMPARE_BASE;

const read = (p: string) => JSON.parse(fs.readFileSync(`${__dirname}/${p}`, "utf-8"));

type Job = {
  name: string;
  options: ConstructorParameters<typeof Tin>[0];
  gcps: unknown;
  edges: unknown;
};

function listJobs(): Job[] {
  const jobs: Job[] = [];
  for (const key of [
    "naramachi_yasui_bunko",
    "naramachi_yasui_revised",
    "fushimijo_maplat",
    "uno_bus_gtfs_loose",
    "uno_bus_gtfs_error",
  ]) {
    const m = read(`maps/${key}.json`);
    for (const useV2 of [true, false]) {
      jobs.push({
        name: `maps/${key}/${useV2 ? "v2" : "v3"}`,
        options: {
          wh: [m.width, m.height],
          strictMode: m.strictMode,
          vertexMode: m.vertexMode,
          stateFull: false,
          useV2Algorithm: useV2,
        },
        gcps: m.gcps,
        edges: m.edges,
      });
    }
  }
  for (const file of fs.readdirSync(`${__dirname}/compiled`).sort()) {
    const c = read(`compiled/${file}`);
    if (!c.points) continue;
    for (const useV2 of [true, false]) {
      jobs.push({
        name: `compiled/${file.replace(/\.json$/, "")}/${useV2 ? "v2" : "v3"}`,
        options: {
          bounds: c.bounds,
          wh: c.wh,
          strictMode: c.strictMode,
          vertexMode: c.vertexMode,
          stateFull: false,
          useV2Algorithm: useV2,
        },
        gcps: c.points,
        edges: c.edges,
      });
    }
  }
  return jobs;
}

function build(TinClass: typeof Tin, job: Job): { edgeNodes: string; compiled: string; edgeNodesCount: number } {
  const tin = new TinClass(job.options);
  tin.setPoints(job.gcps as Parameters<Tin["setPoints"]>[0]);
  const edges = job.edges as Parameters<Tin["setEdges"]>[0] | undefined;
  if (edges?.length) tin.setEdges(edges);
  tin.generatePointsSet();
  const edgeNodes = JSON.stringify(tin.edgeNodes ?? []);
  const edgeNodesCount = tin.edgeNodes?.length ?? 0;
  tin.updateTin();
  return {
    edgeNodes,
    edgeNodesCount,
    compiled: JSON.stringify(tin.getCompiled()),
  };
}

describe.skipIf(!BASE)("実地図の全入力: 基準 SHA と出力が 1 ビットも変わらない", () => {
  it("全入力を両方のソースで組んで突合する", async () => {
    const baseModule = await import(pathToFileURL(path.join(BASE!, "index.ts")).href);
    const BaseTin = baseModule.Tin as typeof Tin;
    const jobs = listJobs();
    expect(jobs.length).toBe(48);
    const results: Record<string, { status: string; edgeNodesCount?: number }> = {};
    for (const job of jobs) {
      let current: ReturnType<typeof build> | Error;
      let base: ReturnType<typeof build> | Error;
      try {
        current = build(Tin, job);
      } catch (e) {
        current = e as Error;
      }
      try {
        base = build(BaseTin, job);
      } catch (e) {
        base = e as Error;
      }
      if (current instanceof Error || base instanceof Error) {
        // 例外の新発生は不合格。両方同じ例外なら記録だけする
        if (current instanceof Error !== base instanceof Error) {
          throw new Error(
            `${job.name}: exception mismatch: current=${String(current)} base=${String(base)}`,
          );
        }
        results[job.name] = { status: `both threw: ${String(current).slice(0, 60)}` };
        continue;
      }
      results[job.name] = { status: "ok", edgeNodesCount: current.edgeNodesCount };
      // 中継点列と getCompiled() 全体をバイト比較
      expect({ name: job.name, edgeNodes: current.edgeNodes }).toEqual({
        name: job.name,
        edgeNodes: base.edgeNodes,
      });
      expect({ name: job.name, compiled: current.compiled }).toEqual({
        name: job.name,
        compiled: base.compiled,
      });
    }
    // ジョブの欠落が無いこと（一覧の件数が揃っている）
    expect(Object.keys(results).length).toBe(jobs.length);
    // 全件が両方のソースで組めて比べられたこと（両方とも例外、で素通りした件が無い）と、
    // 中継点のある入力が実際に含まれていること
    const compared = Object.values(results).filter((r) => r.status === "ok");
    expect(compared.length).toBe(jobs.length);
    expect(compared.filter((r) => (r.edgeNodesCount ?? 0) > 0).length).toBeGreaterThan(0);
  }, 600000);
});
