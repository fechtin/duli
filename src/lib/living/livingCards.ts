import type { Locale } from "@/lib/i18n";
import type { CountryCode } from "@/lib/types";
import { useMapStore } from "@/lib/store/useMapStore";
import { livingOf } from "./atlases";
import type { LivingTarget, SeasonalHighlight, TFn } from "./livingAtlas";

// The living cards' public face. What differs per atlas lives in ./atlases; these only pick the
// atlas and the month.

export type { LivingTarget, SeasonalHighlight } from "./livingAtlas";
export { calendarSeed } from "./vnLiving";

const thisMonth = () => new Date().getMonth() + 1;

/** Current-month "Today's Highlights" cards from the seasonal calendar (027 §Today's Highlights). */
export function seasonalHighlights(
  limit: number,
  t: TFn,
  locale: Locale,
  country: CountryCode = "vn",
): SeasonalHighlight[] {
  return livingOf(country).seasonal(thisMonth(), limit, t, locale);
}

/** Everything "in season" this month (049). */
export function inSeason(limit: number, t: TFn, locale: Locale, country: CountryCode = "vn"): SeasonalHighlight[] {
  return livingOf(country).inSeason(thisMonth(), limit, t, locale);
}

/**
 * "Show me this" for an id from the living calendars or content: the panel that describes it,
 * and the map framed on it. Returned as a path + action pair because every card is an `AppLink`
 * (049) — a crawler follows the path, a reader gets the action, and both name the same place.
 *
 * `null` is an id from nowhere. `livingCards.test` asserts no calendar id lands there.
 */
export function livingTarget(id: string, country: CountryCode = "vn"): LivingTarget | null {
  return livingOf(country).target(id);
}

/** Imperative form of `livingTarget` — an unknown id zooms back out rather than doing nothing. */
export function focusDestinationById(id: string, country: CountryCode = "vn"): void {
  const target = livingTarget(id, country);
  if (target) target.go();
  else useMapStore.getState().reset();
}
