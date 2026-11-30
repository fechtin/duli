import { describe, it, expect } from "vitest";
import { DatabaseSync } from "node:sqlite";
import { candidateSql, likeParams, mergeHits, rankByName, search, type SearchHit } from "./search";
import type { D1Like } from "./db";

interface Row { name: string; name_en: string; slug: string }
const row = (name: string, name_en: string, slug: string): Row => ({ name, name_en, slug });
const names = (r: Row) => [r.name, r.name_en, r.slug.replace(/-/g, " ")];
const rank = (rows: Row[], q: string, limit = 10) => rankByName(rows, q, names, limit).map((r) => r.row.name);

describe("rankByName", () => {
  const places = [
    row("Chợ đêm Hội An", "Hoi An Night Market", "cho-dem-hoi-an"),
    row("Hội An", "Hoi An", "hoi-an"),
    row("Phố cổ Hội An", "Hoi An Ancient Town", "pho-co-hoi-an"),
    row("Hội An xưa", "Old Hoi An", "hoi-an-xua"),
  ];

  it("puts the exact name first, then prefix, then word start (shorter first)", () => {
    expect(rank(places, "hoi an")).toEqual(["Hội An", "Hội An xưa", "Phố cổ Hội An", "Chợ đêm Hội An"]);
  });

  it("is diacritic-insensitive and honours marks when they are typed", () => {
    expect(rank(places, "Hội An")[0]).toBe("Hội An");
    const pho = [row("Phong Nha", "Phong Nha", "phong-nha"), row("Phở bò", "Beef pho", "pho-bo")];
    // Typed marks outrank a folded-only hit; the folded one still shows, below.
    expect(rank(pho, "phở")).toEqual(["Phở bò", "Phong Nha"]);
    // Unaccented: "pho" is a whole word in "pho bo", only a prefix of "phong".
    expect(rank(pho, "pho")).toEqual(["Phở bò", "Phong Nha"]);
  });

  it("breaks a tie by the shorter name, deterministically", () => {
    const rows = [row("Bún chả Hà Nội", "", "bun-cha-ha-noi"), row("Bún chả", "", "bun-cha"), row("Bún chả cá", "", "bun-cha-ca")];
    expect(rank(rows, "bun")).toEqual(["Bún chả", "Bún chả cá", "Bún chả Hà Nội"]);
    expect(rank([...rows].reverse(), "bun")).toEqual(rank(rows, "bun"));
  });

  it("drops rows that do not match and applies the limit after ranking", () => {
    expect(rank(places, "sapa")).toEqual([]);
    expect(rank(places, "hoi an", 1)).toEqual(["Hội An"]);
  });
});

describe("mergeHits", () => {
  const hit = (kind: SearchHit["kind"], title: string, score: number) =>
    ({ row: { kind, id: title, title, subtitle: "", provinceSlug: "" }, score, name: title });

  it("orders across kinds by score, the broader kind first on a tie", () => {
    const merged = mergeHits([
      [hit("province", "Hải Phòng", 55)],
      [hit("destination", "Phố Hiến", 59)],
      [hit("dish", "Phở bò", 59)],
    ]);
    expect(merged.map((h) => h.title)).toEqual(["Phố Hiến", "Phở bò", "Hải Phòng"]);
  });
});

describe("likeParams", () => {
  it("escapes LIKE wildcards in what the user typed", () => {
    expect(likeParams("50%_off")[3]).toBe("%50\\%\\_off%");
  });
});

