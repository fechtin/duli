import { geoMercator, geoPath } from "d3-geo";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import type { RegionId } from "@/lib/types";
import { nearParts } from "./nearParts";

export interface ProvinceShape {
  slug: string;
  name: string;
  nameEn: string;
  regionId: RegionId;
  regionName: string;
  color: string;
  d: string;
  /** Projected label/marker anchor (px in map space). */
  cx: number;
  cy: number;
  /**
   * Projected bbox [x0, y0, x1, y1] (px in map space) of the province's main body and the islands
   * within reach of it (nearParts): what the camera frames. A distant archipelago is drawn with the
   * province but left out of this box.
   */
  bbox: [number, number, number, number];
}

/** A post-2025 Vietnamese province: one outline drawn over several old (hit-testable) shapes. */
export interface MergedShape {
  id: string;
  /** Old province slugs inside it — what the map selects and the panels are keyed by. */
  members: string[];
  regionId: RegionId;
  d: string;
  cx: number;
  cy: number;
}

export interface MapModel {
  width: number;
  height: number;
  provinces: ProvinceShape[];
  /** Vietnam only: the 34 provinces of 1 July 2025 (see src/data/vn-merger-2025.ts). */
  merged: MergedShape[];
  /**
   * Projected bbox [x0, y0, x1, y1] of everything drawn, the distant archipelagos included
   * (Hoang Sa, Truong Sa, Dokdo): what the country overview frames. `width` x `height` is only the
   * mainland box, which the Truong Sa reach far past to the east and south.
   */
  extent: [number, number, number, number];
  /** Project [lng, lat] into map px space. */
  project: (lnglat: [number, number]) => [number, number];
}

interface ProvinceProps {
  slug: string;
  name: string;
  nameEn: string;
  regionId: RegionId;
  regionName: string;
  color: string;
  centroid: [number, number];
}

const BASE_W = 1000;

/** The part of a province's geometry the camera frames (see nearParts). */
function framedPart(g: Geometry): Geometry {
  if (g.type !== "MultiPolygon") return g;
  return { type: "MultiPolygon", coordinates: nearParts(g.coordinates) };
}

/** Build projected SVG geometry for the whole country, framed on the mainland. */
export function buildMapModel(geo: FeatureCollection): MapModel {
  const [w, s, e, n] = (geo.bbox ?? [102, 8.3, 110.2, 23.5]) as number[];
  // A MultiPoint frame (not a polygon) — winding-free, so d3 reads the mainland box
  // correctly instead of mistaking it for the whole globe.
  const frame: Feature<Geometry> = {
    type: "Feature",
    properties: {},
    geometry: { type: "MultiPoint", coordinates: [[w, s], [e, n]] },
  };

  // fitWidth already lands the frame's top-left at (0, 0), so no extra translate is needed.
  const projection = geoMercator().fitWidth(BASE_W, frame as Feature);
  const path = geoPath(projection);

  const fb = path.bounds(frame as Feature);
  const width = fb[1][0] - fb[0][0];
  const height = fb[1][1] - fb[0][1];

  const provinces: ProvinceShape[] = [];
  for (const f of geo.features) {
    const p = f.properties as unknown as ProvinceProps;
    const d = path(f as Feature) ?? "";
    const [px, py] = projection(p.centroid) ?? [0, 0];
    const b = path.bounds(framedPart(f.geometry));
    provinces.push({
      slug: p.slug,
      name: p.name,
      nameEn: p.nameEn,
      regionId: p.regionId,
      regionName: p.regionName,
      color: p.color,
      d,
      cx: px,
      cy: py,
      bbox: [b[0][0], b[0][1], b[1][0], b[1][1]],
    });
  }

  const merged: MergedShape[] = [];
  for (const f of (geo as { merged?: Feature[] }).merged ?? []) {
    const p = f.properties as { id: string; members: string[]; regionId: RegionId; centroid: [number, number] };
    const [px, py] = projection(p.centroid) ?? [0, 0];
    merged.push({ id: p.id, members: p.members, regionId: p.regionId, d: path(f) ?? "", cx: px, cy: py });
  }

  const project = (lnglat: [number, number]): [number, number] => {
    const p = projection(lnglat);
    return p ? [p[0], p[1]] : [0, 0];
  };

  const eb = path.bounds(geo);
  const extent: [number, number, number, number] = [eb[0][0], eb[0][1], eb[1][0], eb[1][1]];

  return { width, height, provinces, merged, extent, project };
}
