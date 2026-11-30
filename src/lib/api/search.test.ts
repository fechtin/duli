import { describe, it, expect } from "vitest";
import { searchContent, normalize } from "./search";
import type { DestinationLight, Dish, ProvinceMeta } from "@/lib/types";

const provinces: ProvinceMeta[] = [
  { slug: "ho-chi-minh", name: "TP. Hồ Chí Minh", nameEn: "Ho Chi Minh City", regionId: "southeast", regionName: "Đông Nam Bộ", color: "#000", centroid: [106.7, 10.8] },
  { slug: "ha-noi", name: "Hà Nội", nameEn: "Hanoi", regionId: "red-river-delta", regionName: "Đồng bằng sông Hồng", color: "#000", centroid: [105.8, 21] },
  { slug: "quang-ninh", name: "Quảng Ninh", nameEn: "Quang Ninh", regionId: "northeast", regionName: "Đông Bắc", color: "#000", centroid: [107, 21] },
  { slug: "quang-nam", name: "Quảng Nam", nameEn: "Quang Nam", regionId: "south-central-coast", regionName: "Duyên hải Nam Trung Bộ", color: "#000", centroid: [108, 15.8] },
];

const place = (id: string, name: string, nameEn: string, provinceSlug: string): DestinationLight => ({
  id, slug: id, provinceSlug, name, nameEn, type: "unesco", lng: 0, lat: 0, summary: "", tags: ["culture"], badges: [], featured: false,
});

const destinations: DestinationLight[] = [
  place("hoi-an-ancient-town", "Phố cổ Hội An", "Hoi An Ancient Town", "quang-nam"),
  place("pho-co-ha-noi", "Phố cổ Hà Nội", "Hanoi Old Quarter", "ha-noi"),
  place("pho-co-dong-van", "Phố cổ Đồng Văn", "Dong Van Old Quarter", "ha-noi"),
  place("pho-di-bo-nguyen-hue", "Phố đi bộ Nguyễn Huệ", "Nguyen Hue Walking Street", "ho-chi-minh"),
  place("pho-bien", "Phố biển", "Sea street", "quang-ninh"),
  place("pho-hien", "Phố Hiến", "Pho Hien", "ha-noi"),
  place("pho-tay", "Phố Tây Bùi Viện", "Bui Vien Street", "ho-chi-minh"),
  place("pho-sach", "Phố sách", "Book Street", "ha-noi"),
  place("pho-den-long", "Phố đèn lồng", "Lantern Street", "quang-nam"),
  place("pho-co-bac-ha", "Phố cổ Bắc Hà", "Bac Ha Old Town", "quang-ninh"),
  place("ho-guom", "Hồ Gươm", "Hoan Kiem Lake", "ha-noi"),
  place("chua-pho-minh", "Chùa Phổ Minh", "Pho Minh Pagoda", "ha-noi"),
  place("phong-nha", "Động Phong Nha", "Phong Nha Cave", "quang-ninh"),
];

const dish = (id: string, name: string, nameEn: string, originProvince: string, ingredients: string[] = []): Dish => ({
  id, name, nameEn, emoji: "🍜", summary: "", story: "", originProvince, provinceSlugs: [originProvince],
  ingredients, flavor: "", bestTime: "", tags: ["noodle"],
});

const dishes: Dish[] = [
  dish("pho-bo", "Phở bò", "Beef pho", "ha-noi", ["bánh phở", "thịt bò"]),
  dish("pho-cuon", "Phở cuốn", "Rolled pho", "ha-noi"),
  dish("com-ga-hoi-an", "Cơm gà Hội An", "Hoi An chicken rice", "quang-nam"),
  dish("cao-lau", "Cao lầu", "Cao lau noodles", "quang-nam"),
];

const run = (q: string, limit = 8) => searchContent(q, provinces, destinations, limit, dishes);

describe("normalize", () => {
  it("strips Vietnamese diacritics and lowercases", () => {
    expect(normalize("Sài Gòn")).toBe("sai gon");
    expect(normalize("Đà Nẵng")).toBe("da nang");
  });
});

describe("searchContent", () => {
  it("returns nothing for an empty query", () => {
    expect(searchContent("", provinces, destinations)).toEqual([]);
  });

  it("resolves the 'saigon' alias to Hồ Chí Minh", () => {
    const top = searchContent("saigon", provinces, destinations)[0];
    expect(top.kind).toBe("province");
    expect(top.id).toBe("ho-chi-minh");
  });

  it("resolves the 'halong' alias to Quảng Ninh", () => {
    expect(searchContent("halong", provinces, destinations)[0].id).toBe("quang-ninh");
  });

  it("is diacritic-tolerant for destinations", () => {
    const results = searchContent("hoi an", provinces, destinations);
    expect(results.some((r) => r.id === "hoi-an-ancient-town")).toBe(true);
  });

  it("ranks an exact province match first", () => {
    const top = searchContent("Hà Nội", provinces, destinations)[0];
    expect(top.id).toBe("ha-noi");
  });
});

