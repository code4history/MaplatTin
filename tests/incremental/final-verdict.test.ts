import fs from "node:fs";
import { describe, expect, it } from "vitest";
import type { Position } from "geojson";
import type { PointSet } from "@maplat/transform";
import { Tin, type CompiledWithSupplement, type Options } from "../../src/index.ts";
import { removeSupplementsOf } from "../../src/incremental/edits.ts";
import { isCollapsedTriangle } from "../../src/strict-overlap.ts";
import { digest, mapOptions } from "./fixtures.ts";
import { REAL_DATA_TIMEOUT_MS } from "../timeouts.ts";

// MaplatTin#134 の 2・3: 局所の編集（applyEdits・refreshBand）の結果にも、strict の最終判定（つぶれた三角形が
// 無いこと。MaplatTin#131）を掛ける。局所の編集は、新しい三角形を面積の絶対値（2×面積 ≥ 1e-6）で受け入れる
// ので、座標が大きい図（メルカトルの座標など）では、最終判定の幅（64 × ε × 座標の大きさ × 広がり）の内側で
// つぶれた三角形が、strict のまま残っていた。
// また、補完点の記録が別の補完点を指しているときに、指されている補完点だけが消える編集は、局所では当てない。

/** メルカトルの大きさの座標の、7×7 の格子（紙は 1000 px 四方）。 */
function gridPoints(): PointSet[] {
  const points: PointSet[] = [];
  for (let j = 0; j < 7; j++) {
    for (let i = 0; i < 7; i++) {
      points.push([
        [100 + i * 130 + (j % 2) * 11, 100 + j * 130 + (i % 2) * 9],
        [15121000 + i * 100 + (j % 2) * 7, 4122000 - j * 100 - (i % 2) * 5],
      ]);
    }
  }
  return points;
}

const MID = 24;
const baseOptions = (points: PointSet[]): Options => ({ wh: [1000, 1000], strictMode: Tin.MODE_STRICT, points });

/**
 * 真ん中の点 24 を、地理面で、三角形 24|17|23 の向かいの辺 17–23 の中点から、24 の側へ height だけ離れた所へ
 * 動かす編集の、動かした先（外の座標系）。三角形 24|17|23 の地理面の 2×面積は「辺の長さ 133 m × height」。
 */
function nearOppositeEdge(points: PointSet[], height: number): Position {
  const [q, r, p] = [points[17][1], points[23][1], points[MID][1]];
  const middle = [(q[0] + r[0]) / 2, (q[1] + r[1]) / 2];
  const distance = Math.hypot(p[0] - middle[0], p[1] - middle[1]);
  return [middle[0] + ((p[0] - middle[0]) / distance) * height, middle[1] + ((p[1] - middle[1]) / distance) * height];
}

/** 局所更新の網に、片方の面でつぶれた三角形があるか（最終判定と同じ幅）。 */
function meshCollapsed(tin: Tin): boolean {
  const { mesh } = tin.incrementalMesh!;
  return [...mesh.triangles.values()].some((triangle) => {
    const corners = triangle.map((vertex) => mesh.vertices.get(vertex)!);
    return (["forw", "bakw"] as const).some((plane) =>
      isCollapsedTriangle(corners.map((corner) => [corner[plane][0], corner[plane][1]] as [number, number]))
    );
  });
}

