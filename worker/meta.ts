// Server-side <head> injection for crawlers & social scrapers (SEO / OG cards).
// The SPA sets these same tags client-side via src/lib/seo/useDocumentMeta.ts, but
// bots that don't run JS only ever see the static index.html. Here we fill the
// correct per-URL <head> at the edge so a shared /hoi-an link renders a proper card.
//
// The matching <body> content — what a non-rendering crawler actually reads — is built in
// ./seo-body, and the structured data in ./seo-jsonld.
//
// The URL's locale prefix (see src/lib/seo/urls.ts) decides the language of everything here:
// the D1 rows, the copy, the canonical and the hreflang set. Five locales on one URL meant
// Google could only ever index the Vietnamese one.

import * as db from "./db";
import type { D1Like } from "./db";
import {
  countryBody,
  countryName,
  destinationBody,
  dishBody,
  foodBody,
  homeBody,
  mapBody,
  provinceBody,
  tripsBody,
} from "./seo-body";
import {
  absoluteFor,
  countryLd,
  destinationLd,
  dishImageUrl,
  dishLd,
  foodIndexLd,
  galleryUrls,
  provinceLd,
  sectionLd,
} from "./seo-jsonld";
import { tripPresets } from "../src/data/trip-presets";
import { translate, type Locale } from "../src/lib/i18n/dictionaries";
import {
  alternatesOf,
  DEFAULT_LOCALE,
  FOOD_SEGMENT,
  HREFLANG,
  MAP_SEGMENT,
  OG_LOCALE,
  splitLocale,
  TRIPS_SEGMENT,
  withLocale,
} from "../src/lib/seo/urls";
import { COUNTRY_ORDER } from "../src/lib/country/names";

interface Env {
  ASSETS: { fetch: (req: Request) => Promise<Response> };
  DB: D1Like;
}

export interface PageMeta {
  title: string;
  description: string;
  url: string;
  /** Self-referencing canonical, already locale-prefixed. */
  canonical: string;
  image?: string;
  type: "website" | "article";
  jsonLd: object;
  /** Pre-hydration markup for #root; see ./seo-body. */
  body?: string;
  locale: Locale;
  /** Locale-free path, used to mint the hreflang set. */
  path: string;
  /** Set for paths that resolve to nothing — served as a real 404 rather than a soft one. */
  notFound?: boolean;
}

const BRAND = "FechTin Go";

/** Collapse whitespace and clamp to a scraper-friendly length. */
function clamp(text: string | null | undefined, max = 200): string {
  const s = (text ?? "").replace(/\s+/g, " ").trim();
  return s.length > max ? `${s.slice(0, max - 1).trimEnd()}…` : s;
}

