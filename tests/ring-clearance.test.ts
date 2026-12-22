import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import type { Position } from "geojson";
import { Transform, type PointSet, type Tri } from "@maplat/transform";
import { Tin, type Options } from "../src/index.ts";
import { RING_CLEARANCE } from "../src/boundary-vertices.ts";
import { isCollapsedTriangle } from "../src/strict-overlap.ts";
import { intrusionFraction } from "./hull-intrusion.ts";
import { fitWorldFile } from "./incremental/fixtures.ts";

// MaplatTin#133: 補助頂点の輪は、地理面でいちばん外の点をちょうど通るまで広げる。辺の上の補助頂点は、広げた
// 四隅の多角形の辺の上に置くので、その点と、同じ辺の上の補助頂点は一直線に並び、それらを頂点にする三角形は
// 地理面でつぶれる（紙面では面積を持つ）。外周の辺の上なので、補完点（MaplatTin#131 の手当て）では消せず、
// strict_error（auto は loose）になっていた。
//
// 直し: つぶれた三角形が補助頂点を含むときだけ、輪を、点の外側へ余裕（点を通る比の 1/256）を取って広げて、
// 全部を組み直す。strict で、つぶれが無い網になったときだけ採る。ならなければ、余裕を取らない網へ戻す。

/** Issue #133 の再現の入力（対応点 2 を、輪の辺 b23–b24 が地理面でちょうど通る）。 */
const ISSUE_POINTS: PointSet[] = [
  [[0, 0], [4, 1]], [[100, 0], [83, -9]], [[100, 100], [113, -92]], [[0, 100], [-14, -97]],
  [[61, 35], [41, -46]], [[93, 24], [90, -8]], [[13, 93], [15, -100]],
];

const digest = (value: unknown) => createHash("sha256").update(JSON.stringify(value)).digest("hex").slice(0, 16);

function collapsedTriangles(tin: Tin): string[] {
  const out: string[] = [];
  for (const tri of (tin.tins?.forw?.features ?? []) as Tri[]) {
    const { a, b, c } = tri.properties!;
    const ids = [a, b, c].map(({ index }) => String(index)).join("|");
    const paper = tri.geometry!.coordinates[0].slice(0, 3) as [number, number][];
    if (isCollapsedTriangle(paper)) out.push(`paper:${ids}`);
    if (isCollapsedTriangle([a, b, c].map(({ geom }) => [geom[0], geom[1]] as [number, number]))) out.push(`geo:${ids}`);
  }
  return out;
}

type Internals = {
  retryWithRingClearance: () => boolean;
  rebuildAll: (strict?: string) => void;
  hasCollapsedTriangles: (withBoundaryVertex?: boolean) => boolean;
};
const internalsOf = (tin: Tin) => tin as unknown as Internals;

/** `rebuildAll`（全部を組む）が呼ばれた回数を数える。 */
function countRebuilds(tin: Tin): () => number {
  const internals = internalsOf(tin);
  const original = internals.rebuildAll.bind(tin);
  let count = 0;
  internals.rebuildAll = (strict) => {
    count++;
    original(strict);
  };
  return () => count;
}

/** 輪を広げる手当てを切った Tin（余裕を取らない網。直す前の網と同じ）。 */
function withoutClearance(options: Options): Tin {
  const tin = new Tin(options);
  internalsOf(tin).retryWithRingClearance = () => false;
  tin.updateTin();
  return tin;
}

/**
 * 地理面で、重心から点 p への半直線が輪と交わる所までの距離に対する、重心から点までの距離の比
 * （輪の上なら 1、内側なら 1 未満）。
 */
function ringRatio(tin: Tin, p: Position): number {
  const compiled = tin.getCompiled();
  const c = compiled.centroid_point![1];
  const ring = compiled.vertices_points.map(([, bakw]) => bakw);
  const [dx, dy] = [p[0] - c[0], p[1] - c[1]];
  let ratio = 0;
  for (let i = 0; i < ring.length; i++) {
    const s = ring[i];
    const e = ring[(i + 1) % ring.length];
    const [ex, ey] = [e[0] - s[0], e[1] - s[1]];
    const det = ex * dy - ey * dx;
    if (det === 0) continue;
    const t = (ex * (s[1] - c[1]) - ey * (s[0] - c[0])) / det;
    const w = (dx * (s[1] - c[1]) - dy * (s[0] - c[0])) / det;
    if (t > 0 && w >= -1e-12 && w <= 1 + 1e-12) ratio = Math.max(ratio, 1 / t);
  }
  return ratio;
}

