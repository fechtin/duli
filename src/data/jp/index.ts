import type { Destination, Dish, ProvinceContent, Restaurant } from "@/lib/types";
import { jpNorthDishes } from "./food/dishes-north.ts";
import { jpSouthDishes } from "./food/dishes-south.ts";
import { jpRestaurants } from "./food/restaurants.ts";

import { hokkaidoDestinations, hokkaidoProvince } from "./regions/hokkaido.ts";
import { hokkaidoEastDestinations } from "./regions/hokkaido-east.ts";
import { aomoriDestinations, aomoriProvince } from "./regions/aomori.ts";
import { iwateDestinations, iwateProvince } from "./regions/iwate.ts";
import { miyagiDestinations, miyagiProvince } from "./regions/miyagi.ts";
import { akitaDestinations, akitaProvince } from "./regions/akita.ts";
import { yamagataDestinations, yamagataProvince } from "./regions/yamagata.ts";
import { fukushimaDestinations, fukushimaProvince } from "./regions/fukushima.ts";
import { tokyoDestinations, tokyoProvince } from "./regions/tokyo.ts";
import { tokyoModernDestinations } from "./regions/tokyo-modern.ts";
import { kanagawaDestinations, kanagawaProvince } from "./regions/kanagawa.ts";
import { tochigiDestinations, tochigiProvince } from "./regions/tochigi.ts";
import { gunmaDestinations, gunmaProvince } from "./regions/gunma.ts";
import { saitamaDestinations, saitamaProvince } from "./regions/saitama.ts";
import { chibaDestinations, chibaProvince } from "./regions/chiba.ts";
import { ibarakiDestinations, ibarakiProvince } from "./regions/ibaraki.ts";
import { niigataDestinations, niigataProvince } from "./regions/niigata.ts";
import { toyamaDestinations, toyamaProvince } from "./regions/toyama.ts";
import { ishikawaDestinations, ishikawaProvince } from "./regions/ishikawa.ts";
import { fukuiDestinations, fukuiProvince } from "./regions/fukui.ts";
import { yamanashiDestinations, yamanashiProvince } from "./regions/yamanashi.ts";
import { naganoDestinations, naganoProvince } from "./regions/nagano.ts";
import { gifuDestinations, gifuProvince } from "./regions/gifu.ts";
import { shizuokaDestinations, shizuokaProvince } from "./regions/shizuoka.ts";
import { aichiDestinations, aichiProvince } from "./regions/aichi.ts";
import { kyotoDestinations, kyotoProvince } from "./regions/kyoto.ts";
import { kyotoWestDestinations } from "./regions/kyoto-west.ts";
import { osakaDestinations, osakaProvince } from "./regions/osaka.ts";
import { naraDestinations, naraProvince } from "./regions/nara.ts";
import { hyogoDestinations, hyogoProvince } from "./regions/hyogo.ts";
import { wakayamaDestinations, wakayamaProvince } from "./regions/wakayama.ts";
import { mieDestinations, mieProvince } from "./regions/mie.ts";
import { shigaDestinations, shigaProvince } from "./regions/shiga.ts";
import { tottoriDestinations, tottoriProvince } from "./regions/tottori.ts";
import { shimaneDestinations, shimaneProvince } from "./regions/shimane.ts";
import { okayamaDestinations, okayamaProvince } from "./regions/okayama.ts";
import { hiroshimaDestinations, hiroshimaProvince } from "./regions/hiroshima.ts";
import { yamaguchiDestinations, yamaguchiProvince } from "./regions/yamaguchi.ts";
import { tokushimaDestinations, tokushimaProvince } from "./regions/tokushima.ts";
import { kagawaDestinations, kagawaProvince } from "./regions/kagawa.ts";
import { ehimeDestinations, ehimeProvince } from "./regions/ehime.ts";
import { kochiDestinations, kochiProvince } from "./regions/kochi.ts";
import { fukuokaDestinations, fukuokaProvince } from "./regions/fukuoka.ts";
import { sagaDestinations, sagaProvince } from "./regions/saga.ts";
import { nagasakiDestinations, nagasakiProvince } from "./regions/nagasaki.ts";
import { kumamotoDestinations, kumamotoProvince } from "./regions/kumamoto.ts";
import { oitaDestinations, oitaProvince } from "./regions/oita.ts";
import { miyazakiDestinations, miyazakiProvince } from "./regions/miyazaki.ts";
import { kagoshimaDestinations, kagoshimaProvince } from "./regions/kagoshima.ts";
import { okinawaDestinations, okinawaProvince } from "./regions/okinawa.ts";

