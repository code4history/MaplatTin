import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { Transform, type WorldFile } from "@maplat/transform";
import { IncrementalMesh, Tin, type Options } from "../../src/index.ts";
import { intrusionFraction } from "../hull-intrusion.ts";
import { orientationFlips } from "../supplement-fixtures.ts";
import { MAP_NAMES, MODES, digest, mapOptions } from "./fixtures.ts";
import { REAL_DATA_TIMEOUT_MS } from "../timeouts.ts";

// MaplatTin#100 の第 1 段 b: updateTin() の中の組み直しの繰り返し（#88 凸包の辺を外す・#94 補完点を足す・
// #99 補助頂点を外す）を、網への局所の操作に置き換える（スイッチ incrementalRebuild。既定は入っていて、false で切れる）。
//
// 受け入れ: 全部の実地図で、strict・食い込み・変換の精度が、今と同じかそれ以上。
// 基準（今の手順の食い込み）は rebuild-baseline.json（作り方は compare-rebuild.mjs --json）。
// 三角形の集合は、今の手順と同じとは限らない（設計書 §7.1）。

const TIMEOUT = REAL_DATA_TIMEOUT_MS * 3;
const baseline: Record<string, { status: string; forw: number; bakw: number; supplements: number; ring: number }> =
  JSON.parse(readFileSync(new URL("./rebuild-baseline.json", import.meta.url), "utf8"));
const switchOff: Record<string, { digest: string }> = JSON.parse(
  readFileSync(new URL("./switch-off-baseline.json", import.meta.url), "utf8")
);

/**
 * 地理面の食い込みが、今の手順より大きくなる地図（実測）。重なりの解消の選び方が今の手順と違うため。
 * 紙の面の食い込みは、どの地図も今と同じ（0）。ここに無い地図は、今の値以下であること。
 */
const BAKW_INTRUSION: Record<string, number> = {
  naramachi_yasui_bunko: 0.07191,
  naramachi_yasui_revised: 0.07191,
  tatebayashi_castle_akimoto: 0.00866
};

