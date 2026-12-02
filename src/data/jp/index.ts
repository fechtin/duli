import type { Destination, Dish, ProvinceContent, Restaurant } from "@/lib/types";

// Japan atlas authoring seed (Vietnamese source language, like the Vietnam and Korea ones) —
// what scripts/build-d1-seed.mjs reads; the client always goes through the Worker API.
//
// One module per prefecture (or per area of a big one) under ./regions, grouped here by the 9
// travel areas of data/registry/jp.mjs, so every file stays under the 500-LOC rule. Ids carry the
// `jp-` prefix: D1 keys on the id alone, across every atlas.
//
// Empty until 051 Phase 1 content lands — and src/lib/country/countries.test.ts stays red until
// then on purpose: an atlas with no destinations is not one to ship.

type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const destinationsJp: Destination[] = [];

export const provinceContentJp: Record<string, ProvinceEditorial> = {};

export const dishesJp: Dish[] = [];

export const restaurantsJp: Restaurant[] = [];
