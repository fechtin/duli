import { aliasOf, homeScore, nameScore, normalize, provinceScore } from "../src/lib/api/search";
import { translate, type Locale } from "../src/lib/i18n/dictionaries";
import type { D1Like } from "./db";

/**
 * `/api/search` — the Worker's half of search. The SPA searches its loaded content itself
 * (`searchContent`); this endpoint answers everyone else, and must rank the same way.
 *
 * Two steps, because neither can do the job alone:
 * - SQL finds candidates and orders them coarsely (exact, prefix, word start, contains) so that
 *   the LIMIT never cuts an exact match off behind arbitrary contains-matches. SQLite cannot
 *   fold diacritics, so the folded query is also matched against `slug`, which is the folded
 *   name ("hoi an" finds "Hoi An" spelled with its marks through "hoi-an-...").
 * - `rankByName` then scores every candidate with the client's own `nameScore`, so a query that
 *   carries diacritics keeps the meaning it has in the app.
 *
 * Dishes are also found through their home province ("hue" -> the Hue dishes): a second query
 * fetches the dishes of the provinces that matched, scored with the client's `homeScore`, which
 * keeps them below the province itself and below any dish whose own name matches.
 */

export type SearchKind = "province" | "destination" | "dish";

export interface SearchHit {
  kind: SearchKind;
  id: string;
  title: string;
  subtitle: string;
  provinceSlug: string;
}

/** Rows fetched per kind before ranking; the coarse SQL order keeps the best ones inside it. */
const CANDIDATES = 40;
const LIMITS: Record<SearchKind, number> = { province: 6, destination: 8, dish: 5 };
// On an equal score the broader thing comes first, as in the client.
const KIND_ORDER: Record<SearchKind, number> = { province: 0, destination: 1, dish: 2 };

export interface Ranked<T> {
  row: T;
  score: number;
  name: string;
}

/**
 * Score rows by their names (the first is the displayed one), drop non-matches, and order them
 * deterministically: higher score, then the shorter name (the closer match to what was typed),
 * then alphabetical. Pure, so it is unit-tested without D1.
 */
export function rankByName<T>(
  rows: T[],
  query: string,
  names: (row: T) => string[],
  limit: number,
  score: (query: string, names: string[], row: T) => number = nameScore,
): Ranked<T>[] {
  return rows
    .map((row): Ranked<T> => {
      const n = names(row);
      return { row, score: score(query, n, row), name: n[0] ?? "" };
    })
    .filter((r) => r.score > 0)
    .sort(byRank)
    .slice(0, limit);
}

const byRank = <T>(a: Ranked<T>, b: Ranked<T>) =>
  b.score - a.score || a.name.length - b.name.length || a.name.localeCompare(b.name);

/**
 * Merge the per-kind lists into one, best first, so a strong dish hit is not buried under
 * provinces; on an equal score the broader kind leads, as in the client.
 */
export function mergeHits(lists: Ranked<SearchHit>[][]): SearchHit[] {
  return lists
    .flat()
    .sort((a, b) => b.score - a.score || KIND_ORDER[a.row.kind] - KIND_ORDER[b.row.kind] || byRank(a, b))
    .map((r) => r.row);
}

const as = <T>(ranked: Ranked<T>[], hit: (row: T) => SearchHit): Ranked<SearchHit>[] =>
  ranked.map((r) => ({ ...r, row: hit(r.row) }));

const escapeLike = (s: string) => s.replace(/[\\%_]/g, (c) => `\\${c}`);

/**
 * LIKE patterns for one query: as typed (lowercase, marks kept), folded, and folded as a slug.
 * Bound positionally as ?2..?13 by `candidateSql`; ?1 is the country, ?14 a nickname's slug.
 */
export function likeParams(raw: string): string[] {
  const typed = escapeLike(raw.normalize("NFC").toLowerCase().trim());
  const folded = escapeLike(normalize(raw));
  const slug = escapeLike(normalize(raw).replace(/\s+/g, "-"));
  const tiers = (q: string, sep: string) => [q, `${q}%`, `%${sep}${q}%`, `%${q}%`];
  return [...tiers(typed, " "), ...tiers(folded, " "), ...tiers(slug, "-")];
}

/**
 * Candidate query for one table: matching rows, exact before prefix before word start before
 * contains. With `alias`, the row whose slug is ?14 counts as an exact match (nicknames such as
 * "dalat" share no letters with the province they name).
 */