// Japan atlas authoring seed (Vietnamese source language, like the Vietnam and Korea ones) —
// what scripts/build-d1-seed.mjs reads; the client always goes through the Worker API.
//
// One module per prefecture (a big one splits, like tokyo-modern), grouped by the 9 travel areas
// of data/registry/jp.mjs, so every file stays under the 500-LOC rule. Ids and slugs are bare
// romaji like the Korea ones; countries.test.ts fails on any collision across atlases.

type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const destinationsJp: Destination[] = [
  // Hokkaido 北海道
  ...hokkaidoDestinations,
  ...hokkaidoEastDestinations,
  // Tohoku 東北
  ...aomoriDestinations,
  ...iwateDestinations,
  ...miyagiDestinations,
  ...akitaDestinations,
  ...yamagataDestinations,
  ...fukushimaDestinations,
  // Kanto 関東
  ...tokyoDestinations,
  ...tokyoModernDestinations,
  ...kanagawaDestinations,
  ...tochigiDestinations,
  ...gunmaDestinations,
  ...saitamaDestinations,
  ...chibaDestinations,
  ...ibarakiDestinations,
  // Chubu 中部
  ...niigataDestinations,
  ...toyamaDestinations,
  ...ishikawaDestinations,
  ...fukuiDestinations,
  ...yamanashiDestinations,
  ...naganoDestinations,
  ...gifuDestinations,
  ...shizuokaDestinations,
  ...aichiDestinations,
  // Kansai 関西
  ...kyotoDestinations,
  ...kyotoWestDestinations,
  ...osakaDestinations,
  ...naraDestinations,
  ...hyogoDestinations,
  ...wakayamaDestinations,
  ...mieDestinations,
  ...shigaDestinations,
  // Chugoku 中国
  ...tottoriDestinations,
  ...shimaneDestinations,
  ...okayamaDestinations,
  ...hiroshimaDestinations,
  ...yamaguchiDestinations,
  // Shikoku 四国
  ...tokushimaDestinations,
  ...kagawaDestinations,
  ...ehimeDestinations,
  ...kochiDestinations,
  // Kyushu 九州
  ...fukuokaDestinations,
  ...sagaDestinations,
  ...nagasakiDestinations,
  ...kumamotoDestinations,
  ...oitaDestinations,
  ...miyazakiDestinations,
  ...kagoshimaDestinations,
  // Okinawa 沖縄
  ...okinawaDestinations,
];

const provinces: (ProvinceEditorial | null)[] = [
  hokkaidoProvince,
  aomoriProvince,
  iwateProvince,
  miyagiProvince,
  akitaProvince,
  yamagataProvince,
  fukushimaProvince,
  tokyoProvince,
  kanagawaProvince,
  tochigiProvince,
  gunmaProvince,
  saitamaProvince,
  chibaProvince,
  ibarakiProvince,
  niigataProvince,
  toyamaProvince,
  ishikawaProvince,
  fukuiProvince,
  yamanashiProvince,
  naganoProvince,
  gifuProvince,
  shizuokaProvince,
  aichiProvince,
  kyotoProvince,
  osakaProvince,
  naraProvince,
  hyogoProvince,
  wakayamaProvince,
  mieProvince,
  shigaProvince,
  tottoriProvince,
  shimaneProvince,
  okayamaProvince,
  hiroshimaProvince,
  yamaguchiProvince,
  tokushimaProvince,
  kagawaProvince,
  ehimeProvince,
  kochiProvince,
  fukuokaProvince,
  sagaProvince,
  nagasakiProvince,
  kumamotoProvince,
  oitaProvince,
  miyazakiProvince,
  kagoshimaProvince,
  okinawaProvince,
];

/** Prefectures with editorial; one without stays out of the atlas (the Worker 404s it). */
export const provinceContentJp: Record<string, ProvinceEditorial> = Object.fromEntries(
  provinces.filter((p): p is ProvinceEditorial => p !== null).map((p) => [p.slug, p]),
);

export const dishesJp: Dish[] = [...jpNorthDishes, ...jpSouthDishes];

export const restaurantsJp: Restaurant[] = jpRestaurants;
