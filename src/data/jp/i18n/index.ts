// Japan atlas editorial translations, aggregated like the Korea ones (src/data/kr/i18n/index.ts):
// one bucket per (region module, locale) → id/slug-keyed maps the D1 seed writes into the `i18n`
// column. Build-time only; a locale still missing falls back to Vietnamese.
import type {
  ContentLocale,
  DestinationI18n,
  DestinationTranslation,
  DishI18n,
  DishTranslation,
  ProvinceI18n,
  ProvinceTranslation,
} from "@/lib/types";
import { provinceNames, provinceSlugs } from "../../i18n/province-names.ts";

import * as hokkaidoEn from "./hokkaido.en.ts";
import * as hokkaidoEastEn from "./hokkaido-east.en.ts";
import * as aomoriEn from "./aomori.en.ts";
import * as iwateEn from "./iwate.en.ts";
import * as miyagiEn from "./miyagi.en.ts";
import * as akitaEn from "./akita.en.ts";
import * as yamagataEn from "./yamagata.en.ts";
import * as fukushimaEn from "./fukushima.en.ts";
import * as tokyoEn from "./tokyo.en.ts";
import * as tokyoModernEn from "./tokyo-modern.en.ts";
import * as kanagawaEn from "./kanagawa.en.ts";
import * as tochigiEn from "./tochigi.en.ts";
import * as gunmaEn from "./gunma.en.ts";
import * as saitamaEn from "./saitama.en.ts";
import * as chibaEn from "./chiba.en.ts";
import * as ibarakiEn from "./ibaraki.en.ts";
import * as niigataEn from "./niigata.en.ts";
import * as toyamaEn from "./toyama.en.ts";
import * as ishikawaEn from "./ishikawa.en.ts";
import * as fukuiEn from "./fukui.en.ts";
import * as yamanashiEn from "./yamanashi.en.ts";
import * as naganoEn from "./nagano.en.ts";
import * as gifuEn from "./gifu.en.ts";
import * as shizuokaEn from "./shizuoka.en.ts";
import * as aichiEn from "./aichi.en.ts";
import * as kyotoEn from "./kyoto.en.ts";
import * as kyotoWestEn from "./kyoto-west.en.ts";
import * as osakaEn from "./osaka.en.ts";
import * as naraEn from "./nara.en.ts";
import * as hyogoEn from "./hyogo.en.ts";
import * as wakayamaEn from "./wakayama.en.ts";
import * as mieEn from "./mie.en.ts";
import * as shigaEn from "./shiga.en.ts";
import * as tottoriEn from "./tottori.en.ts";
import * as shimaneEn from "./shimane.en.ts";
import * as okayamaEn from "./okayama.en.ts";
import * as hiroshimaEn from "./hiroshima.en.ts";
import * as yamaguchiEn from "./yamaguchi.en.ts";
import * as tokushimaEn from "./tokushima.en.ts";
import * as kagawaEn from "./kagawa.en.ts";
import * as ehimeEn from "./ehime.en.ts";
import * as kochiEn from "./kochi.en.ts";
import * as fukuokaEn from "./fukuoka.en.ts";
import * as sagaEn from "./saga.en.ts";
import * as nagasakiEn from "./nagasaki.en.ts";
import * as kumamotoEn from "./kumamoto.en.ts";
import * as oitaEn from "./oita.en.ts";
import * as miyazakiEn from "./miyazaki.en.ts";
import * as kagoshimaEn from "./kagoshima.en.ts";
import * as okinawaEn from "./okinawa.en.ts";
import * as hokkaidoKo from "./hokkaido.ko.ts";
import * as hokkaidoEastKo from "./hokkaido-east.ko.ts";
import * as aomoriKo from "./aomori.ko.ts";
import * as iwateKo from "./iwate.ko.ts";
import * as miyagiKo from "./miyagi.ko.ts";
import * as akitaKo from "./akita.ko.ts";
import * as yamagataKo from "./yamagata.ko.ts";
import * as fukushimaKo from "./fukushima.ko.ts";
import * as tokyoKo from "./tokyo.ko.ts";
import * as tokyoModernKo from "./tokyo-modern.ko.ts";
import * as kanagawaKo from "./kanagawa.ko.ts";
import * as tochigiKo from "./tochigi.ko.ts";
import * as gunmaKo from "./gunma.ko.ts";
import * as saitamaKo from "./saitama.ko.ts";
import * as chibaKo from "./chiba.ko.ts";
import * as ibarakiKo from "./ibaraki.ko.ts";
import * as niigataKo from "./niigata.ko.ts";
import * as toyamaKo from "./toyama.ko.ts";
import * as ishikawaKo from "./ishikawa.ko.ts";
import * as fukuiKo from "./fukui.ko.ts";
import * as yamanashiKo from "./yamanashi.ko.ts";
import * as naganoKo from "./nagano.ko.ts";
import * as gifuKo from "./gifu.ko.ts";
import * as shizuokaKo from "./shizuoka.ko.ts";
import * as aichiKo from "./aichi.ko.ts";
import * as kyotoKo from "./kyoto.ko.ts";
import * as kyotoWestKo from "./kyoto-west.ko.ts";
import * as osakaKo from "./osaka.ko.ts";
import * as naraKo from "./nara.ko.ts";
import * as hyogoKo from "./hyogo.ko.ts";
import * as wakayamaKo from "./wakayama.ko.ts";
import * as mieKo from "./mie.ko.ts";
import * as shigaKo from "./shiga.ko.ts";
import * as tottoriKo from "./tottori.ko.ts";
import * as shimaneKo from "./shimane.ko.ts";
import * as okayamaKo from "./okayama.ko.ts";
import * as hiroshimaKo from "./hiroshima.ko.ts";
import * as yamaguchiKo from "./yamaguchi.ko.ts";
import * as tokushimaKo from "./tokushima.ko.ts";
import * as kagawaKo from "./kagawa.ko.ts";
import * as ehimeKo from "./ehime.ko.ts";
import * as kochiKo from "./kochi.ko.ts";
import * as fukuokaKo from "./fukuoka.ko.ts";
import * as sagaKo from "./saga.ko.ts";
import * as nagasakiKo from "./nagasaki.ko.ts";
import * as kumamotoKo from "./kumamoto.ko.ts";
import * as oitaKo from "./oita.ko.ts";
import * as miyazakiKo from "./miyazaki.ko.ts";
import * as kagoshimaKo from "./kagoshima.ko.ts";
import * as okinawaKo from "./okinawa.ko.ts";
import * as hokkaidoJa from "./hokkaido.ja.ts";
import * as hokkaidoEastJa from "./hokkaido-east.ja.ts";
import * as aomoriJa from "./aomori.ja.ts";
import * as iwateJa from "./iwate.ja.ts";
import * as miyagiJa from "./miyagi.ja.ts";
import * as akitaJa from "./akita.ja.ts";
import * as yamagataJa from "./yamagata.ja.ts";
import * as fukushimaJa from "./fukushima.ja.ts";
import * as tokyoJa from "./tokyo.ja.ts";
import * as tokyoModernJa from "./tokyo-modern.ja.ts";
import * as kanagawaJa from "./kanagawa.ja.ts";
import * as tochigiJa from "./tochigi.ja.ts";
import * as gunmaJa from "./gunma.ja.ts";
import * as saitamaJa from "./saitama.ja.ts";
import * as chibaJa from "./chiba.ja.ts";
import * as ibarakiJa from "./ibaraki.ja.ts";
import * as niigataJa from "./niigata.ja.ts";
import * as toyamaJa from "./toyama.ja.ts";
import * as ishikawaJa from "./ishikawa.ja.ts";
import * as fukuiJa from "./fukui.ja.ts";
import * as yamanashiJa from "./yamanashi.ja.ts";
import * as naganoJa from "./nagano.ja.ts";
import * as gifuJa from "./gifu.ja.ts";
import * as shizuokaJa from "./shizuoka.ja.ts";
import * as aichiJa from "./aichi.ja.ts";
import * as kyotoJa from "./kyoto.ja.ts";
import * as kyotoWestJa from "./kyoto-west.ja.ts";
import * as osakaJa from "./osaka.ja.ts";
import * as naraJa from "./nara.ja.ts";
import * as hyogoJa from "./hyogo.ja.ts";
import * as wakayamaJa from "./wakayama.ja.ts";
import * as mieJa from "./mie.ja.ts";
import * as shigaJa from "./shiga.ja.ts";
import * as tottoriJa from "./tottori.ja.ts";
import * as shimaneJa from "./shimane.ja.ts";
import * as okayamaJa from "./okayama.ja.ts";
import * as hiroshimaJa from "./hiroshima.ja.ts";
import * as yamaguchiJa from "./yamaguchi.ja.ts";
import * as tokushimaJa from "./tokushima.ja.ts";
import * as kagawaJa from "./kagawa.ja.ts";
import * as ehimeJa from "./ehime.ja.ts";
import * as kochiJa from "./kochi.ja.ts";
import * as fukuokaJa from "./fukuoka.ja.ts";
import * as sagaJa from "./saga.ja.ts";
import * as nagasakiJa from "./nagasaki.ja.ts";
import * as kumamotoJa from "./kumamoto.ja.ts";
import * as oitaJa from "./oita.ja.ts";
import * as miyazakiJa from "./miyazaki.ja.ts";
import * as kagoshimaJa from "./kagoshima.ja.ts";
import * as okinawaJa from "./okinawa.ja.ts";
import * as hokkaidoZh from "./hokkaido.zh.ts";
import * as hokkaidoEastZh from "./hokkaido-east.zh.ts";
import * as aomoriZh from "./aomori.zh.ts";
import * as iwateZh from "./iwate.zh.ts";
import * as miyagiZh from "./miyagi.zh.ts";
import * as akitaZh from "./akita.zh.ts";
import * as yamagataZh from "./yamagata.zh.ts";
import * as fukushimaZh from "./fukushima.zh.ts";
import * as tokyoZh from "./tokyo.zh.ts";
import * as tokyoModernZh from "./tokyo-modern.zh.ts";
import * as kanagawaZh from "./kanagawa.zh.ts";
import * as tochigiZh from "./tochigi.zh.ts";
import * as gunmaZh from "./gunma.zh.ts";
import * as saitamaZh from "./saitama.zh.ts";
import * as chibaZh from "./chiba.zh.ts";
import * as ibarakiZh from "./ibaraki.zh.ts";
import * as niigataZh from "./niigata.zh.ts";
import * as toyamaZh from "./toyama.zh.ts";
import * as ishikawaZh from "./ishikawa.zh.ts";
import * as fukuiZh from "./fukui.zh.ts";
import * as yamanashiZh from "./yamanashi.zh.ts";
import * as naganoZh from "./nagano.zh.ts";
import * as gifuZh from "./gifu.zh.ts";
import * as shizuokaZh from "./shizuoka.zh.ts";
import * as aichiZh from "./aichi.zh.ts";
import * as kyotoZh from "./kyoto.zh.ts";
import * as kyotoWestZh from "./kyoto-west.zh.ts";
import * as osakaZh from "./osaka.zh.ts";
import * as naraZh from "./nara.zh.ts";
import * as hyogoZh from "./hyogo.zh.ts";
import * as wakayamaZh from "./wakayama.zh.ts";
import * as mieZh from "./mie.zh.ts";
import * as shigaZh from "./shiga.zh.ts";
import * as tottoriZh from "./tottori.zh.ts";
import * as shimaneZh from "./shimane.zh.ts";
import * as okayamaZh from "./okayama.zh.ts";
import * as hiroshimaZh from "./hiroshima.zh.ts";
import * as yamaguchiZh from "./yamaguchi.zh.ts";
import * as tokushimaZh from "./tokushima.zh.ts";
import * as kagawaZh from "./kagawa.zh.ts";
import * as ehimeZh from "./ehime.zh.ts";
import * as kochiZh from "./kochi.zh.ts";
import * as fukuokaZh from "./fukuoka.zh.ts";
import * as sagaZh from "./saga.zh.ts";
import * as nagasakiZh from "./nagasaki.zh.ts";
import * as kumamotoZh from "./kumamoto.zh.ts";
import * as oitaZh from "./oita.zh.ts";
import * as miyazakiZh from "./miyazaki.zh.ts";
import * as kagoshimaZh from "./kagoshima.zh.ts";
import * as okinawaZh from "./okinawa.zh.ts";
import * as dishesNorthEn from "./dishes-north.en.ts";
import * as dishesNorthKo from "./dishes-north.ko.ts";
import * as dishesNorthJa from "./dishes-north.ja.ts";
import * as dishesNorthZh from "./dishes-north.zh.ts";
import * as dishesSouthEn from "./dishes-south.en.ts";
import * as dishesSouthKo from "./dishes-south.ko.ts";
import * as dishesSouthJa from "./dishes-south.ja.ts";
import * as dishesSouthZh from "./dishes-south.zh.ts";