export function candidateSql(columns: string, table: string, alias = false): string {
  const name = "lower(name)";
  const en = "lower(name_en)";
  const tier = (i: number, op: "=" | "LIKE") => {
    const esc = op === "LIKE" ? " ESCAPE '\\'" : "";
    return `${name} ${op} ?${2 + i}${esc} OR ${en} ${op} ?${6 + i}${esc} OR slug ${op} ?${10 + i}${esc}`;
  };
  const nick = alias ? " OR slug = ?14" : "";
  return (
    `SELECT ${columns} FROM ${table} WHERE country = ?1 AND (${tier(3, "LIKE")}${nick}) ` +
    `ORDER BY CASE WHEN ${tier(0, "=")}${nick} THEN 0 WHEN ${tier(1, "LIKE")} THEN 1 ` +
    `WHEN ${tier(2, "LIKE")} THEN 2 ELSE 3 END, length(name), name LIMIT ${CANDIDATES}`
  );
}

const slugWords = (slug: string) => slug.replace(/-/g, " ");

type DishRow = { id: string; slug: string; name: string; name_en: string; origin_province: string | null };
const DISH_COLUMNS = "id, slug, name, name_en, origin_province";

/** Dishes from `count` provinces (bound as ?2..): the candidates a province-name query surfaces. */
export function homeDishSql(count: number): string {
  const slots = Array.from({ length: count }, (_, i) => `?${i + 2}`).join(", ");
  return (
    `SELECT ${DISH_COLUMNS} FROM dishes WHERE country = ?1 AND origin_province IN (${slots}) ` +
    `ORDER BY length(name), name LIMIT ${CANDIDATES}`
  );
}

/** `locale` only localises the dish subtitle; titles stay the base (Vietnamese) names. */
export async function search(db: D1Like, raw: string, country: string, locale = "vi"): Promise<SearchHit[]> {
  const q = raw.trim();
  if (!normalize(q)) return [];
  const params = [country, ...likeParams(q)];
  const fetch = <T>(columns: string, table: string, alias = false) =>
    db
      .prepare(candidateSql(columns, table, alias))
      .bind(...params, ...(alias ? [aliasOf(q) ?? ""] : []))
      .all<T>()
      .then((r) => r.results);

  const [provinces, dests, named] = await Promise.all([
    fetch<{ slug: string; name: string; name_en: string; region_name: string }>(
      "slug, name, name_en, region_name", "provinces", true),
    fetch<{ id: string; slug: string; name: string; name_en: string; province_slug: string }>(
      "id, slug, name, name_en, province_slug", "destinations"),
    fetch<DishRow>(DISH_COLUMNS, "dishes"),
  ]);

  const names = (r: { name: string; name_en: string; slug: string }) => [r.name, r.name_en, slugWords(r.slug)];
  const rankedProvinces = rankByName(provinces, q, names, LIMITS.province, (query, n, p) => provinceScore(query, n, p.slug));
  const homes = new Map(rankedProvinces.map(({ row }) => [row.slug, row]));
  const fromHome = homes.size
    ? (await db.prepare(homeDishSql(homes.size)).bind(country, ...homes.keys()).all<DishRow>()).results
    : [];
  const dishes = [...new Map([...named, ...fromHome].map((d) => [d.id, d])).values()];
  const dishScore = (query: string, n: string[], d: DishRow) => {
    const home = d.origin_province ? homes.get(d.origin_province) : undefined;
    return nameScore(query, n) || (home ? homeScore(query, [home.name, home.name_en], home.slug) : 0);
  };
  const cuisine = translate(locale as Locale, "seo.cuisine");

  return mergeHits([
    as(rankedProvinces, (p) => (
      { kind: "province", id: p.slug, title: p.name, subtitle: p.region_name, provinceSlug: p.slug })),
    as(rankByName(dests, q, names, LIMITS.destination), (d) => (
      { kind: "destination", id: d.id, title: d.name, subtitle: "", provinceSlug: d.province_slug })),
    // No emoji in a dish title: it is too often the wrong food (the client draws a thumb instead).
    as(rankByName(dishes, q, names, LIMITS.dish, dishScore), (d) => (
      { kind: "dish", id: d.id, title: d.name, subtitle: cuisine, provinceSlug: d.origin_province ?? "" })),
  ]);
}