describe("MaplatTin#133: 輪の辺が点を通ってつぶれが残るとき、輪を広げて strict のまま通す", () => {
  const base: Options = { wh: [100, 100], points: ISSUE_POINTS };

  it("直す前の網（余裕を取らない輪）: 輪の辺が対応点 2 を通り、補助頂点の帯の三角形が地理面でつぶれる", () => {
    for (const incrementalRebuild of [true, false]) {
      const before = withoutClearance({ ...base, strictMode: Tin.MODE_STRICT, incrementalRebuild });
      expect(before.strict_status).toBe(Tin.STATUS_ERROR);
      expect(before.kinks).toBeUndefined();
      const collapsed = collapsedTriangles(before);
      expect(collapsed).toContain("geo:2|b23|b24");
      // つぶれているのは、対応点 2 と補助頂点の三角形だけ
      expect(collapsed.every((name) => /^geo:2\|b\d+\|b\d+$/.test(name))).toBe(true);
      // 対応点 2 は、輪のちょうど上にある
      expect(ringRatio(before, before.getCompiled().points[2][1])).toBeCloseTo(1, 12);
    }
  });

  it.each([
    [Tin.MODE_STRICT, true], [Tin.MODE_STRICT, false], [Tin.MODE_AUTO, true], [Tin.MODE_AUTO, false],
  ] as const)("strictMode=%s・incrementalRebuild=%s: strict になり、つぶれた三角形が無く、往復が 1 対 1", (strictMode, incrementalRebuild) => {
    const tin = new Tin({ ...base, strictMode, incrementalRebuild });
    tin.updateTin();
    expect(tin.strict_status).toBe(Tin.STATUS_STRICT);
    expect(tin.kinks).toBeUndefined();
    expect(collapsedTriangles(tin)).toEqual([]);
    expect(tin.boundaryDiagnostics).toMatchObject({ ringClearance: true });
    // 補完点は足していない（輪を広げただけ）
    expect(tin.supplementPairs.filter(({ kind }) => kind === "collapsedTriangle")).toEqual([]);
    // 対応点 2 は、輪の内側に、重心からの距離の 1/256 だけ入る（点を通る比 × (1 + 1/256) まで広げる）
    const internal = tin.getCompiled().points[2][1];
    expect(ringRatio(tin, internal)).toBeCloseTo(1 / (1 + RING_CLEARANCE), 9);
    // ほかの対応点も、輪の内側
    for (const [, bakw] of tin.getCompiled().points) expect(ringRatio(tin, bakw)).toBeLessThan(1);

    // 書き出した compiled を読み直して、逆変換が通り、対応点 2 の周り（帯の中を含む）で往復が 1 対 1
    const reader = new Transform();
    reader.setCompiled(JSON.parse(JSON.stringify(tin.getCompiled())));
    let worst = 0;
    for (let dx = -12; dx <= 12; dx += 1.5) {
      for (let dy = -12; dy <= 12; dy += 1.5) {
        const paper = [ISSUE_POINTS[2][0][0] + dx, ISSUE_POINTS[2][0][1] + dy];
        const geo = reader.transform(paper, false) as number[];
        const back = reader.transform(geo, true) as number[];
        worst = Math.max(worst, Math.hypot(back[0] - paper[0], back[1] - paper[1]));
      }
    }
    expect(worst).toBeLessThan(1e-6);
  });

  it("余裕を取らない網と比べて、対応点・重心・補完点の数は同じで、紙面の食い込みは増えない", () => {
    for (const incrementalRebuild of [true, false]) {
      const options = { ...base, strictMode: Tin.MODE_STRICT, incrementalRebuild } as const;
      const before = withoutClearance(options);
      const tin = new Tin(options);
      tin.updateTin();
      expect(tin.getCompiled().points).toEqual(before.getCompiled().points);
      expect(tin.getCompiled().centroid_point).toEqual(before.getCompiled().centroid_point);
      expect(tin.supplementPairs).toHaveLength(before.supplementPairs.length);
      expect(intrusionFraction(tin, 0)).toBeLessThanOrEqual(intrusionFraction(before, 0) + 1e-12);
    }
  });

  it("座標を一律に平行移動・拡大しても、同じ三角網になる", () => {
    const build = (points: PointSet[], wh: number[]) => {
      const tin = new Tin({ wh, points, strictMode: Tin.MODE_STRICT });
      tin.updateTin();
      return tin;
    };
    const plain = build(ISSUE_POINTS, [100, 100]);
    // 紙面は 64 倍、地理面は 128 倍して、メルカトルの大きさの座標へ平行移動する
    const scaled = build(
      ISSUE_POINTS.map(([forw, bakw]) => [
        [forw[0] * 64, forw[1] * 64],
        [bakw[0] * 128 + 15121000, bakw[1] * 128 + 4122000],
      ]),
      [6400, 6400],
    );
    expect(scaled.strict_status).toBe(Tin.STATUS_STRICT);
    expect(scaled.boundaryDiagnostics).toEqual(plain.boundaryDiagnostics);
    expect(collapsedTriangles(scaled)).toEqual([]);
    const names = (tin: Tin) => tin.getCompiled().tins_points[0].map((t) => [...t].map(String).sort().join("|")).sort();
    expect(names(scaled)).toEqual(names(plain));
  });

  it("つぶれた三角形が残らない入力では、輪を広げず、組み直しもしない", () => {
    // 4×4 の格子（相似に、少しだけ誤差）。輪は点を通らない
    const points: PointSet[] = [];
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        points.push([[100 + i * 250, 100 + j * 200], [1000 + i * 251 + ((i * 7 + j * 3) % 5), -500 - j * 199 - ((i + j * 5) % 4)]]);
      }
    }
    const tin = new Tin({ wh: [1000, 800], points, strictMode: Tin.MODE_STRICT });
    const rebuilds = countRebuilds(tin);
    tin.updateTin();
    expect(tin.strict_status).toBe(Tin.STATUS_STRICT);
    expect(rebuilds()).toBe(1);
    expect(tin.boundaryDiagnostics!.ringClearance).toBeUndefined();
    expect(digest(tin.getCompiled())).toBe(digest(withoutClearance({ wh: [1000, 800], points, strictMode: Tin.MODE_STRICT }).getCompiled()));
  });

  describe("輪を広げても strict にならない・つぶれが残るときは、余裕を取らない網へ戻す（嘘の strict にしない）", () => {
    /** 輪を広げて組み直した網の判定のときだけ、「つぶれが残る」と答えさせる。 */
    function sabotaged(options: Options): { tin: Tin; rebuilds: () => number } {
      const tin = new Tin(options);
      const internals = internalsOf(tin);
      const retry = internals.retryWithRingClearance.bind(tin);
      const judge = internals.hasCollapsedTriangles.bind(tin);
      const rebuilds = countRebuilds(tin);
      let inRetry = false;
      let rebuildsAtRetry = 0;
      // 輪を広げて組み直した直後（手当ての中の 1 回目の組み直しの後）の、全部の三角形の判定だけ、残ると答える。
      // 余裕を取らない網へ戻した後の判定は本物
      internals.hasCollapsedTriangles = (withBoundaryVertex) =>
        inRetry && rebuilds() === rebuildsAtRetry + 1 && withBoundaryVertex === undefined ? true : judge(withBoundaryVertex);
      internals.retryWithRingClearance = () => {
        inRetry = true;
        rebuildsAtRetry = rebuilds();
        try {
          return retry();
        } finally {
          inRetry = false;
        }
      };
      tin.updateTin();
      return { tin, rebuilds };
    }

    it("strict 指定: 余裕を取らない網と 1 ビットも違わない strict_error に戻る", () => {
      const options = { ...base, strictMode: Tin.MODE_STRICT } as const;
      const { tin, rebuilds } = sabotaged(options);
      expect(tin.strict_status).toBe(Tin.STATUS_ERROR);
      expect(tin.boundaryDiagnostics!.ringClearance).toBeUndefined();
      // 最初・輪を広げた試行・戻す、の 3 回
      expect(rebuilds()).toBe(3);
      expect(digest(tin.getCompiled())).toBe(digest(withoutClearance(options).getCompiled()));
      expect(collapsedTriangles(tin)).toContain("geo:2|b23|b24");
    });

    it("auto: loose 指定と同じ三角網になる", () => {
      const { tin, rebuilds } = sabotaged({ ...base, strictMode: Tin.MODE_AUTO });
      expect(tin.strict_status).toBe(Tin.STATUS_LOOSE);
      expect(tin.boundaryDiagnostics!.ringClearance).toBeUndefined();
      // 最初・輪を広げた試行・loose の 3 回（余裕を取らない strict の網へは戻さない。すぐに捨てるため）
      expect(rebuilds()).toBe(3);
      const loose = new Tin({ ...base, strictMode: Tin.MODE_LOOSE });
      loose.updateTin();
      expect(digest({ ...tin.getCompiled(), strictMode: "loose" })).toBe(digest(loose.getCompiled()));
    });
  });

  it("world file 外周の輪は world file から決まるので、広げない", () => {
    const points: PointSet[] = [];
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        points.push([[100 + i * 250, 100 + j * 200], [1000 + i * 251 + ((i * 7 + j * 3) % 5), 500 - j * 199 - ((i + j * 5) % 4)]]);
      }
    }
    const worldFile = fitWorldFile(points);
    const tin = new Tin({ wh: [1000, 800], points, strictMode: Tin.MODE_STRICT, outerTransform: "worldFile", worldFile });
    const internals = internalsOf(tin);
    const judge = internals.hasCollapsedTriangles.bind(tin);
    // 補助頂点を含むつぶれた三角形が残った、と答えさせる
    internals.hasCollapsedTriangles = (withBoundaryVertex) => (withBoundaryVertex ? true : judge(withBoundaryVertex));
    const rebuilds = countRebuilds(tin);
    tin.updateTin();
    expect(tin.boundaryDiagnostics).toMatchObject({ outerTransform: "worldFile" });
    expect(tin.boundaryDiagnostics!.ringClearance).toBeUndefined();
    expect(rebuilds()).toBe(1);
  });
});
