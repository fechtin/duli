// Build the web-ready map data for one country.
// Input : the simplified GeoJSON named by data/registry/<cc>.mjs (mapshaper output)
// Output: public/geo/<cc>-provinces.json      (geometry + props, lazy-loaded by the map)
//         src/data/generated/geo-meta.<cc>.json (provinces + regions, no geometry)
//
// Run: npm run data:build                       (every country)
//      node --experimental-strip-types scripts/build-map.mjs kr   (one)

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { geoArea, geoCentroid } from "d3-geo";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const r = (p) => resolve(root, p);

const cc = (process.argv[2] ?? "").toLowerCase();
if (!cc) {
  // No argument: every atlas, one child each — this script keeps one country in module scope.
  const { execFileSync } = await import("node:child_process");
  const { COUNTRY_ORDER } = await import("../src/lib/country/names.ts");
  for (const code of COUNTRY_ORDER) {
    execFileSync(process.execPath, ["--experimental-strip-types", fileURLToPath(import.meta.url), code], { stdio: "inherit" });
  }
  process.exit(0);
}
const { COUNTRY_PROFILES } = await import("../src/lib/country/profile.ts");
const { ATLAS_CONTENT } = await import("../src/data/atlases.ts");
if (!ATLAS_CONTENT[cc]) throw new Error(`[build-map] unknown country "${cc}" — add it to CountryCode first`);
const registry = await import(`../data/registry/${cc}.mjs`);
const { regions, provinces, mainlandBounds, source } = registry;

// Province META is static reference data the client reads without a fetch (src/lib/api/content),
// so the localized NAMES have to ride along with it — otherwise a Korean page renders Korean
// prose over a map still labelled in Vietnamese. Same aggregate the D1 seed reads, so the map
// and the API can't disagree.
const provinceTranslations = ATLAS_CONTENT[cc].provinceI18n;
const CONTENT_LOCALES = ["en", "ko", "ja", "zh"];

/** { ko: "꽝남성", … } for one province — omitted entirely when nothing is known. */
function localeNames(slug, nameEn) {
  const tr = provinceTranslations[slug] ?? {};
  const names = {};
  for (const locale of CONTENT_LOCALES) {
    const name = tr[locale]?.name;
    if (name) names[locale] = name;
  }
  // Every province carries an English name already; no translation set needs to repeat it.
  if (!names.en && nameEn) names.en = nameEn;
  return Object.keys(names).length ? names : null;
}
// Older registries (vn) predate the `source` export — fall back to their historical layout.
const srcFile = source?.file ?? `data/geo/${cc}-provinces.simplified.geojson`;
const nameProp = source?.nameProp ?? "Name";

const src = JSON.parse(readFileSync(r(srcFile), "utf8"));
const regionById = Object.fromEntries(regions.map((x) => [x.id, x]));

// Merge features that share a slug (e.g. mainland + offshore islands) into one MultiPolygon.
/** @type {Map<string, {meta: any, polygons: any[]}>} */
const bySlug = new Map();
const unmatched = new Set();

for (const f of src.features) {
  const reg = provinces[f.properties?.[nameProp]];
  if (!reg) {
    unmatched.add(f.properties?.[nameProp] ?? "(no name)");
    continue;
  }
  const rawPolys =
    f.geometry.type === "MultiPolygon"
      ? f.geometry.coordinates
      : f.geometry.type === "Polygon"
        ? [f.geometry.coordinates]
        : [];
  // d3-geo (spherical) wants clockwise exterior rings — the opposite of RFC 7946.
  // Reverse every ring so geoPath fills the province, not the whole globe.
  const polys = rawPolys.map((polygon) => polygon.map((ring) => ring.slice().reverse()));
  if (!bySlug.has(reg.slug)) bySlug.set(reg.slug, { meta: reg, polygons: [] });
  bySlug.get(reg.slug).polygons.push(...polys);
}

if (unmatched.size) {
  console.warn("[build-map] WARNING unmatched features:", [...unmatched]);
}

// Centroid placed on the province's largest polygon, so labels never drift to islands.
function mainlandCentroid(polygons) {
  let best = null;
  let bestArea = -1;
  for (const ring of polygons) {
    const poly = { type: "Polygon", coordinates: ring };
    const a = geoArea(poly);
    if (a > bestArea) {
      bestArea = a;
      best = poly;
    }
  }
  return best ? geoCentroid(best).map((n) => +n.toFixed(4)) : [0, 0];
}