/** Build the per-URL metadata. Never returns null: an unresolvable path is a 404, not a blank. */
export async function buildMeta(env: Env, url: URL): Promise<PageMeta> {
  const origin = url.origin;
  const { locale, path } = splitLocale(url.pathname);
  const abs = absoluteFor(origin, locale);
  const t = (key: string, params?: Record<string, string | number>) => translate(locale, key, params);

  const raw = path.split("/").filter(Boolean);
  // URLs are /{country}/{province}/{destination}; links minted before the country prefix
  // (/{province}/…) still resolve against Vietnam.
  const country = raw[0] === "kr" || raw[0] === "vn" ? raw[0] : "vn";
  const segments = raw[0] === "kr" || raw[0] === "vn" ? raw.slice(1) : raw;
  const label = countryName(country, locale);

  const base = { locale };

  // "/" is answered by Cloudflare's asset layer and never reaches the Worker, but "/en", "/ko"…
  // do — a locale-prefixed homepage is a real page and needs its own copy.
  if (path === "/") {
    const countries = COUNTRY_ORDER.map((cc) => ({ cc, name: countryName(cc, locale) }));
    return {
      ...base,
      title: `${BRAND} — ${t("app.tagline", { country: countries.map((c) => c.name).join(" · ") })}`,
      description: t("seo.description", { country: countries.map((c) => c.name).join(" · ") }),
      url: abs("/"),
      canonical: abs("/"),
      type: "website",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: BRAND,
        url: abs("/"),
        inLanguage: locale,
      },
      body: homeBody(locale, countries),
      path: "/",
    };
  }

  // "/vn", "/kr" — the province index. Without it nothing links to a province page.
  if (segments.length === 0) {
    const provinces = await db.getProvinceIndex(env.DB, country);
    if (!provinces.length) return notFound(origin, locale, path, t);
    const dishes = await db.getDishes(env.DB, undefined, locale, country);
    return {
      ...base,
      title: `${label} | ${BRAND}`,
      description: clamp(t("seo.countryDesc", { country: label, count: provinces.length })),
      url: abs(`/${country}`),
      canonical: abs(`/${country}`),
      type: "website",
      jsonLd: countryLd(abs, country, label, provinces.length, locale),
      body: countryBody(country, locale, provinces, dishes),
      path: `/${country}`,
    };
  }

  const [provinceSlug, destSlug] = segments;

  // "/vn/map", "/vn/trips" — the two tab landings (049). Section segments share the province
  // rung, so like `food` they are answered before the bundle lookup would 404 them. Neither has
  // children: a second segment is a typo, and a typo is a 404.
  if (provinceSlug === MAP_SEGMENT || provinceSlug === TRIPS_SEGMENT) {
    if (destSlug) return notFound(origin, locale, path, t);
    const isMap = provinceSlug === MAP_SEGMENT;
    const sectionPath = `/${country}/${provinceSlug}`;
    const name = t(isMap ? "seo.mapTitle" : "seo.tripsTitle", { country: label });
    const description = clamp(t(isMap ? "seo.mapDesc" : "seo.tripsDesc", { country: label }));
    let body: string;
    if (isMap) {
      const provinces = await db.getProvinceIndex(env.DB, country);
      if (!provinces.length) return notFound(origin, locale, path, t);
      body = mapBody(country, locale, provinces);
    } else {
      body = tripsBody(country, locale, tripPresets.filter((p) => p.country === country));
    }
    return {
      ...base,
      title: `${name} | ${BRAND}`,
      description,
      url: abs(sectionPath),
      canonical: abs(sectionPath),
      type: "website",
      jsonLd: sectionLd(abs, country, label, name, description, sectionPath, locale),
      body,
      path: sectionPath,
    };
  }

  // "/vn/food[/dish]" — the cuisine index and its dishes. `food` shares the province rung, so
  // both have to be answered before the bundle lookup below turns them into a 404.
  if (provinceSlug === FOOD_SEGMENT && destSlug) {
    const dish = await db.getDish(env.DB, destSlug, locale, country);
    // A dish id that resolves to nothing is a 404, not the index wearing the wrong URL — the
    // same rule destinations follow, and for the same reason: unbounded soft duplicates.
    if (!dish) return notFound(origin, locale, path, t);

    const cuisine = t("seo.cuisine");
    const name = dish.emoji ? `${dish.emoji} ${dish.name}` : dish.name;
    const description = clamp(dish.summary || dish.story);
    const thisPath = `/${country}/${FOOD_SEGMENT}/${dish.id}`;
    return {
      ...base,
      title: `${name} — ${cuisine} | ${BRAND}`,
      description,
      url: abs(thisPath),
      // Self-referencing at last. Pre-043 this had to point back at `/{cc}?dish=` because the
      // same card was reachable from every map view; a path has only one form.
      canonical: abs(thisPath),
      image: dishImageUrl(origin, dish.id),
      type: "article",
      jsonLd: dishLd(abs, origin, country, label, cuisine, dish, description, locale),
      body: dishBody(country, locale, dish),
      path: thisPath,
    };
  }

  if (provinceSlug === FOOD_SEGMENT) {
    const dishes = await db.getDishes(env.DB, undefined, locale, country);
    if (!dishes.length) return notFound(origin, locale, path, t);
    const cuisine = t("seo.cuisine");
    const description = clamp(t("seo.cuisineDesc", { count: dishes.length, country: label }));
    const indexPath = `/${country}/${FOOD_SEGMENT}`;
    // Rows arrive featured-first, so this is the most prominent dish that actually has a photo —
    // an og:image that 404s costs more than no card image at all.
    const hero = dishes.map((d) => dishImageUrl(origin, d.id)).find(Boolean);
    return {
      ...base,
      title: `${cuisine} — ${label} | ${BRAND}`,
      description,
      url: abs(indexPath),
      canonical: abs(indexPath),
      image: hero,
      type: "website",
      jsonLd: foodIndexLd(abs, country, label, cuisine, description, dishes, locale),
      body: foodBody(country, locale, dishes),
      path: indexPath,
    };
  }

  const bundle = await db.getProvinceBundle(env.DB, provinceSlug, locale, country);
  if (!bundle) return notFound(origin, locale, path, t);

  if (destSlug) {
    const dest = bundle.destinations.find((d) => d.slug === destSlug);
    // A slug that doesn't resolve is a 404, not the province page wearing the wrong URL. The
    // old fallthrough served every typo as a 200 with a self-canonical — unbounded duplicates.
    if (!dest) return notFound(origin, locale, path, t);

    const description = clamp(dest.summary);
    const destPath = `/${country}/${provinceSlug}/${dest.slug}`;
    return {
      ...base,
      title: `${dest.name} — ${bundle.meta.name} | ${BRAND}`,
      description,
      url: abs(destPath),
      canonical: abs(destPath),
      image: galleryUrls(origin, dest)[0],
      type: "article",
      jsonLd: destinationLd(abs, origin, country, label, bundle.meta, dest, description, locale),
      body: destinationBody(country, locale, bundle.meta, dest),
      path: destPath,
    };
  }

  // Province landing. Province content has no gallery of its own — borrow the first
  // featured destination's lead image so the card still carries a photo.
  const heroDest = bundle.destinations.find((d) => galleryUrls(origin, d).length);
  const heroUrl = heroDest ? galleryUrls(origin, heroDest)[0] : undefined;
  const summary = bundle.content?.summary ?? "";
  const description = clamp(summary || t("seo.provinceDesc", { name: bundle.meta.name }));
  const provincePath = `/${country}/${provinceSlug}`;
  return {
    ...base,
    title: `${bundle.meta.name} | ${BRAND}`,
    description,
    url: abs(provincePath),
    canonical: abs(provincePath),
    image: heroUrl,
    type: "article",
    jsonLd: provinceLd(
      abs,
      origin,
      country,
      label,
      bundle.meta,
      description,
      locale,
      heroUrl?.replace(origin, ""),
    ),
    body: provinceBody(country, locale, bundle.meta, bundle.content, bundle.destinations),
    path: provincePath,
  };
}

