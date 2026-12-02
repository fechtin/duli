// What makes one atlas behave differently from another, as data. Split from ./index for the same
// reason as ./names: the Worker and the build scripts read it, and ./index bundles geometry.
//
// Code asks a profile a question ("does this country have a local map app?") instead of asking
// which country it is (`country === "kr"`). The second form is a two-way switch that quietly
// treats every new atlas as one of the old two; `countries.test.ts` forbids it outside this folder.

import type { CountryCode } from "../types";

export interface CountryProfile {
  /** IANA zone. The day turns over — and "this morning" begins — there, not in the reader's browser. */
  timeZone: string;
  /**
   * The country's own language (ISO 639-1) — what local map apps and wikis are searched in. Often
   * a UI locale too (vi, ko), in which case the content overlay carries names in it; Thai is not.
   */
  language: string;
  /** The map app locals use, offered beside Google Maps. */
  localMap?: "naver";
  /** Borders redrawn by a reform the map can show both sides of (Vietnam, 1 July 2025). */
  borderEras?: boolean;
  /** Draws the national flag over the Hoàng Sa and Trường Sa archipelagos. */
  islandFlags?: boolean;
}

export const COUNTRY_PROFILES: Record<CountryCode, CountryProfile> = {
  vn: { timeZone: "Asia/Ho_Chi_Minh", language: "vi", borderEras: true, islandFlags: true },
  kr: { timeZone: "Asia/Seoul", language: "ko", localMap: "naver" },
  // Google Maps is what locals use in Japan too — no second provider.
  jp: { timeZone: "Asia/Tokyo", language: "ja" },
};

export function profileOf(cc: CountryCode): CountryProfile {
  return COUNTRY_PROFILES[cc];
}
