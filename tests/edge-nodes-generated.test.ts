import { describe, it } from "vitest";
import { generatedCases } from "./edge-nodes-generated-cases.ts";

// Issue #109 の検証パッケージ（2026-11-28 受領）の生成型の試験を、固定シードの回帰試験に
// 取り込む。既定は同梱の実行記録と同じ seed=20261128・count=2000（similarity 群で 11 件の
// 割れが出ていた）。環境変数 EDGE_SEED・EDGE_CASES で振る範囲を変えられる。
const seed = Number(process.env.EDGE_SEED ?? 20261128);
const count = Number(process.env.EDGE_CASES ?? 2000);
if (
  !Number.isSafeInteger(seed) ||
  !Number.isSafeInteger(count) ||
  count < 1 ||
  count > 100000
) {
  throw new Error("EDGE_SEED must be an integer; EDGE_CASES must be in 1..100000");
}

describe("interpolateEdgeNodes: 生成型の試験（Issue #109、固定シード）", () => {
  for (const c of generatedCases(seed, count)) {
    it(c.name, c.run);
  }
});
