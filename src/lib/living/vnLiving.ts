import { destinations } from "@/data/destinations";
import seasonalCalendar from "@/data/living/seasonal-calendar.json";
import flowerCalendar from "@/data/living/flower-calendar.json";
import festivalCalendar from "@/data/living/festival-calendar.json";
import {
  localizeFestivalDescription,
  localizeFestivalName,
  localizeFlower,
  localizeSeasonalState,
} from "@/lib/living/livingI18n";
import {
  CALENDAR_DESTINATION,
  CALENDAR_PROVINCE,
  CALENDAR_SEED_OVERRIDES,
} from "@/lib/living/calendarJoin";
import { thumbSeedFor } from "@/lib/media/gallery";
import { useMapStore } from "@/lib/store/useMapStore";
import { provincePath } from "@/lib/seo/urls";
import { destinationTarget, type LivingAtlas, type LivingFestival, type SeasonalHighlight } from "./livingAtlas";

/**
 * Vietnam's living layer. Its calendars were written before the content had ids worth pointing
 * at, so they speak a parallel namespace (`ha-giang-loop`, `sapa-terraces`) that
 * `lib/living/calendarJoin` maps onto provinces and destinations, and names resolve through the
 * `place.<id>` dictionary. Every later atlas uses `placeAtlas` instead.
 */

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

type SeasonEntry = { destinationId: string; state: string; icon: string; mood: string };
type FlowerEntry = { destinationId: string; flower: string; icon: string };

const seasonal: LivingAtlas["seasonal"] = (month, limit, t, locale) =>
  ((seasonalCalendar as Record<string, SeasonEntry[]>)[String(month)] ?? []).slice(0, limit).map((e) => ({
    id: e.destinationId,
    name: t(`place.${e.destinationId}`),
    state: localizeSeasonalState(month, e.destinationId, e.state, locale),
    icon: e.icon,
    seed: calendarSeed(e.destinationId),
  }));

export const vnLiving: LivingAtlas = {
  seasonal,
  /** The seasonal calendar first, then flowers for places it did not already name (049). */
  inSeason(month, limit, t, locale) {
    const first = seasonal(month, limit, t, locale);
    if (first.length >= limit) return first;
    const named = new Set(first.map((s) => s.id));
    const flowers: SeasonalHighlight[] = ((flowerCalendar as Record<string, FlowerEntry[]>)[String(month)] ?? [])
      .filter((e) => !named.has(e.destinationId))
      .map((e) => ({
        id: e.destinationId,
        name: t(`place.${e.destinationId}`),
        state: localizeFlower(month, e.destinationId, e.flower, locale),
        icon: e.icon,
        seed: calendarSeed(e.destinationId),
      }));
    return [...first, ...flowers].slice(0, limit);
  },
  festivals: (festivalCalendar as { festivals: LivingFestival[] }).festivals,
  festivalName: (f, locale) => localizeFestivalName(f.id, f.name, locale),
  festivalDescription: (f, locale) => localizeFestivalDescription(f.id, f.description, locale),
  target(id) {
    const province = CALENDAR_PROVINCE[id];
    // selectProvince already frames the province, so no flyTo here.
    if (province) return { path: provincePath("vn", province), go: () => useMapStore.getState().selectProvince(province) };
    const destId = CALENDAR_DESTINATION[id] ?? id;
    const dest = destinations.find((d) => d.id === destId || d.slug === destId);
    return dest ? destinationTarget("vn", dest) : null;
  },
};
