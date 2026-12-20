import { describe, it } from "vitest";
import { DEFAULT_CASES, generatedCases } from "./edge-nodes-generated-cases.ts";

// Issue #109 の生成型の試験を、固定シードの回帰試験に取り込む。
// 乱数の消費順は元の seed=20261128・2000 件の並びを保ち、既定では各乱数群の先頭
// DEFAULT_CASES（200）件だけを回す。環境変数:
// - EDGE_SEED: 乱数の種（既定 20261128）
// - EDGE_CASES: 回す件数（既定 200。2000 で元の全件。Issue の失敗 11 件相当はこの全件で再現）
// - EDGE_EXTENDED_CASES=1: 拡張群（直積）の全件（既定は代表）
const seed = Number(process.env.EDGE_SEED ?? 20261128);
const count = Number(process.env.EDGE_CASES ?? DEFAULT_CASES);
if (!Number.isSafeInteger(seed) || !Number.isSafeInteger(count) || count < 1 || count > 100000) {
  throw new Error("EDGE_SEED must be an integer; EDGE_CASES must be in 1..100000");
}

describe("interpolateEdgeNodes: 生成型の試験（Issue #109、固定シード）", () => {
  for (const c of generatedCases(seed, count)) {
    it(c.name, c.run);
  }
});