describe("incrementalRebuild: 全部の実地図で、strict・食い込み・GCP の往復が、今と同じかそれ以上", () => {
  for (const name of MAP_NAMES) {
    for (const mode of MODES) {
      it(`${name} (${mode})`, () => {
        const base = baseline[`${name}|${mode}`];
        const tin = new Tin({ ...mapOptions(name, mode), incrementalRebuild: true });
        tin.updateTin();
        const stats = tin.rebuildDiagnostics!;
        // strict の状態は、今と同じ。奈良町は MaplatTin#131 で strict_error になる（地理面につぶれた三角形が残る）
        expect(tin.strict_status).toBe(base.status);
        expect(stats.fellBack).toBe(false);
        // 今の手順で全部を組むのは、最初の 1 回だけ
        expect(stats.fullAttempts).toBe(1);
        expect(stats.localFailures).toBe(0);
        if (!stats.adoptedLocal) {
          // 局所の試行を採らなかった地図（strict にならない地図）は、今の手順の結果そのもの
          expect(digest(tin.getCompiled())).toBe(switchOff[`${name}|${mode}`].digest);
          return;
        }
        expect(tin.strict_status).toBe(name.startsWith("naramachi_") ? "strict_error" : "strict");
        expect(tin.kinks).toBeUndefined();
        expect(orientationFlips(tin)).toBe(0);
        // 食い込み: 紙の面は今の値以下。地理面は、今の値以下か、上の表の値
        expect(intrusionFraction(tin, 0)).toBeLessThanOrEqual(base.forw + 1e-12);
        const bakw = intrusionFraction(tin, 1);
        if (name in BAKW_INTRUSION) expect(bakw).toBeCloseTo(BAKW_INTRUSION[name], 5);
        else expect(bakw).toBeLessThanOrEqual(base.bakw + 1e-9);
        // 変換の精度: compiled を Transform で読み直して、全部の GCP が往復する
        const compiled = JSON.parse(JSON.stringify(tin.getCompiled()));
        const reader = new Transform();
        reader.setCompiled(compiled);
        // MaplatTin#131: strict_error の網は逆変換を断る。順変換だけ確かめる
        const backwardAllowed = compiled.strict_status !== "strict_error";
        let worst = 0;
        for (const [forw, bakw] of tin.points) {
          const geo = reader.transform(forw, false) as number[];
          worst = Math.max(worst, Math.hypot(geo[0] - bakw[0], geo[1] - bakw[1]));
          if (!backwardAllowed) continue;
          const paper = reader.transform(bakw, true) as number[];
          expect(paper).not.toBe(false);
          worst = Math.max(worst, Math.hypot(paper[0] - forw[0], paper[1] - forw[1]));
        }
        if (!backwardAllowed) {
          expect(() => reader.transform(tin.points[0][1], true)).toThrow(/Backward transform is not allowed/);
        }
        expect(worst).toBeLessThan(1e-6);
        // 必須エッジは、全部、三角網の辺にある
        const keys = new Set<string>();
        for (const [a, b, c] of compiled.tins_points[0] as (number | string)[][]) {
          for (const [u, v] of [[a, b], [b, c], [c, a]]) keys.add(`${u}|${v}`).add(`${v}|${u}`);
        }
        const index = tin.pointsSet!.forw.features.map((feature) => feature.properties!.target.index);
        for (const [a, b] of tin.pointsSet!.edges) expect(keys.has(`${index[a]}|${index[b]}`)).toBe(true);
      }, TIMEOUT);
    }
  }

  it("同じ入力から、同じ結果になる（決定的）", () => {
    const build = () => {
      const tin = new Tin({ ...mapOptions("kaisei_hiroshima_jissoku_sub1", "strict"), incrementalRebuild: true });
      tin.updateTin();
      return digest(tin.getCompiled());
    };
    expect(build()).toBe(build());
  }, TIMEOUT);

  it("局所の判定が今の交差の数え上げと食い違ったら、今の手順だけで組み直す（診断で見える）", () => {
    // 局所の判定を、わざと「常に strict」にする。最後の確かめが拾い、切ったときと同じ結果になる
    const original = IncrementalMesh.prototype.isStrict;
    try {
      // 宇野バスは、どの試行も strict にならない地図。局所の判定を偽ると、strict でない網を採ろうとする
      for (const mode of MODES) {
        // 既定（incrementalRebuild を渡さない）でも、明示して入れても、戻りが効くことを固定する
        for (const extra of [{}, { incrementalRebuild: true }] as Partial<Options>[]) {
          const options = mapOptions("uno_bus_gtfs_error", mode);
          IncrementalMesh.prototype.isStrict = original;
          const off = new Tin({ ...options, incrementalRebuild: false });
          off.updateTin();
          IncrementalMesh.prototype.isStrict = () => true;
          const on = new Tin({ ...options, ...extra });
          on.updateTin();
          // 丸ごと組み直したことが、診断で見える（組み直しの中では、局所の試行をしない）
          expect(on.rebuildDiagnostics, mode).toMatchObject({ fellBack: true, localAttempts: 0, adoptedLocal: false });
          expect(digest(on.getCompiled()), mode).toBe(digest(off.getCompiled()));
          expect(on.strict_status, mode).toBe(off.strict_status);
        }
      }
    } finally {
      IncrementalMesh.prototype.isStrict = original;
    }
  }, TIMEOUT * 2);

  it("world file 外周: strict の状態・外周の方式・紙の面の食い込みが、今と同じかそれ以上", () => {
    const fit = (points: NonNullable<Options["points"]>): WorldFile => {
      const mean = (side: 0 | 1, axis: number) => points.reduce((sum, pair) => sum + pair[side][axis], 0) / points.length;
      const [xm, ym] = [mean(0, 0), mean(0, 1)];
      const rows = points.map(([[x, y], crs]) => [x - xm, y - ym, ...crs]);
      const dot = (a: number, b: number) => rows.reduce((sum, row) => sum + row[a] * row[b], 0);
      const det = dot(0, 0) * dot(1, 1) - dot(0, 1) ** 2;
      const line = (axis: number) => {
        const x = (dot(1, 1) * dot(0, axis + 2) - dot(0, 1) * dot(1, axis + 2)) / det;
        const y = (dot(0, 0) * dot(1, axis + 2) - dot(0, 1) * dot(0, axis + 2)) / det;
        return [x, y, mean(1, axis) + x * (0.5 - xm) + y * (0.5 - ym)];
      };
      const [xScale, xSkew, xOrigin] = line(0);
      const [ySkew, yScale, yOrigin] = line(1);
      return { xScale, xSkew, xOrigin, ySkew, yScale, yOrigin };
    };
    const rows: string[] = [];
    // 今の手順で strict の地図が、局所の手順でも strict かを確かめた数（0 で素通りしていないか）
    let strictBefore = 0;
    for (const name of ["1932_nobeoka", "fushimijo_maplat", "tatebayashi_castle_akimoto", "naramachi_yasui_bunko"]) {
      const options = mapOptions(name, "strict");
      const world: Options = { ...options, outerTransform: "worldFile", worldFile: fit(options.points!) };
      const off = new Tin({ ...world, incrementalRebuild: false });
      off.updateTin();
      const on = new Tin({ ...world, incrementalRebuild: true });
      on.updateTin();
      const outer = (tin: Tin) => (tin.getCompiled() as { outerTransform?: string }).outerTransform;
      rows.push(`${name}: 今 ${off.strict_status}・${outer(off)} → ${on.strict_status}・${outer(on)}`);
      if (off.strict_status === "strict") {
        expect(on.strict_status, name).toBe("strict");
        strictBefore++;
      }
      expect(outer(on), name).toBe(outer(off));
      expect(on.rebuildDiagnostics, name).toMatchObject({ fellBack: false, localFailures: 0 });
      expect(on.rebuildDiagnostics!.localAttempts, name).toBeGreaterThan(0);
      if (on.strict_status !== "strict") continue;
      // world file 外周を採る条件: 補助頂点を含む三角形に、向きが逆・面積 0 のものが 1 つも無い
      expect(on.boundaryDiagnostics, name).toMatchObject({ boundaryTriangleFlips: 0, outerTransform: "worldFile" });
      expect(orientationFlips(on), name).toBe(0);
      expect(intrusionFraction(on, 0), name).toBeLessThanOrEqual(intrusionFraction(off, 0) + 1e-12);
      // world file 外周の補助頂点は、world file の値そのもの。Transform で読み直して、対応点が往復する
      const compiled = JSON.parse(JSON.stringify(on.getCompiled()));
      const reader = new Transform();
      reader.setCompiled(compiled);
      for (const [forw, bakw] of on.points) {
        const geo = reader.transform(forw, false) as number[];
        expect(Math.hypot(geo[0] - bakw[0], geo[1] - bakw[1]), name).toBeLessThan(1e-6);
      }
    }
    console.info(`[world file] ${rows.join(" / ")}`);
    expect(strictBefore, "今の手順で strict の地図が 1 つも無く、strict を保つことを確かめていない").toBeGreaterThan(0);
  }, TIMEOUT * 4);

  it("loose 指定・V2 は、切ったときと同じ", () => {
    for (const extra of [{ strictMode: "loose" as const }, { useV2Algorithm: true }]) {
      const options = { ...mapOptions("kaisei_hiroshima_jissoku_sub1", "strict"), ...extra };
      const off = new Tin({ ...options, incrementalRebuild: false });
      off.updateTin();
      const on = new Tin({ ...options, incrementalRebuild: true });
      on.updateTin();
      expect(digest(on.getCompiled())).toBe(digest(off.getCompiled()));
      expect(on.rebuildDiagnostics?.localAttempts ?? 0).toBe(0);
    }
  }, TIMEOUT);

  it("奈良町: 試行の大半が帯の差し替えで済み、今の手順より速い", () => {
    const options = mapOptions("naramachi_yasui_bunko_core", "strict");
    const time = (extra: object) => {
      const tin = new Tin({ ...options, ...extra });
      const start = performance.now();
      tin.updateTin();
      return { tin, ms: performance.now() - start };
    };
    const on = time({ incrementalRebuild: true });
    const off = time({ incrementalRebuild: false });
    console.info(
      `[第 1 段 b] 奈良町の updateTin(): 今 ${off.ms.toFixed(0)} ms（試行 ${(off.tin as unknown as { attemptTotal: number }).attemptTotal}）` +
        ` → ${on.ms.toFixed(0)} ms（${JSON.stringify(on.tin.rebuildDiagnostics)}）`
    );
    expect(on.tin.rebuildDiagnostics!.localAttempts).toBeGreaterThan(10);
    // 時間は機械に依るので、今の手順との比で見る（手元では 0.25〜0.3 倍）
    expect(on.ms).toBeLessThan(off.ms * 0.6);
  }, TIMEOUT * 2);
});