interface BucketModule {
  destinations: Record<string, DestinationTranslation>;
  provinces: Record<string, ProvinceTranslation>;
}

const byLocale: Record<Exclude<ContentLocale, "vi">, BucketModule[]> = {
  en: [
    hokkaidoEn,
    hokkaidoEastEn,
    aomoriEn,
    iwateEn,
    miyagiEn,
    akitaEn,
    yamagataEn,
    fukushimaEn,
    tokyoEn,
    tokyoModernEn,
    kanagawaEn,
    tochigiEn,
    gunmaEn,
    saitamaEn,
    chibaEn,
    ibarakiEn,
    niigataEn,
    toyamaEn,
    ishikawaEn,
    fukuiEn,
    yamanashiEn,
    naganoEn,
    gifuEn,
    shizuokaEn,
    aichiEn,
    kyotoEn,
    kyotoWestEn,
    osakaEn,
    naraEn,
    hyogoEn,
    wakayamaEn,
    mieEn,
    shigaEn,
    tottoriEn,
    shimaneEn,
    okayamaEn,
    hiroshimaEn,
    yamaguchiEn,
    tokushimaEn,
    kagawaEn,
    ehimeEn,
    kochiEn,
    fukuokaEn,
    sagaEn,
    nagasakiEn,
    kumamotoEn,
    oitaEn,
    miyazakiEn,
    kagoshimaEn,
    okinawaEn,
  ],
  ko: [
    hokkaidoKo,
    hokkaidoEastKo,
    aomoriKo,
    iwateKo,
    miyagiKo,
    akitaKo,
    yamagataKo,
    fukushimaKo,
    tokyoKo,
    tokyoModernKo,
    kanagawaKo,
    tochigiKo,
    gunmaKo,
    saitamaKo,
    chibaKo,
    ibarakiKo,
    niigataKo,
    toyamaKo,
    ishikawaKo,
    fukuiKo,
    yamanashiKo,
    naganoKo,
    gifuKo,
    shizuokaKo,
    aichiKo,
    kyotoKo,
    kyotoWestKo,
    osakaKo,
    naraKo,
    hyogoKo,
    wakayamaKo,
    mieKo,
    shigaKo,
    tottoriKo,
    shimaneKo,
    okayamaKo,
    hiroshimaKo,
    yamaguchiKo,
    tokushimaKo,
    kagawaKo,
    ehimeKo,
    kochiKo,
    fukuokaKo,
    sagaKo,
    nagasakiKo,
    kumamotoKo,
    oitaKo,
    miyazakiKo,
    kagoshimaKo,
    okinawaKo,
  ],
  ja: [
    hokkaidoJa,
    hokkaidoEastJa,
    aomoriJa,
    iwateJa,
    miyagiJa,
    akitaJa,
    yamagataJa,
    fukushimaJa,
    tokyoJa,
    tokyoModernJa,
    kanagawaJa,
    tochigiJa,
    gunmaJa,
    saitamaJa,
    chibaJa,
    ibarakiJa,
    niigataJa,
    toyamaJa,
    ishikawaJa,
    fukuiJa,
    yamanashiJa,
    naganoJa,
    gifuJa,
    shizuokaJa,
    aichiJa,
    kyotoJa,
    kyotoWestJa,
    osakaJa,
    naraJa,
    hyogoJa,
    wakayamaJa,
    mieJa,
    shigaJa,
    tottoriJa,
    shimaneJa,
    okayamaJa,
    hiroshimaJa,
    yamaguchiJa,
    tokushimaJa,
    kagawaJa,
    ehimeJa,
    kochiJa,
    fukuokaJa,
    sagaJa,
    nagasakiJa,
    kumamotoJa,
    oitaJa,
    miyazakiJa,
    kagoshimaJa,
    okinawaJa,
  ],
  zh: [
    hokkaidoZh,
    hokkaidoEastZh,
    aomoriZh,
    iwateZh,
    miyagiZh,
    akitaZh,
    yamagataZh,
    fukushimaZh,
    tokyoZh,
    tokyoModernZh,
    kanagawaZh,
    tochigiZh,
    gunmaZh,
    saitamaZh,
    chibaZh,
    ibarakiZh,
    niigataZh,
    toyamaZh,
    ishikawaZh,
    fukuiZh,
    yamanashiZh,
    naganoZh,
    gifuZh,
    shizuokaZh,
    aichiZh,
    kyotoZh,
    kyotoWestZh,
    osakaZh,
    naraZh,
    hyogoZh,
    wakayamaZh,
    mieZh,
    shigaZh,
    tottoriZh,
    shimaneZh,
    okayamaZh,
    hiroshimaZh,
    yamaguchiZh,
    tokushimaZh,
    kagawaZh,
    ehimeZh,
    kochiZh,
    fukuokaZh,
    sagaZh,
    nagasakiZh,
    kumamotoZh,
    oitaZh,
    miyazakiZh,
    kagoshimaZh,
    okinawaZh,
  ],
};

export const destinationI18nJp: Record<string, DestinationI18n> = {};
export const provinceI18nJp: Record<string, ProvinceI18n> = {};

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

// ── Food Explorer ────────────────────────────────────────────────

const dishesByLocale: Record<Exclude<ContentLocale, "vi">, Record<string, DishTranslation>[]> = {
  en: [dishesNorthEn.dishes, dishesSouthEn.dishes],
  ko: [dishesNorthKo.dishes, dishesSouthKo.dishes],
  ja: [dishesNorthJa.dishes, dishesSouthJa.dishes],
  zh: [dishesNorthZh.dishes, dishesSouthZh.dishes],
};

export const dishI18nJp: Record<string, DishI18n> = {};
for (const [locale, maps] of Object.entries(dishesByLocale) as [ContentLocale, Record<string, DishTranslation>[]][]) {
  for (const map of maps) for (const [id, tr] of Object.entries(map)) (dishI18nJp[id] ??= {})[locale] = tr;
}

export { restaurantI18nJp } from "./restaurants.ts";