describe("searchContent ranking", () => {
  it("'phở' puts the dishes spelled phở above places that only fold to 'pho'", () => {
    const r = run("phở");
    expect(r[0].kind).toBe("dish");
    expect(r.slice(0, 2).map((x) => x.id).sort()).toEqual(["pho-bo", "pho-cuon"]);
    const firstPlace = r.findIndex((x) => x.kind === "destination");
    expect(firstPlace).toBeGreaterThan(1);
  });

  it("'phố' (other diacritic) puts the streets first", () => {
    const r = run("phố");
    expect(r[0].kind).toBe("destination");
    expect(r[0].title.startsWith("Phố")).toBe(true);
  });

  it("'pho' without diacritics finds both dishes and places", () => {
    const r = run("pho");
    expect(r.some((x) => x.id === "pho-bo")).toBe(true);
    expect(r.some((x) => x.kind === "destination")).toBe(true);
  });

  it("one kind cannot crowd out another when there are many matches", () => {
    // Ten places fold to "pho" and outscore nothing, yet the two dishes keep their rows.
    const r = run("pho", 4);
    expect(r).toHaveLength(4);
    expect(r.filter((x) => x.kind === "destination").length).toBeLessThanOrEqual(3);
    expect(r.some((x) => x.kind === "dish")).toBe(true);
  });

  it("fills the free rows from the crowded kind when the others run out", () => {
    const r = searchContent("pho", provinces, destinations, 8, []);
    expect(r).toHaveLength(8);
    expect(r.every((x) => x.kind === "destination")).toBe(true);
  });

  it("'hoi an' finds Phố cổ Hội An and Cơm gà Hội An", () => {
    const ids = run("hoi an").map((x) => x.id);
    expect(ids).toContain("hoi-an-ancient-town");
    expect(ids).toContain("com-ga-hoi-an");
  });

  it("'hội an' lists the Hội An places before Quảng Nam, found only via its nickname", () => {
    for (const query of ["hội an", "hoi an"]) {
      const ids = run(query).map((x) => x.id);
      const province = ids.indexOf("quang-nam");
      expect(province).toBeGreaterThan(-1);
      expect(ids.indexOf("hoi-an-ancient-town")).toBeLessThan(province);
      expect(ids.indexOf("com-ga-hoi-an")).toBeLessThan(province);
    }
  });

  it("'ha noi' ranks the province Hà Nội first, above places named after it", () => {
    const r = run("ha noi");
    expect(r[0]).toMatchObject({ kind: "province", id: "ha-noi" });
    expect(r.some((x) => x.id === "pho-co-ha-noi")).toBe(true);
  });

  it("a whole-word name hit beats a longer word and an English-name hit", () => {
    const ids = run("pho", 20).filter((x) => x.kind === "destination").map((x) => x.id);
    expect(ids.indexOf("pho-co-ha-noi")).toBeLessThan(ids.indexOf("phong-nha"));
    expect(ids.indexOf("pho-co-ha-noi")).toBeLessThan(ids.indexOf("chua-pho-minh"));
  });

  it("prefers a name prefix to a mid-name hit", () => {
    const r = run("cao");
    expect(r[0].id).toBe("cao-lau");
  });

  it("matches a word inside a name, and falls back to ingredients", () => {
    expect(run("bò")[0].id).toBe("pho-bo");
    expect(run("phở bò")[0].id).toBe("pho-bo");
    expect(run("thit bo").map((x) => x.id)).toEqual(["pho-bo"]);
  });

  it("finds a dish by its home province, below the province and the name hits", () => {
    const ids = run("quang nam", 20).map((x) => x.id);
    expect(ids[0]).toBe("quang-nam");
    expect(ids).toContain("cao-lau");
    expect(ids.indexOf("com-ga-hoi-an")).toBeGreaterThan(0);
    // A nickname of the province counts too.
    expect(run("hoian", 20).map((x) => x.id)).toContain("cao-lau");
  });

  it("dish titles carry no emoji and name their province", () => {
    const d = run("cao lau").find((x) => x.kind === "dish")!;
    expect(d.title).toBe("Cao lầu");
    expect(d.subtitle).toBe("Quảng Nam");
    expect(run("phở").every((x) => !/\p{Extended_Pictographic}/u.test(x.title))).toBe(true);
  });
});
