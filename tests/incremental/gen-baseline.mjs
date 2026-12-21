// 局所更新を切った状態の updateTin() の出力（compiled の digest）の基準を作る。
// 基準は #102（80ab9b4）の出力に、重なりの解消の凸判定の直し（MaplatTin#96）が入ったもの（その直しの src で
// 作り直した。変わったのは奈良町の 3 枚・館林城・宇野バスの 2 枚）。作り直すときは、基準にする版の src で走らせること。
//   node tests/incremental/gen-baseline.mjs > tests/incremental/switch-off-baseline.json
// 組み直しの局所化（incrementalRebuild。既定で入っている）も、今の src で走らせたときに
// 今の手順の出力になるよう false で切る（#102 の src ではこの指定は効かない）。
import { Tin } from "../../src/index.ts";
import { MAP_NAMES, MODES, digest, mapOptions } from "./fixtures.ts";

const out = {};
for (const name of MAP_NAMES) {
  for (const mode of MODES) {
    const tin = new Tin({ ...mapOptions(name, mode), incrementalRebuild: false });
    try {
      tin.updateTin();
      const compiled = tin.getCompiled();
      out[`${name}|${mode}`] = {
        digest: digest(compiled),
        status: compiled.strict_status,
        triangles: compiled.tins_points[0].length
      };
    } catch (error) {
      out[`${name}|${mode}`] = { error: String(error) };
    }
  }
}
console.log(JSON.stringify(out, null, 2));
