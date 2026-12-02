import type { Locale } from "@/lib/i18n";
import type { CountryCode } from "@/lib/types";
import { countryLabel } from "@/lib/country";
import { profileOf } from "@/lib/country/profile";
import { livingOf } from "@/lib/living/atlases";
import type { TFn } from "@/lib/living/livingAtlas";
import { zonedParts } from "@/lib/living/todayFeed";

export type BriefPeriod = "morning" | "afternoon" | "evening" | "weekend" | "holiday";

export interface BriefContent {
  period: BriefPeriod;
  greeting: string;
  aiRecommendation: string;
  month: number;
}

/** Local hour in the atlas being explored — "good morning" is morning there. */
function localHour(country: CountryCode): number {
  return zonedParts(profileOf(country).timeZone).hour;
}
function currentMonth(): number {
  return new Date().getMonth() + 1;
}
function isWeekend(): boolean {
  const day = new Date().getDay();
  return day === 0 || day === 6;
}

export function getBriefPeriod(country: CountryCode = "vn"): BriefPeriod {
  if (isWeekend()) return "weekend";
  const h = localHour(country);
  if (h >= 5 && h < 12) return "morning";
  if (h >= 12 && h < 18) return "afternoon";
  return "evening";
}

/**
 * The daily brief shown in the sidebar (027). Both fields are fully localized:
 * greeting via `brief.greeting.*`, the AI recommendation via `brief.aiRec.*` with place names
 * (`place.<id>`) and the seasonal state resolved through the living overlay.
 */
export function generateBrief(t: TFn, locale: Locale, country: CountryCode = "vn"): BriefContent {
  const month = currentMonth();
  const period = getBriefPeriod(country);
  // Some languages name the month ("November") instead of numbering it; templates pick either.
  const monthName = new Intl.DateTimeFormat(locale, { month: "long" }).format(new Date(2000, month - 1, 1));
  // The first two places in season, already named and localized by the atlas's living layer.
  const seasonal = livingOf(country).seasonal(month, 2, t, locale);

  const aiRecommendation =
    seasonal.length > 1
      ? t("brief.aiRec.multi", {
          month,
          monthName,
          a: seasonal[0].name,
          b: seasonal[1].name,
          state: seasonal[0].state,
        })
      : seasonal.length === 1
        ? t("brief.aiRec.single", {
            month,
            monthName,
            name: seasonal[0].name,
            state: seasonal[0].state,
          })
        : t("brief.aiRec.single", { month, monthName, name: countryLabel(country, locale), state: "" });

  return {
    period,
    greeting: t(`brief.greeting.${period}`),
    aiRecommendation,
    month,
  };
}
