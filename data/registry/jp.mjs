// Japan administrative registry — single source of truth for regions & prefectures.
// Mirrors data/registry/kr.mjs so scripts/build-map.mjs can build every atlas.
//
// 47 prefectures (1 都, 1 道, 2 府, 43 県) grouped into the 9 travel areas JNTO uses (the 8
// school-book regions, with Okinawa apart from Kyūshū — as Jeju is apart in the Korea atlas).
//
// Geometry: Natural Earth 10m admin-1 (Public Domain), the same family as the Korea atlas.
// geoBoundaries' Japan layer is OpenStreetMap under ODbL, whose attribution and share-alike
// terms the rest of the atlas does not carry. `provinces` keys match NE's `name`.
//
// Territory is drawn as ADMINISTERED (decided 2026-12-03, the rule CN follows too): no Dokdo
// (Korea administers it), no southern Kurils (Russia does). Natural Earth already draws it that
// way; `scripts/build-jp-geo.mjs` refuses a source that does not, and countries.test.ts pins it.
//
// Rebuild the simplified source from data/geo/jp-raw.geojson (the NE extract, committed):
//   node scripts/build-jp-geo.mjs && node --experimental-strip-types scripts/build-map.mjs jp
// Re-extract jp-raw from a fresh NE download (ne_10m_admin_1_states_provinces.zip):
//   npx mapshaper -i ne_10m_admin_1_states_provinces.shp -filter 'adm0_a3 == "JPN"' \
//     -filter-fields name,name_ja,iso_3166_2 -o data/geo/jp-raw.geojson format=geojson precision=0.00001

/** GeoJSON source + the feature property that carries the unit name. */
export const source = {
  file: "data/geo/jp-provinces.simplified.geojson",
  nameProp: "name",
};

export const regions = [
  { id: "hokkaido", name: "Hokkaido", nameEn: "Hokkaido", color: "#4f7fa0" },
  { id: "tohoku", name: "Tohoku", nameEn: "Tohoku", color: "#5f8a6b" },
  { id: "kanto", name: "Kanto", nameEn: "Kanto", color: "#c7993f" },
  { id: "chubu", name: "Chubu", nameEn: "Chubu", color: "#7d8f4e" },
  { id: "kansai", name: "Kansai", nameEn: "Kansai", color: "#b0644e" },
  { id: "chugoku", name: "Chugoku", nameEn: "Chugoku", color: "#8a6e4b" },
  { id: "shikoku", name: "Shikoku", nameEn: "Shikoku", color: "#5d9e86" },
  { id: "kyushu", name: "Kyushu", nameEn: "Kyushu", color: "#9a7a3a" },
  { id: "okinawa", name: "Okinawa", nameEn: "Okinawa", color: "#3e92a8" },
];

const P = (slug, name, region) => ({ slug, name, nameEn: name, region });

