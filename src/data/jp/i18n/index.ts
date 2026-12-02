// Japan atlas editorial translations, aggregated like the Korea ones (src/data/kr/i18n/index.ts):
// one bucket per (region module, locale) → id/slug-keyed maps the D1 seed writes into the `i18n`
// column. Build-time only; a locale still missing falls back to Vietnamese.
import type {
  ContentLocale,
  DestinationI18n,
  DestinationTranslation,
  DishI18n,
  ProvinceI18n,
  ProvinceTranslation,
  RestaurantI18n,
} from "@/lib/types";
import { provinceNames, provinceSlugs } from "../../i18n/province-names.ts";

import * as tokyoEn from "./tokyo.en.ts";
import * as tokyoModernEn from "./tokyo-modern.en.ts";
import * as kanagawaEn from "./kanagawa.en.ts";
import * as tochigiEn from "./tochigi.en.ts";
import * as gunmaEn from "./gunma.en.ts";
import * as saitamaEn from "./saitama.en.ts";
import * as chibaEn from "./chiba.en.ts";
import * as ibarakiEn from "./ibaraki.en.ts";
import * as kyotoEn from "./kyoto.en.ts";
import * as kyotoWestEn from "./kyoto-west.en.ts";
import * as osakaEn from "./osaka.en.ts";
import * as naraEn from "./nara.en.ts";
import * as hyogoEn from "./hyogo.en.ts";
import * as wakayamaEn from "./wakayama.en.ts";
import * as mieEn from "./mie.en.ts";
import * as shigaEn from "./shiga.en.ts";
import * as tokyoKo from "./tokyo.ko.ts";
import * as tokyoModernKo from "./tokyo-modern.ko.ts";
import * as kanagawaKo from "./kanagawa.ko.ts";
import * as tochigiKo from "./tochigi.ko.ts";
import * as gunmaKo from "./gunma.ko.ts";
import * as saitamaKo from "./saitama.ko.ts";
import * as chibaKo from "./chiba.ko.ts";
import * as ibarakiKo from "./ibaraki.ko.ts";
import * as kyotoKo from "./kyoto.ko.ts";
import * as kyotoWestKo from "./kyoto-west.ko.ts";
import * as osakaKo from "./osaka.ko.ts";
import * as naraKo from "./nara.ko.ts";
import * as hyogoKo from "./hyogo.ko.ts";
import * as wakayamaKo from "./wakayama.ko.ts";
import * as mieKo from "./mie.ko.ts";
import * as shigaKo from "./shiga.ko.ts";
import * as tokyoJa from "./tokyo.ja.ts";
import * as tokyoModernJa from "./tokyo-modern.ja.ts";
import * as kanagawaJa from "./kanagawa.ja.ts";
import * as tochigiJa from "./tochigi.ja.ts";
import * as gunmaJa from "./gunma.ja.ts";
import * as saitamaJa from "./saitama.ja.ts";
import * as chibaJa from "./chiba.ja.ts";
import * as ibarakiJa from "./ibaraki.ja.ts";
import * as kyotoJa from "./kyoto.ja.ts";
import * as kyotoWestJa from "./kyoto-west.ja.ts";
import * as osakaJa from "./osaka.ja.ts";
import * as naraJa from "./nara.ja.ts";
import * as hyogoJa from "./hyogo.ja.ts";
import * as wakayamaJa from "./wakayama.ja.ts";
import * as mieJa from "./mie.ja.ts";
import * as shigaJa from "./shiga.ja.ts";
import * as tokyoZh from "./tokyo.zh.ts";
import * as tokyoModernZh from "./tokyo-modern.zh.ts";
import * as kanagawaZh from "./kanagawa.zh.ts";
import * as tochigiZh from "./tochigi.zh.ts";
import * as gunmaZh from "./gunma.zh.ts";
import * as saitamaZh from "./saitama.zh.ts";
import * as chibaZh from "./chiba.zh.ts";
import * as ibarakiZh from "./ibaraki.zh.ts";
import * as kyotoZh from "./kyoto.zh.ts";
import * as kyotoWestZh from "./kyoto-west.zh.ts";
import * as osakaZh from "./osaka.zh.ts";
import * as naraZh from "./nara.zh.ts";
import * as hyogoZh from "./hyogo.zh.ts";
import * as wakayamaZh from "./wakayama.zh.ts";
import * as mieZh from "./mie.zh.ts";
import * as shigaZh from "./shiga.zh.ts";

interface BucketModule {
  destinations: Record<string, DestinationTranslation>;
  provinces: Record<string, ProvinceTranslation>;
}

const byLocale: Record<Exclude<ContentLocale, "vi">, BucketModule[]> = {
  en: [tokyoEn, tokyoModernEn, kanagawaEn, tochigiEn, gunmaEn, saitamaEn, chibaEn, ibarakiEn, kyotoEn, kyotoWestEn, osakaEn, naraEn, hyogoEn, wakayamaEn, mieEn, shigaEn],
  ko: [tokyoKo, tokyoModernKo, kanagawaKo, tochigiKo, gunmaKo, saitamaKo, chibaKo, ibarakiKo, kyotoKo, kyotoWestKo, osakaKo, naraKo, hyogoKo, wakayamaKo, mieKo, shigaKo],
  ja: [tokyoJa, tokyoModernJa, kanagawaJa, tochigiJa, gunmaJa, saitamaJa, chibaJa, ibarakiJa, kyotoJa, kyotoWestJa, osakaJa, naraJa, hyogoJa, wakayamaJa, mieJa, shigaJa],
  zh: [tokyoZh, tokyoModernZh, kanagawaZh, tochigiZh, gunmaZh, saitamaZh, chibaZh, ibarakiZh, kyotoZh, kyotoWestZh, osakaZh, naraZh, hyogoZh, wakayamaZh, mieZh, shigaZh],
};

export const destinationI18nJp: Record<string, DestinationI18n> = {};
export const provinceI18nJp: Record<string, ProvinceI18n> = {};
export const dishI18nJp: Record<string, DishI18n> = {};
export const restaurantI18nJp: Record<string, RestaurantI18n> = {};

for (const [locale, mods] of Object.entries(byLocale) as [ContentLocale, BucketModule[]][]) {
  for (const mod of mods) {
    for (const [id, tr] of Object.entries(mod.destinations)) (destinationI18nJp[id] ??= {})[locale] = tr;
    for (const [slug, tr] of Object.entries(mod.provinces)) (provinceI18nJp[slug] ??= {})[locale] = tr;
  }
}

// Prefecture names come from the UI dictionary (src/lib/i18n/locales/places/jp.ts), never from a
// second table — see src/data/i18n/province-names.ts. Overwriting is deliberate, as in Korea.
for (const slug of provinceSlugs) {
  for (const [locale, name] of Object.entries(provinceNames(slug)) as [ContentLocale, string][]) {
    ((provinceI18nJp[slug] ??= {})[locale] ??= {}).name = name;
  }
}