describe("MaplatTin#134: 局所の編集の結果にも、つぶれの最終判定を掛ける", () => {
  it("つぶれた三角形ができない編集は、今までどおり局所で済む", () => {
    const points = gridPoints();
    const tin = new Tin({ ...baseOptions(points), incremental: true });
    tin.updateTin();
    // 向かいの辺から 1 mm（2×面積 0.13 m²。最終判定の幅 2.8e-5 m² の外）
    const patch = tin.applyEdits([{ type: "movePoint", id: MID, bakw: nearOppositeEdge(points, 1e-3) }]);
    expect(patch).toMatchObject({ mode: "local", strict_status: "strict" });
    expect(meshCollapsed(tin)).toBe(false);
  });

  it("局所の編集でつぶれた三角形が残るなら、全部組み直しへ落ちる（結果は、同じ入力を最初から組んだものと同じ）", () => {
    const points = gridPoints();
    // 向かいの辺から 1e-7 m。2×面積は 1.3e-5 m²: 局所の編集の下限（1e-6）より大きく、最終判定の幅（2.8e-5）より小さい
    const bakw = nearOppositeEdge(points, 1e-7);
    const tin = new Tin({ ...baseOptions(points), incremental: true });
    tin.updateTin();
    const patch = tin.applyEdits([{ type: "movePoint", id: MID, bakw }]);
    expect(patch).toMatchObject({ mode: "full", fallbackReason: "notStrict", strict_status: "strict" });

    const fresh = new Tin(baseOptions(points.map((pair, i) => (i === MID ? [pair[0], bakw] : pair))));
    fresh.updateTin();
    expect(digest(tin.getCompiled())).toBe(digest(fresh.getCompiled()));
    // 全部組み直しでは、つぶれた三角形の手当て（補完点 1 点）が入り、strict のまま通る
    expect(tin.supplementPairs.map(({ kind }) => kind)).toEqual(["collapsedTriangle"]);
    expect(tin.incrementalFailure).toBeUndefined();
    expect(meshCollapsed(tin)).toBe(false);
  });

  it("最初からつぶれが残る網（補完点を切った指定）への編集も、局所で strict と報告しない", () => {
    const points = gridPoints();
    const moved = points.map((pair, i) => (i === MID ? [pair[0], nearOppositeEdge(points, 1e-7)] as PointSet : pair));
    const tin = new Tin({ ...baseOptions(moved), incremental: true, supplementPairs: false });
    tin.updateTin();
    // 手当てを切っているので、つぶれた三角形が残り、strict とは報告しない
    expect(tin.strict_status).toBe(Tin.STATUS_ERROR);
    // 離れた点（左上の内側の点 8）を少し動かしても、つぶれは残る。局所で strict と報告せず、全部組み直す
    const [forw] = moved[8];
    const patch = tin.applyEdits([{ type: "movePoint", id: 8, forw: [forw[0] + 1, forw[1] + 1] }]);
    expect(patch).toMatchObject({ mode: "full", fallbackReason: "notStrict", strict_status: "strict_error" });
  });

  it("帯の差し替え（refreshBand）の後につぶれが残る網は、strict と報告せず、保存の条件も満たさない", () => {
    const points = gridPoints();
    const tin = new Tin({ ...baseOptions(points), incremental: true, incrementalBand: true });
    tin.updateTin();
    expect(tin.collectIncrementalEvidence()).toMatchObject({ eligible: true, badTriangles: 0 });
    // 網の頂点を直接動かして、つぶれた三角形を作る（編集の受け入れの判定を通さない）。帯の外の、内側の三角形
    const model = tin.incrementalMesh!;
    const vertex = model.pointVertex.get(MID)!;
    const internal = nearOppositeEdge(model.inputs().points, 1e-7);
    model.mesh.vertices.get(vertex)!.bakw = internal;
    expect(meshCollapsed(tin)).toBe(true);
    // 向きは正しいので、網の判定（ok でない三角形が無い）は strict のまま
    expect(model.mesh.isStrict()).toBe(true);

    const evidence = tin.collectIncrementalEvidence();
    expect(evidence.eligible).toBe(false);
    expect(evidence.failed).toContain("badTriangles");
    expect(evidence.badTriangles).toBeGreaterThan(0);

    const patch = tin.refreshBand();
    expect(patch).toMatchObject({ mode: "local", strict_status: "strict_error" });
    expect(tin.strict_status).toBe(Tin.STATUS_ERROR);
  });
});

/** 局所更新の網の、対応点 id の外の座標（紙の面）を、少しだけずらした位置。 */
function nudge(tin: Tin, id: number | string): Position {
  const { points, pointIds } = tin.incrementalMesh!.inputs();
  const [forw] = points[(pointIds as (number | string)[]).indexOf(id)];
  return [forw[0] + 0.25, forw[1] + 0.25];
}