const features = [];
const provinceMeta = [];

for (const { meta, polygons } of [...bySlug.values()].sort((a, b) => a.meta.slug.localeCompare(b.meta.slug))) {
  const centroid = mainlandCentroid(polygons);
  const region = regionById[meta.region];
  const props = {
    slug: meta.slug,
    name: meta.name,
    nameEn: meta.nameEn,
    regionId: meta.region,
    regionName: region?.name ?? "",
    color: region?.color ?? "#888",
    centroid,
    // Native script name, when the romanized `name` isn't what locals read (e.g. 서울특별시).
    ...(meta.nameKo ? { nameKo: meta.nameKo } : {}),
    ...((names) => (names ? { names } : {}))(localeNames(meta.slug, meta.nameEn)),
  };
  features.push({
    type: "Feature",
    properties: props,
    geometry: { type: "MultiPolygon", coordinates: polygons },
  });
  provinceMeta.push(props);
}

const geo = {
  type: "FeatureCollection",
  bbox: mainlandBounds,
  features,
  ...(COUNTRY_PROFILES[cc].borderEras ? { merged: await buildMerged2025() } : {}),
};

/**
 * Vietnam's 34 post-merger provinces (1 July 2025), dissolved from the 63 old shapes. Every new
 * province is a union of whole old ones, so dissolving on a shared key is exact — mapshaper builds
 * topology from the simplified source, whose shared borders are identical arcs, so they vanish.
 * Rides in the same geometry file under `merged`: the map draws these by default and keeps the old
 * features for hit-testing (content is still keyed by the 63 old slugs).
 */
async function buildMerged2025() {
  const { VN_MERGED_PROVINCES } = await import("../src/data/vn-merger-2025.ts");
  const { default: mapshaper } = await import("mapshaper");
  const idOf = new Map(VN_MERGED_PROVINCES.flatMap((m) => m.members.map((s) => [s, m.id])));
  const covered = new Set(Object.values(provinces).map((p) => p.slug));
  const missing = [...covered].filter((s) => !idOf.has(s));
  if (missing.length || idOf.size !== covered.size) {
    throw new Error(`[build-map] merger table does not cover the registry exactly: ${missing.join(", ")}`);
  }

  const tagged = {
    type: "FeatureCollection",
    features: src.features
      .filter((f) => provinces[f.properties?.[nameProp]])
      .map((f) => ({ ...f, properties: { m: idOf.get(provinces[f.properties[nameProp]].slug) } })),
  };
  const out = await mapshaper.applyCommands("-i in.json -dissolve m -o out.json format=geojson rfc7946", {
    "in.json": tagged,
  });
  const dissolved = JSON.parse(out["out.json"].toString());

  const regionOfOld = Object.fromEntries(Object.values(provinces).map((p) => [p.slug, p.region]));
  const byId = new Map(dissolved.features.map((f) => [f.properties.m, f]));
  return VN_MERGED_PROVINCES.map((m) => {
    const f = byId.get(m.id);
    const rawPolys = f.geometry.type === "MultiPolygon" ? f.geometry.coordinates : [f.geometry.coordinates];
    const polygons = rawPolys.map((polygon) => polygon.map((ring) => ring.slice().reverse()));
    const geometry = { type: "MultiPolygon", coordinates: polygons };
    if (geoArea(geometry) > 2 * Math.PI) throw new Error(`[build-map] ${m.id}: inverted winding`);
    return {
      type: "Feature",
      // The region (and so the colour) of the province whose name the new one keeps.
      properties: { id: m.id, members: m.members, regionId: regionOfOld[m.members[0]], centroid: mainlandCentroid(polygons) },
      geometry,
    };
  });
}

mkdirSync(r("public/geo"), { recursive: true });
mkdirSync(r("src/data/generated"), { recursive: true });

const geoPath = `public/geo/${cc}-provinces.json`;
writeFileSync(r(geoPath), JSON.stringify(geo));
writeFileSync(
  r(`src/data/generated/geo-meta.${cc}.json`),
  JSON.stringify(
    {
      country: cc,
      bounds: mainlandBounds,
      regions,
      provinces: provinceMeta,
    },
    null,
    0,
  ),
);

const size = readFileSync(r(geoPath)).length;
console.log(
  `[build-map] ${cc}: ${features.length} provinces, ${regions.length} regions -> ${geoPath} (${(size / 1024).toFixed(0)} KB)`,
);
