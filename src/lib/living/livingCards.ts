import { destinations } from "@/data/destinations";
import { destinationsKr } from "@/data/kr";
import { krSeasonalCalendar } from "@/data/kr/living";
import { krSeasonalState } from "@/data/kr/living-i18n";
import seasonalCalendar from "@/data/living/seasonal-calendar.json";
import flowerCalendar from "@/data/living/flower-calendar.json";
import { localizeFlower, localizeSeasonalState } from "@/lib/living/livingI18n";
import {
  CALENDAR_DESTINATION,
  CALENDAR_PROVINCE,
  CALENDAR_SEED_OVERRIDES,
} from "@/lib/living/calendarJoin";
import { thumbSeedFor } from "@/lib/media/gallery";
import type { Locale } from "@/lib/i18n";
import type { CountryCode, Destination } from "@/lib/types";
import { useContentStore } from "@/lib/store/useContentStore";
import { useMapStore } from "@/lib/store/useMapStore";
import { destinationPath, provincePath } from "@/lib/seo/urls";

/**
 * The Korea atlas points its living calendars straight at real destination ids, so names,
 * coordinates and photo seeds come from the authoring data instead of a parallel namespace
 * (which is what the Vietnam calendars, written first, still use).
 */
const krById = new Map<string, Destination>(destinationsKr.map((d) => [d.id, d]));

/**
 * Display name for a Korean destination. The authoring data is Vietnamese, so prefer the
 * localized copy the API already loaded into the content store and fall back to the source.
 */
const krName = (d: Destination) =>
  useContentStore.getState().destinations.find((x) => x.id === d.id)?.name ?? d.name;

/** Translate fn shape (matches i18n `t`) so these non-hook helpers stay hook-free. */
type TFn = (key: string, params?: Record<string, string | number>) => string;

/**
 * The photo for a living-calendar card, DERIVED from the same table that decides where the card
 * navigates (`CALENDAR_DESTINATION` in `lib/living/calendarJoin`).
 *
 * It used to be a second hand-kept table, and that is the whole bug: `ha-giang-loop` was in the
 * navigation table and missing from the photo table, so the card opened Đèo Mã Pì Lèng — a place
 * with eight photos — under a blank gradient. Nobody can forget to fill in a table that is
 * computed. What stays hand-written is only deliberate disagreement, and `check:photos` verifies
 * every entry of it still resolves.
 */
export function calendarSeed(id: string): string {
  return CALENDAR_SEED_OVERRIDES[id] ?? thumbSeedFor(CALENDAR_DESTINATION[id] ?? id);
}

export interface SeasonalHighlight {
  id: string;
  name: string;
  state: string;
  icon: string;
  /** image-manifest seed, derived from the card's destination (the id itself → gradient). */
  seed: string;
}

type SeasonEntry = { destinationId: string; state: string; icon: string; mood: string };

/** Current-month "Today's Highlights" cards from the seasonal calendar (027 §Today's Highlights). */
export function seasonalHighlights(
  limit: number,
  t: TFn,
  locale: Locale,
  country: CountryCode = "vn",
): SeasonalHighlight[] {
  const month = new Date().getMonth() + 1;
  if (country === "kr") {
    return (krSeasonalCalendar[String(month)] ?? [])
      .slice(0, limit)
      .map((e) => {
        const d = krById.get(e.destinationId);
        return {
          id: e.destinationId,
          name: d ? krName(d) : e.destinationId,
          state: krSeasonalState(month, e.destinationId, e.state, locale),
          icon: e.icon,
          seed: d ? thumbSeedFor(d.id) : e.destinationId,
        };
      });
  }
  const entries = (seasonalCalendar as Record<string, SeasonEntry[]>)[String(month)] ?? [];
  return entries.slice(0, limit).map((e) => ({
    id: e.destinationId,
    name: t(`place.${e.destinationId}`),
    state: localizeSeasonalState(month, e.destinationId, e.state, locale),
    icon: e.icon,
    seed: calendarSeed(e.destinationId),
  }));
}

type FlowerEntry = { destinationId: string; flower: string; icon: string };

/**
 * Everything "in season" this month (049): the seasonal calendar first, then flowers for places
 * it did not already name. Korea has no flower calendar — its seasonal one already says
 * "hoa anh đào", so there is nothing to merge.
 */
export function inSeason(limit: number, t: TFn, locale: Locale, country: CountryCode = "vn"): SeasonalHighlight[] {
  const seasonal = seasonalHighlights(limit, t, locale, country);
  if (country === "kr" || seasonal.length >= limit) return seasonal;
  const month = new Date().getMonth() + 1;
  const named = new Set(seasonal.map((s) => s.id));
  const flowers = ((flowerCalendar as Record<string, FlowerEntry[]>)[String(month)] ?? [])
    .filter((e) => !named.has(e.destinationId))
    .map((e) => ({
      id: e.destinationId,
      name: t(`place.${e.destinationId}`),
      state: localizeFlower(month, e.destinationId, e.flower, locale),
      icon: e.icon,
      seed: calendarSeed(e.destinationId),
    }));
  return [...seasonal, ...flowers].slice(0, limit);
}

/** Where a living-calendar card goes: the URL it names, and the in-app action that gets there. */
export interface LivingTarget {
  /** Locale-free path for `AppLink`. */
  path: string;
  go: () => void;
}

const flyTo = (lng: number, lat: number, zoom = 7) =>
  useMapStore.getState().requestFocus({ kind: "point", lng, lat, zoom });

/**
 * "Show me this" for an id from the living calendars or content: the panel that describes it,
 * and the map framed on it. Returned as a path + action pair because every card is an `AppLink`
 * (049) — a crawler follows the path, a reader gets the action, and both name the same place.
 *
 * `null` is an id from nowhere. `livingCards.test` asserts no calendar id lands there.
 */
export function livingTarget(id: string, country: CountryCode = "vn"): LivingTarget | null {
  if (country === "kr") {
    const d = krById.get(id);
    if (!d) return null;
    return {
      path: destinationPath("kr", d.provinceSlug, d.slug),
      go: () => {
        useMapStore.getState().selectDestination(d.id, d.provinceSlug);
        flyTo(d.lng, d.lat);
      },
    };
  }

  const province = CALENDAR_PROVINCE[id];
  if (province) {
    // selectProvince already frames the province, so no flyTo here.
    return { path: provincePath("vn", province), go: () => useMapStore.getState().selectProvince(province) };
  }

  const destId = CALENDAR_DESTINATION[id] ?? id;
  const dest = destinations.find((d) => d.id === destId || d.slug === destId);
  if (!dest) return null;
  return {
    path: destinationPath("vn", dest.provinceSlug, dest.slug),
    go: () => {
      useMapStore.getState().selectDestination(dest.id, dest.provinceSlug);
      flyTo(dest.lng, dest.lat);
    },
  };
}

/** Imperative form of `livingTarget` — an unknown id zooms back out rather than doing nothing. */
export function focusDestinationById(id: string, country: CountryCode = "vn"): void {
  const target = livingTarget(id, country);
  if (target) target.go();
  else useMapStore.getState().reset();
}
