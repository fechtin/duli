import { thumbSeedFor } from "@/lib/media/gallery";
import type { Locale } from "@/lib/i18n";
import type { CountryCode, Destination } from "@/lib/types";
import { useContentStore } from "@/lib/store/useContentStore";
import { useMapStore } from "@/lib/store/useMapStore";
import { destinationPath } from "@/lib/seo/urls";
import type { FestivalOccurrence } from "./todayFeed";

/** Translate fn shape (matches i18n `t`) so the living layer stays hook-free. */
export type TFn = (key: string, params?: Record<string, string | number>) => string;

export interface SeasonalHighlight {
  id: string;
  name: string;
  state: string;
  icon: string;
  /** image-manifest seed, derived from the card's destination (the id itself → gradient). */
  seed: string;
}

export interface LivingFestival {
  id: string;
  name: string;
  months: number[];
  icon: string;
  destinationIds: string[];
  description: string;
  /** Dated runs (049), each with the page that states them — `check:content` enforces it. */
  occurrences?: FestivalOccurrence[];
}

/** Where a living-calendar card goes: the URL it names, and the in-app action that gets there. */
export interface LivingTarget {
  /** Locale-free path for `AppLink`. */
  path: string;
  go: () => void;
}

/**
 * One atlas's "living" layer: what is in season, which festivals are coming, and where a card
 * about either one leads. The Today page, the brief and the trips tab ask this — never which
 * country they are in.
 */
export interface LivingAtlas {
  /** The seasonal calendar for `month`, in calendar order. */
  seasonal(month: number, limit: number, t: TFn, locale: Locale): SeasonalHighlight[];
  /** Everything in season: the seasonal calendar, topped up from any secondary calendar. */
  inSeason(month: number, limit: number, t: TFn, locale: Locale): SeasonalHighlight[];
  festivals: LivingFestival[];
  festivalName(f: LivingFestival, locale: Locale): string;
  festivalDescription(f: LivingFestival, locale: Locale): string;
  /** `null` is an id from nowhere; `livingCards.test` asserts no calendar id lands there. */
  target(id: string): LivingTarget | null;
}

export const flyTo = (lng: number, lat: number, zoom = 7) =>
  useMapStore.getState().requestFocus({ kind: "point", lng, lat, zoom });

export function destinationTarget(cc: CountryCode, d: Destination): LivingTarget {
  return {
    path: destinationPath(cc, d.provinceSlug, d.slug),
    go: () => {
      useMapStore.getState().selectDestination(d.id, d.provinceSlug);
      flyTo(d.lng, d.lat);
    },
  };
}

/** Overlay lookup shared by every place-keyed atlas: (key, Vietnamese source, locale) → text. */
type Localize = (id: string, source: string, locale: string) => string;

export interface PlaceAtlasSource {
  destinations: Destination[];
  /** Month ("1"–"12") → entries naming REAL destination ids. */
  calendar: Record<string, { destinationId: string; state: string; icon: string }[]>;
  festivals: LivingFestival[];
  seasonalState: (month: number, destinationId: string, source: string, locale: string) => string;
  festivalName: Localize;
  festivalDescription: Localize;
}

/**
 * The living layer for an atlas whose calendars point straight at real destination ids — Korea's
 * model, and the one every new atlas should use. Names, coordinates and photo seeds then come from
 * the authoring data instead of a parallel id namespace (which is what Vietnam's calendars,
 * written first, still use — see ./vnLiving).
 */
export function placeAtlas(cc: CountryCode, src: PlaceAtlasSource): LivingAtlas {
  const byId = new Map<string, Destination>(src.destinations.map((d) => [d.id, d]));
  // The authoring data is Vietnamese: prefer the localized copy the API already loaded.
  const nameOf = (d: Destination) =>
    useContentStore.getState().destinations.find((x) => x.id === d.id)?.name ?? d.name;

  const seasonal: LivingAtlas["seasonal"] = (month, limit, _t, locale) =>
    (src.calendar[String(month)] ?? []).slice(0, limit).map((e) => {
      const d = byId.get(e.destinationId);
      return {
        id: e.destinationId,
        name: d ? nameOf(d) : e.destinationId,
        state: src.seasonalState(month, e.destinationId, e.state, locale),
        icon: e.icon,
        seed: d ? thumbSeedFor(d.id) : e.destinationId,
      };
    });

  return {
    seasonal,
    // One calendar: its seasonal entries already name the blossoms, so there is nothing to merge.
    inSeason: seasonal,
    festivals: src.festivals,
    festivalName: (f, locale) => src.festivalName(f.id, f.name, locale),
    festivalDescription: (f, locale) => src.festivalDescription(f.id, f.description, locale),
    target: (id) => {
      const d = byId.get(id);
      return d ? destinationTarget(cc, d) : null;
    },
  };
}
