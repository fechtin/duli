// Build data/geo/jp-provinces.simplified.geojson from the committed Natural Earth extract
// (data/geo/jp-raw.geojson), the input scripts/build-map.mjs reads for the Japan atlas.
//
//   node scripts/build-jp-geo.mjs
//
// Two things happen here that a bare mapshaper call would not do:
//   1. `partFixes` from data/registry/jp.mjs move whole island polygons Natural Earth filed under
//      the wrong prefecture (the Amami islands, Kagoshima's, sit in Okinawa in NE). Each fix states
//      how many parts it expects to move, so a different NE release fails here instead of
//      quietly moving the wrong islands — or none.
//   2. The result is refused if it touches `foreignAdministered` — territory another state
//      administers (see the registry header). A source that draws it fails the build.

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import mapshaper from "mapshaper";
import { partFixes, foreignAdministered, source, provinces } from "../data/registry/jp.mjs";

const r = (p) => resolve(dirname(fileURLToPath(import.meta.url)), "..", p);
/** Share of vertices kept. 25% keeps every inhabited island a destination could sit on. */
const KEEP = "25%";

const raw = JSON.parse(readFileSync(r("data/geo/jp-raw.geojson"), "utf8"));
const parts = (g) => (g.type === "MultiPolygon" ? g.coordinates : [g.coordinates]);
const inBox = ([x, y], [w, s, e, n]) => x >= w && x <= e && y >= s && y <= n;
const centroid = (ring) => {
  const n = ring.length;
  return [ring.reduce((a, p) => a + p[0], 0) / n, ring.reduce((a, p) => a + p[1], 0) / n];
};

const byName = new Map(raw.features.map((f) => [f.properties.name, f]));
const missing = Object.keys(provinces).filter((n) => !byName.has(n));
if (missing.length || raw.features.length !== Object.keys(provinces).length) {
  throw new Error(`[build-jp-geo] source and registry disagree: missing ${missing.join(", ") || "none"}`);
}

for (const fix of partFixes) {
  const from = byName.get(fix.from);
  const to = byName.get(fix.to);
  const moving = parts(from.geometry).filter((p) => inBox(centroid(p[0]), fix.box));
  if (moving.length !== fix.expect) {
    throw new Error(`[build-jp-geo] ${fix.from}→${fix.to}: expected ${fix.expect} parts in box, found ${moving.length}`);
  }
  from.geometry = { type: "MultiPolygon", coordinates: parts(from.geometry).filter((p) => !moving.includes(p)) };
  to.geometry = { type: "MultiPolygon", coordinates: [...parts(to.geometry), ...moving] };
  console.log(`[build-jp-geo] moved ${moving.length} island parts ${fix.from} → ${fix.to}`);
}

const out = await mapshaper.applyCommands(
  `-i in.json -simplify ${KEEP} weighted keep-shapes -o out.json format=geojson precision=0.0001`,
  { "in.json": raw },
);
const simplified = JSON.parse(out["out.json"].toString());

for (const f of simplified.features) {
  for (const p of parts(f.geometry)) {
    for (const pt of p[0]) {
      const hit = foreignAdministered.find((a) => inBox(pt, a.box));
      if (hit) throw new Error(`[build-jp-geo] ${f.properties.name} reaches into ${hit.name}`);
    }
  }
}

writeFileSync(r(source.file), JSON.stringify(simplified));
console.log(`[build-jp-geo] ${simplified.features.length} prefectures → ${source.file} (${(readFileSync(r(source.file)).length / 1024).toFixed(0)} KB)`);
