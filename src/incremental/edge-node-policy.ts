/**
 * 必須エッジの中継点の突き合わせの方式を、網（`MeshModel`）ごとに覚えておく。
 *
 * 復元で旧方式だけが一致した網は、その網を持つ間の局所編集と `generatePointsSet()` でも旧方式を使う
 * （未編集辺と編集辺を異なる方式で保存すると、次の復元でどちらの方式にも一致しなくなるため）。
 * 全体再構築（`updateTin()`）で旧モデルを破棄すれば、方式は新方式に戻る。別の網・別のインスタンスには
 * 引き継がない。
 *
 * 公開型にも compiled にも項目を足さないため、記録は WeakSet で持つ。
 */
import type { MeshModel } from "./model.ts";

const legacyMeshes = new WeakSet<MeshModel>();

/** この網の中継点を、旧方式（許容幅 1 つ）でしか再現できないと覚える。 */
export function markLegacyMethod(model: MeshModel): void {
  legacyMeshes.add(model);
}

/** この網が旧方式でしか再現できないか。 */
export function usesLegacyMethod(model: MeshModel | undefined): boolean {
  return model !== undefined && legacyMeshes.has(model);
}
