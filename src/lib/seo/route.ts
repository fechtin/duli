import { sectionOfSegment, type UrlSection } from "./urls";

/**
 * What a locale-free path names, before any content has loaded.
 *
 * `useUrlSync` used to answer every path it could not place with the Today feed: an unknown
 * province fell into the same branch as the bare country path, and a dead dish closed itself and
 * let the URL heal to the index. The Worker already serves those URLs as a 404 (worker/meta.ts),
 * so the client was the one telling a reader with a stale link that nothing was wrong. This is
 * the client's half of the same rules, kept pure so it can be tested without a store.
 *
 * Only what the path alone can decide lives here. A destination slug needs the destination list
 * and a dish id needs the dish list, so those two come back as candidates and the caller checks
 * them once the data is in (`missing` is then "place" or "dish").
 */
export type Missing = "page" | "province" | "place" | "dish";

export type Route =
  | { kind: "section"; section: Exclude<UrlSection, "food"> }
  | { kind: "food"; dish: string | null }
  | { kind: "province"; province: string; place: string | null }
  | { kind: "notFound"; missing: Missing; slug: string };

/**
 * @param segments  path segments after the country (`/vn/quang-nam/hoi-an` -> `["quang-nam", "hoi-an"]`)
 * @param unknownHead  the first segment of the whole path named neither a country nor a legacy
 *                     province (`/xx/...`): there is no atlas to resolve the rest against
 * @param isProvince  whether a slug is a province of the active atlas
 */
export function resolveRoute(
  segments: string[],
  unknownHead: string | null,
  isProvince: (slug: string) => boolean,
): Route {
  if (unknownHead) return { kind: "notFound", missing: "page", slug: unknownHead };
  const [first, second] = segments;
  const section = sectionOfSegment(first);
  if (section === "food") return { kind: "food", dish: second ?? null };
  if (section) {
    // The tab landings have no children; the Worker 404s a second segment under them too.
    if (second) return { kind: "notFound", missing: "page", slug: second };
    return { kind: "section", section };
  }
  if (!isProvince(first)) return { kind: "notFound", missing: "province", slug: first };
  return { kind: "province", province: first, place: second ?? null };
}

/**
 * Search phrases to try for "did you mean", longest first. A slug is words joined by hyphens,
 * and search matches a phrase inside a name, so `cao-lau-hoi-an` finds nothing whole but
 * `cao lau` does. Never shorter than two words: one word ("mon", "pho") matches half the atlas.
 */
export function suggestionQueries(slug: string): string[] {
  let decoded = slug;
  try {
    decoded = decodeURIComponent(slug);
  } catch {
    // A malformed escape is still worth searching as typed.
  }
  const words = decoded.split(/[-_\s]+/).filter(Boolean);
  if (words.length === 1) return words[0].length >= 4 ? [words[0]] : [];
  const out: string[] = [];
  for (let n = words.length; n >= 2; n--) out.push(words.slice(0, n).join(" "));
  return out;
}
