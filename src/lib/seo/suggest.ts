import { normalize, searchContent, type SearchResult } from "@/lib/api/search";
import type { DestinationLight, Dish, ProvinceMeta } from "@/lib/types";
import { suggestionQueries } from "./route";

/**
 * "Did you mean" for a slug that names nothing (NotFoundPage).
 *
 * Two passes, cheapest meaning first:
 * 1. The slug read as words through the overlay's own search (`searchContent`), longest phrase
 *    first. That already covers nicknames ("hanoi", "da-lat" -> their province via `aliasOf`)
 *    and truncations ("quang-na").
 * 2. Only when that finds nothing: an edit-distance match of the slug against every item's slug
 *    and folded names, so a typo ("lam-dongg", "jejuu") still finds the one thing it misspells.
 *    Hyphens are dropped before comparing, so "ha-noi" and "hanoi" are the same word here.
 *
 * Pure and client-side: it reads only lists the page has already loaded.
 */
export function suggestFor(
  slug: string,
  provinces: ProvinceMeta[],
  destinations: DestinationLight[],
  dishes: Dish[],
  limit = 4,
): SearchResult[] {
  for (const q of suggestionQueries(slug)) {
    const hits = searchContent(q, provinces, destinations, limit, dishes);
    if (hits.length) return hits;
  }
  return fuzzy(slug, provinces, destinations, dishes, limit);
}

/** Folded, with every separator gone: the form two spellings of one slug share. */
const compact = (s: string) => normalize(s).replace(/[^a-z0-9]+/g, "");

/** Edits allowed for a word of this length: none under 4 letters, then one per four letters. */
const budget = (len: number) => (len < 4 ? 0 : Math.max(1, Math.floor(len / 4)));

// On an equal distance the broader thing comes first, as in search.
const KIND_ORDER: Record<SearchResult["kind"], number> = { province: 0, destination: 1, dish: 2 };

function fuzzy(
  slug: string,
  provinces: ProvinceMeta[],
  destinations: DestinationLight[],
  dishes: Dish[],
  limit: number,
): SearchResult[] {
  let decoded = slug;
  try {
    decoded = decodeURIComponent(slug);
  } catch {
    // A malformed escape is still worth comparing as typed.
  }
  const typed = compact(decoded);
  const max = budget(typed.length);
  if (!max) return [];

  const provinceName = new Map(provinces.map((p) => [p.slug, p.name]));
  const found: { r: SearchResult; d: number }[] = [];
  const consider = (keys: string[], r: Omit<SearchResult, "score">) => {
    let d = Infinity;
    for (const k of keys) if (k) d = Math.min(d, distance(typed, compact(k), max));
    if (d <= max) found.push({ r: { ...r, score: max - d }, d });
  };

  for (const p of provinces)
    consider([p.slug, p.name, p.nameEn], { kind: "province", id: p.slug, title: p.name, subtitle: p.regionName, provinceSlug: p.slug });
  for (const d of destinations)
    consider([d.slug, d.name, d.nameEn], {
      kind: "destination", id: d.id, title: d.name, subtitle: provinceName.get(d.provinceSlug) ?? "", provinceSlug: d.provinceSlug,
    });
  for (const d of dishes)
    consider([d.id, d.name, d.nameEn], {
      kind: "dish", id: d.id, title: d.name, subtitle: provinceName.get(d.originProvince) ?? "", provinceSlug: d.originProvince,
    });

  return found
    .sort((a, b) => a.d - b.d || KIND_ORDER[a.r.kind] - KIND_ORDER[b.r.kind] || a.r.title.localeCompare(b.r.title))
    .slice(0, limit)
    .map((f) => f.r);
}

/**
 * Optimal string alignment distance (Levenshtein plus adjacent transposition, "hnaoi"), giving up
 * as soon as every path costs more than `max`: the answer is then just "too far" (max + 1).
 */
export function distance(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev2: number[] = [];
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let rowMin = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, prev2[j - 2] + 1);
      cur.push(v);
      rowMin = Math.min(rowMin, v);
    }
    if (rowMin > max) return max + 1;
    prev2 = prev;
    prev = cur;
  }
  return Math.min(prev[b.length], max + 1);
}
