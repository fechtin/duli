// Locale in the URL — the single place that knows how a path and a language combine.
//
// Shared by the Worker (edge <head> + hreflang), the client router (useUrlSync) and the sitemap
// builder, because all three must agree byte-for-byte: a canonical that disagrees with an
// hreflang, or a sitemap that lists a URL the router won't produce, is worse than neither.
//
// Shape: the default locale keeps the bare path, every other locale takes a prefix.
//   /vn/quang-nam/hoi-an-ancient-town      → vi
//   /en/vn/quang-nam/hoi-an-ancient-town   → en
// No collision is possible between the two leading segments: locale codes {en,ko,ja,zh} and
// country codes {vn,kr} are disjoint sets, and "vi" is never a prefix (see `redundant`).

import type { Locale } from "../i18n/dictionaries";

export const DEFAULT_LOCALE: Locale = "vi";

/** Every locale the site publishes, default first. Order is the order hreflang is emitted in. */
export const SEO_LOCALES: Locale[] = ["vi", "en", "ko", "ja", "zh"];

/** Locales that carry a URL prefix — the default locale lives on the bare path. */
const PREFIXED = new Set<string>(["en", "ko", "ja", "zh"]);

/**
 * hreflang value per locale. `zh` names its script: every Chinese string in the repo is
 * Simplified, enforced by `npm run check:zh` (scripts/zh-simplify.mjs). It was plain "zh" while
 * the Korea copy was still Traditional — a script tag the content didn't keep would have been
 * worse than none.
 */
export const HREFLANG: Record<Locale, string> = {
  vi: "vi",
  en: "en",
  ko: "ko",
  ja: "ja",
  zh: "zh-Hans",
};

/** og:locale is a different vocabulary from hreflang — underscored, region required. */
export const OG_LOCALE: Record<Locale, string> = {
  vi: "vi_VN",
  en: "en_US",
  ko: "ko_KR",
  ja: "ja_JP",
  zh: "zh_CN",
};

export function isLocaleSegment(segment: string | undefined): boolean {
  return Boolean(segment && (PREFIXED.has(segment) || segment === DEFAULT_LOCALE));
}

export interface SplitPath {
  locale: Locale;
  /** The path with any locale prefix removed — always starts with "/". */
  path: string;
  /** True when the URL carried an explicit locale prefix. */
  prefixed: boolean;
  /** True for an explicit "/vi/…" prefix, which duplicates the bare path and must 301 away. */
  redundant: boolean;
}

/** Split a pathname into its locale and the locale-free path the rest of the app reasons about. */
export function splitLocale(pathname: string): SplitPath {
  const segments = pathname.split("/").filter(Boolean);
  const head = segments[0];
  if (isLocaleSegment(head)) {
    const rest = segments.slice(1);
    return {
      locale: head as Locale,
      path: rest.length ? `/${rest.join("/")}` : "/",
      prefixed: true,
      redundant: head === DEFAULT_LOCALE,
    };
  }
  return { locale: DEFAULT_LOCALE, path: pathname || "/", prefixed: false, redundant: false };
}

/** Re-attach a locale to a locale-free path. Inverse of `splitLocale`. */
export function withLocale(locale: Locale, path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (!PREFIXED.has(locale)) return clean;
  return clean === "/" ? `/${locale}` : `/${locale}${clean}`;
}

/** Every locale's version of one locale-free path, for hreflang and sitemap alternates. */
export function alternatesOf(path: string): { locale: Locale; path: string }[] {
  return SEO_LOCALES.map((locale) => ({ locale, path: withLocale(locale, path) }));
}

// ---------------------------------------------------------------------------
// Selection → path.
//
// `useUrlSync` writes these shapes after a selection changes and parses them back on a deep
// link; `AppLink` renders them as the href a crawler follows. Both must produce the same bytes,
// so neither builds the string itself — an href that disagreed with the URL the app writes on
// click would hand Google two URLs for one place.

/** The country atlas itself: `/vn`. */
export function countryPath(country: string): string {
  return `/${country}`;
}

/** A province page: `/vn/quang-nam`. */
export function provincePath(country: string, provinceSlug: string): string {
  return `${countryPath(country)}/${provinceSlug}`;
}

/** A destination page: `/vn/quang-nam/hoi-an-ancient-town`. */
export function destinationPath(country: string, provinceSlug: string, slug: string): string {
  return `${provincePath(country, provinceSlug)}/${slug}`;
}

/**
 * The one path segment that is a section rather than a province.
 *
 * English, not `am-thuc`, for the same reason destination slugs are: the locale lives in the
 * prefix (`/en/vn/food`), so the segment itself must be language-independent — and the same one
 * has to serve `/kr/food`. It shares a namespace with province slugs, so it may never collide
 * with one; neither atlas has a province called "food" and `check:provinces` would catch it.
 */
export const FOOD_SEGMENT = "food";

/**
 * The bare map (049). `/{cc}` became the "Hôm nay" feed, so the map with nothing selected needs
 * a URL of its own. A province or destination URL still shows the map — this is only its empty
 * state. Same namespace rule as `FOOD_SEGMENT`: checked before any province lookup.
 */
export const MAP_SEGMENT = "map";

/** The itineraries tab (049): a landing page of presets, not a trip — a trip is still `?trip=`. */
export const TRIPS_SEGMENT = "trips";

/** Every first segment that names a section rather than a province. `urls.test` pins that no
 *  province slug in either atlas collides with one. */
export const SECTION_SEGMENTS: readonly string[] = [FOOD_SEGMENT, MAP_SEGMENT, TRIPS_SEGMENT];

/**
 * The section a URL's first segment names, before any province lookup. `today` is the bare
 * country path; `null` means "a province slug, or nothing we know" — the caller resolves it.
 */
export type UrlSection = "today" | "map" | "food" | "trips";
export function sectionOfSegment(first: string | undefined): UrlSection | null {
  if (!first) return "today";
  if (first === MAP_SEGMENT) return "map";
  if (first === TRIPS_SEGMENT) return "trips";
  if (first === FOOD_SEGMENT) return "food";
  return null;
}

export function mapPath(country: string): string {
  return `${countryPath(country)}/${MAP_SEGMENT}`;
}

export function tripsPath(country: string): string {
  return `${countryPath(country)}/${TRIPS_SEGMENT}`;
}

/** The cuisine index: `/vn/food`. A real page, sibling to a province — not an overlay. */
export function foodPath(country: string): string {
  return `${countryPath(country)}/${FOOD_SEGMENT}`;
}

/**
 * A dish: `/vn/food/pho-bo` — a child of the cuisine index (043).
 *
 * It was `/{cc}?dish=<id>` until the index existed to be a parent. That form put no keyword in
 * the path and forced every map view a dish could be opened over (`/vn/quang-nam?dish=…`) to
 * canonicalise back onto one URL. A path says the same thing without the machinery, so the
 * collapsing in `useDocumentMeta` and `worker/meta.ts` is gone. The old query form is still
 * indexed and shared, so `worker/index.ts` 301s it here.
 */
export function dishPath(country: string, dishId: string): string {
  return `${foodPath(country)}/${encodeURIComponent(dishId)}`;
}
