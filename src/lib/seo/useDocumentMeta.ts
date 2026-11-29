import { useEffect, useState } from "react";
import { fetchDishes } from "@/lib/api/food";
import { useMapStore } from "@/lib/store/useMapStore";
import { useContentStore } from "@/lib/store/useContentStore";
import { useI18n } from "@/lib/i18n";
import { useCountryStore } from "@/lib/store/useCountryStore";
import { countryLabel } from "@/lib/country";
import { getProvinceMeta } from "@/lib/api/content";
import { useFoodStore } from "@/lib/store/useFoodStore";
import { useSectionStore } from "@/lib/store/useSectionStore";
import { alternatesOf, DEFAULT_LOCALE, HREFLANG, splitLocale, withLocale } from "./urls";

// Dynamic document head + JSON-LD per selection (Bible 004 §10 SEO).
//
// The same tags are rendered server-side by worker/meta.ts, which is what a crawler that
// doesn't run JS sees. This hook keeps them right for a reader who navigates the map without
// a page load — including the canonical, which would otherwise still name the entry URL after
// the app has moved on (a bare "/" resolves to "/vn" on the first frame).

function setCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.rel = "canonical";
    document.head.appendChild(el);
  }
  el.href = href;
}

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

/**
 * Rewrite the hreflang cluster for the current path. The Worker ships a correct set with the
 * HTML, but a reader (or a rendering crawler) who navigates the map never reloads — leaving
 * Hội An advertising the homepage's alternates.
 */
function setAlternates(origin: string, path: string) {
  for (const el of document.head.querySelectorAll('link[rel="alternate"][hreflang]')) el.remove();
  for (const { locale, path: localised } of alternatesOf(path)) {
    const href = `${origin}${localised}`;
    for (const lang of locale === DEFAULT_LOCALE ? [HREFLANG[locale], "x-default"] : [HREFLANG[locale]]) {
      const el = document.createElement("link");
      el.rel = "alternate";
      el.hreflang = lang;
      el.href = href;
      document.head.appendChild(el);
    }
  }
}

function setJsonLd(data: object | null) {
  let el = document.getElementById("ld-json");
  if (!data) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement("script");
    el.id = "ld-json";
    (el as HTMLScriptElement).type = "application/ld+json";
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

export function useDocumentMeta() {
  const { locale, t } = useI18n();
  const country = useCountryStore((s) => s.country);
  const selectedProvince = useMapStore((s) => s.selectedProvince);
  const selectedDestination = useMapStore((s) => s.selectedDestination);
  const destinations = useContentStore((s) => s.destinations);
  const openDishId = useFoodStore((s) => s.openDishId);
  const dish = useFoodStore((s) => s.dish);
  const foodListOpen = useFoodStore((s) => s.listOpen);
  const section = useSectionStore((s) => s.section);
  const notFound = useSectionStore((s) => Boolean(s.notFound));

  // The cuisine index names its own size, and only the dish list knows it. `fetchDishes` is
  // cached per country+locale, so this resolves off the request the panel already made.
  const [dishCount, setDishCount] = useState(0);
  useEffect(() => {
    if (!foodListOpen) return;
    let alive = true;
    fetchDishes(locale, country).then((all) => alive && setDishCount(all.length));
    return () => {
      alive = false;
    };
  }, [foodListOpen, locale, country]);

  useEffect(() => {
    const brand = "FechTin Go";
    let title = brand;
    // Names the atlas being browsed, never a country literal — see useCountryName's warning.
    let description = t("seo.description", { country: countryLabel(country, locale) });
    let ld: object | null = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: brand,
      inLanguage: locale,
    };

    const dest = selectedDestination ? destinations.find((d) => d.id === selectedDestination) : undefined;

    // A dish owns the URL while it is open, so it owns the card too. Before 043 there was no
    // branch here at all: the Worker set a dish's title on load and a client-side navigation to
    // one left the country title in place.
    if (notFound) {
      // The Worker serves the same URL as a 404 with this title and a noindex (worker/meta.ts).
      title = `404 — ${t("notFound.title")} | ${brand}`;
      ld = null;
    } else if (openDishId && dish) {
      const cuisine = t("seo.cuisine");
      // No emoji in the title: it is too often the wrong food, and a tab or a search result
      // shows it with nothing beside it to correct it.
      title = `${dish.name} — ${cuisine} | ${brand}`;
      description = dish.summary || dish.story;
      ld = {
        "@context": "https://schema.org",
        "@type": "Thing",
        additionalType: "https://www.wikidata.org/wiki/Q2095",
        name: dish.name,
        description,
        inLanguage: locale,
      };
    } else if (dest) {
      const province = getProvinceMeta(dest.provinceSlug);
      title = `${dest.name} — ${province?.name ?? ""} | ${brand}`;
      description = dest.summary;
      ld = {
        "@context": "https://schema.org",
        "@type": "TouristAttraction",
        name: dest.name,
        description: dest.summary,
        geo: { "@type": "GeoCoordinates", latitude: dest.lat, longitude: dest.lng },
        containedInPlace: { "@type": "Place", name: province?.name },
        address: { "@type": "PostalAddress", addressCountry: country.toUpperCase(), addressRegion: province?.name },
      };
    } else if (selectedProvince) {
      const province = getProvinceMeta(selectedProvince);
      if (province) {
        title = `${province.name} | ${brand}`;
        ld = {
          "@context": "https://schema.org",
          "@type": "Place",
          name: province.name,
          description,
          address: { "@type": "PostalAddress", addressCountry: country.toUpperCase() },
        };
      }
    } else if (foodListOpen) {
      const countryName = countryLabel(country, locale);
      const cuisine = t("seo.cuisine");
      title = `${cuisine} — ${countryName} | ${brand}`;
      description = t("seo.cuisineDesc", { count: dishCount, country: countryName });
      ld = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: `${cuisine} — ${countryName}`,
        description,
        inLanguage: locale,
        numberOfItems: dishCount,
      };
    } else if (section === "map" || section === "trips") {
      // The two tab landings (049). Same copy as worker/meta.ts, from the same dictionary keys.
      const countryName = countryLabel(country, locale);
      const name = t(section === "map" ? "seo.mapTitle" : "seo.tripsTitle", { country: countryName });
      title = `${name} | ${brand}`;
      description = t(section === "map" ? "seo.mapDesc" : "seo.tripsDesc", { country: countryName });
      ld = { "@context": "https://schema.org", "@type": "WebPage", name, description, inLanguage: locale };
    }

    document.title = title;
    // Only a dead link carries robots; every other page is indexable, including one reached
    // in-app from a 404 whose noindex came with the HTML.
    if (notFound) upsertMeta("name", "robots", "noindex,follow");
    else document.head.querySelector('meta[name="robots"]')?.remove();
    upsertMeta("name", "description", description);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:type", "website");
    upsertMeta("name", "twitter:card", "summary_large_image");
    // Canonical is built from the path, never from location.href — tracking params must not mint
    // a second URL. Since 043 every subject has exactly one path, so this is a plain
    // self-reference; it used to have to rewrite an open dish onto `/{cc}?dish=`.
    const { origin } = window.location;
    const { path } = splitLocale(window.location.pathname);
    const canonical = `${origin}${withLocale(locale, path)}`;

    upsertMeta("property", "og:url", canonical);
    setCanonical(canonical);
    setAlternates(origin, path);
    setJsonLd(ld);
  }, [
    locale,
    t,
    country,
    selectedProvince,
    selectedDestination,
    destinations,
    openDishId,
    dish,
    foodListOpen,
    dishCount,
    section,
    notFound,
  ]);
}
