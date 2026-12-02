import { destinationsKr } from "@/data/kr";
import { krFestivals, krSeasonalCalendar } from "@/data/kr/living";
import { krFestivalDescription, krFestivalName, krSeasonalState } from "@/data/kr/living-i18n";
import type { CountryCode } from "@/lib/types";
import { placeAtlas, type LivingAtlas } from "./livingAtlas";
import { vnLiving } from "./vnLiving";

/**
 * Every atlas's living layer. A new country does not compile until it has one — and it should be
 * a `placeAtlas`, whose calendars name real destination ids.
 */
export const LIVING: Record<CountryCode, LivingAtlas> = {
  vn: vnLiving,
  kr: placeAtlas("kr", {
    destinations: destinationsKr,
    calendar: krSeasonalCalendar,
    festivals: krFestivals,
    seasonalState: krSeasonalState,
    festivalName: krFestivalName,
    festivalDescription: krFestivalDescription,
  }),
};

export const livingOf = (cc: CountryCode): LivingAtlas => LIVING[cc];