describe("MaplatTin#134: 保存物を戻したときからある、両面でほぼ同じ位置の 2 頂点を持つ針は、局所の判定では数えない", () => {
  // 古い版が保存した compiled（tests/fixtures/edge-nodes-legacy-5ulp.json）: 必須エッジの同じ折れ点から、中継点が
  // 5 ULP だけ離れて 2 つできている（紙面 2048 と 2048.0000000186・地理面 16779264 と 16779264.00000002）。
  // その 2 点を持つ三角形は両面で同じように細いが、座標の大きい地理面では、つぶれの幅の内側に入る
  const saved = JSON.parse(
    fs.readFileSync(new URL("../fixtures/edge-nodes-legacy-5ulp.json", import.meta.url), "utf8"),
  ) as { incrementalCompiled: CompiledWithSupplement };
  const restore = () => {
    const tin = new Tin({ incremental: true, incrementalBand: true });
    expect(tin.restoreMesh(JSON.parse(JSON.stringify(saved.incrementalCompiled)))).toEqual({ ok: true });
    return tin;
  };

  it("保存物を戻した網: 最終判定の幅ではつぶれた三角形があるが、針なので、局所の判定は数えない", () => {
    const tin = restore();
    expect(meshCollapsed(tin)).toBe(true);
    expect(tin.incrementalMesh!.hasCollapsedTriangles()).toBe(false);
    expect(tin.collectIncrementalEvidence()).toMatchObject({ badTriangles: 0 });
  });

  it("戻したときからある針の組は、局所の編集の後も数えない（その組の頂点を動かさない編集は、局所で済む）", () => {
    const tin = restore();
    const model = tin.incrementalMesh!;
    const { mesh } = model;
    // 保存物の中の針（数えない三角形）と、その 2 頂点
    const needle = [...mesh.triangles.values()].find((ids) => {
      const [p, q, r] = ids.map((vertex) => mesh.vertices.get(vertex)!);
      const side = (a: Position, b: Position) => Math.hypot(a[0] - b[0], a[1] - b[1]);
      return Math.min(side(p.bakw, q.bakw), side(q.bakw, r.bakw), side(r.bakw, p.bakw)) < 1e-6;
    });
    expect(needle).toBeDefined();
    // 帯に触れない内側の対応点を少し動かす。針は、そのまま数えない
    const ids = [...model.pointVertex.keys()];
    expect(ids.length).toBeGreaterThan(0);
    const probe = ids.find((id) => {
      const trial = restore();
      return trial.applyEdits([{ type: "movePoint", id, forw: nudge(trial, id) }]).mode === "local";
    });
    expect(probe).toBeDefined();
    const patch = tin.applyEdits([{ type: "movePoint", id: probe!, forw: nudge(tin, probe!) }]);
    expect(patch).toMatchObject({ mode: "local" });
    expect(tin.incrementalMesh!.hasCollapsedTriangles()).toBe(false);
  });

  it("編集で新しくできた針（対応点を、既にある点のごく近くへ足す）は数える: 局所では当てず、全部組み直しへ落ちる", () => {
    const points = gridPoints();
    const [forw, bakw] = points[MID];
    // 両面で、既にある点から 1e-7（辺の長さの 1e-9 倍）だけ離れた所へ足す。針（両面でほぼ同じ位置の 2 頂点）の
    // 三角形ができ、座標の大きい地理面では、つぶれの幅の内側に入る
    const added: PointSet = [[forw[0] + 1e-7, forw[1] + 1e-7], [bakw[0] + 1e-7, bakw[1] - 1e-7]];
    const tin = new Tin({ ...baseOptions(points), incremental: true });
    tin.updateTin();
    const patch = tin.applyEdits([{ type: "addPoint", id: 100, forw: added[0], bakw: added[1] }]);
    // 全部組み直しは、同じ入力を最初から組んだ結果（strict_error）になる。局所で strict とは報告しない
    const fresh = new Tin(baseOptions([...points, added]));
    fresh.updateTin();
    expect(patch).toMatchObject({ mode: "full", fallbackReason: "notStrict", strict_status: fresh.strict_status });
    expect(digest(tin.getCompiled())).toBe(digest(fresh.getCompiled()));
  });

  it("同じ網でも、片方の面だけでつぶれた三角形ができれば数える", () => {
    const tin = restore();
    const model = tin.incrementalMesh!;
    const { mesh } = model;
    // 針でない三角形を 1 つ選び、地理面だけ、頂点を向かいの辺の中点のすぐそば（1e-7）へ動かす
    const triangle = [...mesh.triangles.values()].find((ids) => {
      const [p, q, r] = ids.map((vertex) => mesh.vertices.get(vertex)!);
      const side = (a: Position, b: Position) => Math.hypot(a[0] - b[0], a[1] - b[1]);
      return Math.min(side(p.bakw, q.bakw), side(q.bakw, r.bakw), side(r.bakw, p.bakw)) > 100;
    })!;
    const [p, q, r] = triangle.map((vertex) => mesh.vertices.get(vertex)!);
    const middle = [(q.bakw[0] + r.bakw[0]) / 2, (q.bakw[1] + r.bakw[1]) / 2];
    const distance = Math.hypot(p.bakw[0] - middle[0], p.bakw[1] - middle[1]);
    p.bakw = [middle[0] + ((p.bakw[0] - middle[0]) / distance) * 1e-7, middle[1] + ((p.bakw[1] - middle[1]) / distance) * 1e-7];
    expect(model.hasCollapsedTriangles()).toBe(true);
    expect(tin.collectIncrementalEvidence().failed).toContain("badTriangles");
  });
});

