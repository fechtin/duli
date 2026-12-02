import type { LivingFestival } from "@/lib/living/livingAtlas";

// Japan's living layer: the seasonal calendar names REAL destination ids (the Korea model — see
// placeAtlas in src/lib/living/livingAtlas.ts). Empty until Phase 1 content: sakura and autumn
// leaves move with latitude, so they are dated per destination, from a source, not per country.

/** Month ("1"–"12") → what is in season where. */
export const jpSeasonalCalendar: Record<string, { destinationId: string; state: string; icon: string }[]> = {};

/** Festivals with dated occurrences — a date without a source is never written (check:content). */
export const jpFestivals: LivingFestival[] = [];

/** Vietnamese is the source; translations join here once the calendar has entries. */
export const jpSeasonalState = (_month: number, _destinationId: string, source: string, _locale: string) => source;
export const jpFestivalName = (_id: string, source: string, _locale: string) => source;
export const jpFestivalDescription = (_id: string, source: string, _locale: string) => source;