function notFound(
  origin: string,
  locale: Locale,
  path: string,
  t: (key: string, params?: Record<string, string | number>) => string,
): PageMeta {
  const home = `${origin}${withLocale(locale, "/")}`;
  return {
    locale,
    path,
    title: `404 | ${BRAND}`,
    description: t("seo.description", { country: BRAND }),
    url: `${origin}${withLocale(locale, path)}`,
    canonical: home,
    type: "website",
    jsonLd: { "@context": "https://schema.org", "@type": "WebPage", name: "404" },
    notFound: true,
  };
}

/** Rewrite an index.html Response with the resolved metadata (<head>) and content (#root). */
export function injectMeta(res: Response, meta: PageMeta): Response {
  const alternates = alternatesOf(meta.path);
  const origin = new URL(meta.canonical).origin;

  const rewriter = new HTMLRewriter()
    // The shell ships lang="vi"; a Korean page claiming Vietnamese is a bad quality signal
    // and makes browser translation offer the wrong direction.
    .on("html", {
      element(el) {
        el.setAttribute("lang", HREFLANG[meta.locale]);
      },
    })
    .on("title", {
      element(el) {
        el.setInnerContent(meta.title);
      },
    })
    .on('meta[name="description"]', {
      element(el) {
        el.setAttribute("content", meta.description);
      },
    })
    // index.html carries the homepage's canonical and og:url (it is the one route the asset
    // layer answers directly, so the Worker can't render them). Retarget rather than append —
    // two canonicals on a page is the same as none, Google discards both.
    .on('link[rel="canonical"]', {
      element(el) {
        el.setAttribute("href", meta.canonical);
      },
    })
    .on('meta[property="og:url"]', {
      element(el) {
        el.setAttribute("content", meta.canonical);
      },
    })
    // index.html carries the *homepage's* hreflang cluster (static, for the one route the asset
    // layer answers itself). On every other route it is wrong, and a page advertising two
    // clusters gets both ignored — drop them before appending this page's own set below.
    .on('link[rel="alternate"][hreflang]', {
      element(el) {
        el.remove();
      },
    })
    .on("head", {
      element(el) {
        const tags: Array<[string, string]> = [
          ["og:title", meta.title],
          ["og:description", meta.description],
          ["og:type", meta.type],
          ["og:locale", OG_LOCALE[meta.locale]], // og:url is retargeted above, not appended.
          ["twitter:card", meta.image ? "summary_large_image" : "summary"],
          ["twitter:title", meta.title],
          ["twitter:description", meta.description],
        ];
        for (const { locale } of alternates) {
          if (locale !== meta.locale) tags.push(["og:locale:alternate", OG_LOCALE[locale]]);
        }
        if (meta.image) {
          tags.push(["og:image", meta.image], ["twitter:image", meta.image]);
        }
        for (const [key, value] of tags) {
          const attr = key.startsWith("og:") ? "property" : "name";
          el.append(`<meta ${attr}="${key}" content="${escapeAttr(value)}" />`, { html: true });
        }

        if (meta.notFound) {
          el.append(`<meta name="robots" content="noindex,follow" />`, { html: true });
        } else {
          // hreflang must be reciprocal and include a self-reference, or Google discards the
          // whole cluster. x-default points at the source language.
          for (const { locale, path } of alternates) {
            const href = escapeAttr(`${origin}${path}`);
            el.append(
              `<link rel="alternate" hreflang="${HREFLANG[locale]}" href="${href}" />`,
              { html: true },
            );
            if (locale === DEFAULT_LOCALE) {
              el.append(`<link rel="alternate" hreflang="x-default" href="${href}" />`, { html: true });
            }
          }
        }

        // JSON-LD: escape "<" so the payload can never break out of the <script>.
        const ld = JSON.stringify(meta.jsonLd).replace(/</g, "\\u003c");
        el.append(`<script type="application/ld+json">${ld}</script>`, { html: true });
      },
    });

  // createRoot() clears #root before its first paint, so this content is only ever seen by a
  // crawler that doesn't run JS — and by a reader whose bundle hasn't arrived yet.
  if (meta.body) {
    rewriter.on("#root", {
      element(el) {
        el.setInnerContent(meta.body!, { html: true });
      },
    });
  }

  const out = rewriter.transform(res);
  if (!meta.notFound) return out;
  return new Response(out.body, { status: 404, headers: out.headers });
}

/** Escape a value for use inside a double-quoted HTML attribute. */
function escapeAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
