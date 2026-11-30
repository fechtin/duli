// Relative on purpose: the Worker bundles this file (worker/search.ts), and wrangler's esbuild
// does not resolve the "@/" alias for subpaths. Type-only "@/" imports are fine.
import { normalize } from "../utils/normalize";
import type { DestinationLight, Dish, ProvinceMeta } from "@/lib/types";

export { normalize };

// Aliases / old names / nicknames (Bible 004 §12).
const aliases: Record<string, string> = {
  saigon: "ho-chi-minh",
  "sai gon": "ho-chi-minh",
  hcm: "ho-chi-minh",
  tphcm: "ho-chi-minh",
  hanoi: "ha-noi",
  "ha noi": "ha-noi",
  thanglong: "ha-noi",
  halong: "quang-ninh",
  sapa: "lao-cai",
  hoian: "quang-nam",
  hue: "thua-thien-hue",
  dalat: "lam-dong",
  danang: "da-nang",
};

export type SearchResultKind = "province" | "destination" | "dish";

export interface SearchResult {
  kind: SearchResultKind;
  id: string;
  title: string;
  subtitle: string;
  provinceSlug: string;
  score: number;
}

/** Lowercase, composed form that keeps the diacritics (what the user actually typed). */
const marked = (s: string) => s.normalize("NFC").toLowerCase().trim();

/** Where the query sits in a text: whole, at its start, at a word start, or anywhere. 0 = absent. */
function position(text: string, q: string): number {
  if (!q || !text) return 0;
  if (text === q) return 4;
  if (text.startsWith(q)) return 3;
  if (text.includes(` ${q}`) || text.includes(`-${q}`)) return 2;
  return text.includes(q) ? 1 : 0;
}

interface Query {
  folded: string;
  /** Only set when the query carries diacritics: then they are a signal worth honouring. */
  marked: string | null;
}

// Name match tiers. A match WITH the user's diacritics always beats a folded one, so "pho with
// a hook" finds the noodle soup before every "street" that only folds to the same letters.
const MARKED_NAME = [0, 60, 80, 90, 100];
const FOLDED_NAME = [0, 25, 45, 55, 65];
// Secondary text (tags, province, ingredients) can surface an item, never outrank a name hit.
const SECONDARY = [0, 8, 15, 18, 20];
// Within a tier, the query as a whole word beats it as the start of a longer word.
const WHOLE_WORD = 4;
const ALT_NAME_PENALTY = 3;
// A nickname ("hoian" -> its province) is indirect: it surfaces the province, but below any
// item whose own name matches, so the town's places come before the province that holds them.
const ALIAS = 40;

/** True when `q` occurs in `text` as whole words ("pho" in "pho co", not in "phong"). */
const wholeWord = (text: string, q: string) => ` ${text.replace(/-/g, " ")} `.includes(` ${q} `);

function scoreName(name: string, q: Query): number {
  const m = marked(name);
  const f = normalize(name);
  const markedHit = q.marked ? MARKED_NAME[position(m, q.marked)] : 0;
  const foldedHit = FOLDED_NAME[position(f, q.folded)];
  if (markedHit) return markedHit + (wholeWord(m, q.marked!) ? WHOLE_WORD : 0);
  return foldedHit && foldedHit + (wholeWord(f, q.folded) ? WHOLE_WORD : 0);
}

/**
 * The first name is the one on screen; the others (English name, slug) can find an item but
 * lose a tie to it, so "Pho Minh Pagoda" does not tie "Pho co ..." on its English name alone.
 */
function scoreNames(names: string[], q: Query): number {
  let best = 0;
  names.forEach((n, i) => {
    if (n) best = Math.max(best, scoreName(n, q) - (i === 0 ? 0 : ALT_NAME_PENALTY));
  });
  return best;
}

function toQuery(query: string): Query | null {
  const folded = normalize(query);
  if (!folded) return null;
  const m = marked(query);
  return { folded, marked: m !== folded ? m : null };
}

/**
 * A query against an item's names alone (the first is the one on screen), 0 when none match.
 * The Worker's `/api/search` ranks its rows with this, so the two searches cannot drift apart.
 */
export function nameScore(query: string, names: string[]): number {
  const q = toQuery(query);
  return q ? scoreNames(names, q) : 0;
}

