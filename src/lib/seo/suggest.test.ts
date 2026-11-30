import { describe, expect, it } from "vitest";
import { getProvinces } from "@/lib/api/content";
import type { DestinationLight, Dish } from "@/lib/types";
import { distance, suggestFor } from "./suggest";

const place = (id: string, name: string, nameEn: string, provinceSlug: string): DestinationLight => ({
  id, slug: id, provinceSlug, name, nameEn, type: "nature", lng: 0, lat: 0, summary: "", tags: [], badges: [], featured: false,
});
const dish = (id: string, name: string, nameEn: string, originProvince: string): Dish => ({
  id, name, nameEn, emoji: "", summary: "", story: "", originProvince, provinceSlugs: [originProvince],
  ingredients: [], flavor: "", bestTime: "", tags: [],
});

const vn = getProvinces("vn");
const kr = getProvinces("kr");
const vnPlaces = [place("ho-xuan-huong", "Hồ Xuân Hương", "Xuan Huong Lake", "lam-dong")];
const vnDishes = [dish("cao-lau", "Cao lầu", "Cao lau noodles", "quang-nam"), dish("bun-bo-hue", "Bún bò Huế", "Hue beef noodles", "thua-thien-hue")];
const top = (slug: string, cc: "vn" | "kr" = "vn") =>
  suggestFor(slug, cc === "vn" ? vn : kr, cc === "vn" ? vnPlaces : [], cc === "vn" ? vnDishes : [])[0];

describe("suggestFor", () => {
  it("finds a province through its nickname", () => {
    expect(top("hanoi")).toMatchObject({ kind: "province", id: "ha-noi" });
    expect(top("da-lat")).toMatchObject({ kind: "province", id: "lam-dong" });
  });

  it("falls back to a typo match on slugs and names", () => {
    expect(top("lam-dongg")).toMatchObject({ kind: "province", id: "lam-dong" });
    expect(top("jejuu", "kr")).toMatchObject({ kind: "province", id: "jeju" });
    expect(top("cao-lauu")).toMatchObject({ kind: "dish", id: "cao-lau" });
    expect(top("ho-xuan-huongg")).toMatchObject({ kind: "destination", id: "ho-xuan-huong" });
    // A transposition is one edit, not two.
    expect(top("bun-bo-hue".replace("hue", "heu"))).toMatchObject({ kind: "dish", id: "bun-bo-hue" });
  });

  it("suggests nothing for a slug too short or too far from anything", () => {
    expect(suggestFor("xyz", vn, vnPlaces, vnDishes)).toEqual([]);
    expect(suggestFor("qwertyuiop", vn, vnPlaces, vnDishes)).toEqual([]);
  });
});

describe("distance", () => {
  it("counts edits and transpositions, capped just past the budget", () => {
    expect(distance("jeju", "jejuu", 1)).toBe(1);
    expect(distance("hanoi", "hnaoi", 1)).toBe(1);
    expect(distance("abc", "xyz", 1)).toBe(2);
    expect(distance("lamdong", "lamdong", 2)).toBe(0);
  });
});
