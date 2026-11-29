import { describe, expect, it } from "vitest";
import { resolveRoute, suggestionQueries } from "./route";

const provinces = new Set(["ha-giang", "quang-nam"]);
const isProvince = (slug: string) => provinces.has(slug);
const route = (segments: string[], head: string | null = null) => resolveRoute(segments, head, isProvince);

describe("resolveRoute", () => {
  it("resolves the pages a URL can name", () => {
    expect(route([])).toEqual({ kind: "section", section: "today" });
    expect(route(["map"])).toEqual({ kind: "section", section: "map" });
    expect(route(["trips"])).toEqual({ kind: "section", section: "trips" });
    expect(route(["food"])).toEqual({ kind: "food", dish: null });
    expect(route(["food", "cao-lau"])).toEqual({ kind: "food", dish: "cao-lau" });
    expect(route(["ha-giang"])).toEqual({ kind: "province", province: "ha-giang", place: null });
    expect(route(["quang-nam", "hoi-an"])).toEqual({ kind: "province", province: "quang-nam", place: "hoi-an" });
  });

  it("names an unknown province instead of falling back to the feed", () => {
    expect(route(["khong-co-tinh-nay"])).toEqual({ kind: "notFound", missing: "province", slug: "khong-co-tinh-nay" });
    expect(route(["khong-co-tinh-nay", "hoi-an"])).toMatchObject({ kind: "notFound", missing: "province" });
  });

  it("treats an unknown country prefix and a child of a tab landing as dead", () => {
    expect(route([], "xx")).toEqual({ kind: "notFound", missing: "page", slug: "xx" });
    expect(route(["map", "x"])).toEqual({ kind: "notFound", missing: "page", slug: "x" });
    expect(route(["trips", "x"])).toMatchObject({ kind: "notFound", missing: "page" });
  });
});

describe("suggestionQueries", () => {
  it("drops trailing words down to two, longest first", () => {
    expect(suggestionQueries("cao-lau-hoi-an")).toEqual(["cao lau hoi an", "cao lau hoi", "cao lau"]);
    expect(suggestionQueries("ha-giangg")).toEqual(["ha giangg"]);
  });

  it("searches a single word only when it is long enough to mean something", () => {
    expect(suggestionQueries("hanoi")).toEqual(["hanoi"]);
    expect(suggestionQueries("pho")).toEqual([]);
    expect(suggestionQueries("%E1%BA%A9m-th%E1%BB%B1c")).toEqual(["ẩm thực"]);
  });
});
