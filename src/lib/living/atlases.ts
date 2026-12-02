import { destinationsKr } from "@/data/kr";
import { krFestivals, krSeasonalCalendar } from "@/data/kr/living";
import { krFestivalDescription, krFestivalName, krSeasonalState } from "@/data/kr/living-i18n";
import { destinationsJp } from "@/data/jp";
import {
  jpFestivalDescription, jpFestivalName, jpFestivals, jpSeasonalCalendar, jpSeasonalState,
} from "@/data/jp/living";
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
  jp: placeAtlas("jp", {
    destinations: destinationsJp,
    calendar: jpSeasonalCalendar,
    festivals: jpFestivals,
    seasonalState: jpSeasonalState,
    festivalName: jpFestivalName,
    festivalDescription: jpFestivalDescription,
  }),
};

export const livingOf = (cc: CountryCode): LivingAtlas => LIVING[cc];
