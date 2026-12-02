import type {
  CountryCode,
  Destination,
  DestinationI18n,
  Dish,
  DishI18n,
  ProvinceContent,
  ProvinceI18n,
  Restaurant,
  RestaurantI18n,
} from "@/lib/types";
import { destinations } from "./destinations.ts";
import { provinceContent } from "./provinceContent.ts";
import { dishes, restaurants } from "./food.ts";
import { destinationI18n, provinceI18n } from "./i18n/index.ts";
import { dishI18n, restaurantI18n } from "./i18n/food/index.ts";
import { destinationsKr, dishesKr, provinceContentKr, restaurantsKr } from "./kr/index.ts";
import { destinationI18nKr, dishI18nKr, provinceI18nKr, restaurantI18nKr } from "./kr/i18n/index.ts";
import { destinationsJp, dishesJp, provinceContentJp, restaurantsJp } from "./jp/index.ts";
import { destinationI18nJp, dishI18nJp, provinceI18nJp, restaurantI18nJp } from "./jp/i18n/index.ts";

/** Everything one atlas authors: Vietnamese source rows plus their en/ko/ja/zh overlays. */
export interface AtlasContent {
  destinations: Destination[];
  provinceContent: Record<string, Omit<ProvinceContent, "destinationIds">>;
  dishes: Dish[];
  restaurants: Restaurant[];
  destinationI18n: Record<string, DestinationI18n>;
  provinceI18n: Record<string, ProvinceI18n>;
  dishI18n: Record<string, DishI18n>;
  restaurantI18n: Record<string, RestaurantI18n>;
}

/**
 * The authoring content of every atlas, by country — what the build scripts (D1 seed, sitemap,
 * map labels, photo checks) and the tests iterate. The client never imports this: it reads D1
 * through the Worker.
 *
 * A `Record` on purpose: a new `CountryCode` does not compile until its content is named here,
 * which is what keeps a script from quietly building a seed without it.
 */
export const ATLAS_CONTENT: Record<CountryCode, AtlasContent> = {
  vn: {
    destinations,
    provinceContent,
    dishes,
    restaurants,
    destinationI18n,
    provinceI18n,
    dishI18n,
    restaurantI18n,
  },
  kr: {
    destinations: destinationsKr,
    provinceContent: provinceContentKr,
    dishes: dishesKr,
    restaurants: restaurantsKr,
    destinationI18n: destinationI18nKr,
    provinceI18n: provinceI18nKr,
    dishI18n: dishI18nKr,
    restaurantI18n: restaurantI18nKr,
  },
  jp: {
    destinations: destinationsJp,
    provinceContent: provinceContentJp,
    dishes: dishesJp,
    restaurants: restaurantsJp,
    destinationI18n: destinationI18nJp,
    provinceI18n: provinceI18nJp,
    dishI18n: dishI18nJp,
    restaurantI18n: restaurantI18nJp,
  },
};

/** Where each atlas's content is authored, for scripts that read or lint files rather than values. */
export interface AtlasFiles {
  /**
   * The sitemap dates pages by the last commit to these. Destinations are declared in BOTH the
   * entry file and its regions/ directory: a sweep of regions/ alone silently dated nothing for Vietnam.
   */
  sources: string[];
  /** Directories of hand-written translation overlays (`check:content` lints them). */
  i18n: string[];
}

export const ATLAS_FILES: Record<CountryCode, AtlasFiles> = {
  vn: { sources: ["src/data/destinations.ts", "src/data/regions"], i18n: ["src/data/i18n", "src/data/i18n/food"] },
  kr: { sources: ["src/data/kr/index.ts", "src/data/kr/regions"], i18n: ["src/data/kr/i18n"] },
  jp: { sources: ["src/data/jp/index.ts", "src/data/jp/regions"], i18n: ["src/data/jp/i18n"] },
};
