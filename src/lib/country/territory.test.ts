import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { COUNTRY_ORDER } from "./names";

// What each atlas draws as its own territory, checked on the SHIPPED geometry (public/geo), not on
// the source: a rebuild from a different release, or a hand edit, has to get past this too.
//
// The rule (decided 2026-12-03, 051): draw territory as ADMINISTERED. A registry lists the boxes
// another state administers as `foreignAdministered`; no part of the atlas may reach into one.
// China's Hainan rule (no Hoàng Sa, no Trường Sa, no nine-dash line) is meant to land here too.

type Box = [number, number, number, number];
interface Registry {
  foreignAdministered?: { name: string; box: Box }[];
  mainlandBounds: Box;
}
interface Shipped {
  features: { properties: { slug: string }; geometry: { coordinates: number[][][][] } }[];
}

const ROOT = process.cwd();
const shipped = (cc: string): Shipped => JSON.parse(readFileSync(join(ROOT, `public/geo/${cc}-provinces.json`), "utf8"));
const registry = async (cc: string): Promise<Registry> => import(join(ROOT, `data/registry/${cc}.mjs`));
const inBox = ([x, y]: number[], [w, s, e, n]: Box) => x >= w && x <= e && y >= s && y <= n;
const points = (f: Shipped["features"][number]) => f.geometry.coordinates.flatMap((poly) => poly.flat());

/** Even-odd test against a polygon's outer ring. */
function inRing([x, y]: number[], ring: number[][]): boolean {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
const owner = (geo: Shipped, pt: number[]) =>
  geo.features.find((f) => f.geometry.coordinates.some((poly) => inRing(pt, poly[0])))?.properties.slug;

describe("territory is drawn as administered", () => {
  it.each(COUNTRY_ORDER)("%s reaches into no territory another state administers", async (cc) => {
    const { foreignAdministered = [] } = await registry(cc);
    const geo = shipped(cc);
    const hits = foreignAdministered.flatMap((a) =>
      geo.features.filter((f) => points(f).some((pt) => inBox(pt, a.box))).map((f) => `${f.properties.slug} → ${a.name}`),
    );
    expect(hits).toEqual([]);
  });
});

describe("Japan", () => {
  const geo = shipped("jp");

  it("files the Amami islands under Kagoshima, not Okinawa (Natural Earth has them wrong)", () => {
    expect(owner(geo, [129.45, 28.33])).toBe("kagoshima"); // Amami Ōshima
    expect(owner(geo, [128.43, 27.04])).toBe("kagoshima"); // Yoron
    expect(owner(geo, [127.95, 26.6])).toBe("okinawa"); // Okinawa Island (Nago)
    expect(owner(geo, [124.17, 24.4])).toBe("okinawa"); // Ishigaki
  });

  it("frames the whole of Okinawa in the national overview, Yonaguni included", async () => {
    const { mainlandBounds } = await registry("jp");
    for (const pt of [[123.0, 24.45], [145.5, 45.4], [141.3, 45.2]]) expect(inBox(pt, mainlandBounds), String(pt)).toBe(true);
  });
});
