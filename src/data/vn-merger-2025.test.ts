import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { geoArea } from "d3-geo";
import type { Feature } from "geojson";
import geoVn from "@/data/generated/geo-meta.vn.json";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { VN_MERGED_PROVINCES, mergedProvinceOf } from "./vn-merger-2025";

describe("Vietnam 2025 merger table", () => {
  const oldSlugs = geoVn.provinces.map((p) => p.slug);

  it("has 34 provinces, 11 of them unchanged", () => {
    expect(VN_MERGED_PROVINCES).toHaveLength(34);
    expect(VN_MERGED_PROVINCES.filter((m) => m.members.length === 1)).toHaveLength(11);
  });

  it("places every one of the 63 old provinces in exactly one new province", () => {
    const members = VN_MERGED_PROVINCES.flatMap((m) => m.members);
    expect(members).toHaveLength(63);
    expect(new Set(members)).toEqual(new Set(oldSlugs));
  });

  it("names every new province in every locale", () => {
    for (const [locale, dict] of Object.entries(dictionaries)) {
      for (const m of VN_MERGED_PROVINCES) {
        expect(dict[`province.${m.id}`], `${locale} province.${m.id}`).toBeTruthy();
      }
    }
  });

  it("looks up the new province of an old one", () => {
    expect(mergedProvinceOf("binh-thuan")?.id).toBe("lam-dong");
    expect(mergedProvinceOf("thua-thien-hue")?.id).toBe("hue");
    expect(mergedProvinceOf("seoul")).toBeUndefined();
  });
});

describe("Vietnam 2025 geometry", () => {
  const geo = JSON.parse(readFileSync(resolve("public/geo/vn-provinces.json"), "utf8")) as {
    features: Feature[];
    merged: Feature[];
  };

  it("ships the 34 dissolved provinces next to the 63 old ones", () => {
    expect(geo.features).toHaveLength(63);
    expect(geo.merged.map((f) => (f.properties as { id: string }).id)).toEqual(VN_MERGED_PROVINCES.map((m) => m.id));
  });

  it("each new province covers the same area as its old members (no slivers, no winding flips)", () => {
    const oldArea = new Map(geo.features.map((f) => [(f.properties as { slug: string }).slug, geoArea(f)]));
    for (const f of geo.merged) {
      const { members } = f.properties as { members: string[] };
      const sum = members.reduce((s, m) => s + (oldArea.get(m) ?? 0), 0);
      expect(geoArea(f)).toBeLessThan(0.5);
      expect(Math.abs(geoArea(f) - sum) / sum).toBeLessThan(0.01);
    }
  });
});
