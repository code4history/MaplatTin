import { afterAll, describe, expect, it } from "vitest";
import crypto from "node:crypto";
import fs from "node:fs";
import { Tin } from "../src/index.ts";
import {
  edgedInput,
  FAMILIES,
  type Input,
  randomInput,
  realMapInput,
  REAL_MAPS,
  STRICT_MODES,
} from "./update-tin-inputs.ts";

// `updateTin()` の出力が変わらないことを固定する。
//
// fixtures/update-tin-digests.json は、`updateTin()` を速くする変更（#43）の前の実装で作った値で、
// 次の入力を loose・auto・strict で組んだ `getCompiled()` の JSON の SHA-256 と、組み終わったときの
// `strict_status`（例外になった入力は "exception"）を持つ。
// ただし `vertices_points` と `vertices_params` の 2 項目は、JSON から外して SHA-256 を取り、値そのものを
// fixture に持って、相対 1e-12 の許容で比べる。補助頂点の位置は `Math.sin`・`Math.cos`・`Math.atan2` で
// 求めるので、CPU の種類（期待値を作った arm64 と、GitHub の x86）で末尾の 1 ビット（相対 4e-15 ほど）
// 違うことがある。そのほかの項目（三角網・strict_status・edgeNodes・重心）は、どちらでも同じ。
// fixture が大きくなるので、値を持つのは、実地図と乱数の合成だけ（族と 5,000 点の合成は、2 項目を外した
// SHA-256 だけを比べる）。
// - 同梱の実地図 11 枚
// - 乱数の合成（500・2,000 点。乱れて strict にならない 2,000 点と、必須エッジつきの 2,000 点を含む）
// - 入力の族（update-tin-inputs.ts の FAMILIES）から選んだ種（strict・loose・strict_error・例外の全部が出る）
// 速さだけを変える変更では、出力は 1 ビットも変わらない。
//
// 時間が掛かるので、5,000 点の合成（random・edged）は UPDATE_TIN_DIGESTS_LARGE=1 を付けたときだけ流す
// （付けなくても、期待値は fixture に入っている）。
//
// 意図して出力を変えるときは、変更の前の実装に戻した状態で、
//   UPDATE_TIN_DIGESTS=1 UPDATE_TIN_DIGESTS_LARGE=1 node_modules/.bin/vitest run tests/update-tin-digests.test.ts
// を実行し、fixture を作り直す。-t で絞ると、その分だけ書き換わる。

type Entry = {
  /** `vertices_points`・`vertices_params` を除いた `getCompiled()` の JSON の SHA-256 */
  compiled: string;
  status: string;
  /** `vertices_points`・`vertices_params`（実地図と乱数の合成だけ。例外になった入力は無い） */
  vertices?: unknown;
};

/** 相対の許容（CPU の種類による `Math.sin` などの末尾の差より、十分に大きく、実装の変更で出る差より小さい）。 */
const VERTICES_TOLERANCE = 1e-12;

const FIXTURE = `${__dirname}/fixtures/update-tin-digests.json`;
const UPDATE = process.env.UPDATE_TIN_DIGESTS === "1";
const LARGE = process.env.UPDATE_TIN_DIGESTS_LARGE === "1";

const sha256 = (text: string) => crypto.createHash("sha256").update(text).digest("hex");

function build(input: Input, strictMode: (typeof STRICT_MODES)[number], withVertices: boolean): Entry {
  const tin = new Tin({ ...input, strictMode });
  try {
    tin.updateTin();
  } catch (e) {
    return { compiled: sha256(`exception:${String(e)}`), status: "exception" };
  }
  const { vertices_points, vertices_params, ...rest } = tin.getCompiled() as unknown as Record<string, unknown>;
  return {
    compiled: sha256(JSON.stringify(rest)),
    status: String(tin.strict_status),
    // JSON を通して、undefined の項目を落とす（fixture と同じ形にする）
    ...(withVertices ? { vertices: JSON.parse(JSON.stringify({ vertices_points, vertices_params })) } : {}),
  };
}

/** 数は相対 VERTICES_TOLERANCE の許容で、それ以外（配列の長さ・文字列・null など）は一致で比べる。 */
function expectClose(actual: unknown, expected: unknown, path: string) {
  if (typeof expected === "number" && typeof actual === "number") {
    const limit = VERTICES_TOLERANCE * Math.max(Math.abs(actual), Math.abs(expected));
    expect(Math.abs(actual - expected), `${path}: ${actual} と ${expected}`).toBeLessThanOrEqual(limit);
  } else if (Array.isArray(expected)) {
    expect(Array.isArray(actual), path).toBe(true);
    expect((actual as unknown[]).length, `${path} の長さ`).toBe(expected.length);
    expected.forEach((item, i) => expectClose((actual as unknown[])[i], item, `${path}[${i}]`));
  } else if (expected && typeof expected === "object") {
    expect(actual && typeof actual === "object", path).toBeTruthy();
    expect(Object.keys(actual as object).sort(), `${path} の項目`).toEqual(Object.keys(expected).sort());
    for (const [key, item] of Object.entries(expected)) expectClose((actual as Record<string, unknown>)[key], item, `${path}.${key}`);
  } else {
    expect(actual, path).toEqual(expected);
  }
}