// The SQL itself, run on SQLite (what D1 is): an exact match must survive the candidate LIMIT
// even when more contains-matches exist than the LIMIT holds.
describe("search (SQLite)", () => {
  const sqlite = new DatabaseSync(":memory:");
  sqlite.exec(`
    CREATE TABLE provinces (slug TEXT, name TEXT, name_en TEXT, region_name TEXT, country TEXT);
    CREATE TABLE destinations (id TEXT, slug TEXT, name TEXT, name_en TEXT, province_slug TEXT, country TEXT);
    CREATE TABLE dishes (id TEXT, slug TEXT, name TEXT, name_en TEXT, origin_province TEXT, emoji TEXT, country TEXT);
  `);
  const dest = sqlite.prepare("INSERT INTO destinations VALUES (?, ?, ?, ?, 'x', 'vn')");
  for (let i = 0; i < 60; i++) dest.run(`p${i}`, `cho-pho-${i}`, `Chợ phố số ${i}`, `Street market ${i}`);
  dest.run("da-lat-city", "da-lat", "Đà Lạt", "Da Lat");
  dest.run("dalat-market", "cho-da-lat", "Chợ Đà Lạt", "Da Lat Market");
  sqlite.prepare("INSERT INTO dishes VALUES (?, ?, ?, ?, 'ha-noi', '🍜', 'vn')").run("pho-bo", "pho-bo", "Phở bò", "Beef pho");
  sqlite.prepare("INSERT INTO provinces VALUES ('hai-phong', 'Hải Phòng', 'Hai Phong', 'Đông Bắc', 'vn')").run();
  sqlite.prepare("INSERT INTO provinces VALUES ('lam-dong', 'Lâm Đồng', 'Lam Dong', 'Tây Nguyên', 'vn')").run();

  const db: D1Like = {
    prepare: (sql) => {
      const stmt = sqlite.prepare(sql);
      const run = (args: unknown[]) => ({ results: stmt.all(...(args as string[])) as never[] });
      return {
        bind: (...args) => ({ all: async () => run(args), first: async () => null }),
        all: async () => run([]),
      };
    },
  };

  it("builds one statement per table", () => {
    expect(candidateSql("id", "dishes")).toContain("FROM dishes WHERE country = ?1");
  });

  it("finds an unaccented query and ranks the exact match first", async () => {
    const hits = await search(db, "da lat", "vn");
    expect(hits.slice(0, 2).map((h) => h.id)).toEqual(["da-lat-city", "dalat-market"]);
  });

  it("keeps the exact dish ahead of sixty contains-matches, with no emoji in its title", async () => {
    const hits = await search(db, "pho", "vn");
    expect(hits[0]).toMatchObject({ kind: "dish", id: "pho-bo", title: "Phở bò" });
    expect(hits.filter((h) => h.kind === "destination")).toHaveLength(8);
  });

  it("resolves a nickname to its province, as the client does", async () => {
    const hits = await search(db, "dalat", "vn");
    expect(hits.map((h) => h.id)).toEqual(["lam-dong"]);
  });

  sqlite.prepare("INSERT INTO provinces VALUES ('thua-thien-hue', 'Thừa Thiên Huế', 'Thua Thien Hue', 'Bắc Trung Bộ', 'vn')").run();
  const hueDish = sqlite.prepare("INSERT INTO dishes VALUES (?, ?, ?, ?, 'thua-thien-hue', '', 'vn')");
  hueDish.run("com-hen", "com-hen", "Cơm hến", "Clam rice");
  hueDish.run("bun-bo-hue", "bun-bo-hue", "Bún bò Huế", "Hue beef noodles");
  sqlite.prepare("INSERT INTO dishes VALUES ('hue-tea', 'hue-tea', 'Hue tea', 'Hue tea', 'ha-noi', '', 'vn')").run();

  it("finds dishes by their home province, after the province and the name matches", async () => {
    const hits = await search(db, "hue", "vn");
    // Name hits first ("Hue tea" by prefix, "Hue beef noodles" by its English prefix), then the
    // province, then the dish that only its province names.
    expect(hits.map((h) => h.id)).toEqual(["hue-tea", "bun-bo-hue", "thua-thien-hue", "com-hen"]);
    // Typed with its marks, the province still surfaces its dishes.
    expect((await search(db, "Huế", "vn")).map((h) => h.id)).toContain("com-hen");
  });

  it("localises the dish subtitle, falling back to Vietnamese", async () => {
    const sub = async (locale?: string) => (await search(db, "pho bo", "vn", locale))[0].subtitle;
    expect(await sub("en")).toBe("Food");
    expect(await sub("ko")).toBe("음식");
    expect(await sub()).toBe("Ẩm thực");
    expect(await sub("xx")).toBe("Ẩm thực");
  });

  it("returns nothing for a blank query", async () => {
    expect(await search(db, "   ", "vn")).toEqual([]);
  });
});