// source name -> { slug, name (romanized, the base/vi-facing label), nameEn, region }.
// Localized names (ko/ja/zh) live in the UI dictionary — src/lib/i18n/locales/places/jp.ts.
export const provinces = {
  "Hokkaidō": P("hokkaido", "Hokkaido", "hokkaido"),
  Aomori: P("aomori", "Aomori", "tohoku"),
  Iwate: P("iwate", "Iwate", "tohoku"),
  Miyagi: P("miyagi", "Miyagi", "tohoku"),
  Akita: P("akita", "Akita", "tohoku"),
  Yamagata: P("yamagata", "Yamagata", "tohoku"),
  Fukushima: P("fukushima", "Fukushima", "tohoku"),
  Ibaraki: P("ibaraki", "Ibaraki", "kanto"),
  Tochigi: P("tochigi", "Tochigi", "kanto"),
  Gunma: P("gunma", "Gunma", "kanto"),
  Saitama: P("saitama", "Saitama", "kanto"),
  Chiba: P("chiba", "Chiba", "kanto"),
  Tokyo: P("tokyo", "Tokyo", "kanto"),
  Kanagawa: P("kanagawa", "Kanagawa", "kanto"),
  Niigata: P("niigata", "Niigata", "chubu"),
  Toyama: P("toyama", "Toyama", "chubu"),
  Ishikawa: P("ishikawa", "Ishikawa", "chubu"),
  Fukui: P("fukui", "Fukui", "chubu"),
  Yamanashi: P("yamanashi", "Yamanashi", "chubu"),
  Nagano: P("nagano", "Nagano", "chubu"),
  Gifu: P("gifu", "Gifu", "chubu"),
  Shizuoka: P("shizuoka", "Shizuoka", "chubu"),
  Aichi: P("aichi", "Aichi", "chubu"),
  Mie: P("mie", "Mie", "kansai"),
  Shiga: P("shiga", "Shiga", "kansai"),
  "Kyōto": P("kyoto", "Kyoto", "kansai"),
  "Ōsaka": P("osaka", "Osaka", "kansai"),
  "Hyōgo": P("hyogo", "Hyogo", "kansai"),
  Nara: P("nara", "Nara", "kansai"),
  Wakayama: P("wakayama", "Wakayama", "kansai"),
  Tottori: P("tottori", "Tottori", "chugoku"),
  Shimane: P("shimane", "Shimane", "chugoku"),
  Okayama: P("okayama", "Okayama", "chugoku"),
  Hiroshima: P("hiroshima", "Hiroshima", "chugoku"),
  Yamaguchi: P("yamaguchi", "Yamaguchi", "chugoku"),
  Tokushima: P("tokushima", "Tokushima", "shikoku"),
  Kagawa: P("kagawa", "Kagawa", "shikoku"),
  Ehime: P("ehime", "Ehime", "shikoku"),
  "Kōchi": P("kochi", "Kochi", "shikoku"),
  Fukuoka: P("fukuoka", "Fukuoka", "kyushu"),
  Saga: P("saga", "Saga", "kyushu"),
  Nagasaki: P("nagasaki", "Nagasaki", "kyushu"),
  Kumamoto: P("kumamoto", "Kumamoto", "kyushu"),
  "Ōita": P("oita", "Oita", "kyushu"),
  Miyazaki: P("miyazaki", "Miyazaki", "kyushu"),
  Kagoshima: P("kagoshima", "Kagoshima", "kyushu"),
  Okinawa: P("okinawa", "Okinawa", "okinawa"),
};

/**
 * Natural Earth puts the Amami islands (Kikai, Amami Ōshima, Kakeroma, Tokunoshima, Okinoerabu,
 * Yoron) in Okinawa; they are Kagoshima's. Every Okinawa part north of 26.95°N and east of
 * 128.3°E is one of them — Iōtorishima (128.24°E) and Iheya (127.97°E) stay Okinawa's.
 * Applied by scripts/build-jp-geo.mjs to whole polygons, before simplification.
 */
export const partFixes = [
  { from: "Okinawa", to: "Kagoshima", box: [128.3, 26.95, 130.5, 28.7], expect: 6 },
];

/**
 * Framing box [west, south, east, north] — the national overview. Wide enough for Yonaguni and
 * Ishigaki (Okinawa's Yaeyama islands, real destinations) and for Hokkaidō's Nemuro peninsula.
 * Ogasawara (1 000 km south of Tokyo) stays outside it: drawn, but camera-only like Hoàng Sa.
 */
export const mainlandBounds = [122.8, 24.0, 146.0, 45.6];

/** Boxes no part of the Japan atlas may touch: territory another state administers. */
export const foreignAdministered = [
  { name: "Dokdo (administered by Korea)", box: [131.8, 37.2, 131.92, 37.3] },
  { name: "Southern Kurils (administered by Russia)", box: [145.85, 43.2, 149.0, 45.7] },
];
