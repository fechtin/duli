// Japan atlas editorial translations, aggregated like the Korea ones (src/data/kr/i18n/index.ts):
// per-(prefecture, locale) buckets → id/slug-keyed maps the D1 seed writes into the `i18n` column.
// Build-time only; a locale still missing falls back to Vietnamese.
import type { ContentLocale, DestinationI18n, DishI18n, ProvinceI18n, RestaurantI18n } from "@/lib/types";
import { provinceNames, provinceSlugs } from "../../i18n/province-names.ts";

export const destinationI18nJp: Record<string, DestinationI18n> = {};
export const provinceI18nJp: Record<string, ProvinceI18n> = {};
export const dishI18nJp: Record<string, DishI18n> = {};
export const restaurantI18nJp: Record<string, RestaurantI18n> = {};

// Prefecture names come from the UI dictionary (src/lib/i18n/locales/places/jp.ts), never from a
// second table — see src/data/i18n/province-names.ts.
for (const slug of provinceSlugs) {
  for (const [locale, name] of Object.entries(provinceNames(slug)) as [ContentLocale, string][]) {
    ((provinceI18nJp[slug] ??= {})[locale] ??= {}).name = name;
  }
}
