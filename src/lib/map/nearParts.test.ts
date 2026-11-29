import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import type { FeatureCollection, MultiPolygon, Position } from "geojson";
import { nearParts } from "./nearParts";

/** A small square (clockwise outer ring, as d3 expects) of `s` degrees at `lng`,`lat`. */
const square = (lng: number, lat: number, s = 0.1): Position[][] => [
  [[lng, lat], [lng, lat + s], [lng + s, lat + s], [lng + s, lat], [lng, lat]],
];

describe("nearParts", () => {
  const main = square(108, 16, 1);

  it("keeps a lone polygon", () => {
    expect(nearParts([main])).toEqual([main]);
  });

  it("drops a part beyond the gap and keeps one within it", () => {
    const near = square(109.5, 16.2); // ~50 km off the main body
    const far = square(112, 16.5); // ~320 km off
    expect(nearParts([near, main, far])).toEqual([near, main]);
  });

  it("follows an island chain hop by hop", () => {
    // Each hop is ~100 km, the far end ~400 km from the main body.
    const chain = [1, 2, 3, 4].map((i) => square(109 + i * 1, 16.5));
    expect(nearParts([main, ...chain])).toHaveLength(5);
  });
});

/** The rule against the geometry the map actually ships. */
describe("nearParts on the shipped provinces", () => {
  const parts = (cc: string, slug: string) => {
    const geo = JSON.parse(readFileSync(`public/geo/${cc}-provinces.json`, "utf8")) as FeatureCollection;
    const f = geo.features.find((x) => (x.properties as { slug: string }).slug === slug);
    const all = (f!.geometry as MultiPolygon).coordinates;
    return { all: all.length, kept: nearParts(all) };
  };
  const lngSpan = (polys: Position[][][]) => {
    const xs = polys.flatMap((p) => p[0].map((q) => q[0]));
    return Math.max(...xs) - Math.min(...xs);
  };

  it("leaves Hoang Sa and Truong Sa out of the framing", () => {
    const dn = parts("vn", "da-nang");
    expect(dn.kept).toHaveLength(1);
    expect(lngSpan(dn.kept)).toBeLessThan(1);
    const kh = parts("vn", "khanh-hoa");
    expect(kh.kept.length).toBeLessThan(kh.all);
    expect(Math.max(...kh.kept.flatMap((p) => p[0].map((q) => q[0])))).toBeLessThan(110);
  });

  it.each([
    ["vn", "ba-ria-vung-tau"], // Con Dao
    ["vn", "kien-giang"], // Phu Quoc, Tho Chu
    ["vn", "binh-thuan"], // Phu Quy
    ["vn", "quang-ninh"],
    ["kr", "gyeongbuk"], // Ulleung
    ["kr", "jeonnam"],
  ])("keeps every island of %s/%s", (cc, slug) => {
    const p = parts(cc, slug);
    expect(p.kept).toHaveLength(p.all);
  });
});
