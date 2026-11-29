// Which parts of a province the camera frames. Pure: lng/lat in, lng/lat out, unit-tested.
//
// A province is drawn whole, every island in it, but framing the whole of it fails where it owns
// a distant archipelago: Da Nang's Hoang Sa (Paracels) sit 330 km offshore and Khanh Hoa's Truong
// Sa (Spratlys) 440 km, so the box spanned hundreds of km of sea and the city shrank to a speck.
//
// The rule is distance, not a list: start from the largest part and keep taking in any part that
// lies within NEAR_GAP_KM of a part already kept (single linkage, so an island chain counts as one
// reach). Measured on the shipped geometry, the farthest island anyone visits joins at 180 km (Con
// Dao, from Vung Tau), Ulleung at 153 km, Phu Quy at 73 km; the nearest archipelago that should
// not pull the camera joins at 331 km (Hoang Sa). 250 km sits in the middle of that gap.

import { geoArea, geoDistance } from "d3-geo";
import type { Position } from "geojson";

/** A part farther than this from everything kept does not pull the camera out to it. */
export const NEAR_GAP_KM = 250;

const EARTH_KM = 6371;

type Polygon = Position[][];

/** Closest approach of two polygons' outer rings, in km (vertex to vertex: the rings are coarse). */
function gapKm(a: Polygon, b: Polygon): number {
  let min = Infinity;
  for (const p of a[0]) for (const q of b[0]) min = Math.min(min, geoDistance(p as [number, number], q as [number, number]));
  return min * EARTH_KM;
}

/**
 * The parts of a MultiPolygon the camera should frame: the largest one plus every part reachable
 * from it in hops of at most `maxGapKm`. Order follows the input.
 */
export function nearParts(polygons: readonly Polygon[], maxGapKm = NEAR_GAP_KM): Polygon[] {
  if (polygons.length < 2) return [...polygons];
  const area = polygons.map((c) => geoArea({ type: "Polygon", coordinates: c }));
  const main = area.indexOf(Math.max(...area));
  const kept = new Set([main]);
  // Prim's walk: each waiting part remembers its closest approach to anything kept so far.
  const reach = new Map<number, number>();
  for (let i = 0; i < polygons.length; i++) if (i !== main) reach.set(i, gapKm(polygons[main], polygons[i]));
  while (reach.size) {
    let next = -1;
    let best = Infinity;
    for (const [i, d] of reach) if (d < best) [next, best] = [i, d];
    if (best > maxGapKm) break;
    kept.add(next);
    reach.delete(next);
    for (const [i, d] of reach) reach.set(i, Math.min(d, gapKm(polygons[next], polygons[i])));
  }
  return polygons.filter((_, i) => kept.has(i));
}
