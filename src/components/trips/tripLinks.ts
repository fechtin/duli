import { encodeTripId, type TripParams } from "@/lib/api/trip";
import { tripsPath } from "@/lib/seo/urls";
import { useTripStore } from "@/lib/store/useTripStore";
import type { TripPreset } from "@/data/trip-presets";
import type { CountryCode } from "@/lib/types";

/**
 * The URL a trip opened from the itineraries tab lives at: `/{cc}/trips?trip=<id>`.
 *
 * It is exactly what `useUrlSync` writes while the section is "trips" and a trip is open, so
 * the href and the address bar agree — and closing the trip lands back on the tab it came from.
 */
export function tripHref(cc: CountryCode, params: TripParams): string {
  return `${tripsPath(cc)}?trip=${encodeTripId(params)}`;
}

export function presetParams(p: TripPreset): TripParams {
  return { originProvince: p.provinceSlug, days: p.days, style: p.style, pace: p.pace, pinned: p.pinned };
}

export const openPreset = (p: TripPreset) => useTripStore.getState().generate(presetParams(p));
