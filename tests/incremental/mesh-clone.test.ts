import { describe, expect, it } from "vitest";
import { edgeKey, IncrementalMesh } from "../../src/incremental/mesh.ts";

// 網の複製は、頂点と辺の持ち主の表（Set・配列）をもとの網と共有し、書き換えるときに複製する。
// 複製とそのもと、どちらを書き換えても、もう一方は変わらないことを確かめる。

/** 正方形を 2 枚の三角形に分けた網（頂点 0〜3、対角線 0-2）。 */
function squareMesh(): IncrementalMesh {
  const mesh = new IncrementalMesh(1, 1);
  const at = (x: number, y: number) => mesh.addVertex({ kind: "gcp", id: x * 2 + y }, [x, y], [x, y], []);
  const [a, b, c, d] = [at(0, 0), at(1, 0), at(1, 1), at(0, 1)];
  mesh.addTriangle(a, b, c);
  mesh.addTriangle(a, c, d);
  return mesh;
}

const snapshot = (mesh: IncrementalMesh) => ({
  triangles: [...mesh.triangles].map(([id, t]) => [id, [...t]]),
  vertices: [...mesh.byVertex].map(([id, owners]) => [id, [...owners]]),
  edges: [...mesh.byEdge].map(([key, owners]) => [key, [...owners]]),
});

describe("IncrementalMesh.clone", () => {
  it("複製に三角形を足しても、もとの網は変わらない", () => {
    const source = squareMesh();
    const before = snapshot(source);
    const copy = source.clone(true);
    expect(snapshot(copy)).toEqual(before);
    const e = copy.addVertex({ kind: "gcp", id: 99 }, [2, 0], [2, 0], []);
    copy.addTriangle(1, e, 2);
    expect(snapshot(source)).toEqual(before);
    expect(copy.triangles.size).toBe(3);
    expect(copy.audit().indexMatches).toBe(true);
    expect(source.audit().indexMatches).toBe(true);
  });

  it("複製から三角形を消しても、もとの網は変わらない", () => {
    const source = squareMesh();
    const before = snapshot(source);
    const copy = source.clone(true);
    copy.removeTriangle(0);
    expect(copy.triangles.size).toBe(1);
    expect(copy.hasEdge(0, 2)).toBe(true);
    expect(copy.hasEdge(0, 1)).toBe(false);
    expect(snapshot(source)).toEqual(before);
    expect(source.audit().indexMatches).toBe(true);
    expect(copy.audit().indexMatches).toBe(true);
  });

  it("複製のあとで、もとの網を書き換えても、複製は変わらない", () => {
    const source = squareMesh();
    const copy = source.clone(true);
    const before = snapshot(copy);
    source.removeTriangle(1);
    const e = source.addVertex({ kind: "gcp", id: 98 }, [-1, 0], [-1, 0], []);
    source.addTriangle(0, 3, e);
    expect(snapshot(copy)).toEqual(before);
    expect(copy.audit().indexMatches).toBe(true);
    expect(source.audit().indexMatches).toBe(true);
  });

  it("同じ網から作った複製は、互いに影響しない", () => {
    const source = squareMesh();
    const first = source.clone(true);
    const second = source.clone(true);
    first.removeTriangle(0);
    expect(second.triangles.size).toBe(2);
    expect(second.hasEdge(0, 1)).toBe(true);
    expect(second.audit().indexMatches).toBe(true);
  });

  it("表の挿入順は、複製しても変わらない", () => {
    const source = squareMesh();
    const copy = source.clone(true);
    expect([...copy.triangles.keys()]).toEqual([...source.triangles.keys()]);
    expect([...copy.byEdge.keys()]).toEqual([...source.byEdge.keys()]);
    expect([...copy.byVertex.keys()]).toEqual([...source.byVertex.keys()]);
    expect([...copy.vertices.keys()]).toEqual([...source.vertices.keys()]);
  });
});

describe("edgeKey", () => {
  it("向きによらず、辺ごとに別の鍵になる（小さい id と大きい id が混ざっても）", () => {
    const ids = [0, 1, 2, 100, 32766, 32767, 32768, 32769, 40000, 1_000_000, 2 ** 26 - 1];
    const seen = new Map<number, string>();
    for (const a of ids) {
      for (const b of ids) {
        if (a === b) continue;
        const key = edgeKey(a, b);
        expect(key).toBe(edgeKey(b, a));
        expect(Number.isSafeInteger(key)).toBe(true);
        const edge = `${Math.min(a, b)}-${Math.max(a, b)}`;
        expect(seen.get(key) ?? edge).toBe(edge);
        seen.set(key, edge);
      }
    }
    expect(seen.size).toBe((ids.length * (ids.length - 1)) / 2);
  });

  it("id が 2^15 より小さい辺の鍵は、31 bit の整数に収まる", () => {
    expect(edgeKey(32766, 32767)).toBeLessThan(2 ** 30);
  });
});
