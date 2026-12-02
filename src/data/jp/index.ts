import type { Destination, Dish, ProvinceContent, Restaurant } from "@/lib/types";

import { tokyoDestinations, tokyoProvince } from "./regions/tokyo.ts";
import { tokyoModernDestinations } from "./regions/tokyo-modern.ts";
import { kanagawaDestinations, kanagawaProvince } from "./regions/kanagawa.ts";
import { tochigiDestinations, tochigiProvince } from "./regions/tochigi.ts";
import { gunmaDestinations, gunmaProvince } from "./regions/gunma.ts";
import { saitamaDestinations, saitamaProvince } from "./regions/saitama.ts";
import { chibaDestinations, chibaProvince } from "./regions/chiba.ts";
import { ibarakiDestinations, ibarakiProvince } from "./regions/ibaraki.ts";
import { kyotoDestinations, kyotoProvince } from "./regions/kyoto.ts";
import { kyotoWestDestinations } from "./regions/kyoto-west.ts";
import { osakaDestinations, osakaProvince } from "./regions/osaka.ts";
import { naraDestinations, naraProvince } from "./regions/nara.ts";
import { hyogoDestinations, hyogoProvince } from "./regions/hyogo.ts";
import { wakayamaDestinations, wakayamaProvince } from "./regions/wakayama.ts";
import { mieDestinations, mieProvince } from "./regions/mie.ts";
import { shigaDestinations, shigaProvince } from "./regions/shiga.ts";

// Japan atlas authoring seed (Vietnamese source language, like the Vietnam and Korea ones) —
// what scripts/build-d1-seed.mjs reads; the client always goes through the Worker API.
//
// One module per prefecture (a big one splits, like tokyo-modern), grouped by the 9 travel areas
// of data/registry/jp.mjs, so every file stays under the 500-LOC rule. Ids and slugs are bare
// romaji like the Korea ones; countries.test.ts fails on any collision across atlases.

type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const destinationsJp: Destination[] = [
  // Kanto 関東
  ...tokyoDestinations,
  ...tokyoModernDestinations,
  ...kanagawaDestinations,
  ...tochigiDestinations,
  ...gunmaDestinations,
  ...saitamaDestinations,
  ...chibaDestinations,
  ...ibarakiDestinations,
  // Kansai 関西
  ...kyotoDestinations,
  ...kyotoWestDestinations,
  ...osakaDestinations,
  ...naraDestinations,
  ...hyogoDestinations,
  ...wakayamaDestinations,
  ...mieDestinations,
  ...shigaDestinations,
];

const provinces: (ProvinceEditorial | null)[] = [
  tokyoProvince,
  kanagawaProvince,
  tochigiProvince,
  gunmaProvince,
  saitamaProvince,
  chibaProvince,
  ibarakiProvince,
  kyotoProvince,
  osakaProvince,
  naraProvince,
  hyogoProvince,
  wakayamaProvince,
  mieProvince,
  shigaProvince,
];

/** Prefectures with editorial; one without stays out of the atlas (the Worker 404s it). */
export const provinceContentJp: Record<string, ProvinceEditorial> = Object.fromEntries(
  provinces.filter((p): p is ProvinceEditorial => p !== null).map((p) => [p.slug, p]),
);

export const dishesJp: Dish[] = [];

export const restaurantsJp: Restaurant[] = [];
