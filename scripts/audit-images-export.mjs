// Export a flat seed -> metadata map for the image audit. Run:
//   node --experimental-strip-types scripts/audit-images-export.mjs [vn|kr|…]
// Photos come from the manifest (`dest` + `order`, 045); a caption belongs to its photo and lives
// in the i18n overlays (scripts/apply-captions.mjs), so it is not exported here.
import { writeFileSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { ATLAS_CONTENT } from "../src/data/atlases.ts";
import { DEFAULT_COUNTRY, parseCountry } from "../src/lib/country/names.ts";
import { photosOf } from "./lib/photo-store.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const r = (p) => resolve(__dirname, "..", p);
const cc = parseCountry(process.argv[2]) ?? DEFAULT_COUNTRY;
const destinations = ATLAS_CONTENT[cc].destinations;
const geo = JSON.parse(readFileSync(r(`src/data/generated/geo-meta.${cc}.json`), "utf8"));
const provinceEn = new Map(geo.provinces.map((p) => [p.slug, p.nameEn]));
const manifest = JSON.parse(readFileSync(r("src/data/generated/image-manifest.json"), "utf8"));

const rows = [];
for (const d of destinations) {
  photosOf(manifest, d.id).forEach(([seed, m], i) => {
    rows.push({
      seed,
      role: i === 0 ? "hero" : "gallery",
      destId: d.id,
      destName: d.name,
      destNameEn: d.nameEn,
      province: d.provinceSlug,
      provinceEn: provinceEn.get(d.provinceSlug) ?? "",
      type: d.type,
      lat: d.lat,
      lng: d.lng,
      file: r("public" + m.src),
      credit: m.credit ?? "",
      license: m.license ?? "",
    });
  });
}
writeFileSync(r("scripts/.audit-rows.json"), JSON.stringify(rows, null, 0));
const withPhoto = new Set(rows.map((x) => x.destId)).size;
console.log(`[${cc}] exported ${rows.length} photos · ${withPhoto}/${destinations.length} destinations have one`);