/** 族ごとに回す種。種ごとに 3 つの mode で組む。 */
const SEEDS: Record<string, number[]> = {
  subset: [0, 60, 90, 120, 300, 570],
  scatter: [0, 60, 90, 330, 540],
  grid: [0, 90, 120, 300],
  edged: [30, 90, 150],
  // 50・100 は、組む途中で例外になる入力
  jitter: [50, 100, 150],
};

type Job = { name: string; make: () => Input; mode: (typeof STRICT_MODES)[number]; vertices: boolean };

function jobsOf(label: string, make: () => Input, vertices = false): Job[] {
  return STRICT_MODES.map((mode) => ({ name: `${label}/${mode}`, make, mode, vertices }));
}

const realJobs = REAL_MAPS.flatMap((name) => jobsOf(`real:${name}`, () => realMapInput(name), true));
const syntheticJobs = [
  ...jobsOf("random:500:0.02", () => randomInput(1, 500, 0.02), true),
  ...jobsOf("random:2000:0.02", () => randomInput(1, 2000, 0.02), true),
  ...jobsOf("random:2000:0.1", () => randomInput(1, 2000, 0.1), true),
  ...jobsOf("edged:2000:0.02", () => edgedInput(1, 2000, 0.02), true),
];
const largeJobs = [
  ...jobsOf("random:5000:0.02", () => randomInput(1, 5000, 0.02)),
  ...jobsOf("edged:5000:0.02", () => edgedInput(1, 5000, 0.02)),
];
const familyJobs = Object.entries(SEEDS).flatMap(([family, list]) =>
  list.flatMap((seed) => jobsOf(`${family}:${seed}`, () => FAMILIES[family](seed))),
);
const readFixture = (): Record<string, Entry> =>
  fs.existsSync(FIXTURE) ? JSON.parse(fs.readFileSync(FIXTURE, "utf-8")) : {};
const stored = readFixture();
const fresh: Record<string, Entry> = {};

function check(name: string, actual: Entry, withVertices: boolean) {
  if (UPDATE) {
    fresh[name] = actual;
    return;
  }
  const expected = stored[name];
  expect(expected, `${name} が fixture に無い`).toBeDefined();
  expect({ compiled: actual.compiled, status: actual.status }).toEqual({ compiled: expected.compiled, status: expected.status });
  if (withVertices && actual.status !== "exception") {
    expect(expected.vertices, `${name} の vertices が fixture に無い`).toBeDefined();
    expectClose(actual.vertices, expected.vertices, `${name} の vertices`);
  }
}

afterAll(() => {
  if (!UPDATE || Object.keys(fresh).length === 0) return;
  const merged = { ...readFixture(), ...fresh };
  const sorted: Record<string, Entry> = Object.fromEntries(Object.keys(merged).sort().map((key) => [key, merged[key]]));
  // 入力ごとに 1 行（vertices の数を 1 つずつ改行すると、大きくなる）
  const lines = Object.keys(sorted).map((key) => ` ${JSON.stringify(key)}: ${JSON.stringify(sorted[key])}`);
  fs.writeFileSync(FIXTURE, `{\n${lines.join(",\n")}\n}\n`);
});

describe("updateTin() の出力が変わらない（#43）", { timeout: 300000 }, () => {
  describe("同梱の実地図 11 枚", () => {
    it.each(realJobs.map((j) => [j.name, j] as const))("%s", (_name, job) => {
      check(job.name, build(job.make(), job.mode, job.vertices), job.vertices);
    });
  });

  describe("乱数の合成", () => {
    it.each(syntheticJobs.map((j) => [j.name, j] as const))("%s", (_name, job) => {
      check(job.name, build(job.make(), job.mode, job.vertices), job.vertices);
    });
  });

  describe("入力の族", () => {
    it.each(familyJobs.map((j) => [j.name, j] as const))("%s", (_name, job) => {
      check(job.name, build(job.make(), job.mode, job.vertices), job.vertices);
    });
  });

  describe.skipIf(!LARGE)("大きい合成（5,000 点）", () => {
    it.each(largeJobs.map((j) => [j.name, j] as const))("%s", (_name, job) => {
      check(job.name, build(job.make(), job.mode, job.vertices), job.vertices);
    });
  });

  it("fixture が、使う入力の全部の期待値を持つ", () => {
    if (UPDATE) return;
    const names = [...realJobs, ...syntheticJobs, ...familyJobs, ...largeJobs].map((j) => j.name);
    expect(Object.keys(stored).sort()).toEqual([...new Set(names)].sort());
  });

  it("strict・loose・strict_error・例外の全部が、期待値に含まれる（比べが空振りしていない）", () => {
    if (UPDATE) return;
    const statuses = new Set(Object.values(stored).map((v) => v.status));
    expect(statuses).toContain("strict");
    expect(statuses).toContain("loose");
    expect(statuses).toContain("strict_error");
    expect(statuses).toContain("exception");
  });
});