/** The province a nickname or old name points at ("dalat", "saigon"), if any. */
export function aliasOf(query: string): string | undefined {
  const folded = normalize(query);
  return aliases[folded] ?? aliases[folded.replace(/\s+/g, "")];
}

/** `nameScore` for a province, where a nickname also counts, as an indirect hit (`ALIAS`). */
export function provinceScore(query: string, names: string[], slug: string): number {
  return Math.max(nameScore(query, names), aliasOf(query) === slug ? ALIAS : 0);
}

function scoreSecondary(texts: string[], q: Query): number {
  return Math.max(0, ...texts.map((t) => SECONDARY[position(normalize(t), q.folded)]));
}

/**
 * How well a query names the province an item comes from ("hue" -> the Hue dishes): secondary
 * text, so it surfaces the item below the province itself and below any item whose own name
 * matches. A nickname of that province counts as a whole-name secondary hit.
 */
export function homeScore(query: string, provinceNames: string[], provinceSlug: string): number {
  const q = toQuery(query);
  if (!q) return 0;
  return Math.max(scoreSecondary(provinceNames.filter(Boolean), q), aliasOf(query) === provinceSlug ? SECONDARY[4] : 0);
}

// A small nudge so that on an equal match the broader thing comes first (province > place > dish).
const KIND_BONUS: Record<SearchResultKind, number> = { province: 2, destination: 1, dish: 0 };

/**
 * Keep the best `limit` results, but never let one kind take more than `cap` rows while another
 * kind still has matches waiting: forty "pho..." streets must not hide the one dish asked for.
 */
export function diversify(sorted: SearchResult[], limit: number, cap = Math.ceil(limit * 0.6)): SearchResult[] {
  const picked: SearchResult[] = [];
  const rest: SearchResult[] = [];
  const count: Partial<Record<SearchResultKind, number>> = {};
  for (const r of sorted) {
    if (picked.length >= limit) break;
    if ((count[r.kind] ?? 0) < cap) {
      picked.push(r);
      count[r.kind] = (count[r.kind] ?? 0) + 1;
    } else rest.push(r);
  }
  for (const r of rest) if (picked.length < limit) picked.push(r);
  return picked.sort(byScore);
}

const byScore = (a: SearchResult, b: SearchResult) => b.score - a.score || a.title.localeCompare(b.title);

/** Pure, diacritic-aware ranked search over the loaded content (Bible 003 §6). */
export function searchContent(
  query: string,
  provinces: ProvinceMeta[],
  destinations: DestinationLight[],
  limit = 8,
  dishes: Dish[] = [],
): SearchResult[] {
  const q = toQuery(query);
  if (!q) return [];
  const results: SearchResult[] = [];
  const bySlug = new Map(provinces.map((p) => [p.slug, p]));

  for (const p of provinces) {
    const name = provinceScore(query, [p.name, p.nameEn, p.slug.replace(/-/g, " ")], p.slug);
    const s = name || scoreSecondary([p.regionName], q);
    if (s > 0)
      results.push({ kind: "province", id: p.slug, title: p.name, subtitle: p.regionName, provinceSlug: p.slug, score: s + KIND_BONUS.province });
  }

  for (const d of destinations) {
    const prov = bySlug.get(d.provinceSlug)?.name ?? "";
    const s = scoreNames([d.name, d.nameEn], q) || scoreSecondary([...d.tags, prov], q);
    if (s > 0)
      results.push({ kind: "destination", id: d.id, title: d.name, subtitle: prov, provinceSlug: d.provinceSlug, score: s + KIND_BONUS.destination });
  }

  // Food Explorer (026 §Search) — find a dish without knowing its province. No emoji in the
  // title: the row carries a quiet category icon, and an emoji is too often the wrong food.
  for (const d of dishes) {
    const home = bySlug.get(d.originProvince);
    const s =
      scoreNames([d.name, d.nameEn], q) ||
      Math.max(
        scoreSecondary([...d.tags, ...d.ingredients], q),
        home ? homeScore(query, [home.name, home.nameEn], home.slug) : 0,
      );
    if (s > 0)
      results.push({
        kind: "dish",
        id: d.id,
        title: d.name,
        subtitle: home?.name ?? "",
        provinceSlug: d.originProvince,
        score: s + KIND_BONUS.dish,
      });
  }

  return diversify(results.sort(byScore), limit);
}