describe("MaplatTin#134: 補完点が別の補完点を指しているときの歯止め", () => {
  const TIMEOUT = REAL_DATA_TIMEOUT_MS * 6;

  /** 補完点が 2 点以上ある地図で、対応点 target を理由にする補完点 first と、target を指さない補完点 second を選ぶ。 */
  function pick(tin: Tin) {
    const model = tin.incrementalMesh!;
    const gcpOf = new Map([...model.pointVertex].map(([id, vertex]) => [vertex, id]));
    for (const first of model.supplements) {
      const target = first.edge.find((vertex) => gcpOf.has(vertex));
      if (target === undefined) continue;
      const second = model.supplements.find(
        (other) => other !== first && !other.edge.includes(target) && other.anchor !== target,
      );
      if (second) return { model, first, second, target: gcpOf.get(target)! };
    }
    throw new Error("補完点の組が見つからない");
  }

  it.each(["edge", "anchor"] as const)(
    "消える補完点を、残る補完点が %s として指しているなら、局所では消さず、全部組み直しへ落ちる",
    (field) => {
      const options = mapOptions("tatebayashi_kaei_jokamachi", "strict");
      const tin = new Tin({ ...options, incremental: true, incrementalBand: true });
      tin.updateTin();
      const { model, first, second, target } = pick(tin);
      // 残る補完点 second の理由を、消える補完点 first に付け替える
      if (field === "edge") second.edge = [first.vertex, second.edge[1]];
      else second.anchor = first.vertex;

      // 編集の関数は、網を変えずに断る
      const before = model.mesh.triangles.size;
      expect(removeSupplementsOf(model, target)).toEqual([{ ok: false, reason: "unsupported" }]);
      expect(model.mesh.triangles.size).toBe(before);
      expect(model.supplements).toContain(first);
      expect(model.hasDanglingSupplements()).toBe(false);

      // applyEdits は全部組み直しへ落ち、結果は、同じ入力を最初から組んだものと同じ（指す先の無い記録が残らない）
      const patch = tin.applyEdits([{ type: "removePoint", id: target }]);
      expect(patch).toMatchObject({ mode: "full", fallbackReason: "unsupported" });
      // 網を持たない Tin に同じ編集を当てる（入力に当てて、最初から組む）
      const fresh = new Tin(options);
      fresh.updateTin();
      expect(fresh.applyEdits([{ type: "removePoint", id: target }])).toMatchObject({ mode: "full", fallbackReason: "noMesh" });
      expect(digest(tin.getCompiled())).toBe(digest(fresh.getCompiled()));
      const compiled = tin.getCompiled();
      for (const record of compiled.supplementPairs ?? []) {
        for (const index of [...record.edge, ...(record.anchor === undefined ? [] : [record.anchor])]) {
          if (typeof index === "number") expect(index).toBeLessThan(compiled.points.length);
          else expect(Number(index.slice(1))).toBeLessThan(compiled.edgeNodes!.length);
        }
      }
    },
    TIMEOUT,
  );

  it("指す先の無い記録が残った網（歯止めをすり抜けた形）は、applyEdits が全部組み直しへ落とす", () => {
    const options = mapOptions("tatebayashi_kaei_jokamachi", "strict");
    const tin = new Tin({ ...options, incremental: true });
    tin.updateTin();
    const model = tin.incrementalMesh!;
    expect(model.supplements.length).toBeGreaterThan(0);
    // 網に無い頂点を指す記録を作る
    model.supplements[0].anchor = 9_999_999;
    expect(model.hasDanglingSupplements()).toBe(true);
    // 内側の対応点を、少し動かす（局所で済む編集を、別の Tin で探す）
    const trial = new Tin({ ...options, incremental: true });
    trial.updateTin();
    const inner = options.points!.findIndex(
      ([forw], id) => trial.applyEdits([{ type: "movePoint", id, forw: [forw[0] + 0.5, forw[1]] }]).mode === "local",
    );
    expect(inner).toBeGreaterThanOrEqual(0);
    const [forw] = options.points![inner];
    const patch = tin.applyEdits([{ type: "movePoint", id: inner, forw: [forw[0] + 0.5, forw[1]] }]);
    expect(patch).toMatchObject({ mode: "full", fallbackReason: "unsupported" });
    expect(tin.incrementalMesh!.hasDanglingSupplements()).toBe(false);
  }, TIMEOUT);
});
