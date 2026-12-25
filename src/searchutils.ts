import type { Tins, Tri } from "@maplat/transform";

type BiDirectionKey = "forw" | "bakw";
type TinsBD = { [key in BiDirectionKey]?: Tins };
export type SearchTris = { [key in BiDirectionKey]: Tri };
export type SearchIndex = { [key: string]: SearchTris[] };

/**
 * 三角形のインデックスキーを計算する
 * 三つの頂点のインデックスから、ソートされたキー配列を生成
 *
 * @param tri インデックスキーを計算する三角形
 * @returns ソートされたキー配列
 */
function calcSearchKeys(tri: Tri): string[] {
  const { a, b, c } = tri.properties!;
  // 頂点のインデックスを、既定の sort と同じ文字列の比較で小さい順に並べる（number と string が混ざる）
  let x = `${a.index}`;
  let y = `${b.index}`;
  let z = `${c.index}`;
  let t: string;
  if (y < x) {
    t = x;
    x = y;
    y = t;
  }
  if (z < y) {
    t = y;
    y = z;
    z = t;
    if (y < x) {
      t = x;
      x = y;
      y = t;
    }
  }
  // 頂点 2 つの 3 組と、3 つ全部。各組は小さい順に "-" でつなぎ、最後に並べる
  return [`${x}-${y}`, `${x}-${z}`, `${y}-${z}`, `${x}-${y}-${z}`].sort();
}

/**
 * 三角形の鍵を計算し、紙の面（forw）と地理の面（bakw）で同じであることを確かめる
 *
 * @param tris 三角形ペア
 * @returns ソートされたキー配列
 * @throws キーの不一致エラー
 */
function searchKeysOf(tris: SearchTris): string[] {
  const keys = calcSearchKeys(tris.forw);
  // 頂点のインデックスが、同じ位置どうしで同じなら、鍵は必ず同じになる
  const f = tris.forw.properties!;
  const b = tris.bakw.properties!;
  if (
    f.a.index === b.a.index && f.b.index === b.b.index &&
    f.c.index === b.c.index
  ) {
    return keys;
  }
  const bakKeys = calcSearchKeys(tris.bakw);
  if (JSON.stringify(keys) != JSON.stringify(bakKeys)) {
    throw `${JSON.stringify(tris, null, 2)}\n${JSON.stringify(keys)}\n${
      JSON.stringify(bakKeys)
    }`;
  }
  return keys;
}

/**
 * 検索インデックスに三角形を追加する
 *
 * @param searchIndex 検索インデックス
 * @param tris 追加する三角形ペア
 * @param tins （オプション）追加先の三角形群
 * @throws キーの不一致エラー
 */
function insertSearchIndex(
  searchIndex: SearchIndex,
  tris: SearchTris,
  tins?: TinsBD,
) {
  const keys = searchKeysOf(tris);
  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];
    if (!searchIndex[key]) searchIndex[key] = [];
    searchIndex[key].push(tris);
  }
  if (tins) {
    tins.forw!.features.push(tris.forw);
    tins.bakw!.features.push(tris.bakw);
  }
}

function removeSearchIndex(
  searchIndex: SearchIndex,
  tris: SearchTris,
  tins?: TinsBD,
) {
  const keys = searchKeysOf(tris);

  keys.forEach((key) => {
    const current = searchIndex[key];
    if (!current) return;
    const filtered = current.filter((item) => item !== tris);
    if (filtered.length === 0) {
      delete searchIndex[key];
    } else {
      searchIndex[key] = filtered;
    }
  });

  if (tins) {
    const removeFeature = (collection?: Tins, target?: Tri) => {
      if (!collection || !target) return;
      collection.features = collection.features.filter((tri) => tri !== target);
    };
    removeFeature(tins.forw, tris.forw);
    removeFeature(tins.bakw, tris.bakw);
  }
}

export { calcSearchKeys, insertSearchIndex, removeSearchIndex };
