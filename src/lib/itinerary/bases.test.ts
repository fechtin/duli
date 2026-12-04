import { describe, expect, it } from "vitest";
import { LUNCH_EARLIEST_MIN, LUNCH_LATEST_MIN, MEAL_DURATION_MIN, PACE } from "./config.ts";
import { generateTrip } from "./plan.ts";
import type { PlaceRow, TripData, TripInput } from "./types.ts";

// One province, several bases. Vietnam almost never produces that — its provinces are small next to
// a day's drive — so three defects stayed invisible until Japan's Hokkaido (twelve places, five
// bases, all named `hokkaido`) came back as a ONE-day trip at any length asked:
//   - days were allocated in a map keyed by the base's province slug, so every base got whatever
//     the last write said;
//   - the base route was keyed the same way, and dropped every base sharing the origin's name;
//   - a transfer day's first leg was held to the DAY-TRIP ceiling, so any move between bases more
//     than ~110 km apart came back empty — and an empty day forfeits the base.
// This fixture is that shape with nothing else in it: three clusters ~120 km apart (each its own base: beyond `DAY_TRIP_MINUTES`), one province.

const cluster = (name: string, lng: number, lat: number): PlaceRow[] =>
  [0, 1, 2].map((i) => ({
    id: `${name}-${i}`,
    slug: `${name}-${i}`,
    provinceSlug: "big",
    name: `${name} ${i}`,
    type: "park",
    lng: lng + i * 0.02,
    lat,
    badges: [],
    tags: [],
    featured: false,
    visitDuration: "2–3 giờ",
    openingHours: "Mở cửa cả ngày",
    nearby: [],
  }));

const data: TripData = {
  places: [...cluster("west", 140.2, 43.0), ...cluster("mid", 141.7, 43.0), ...cluster("east", 143.2, 43.0)],
  provinces: [{ slug: "big", lng: 141.8, lat: 43.0 }],
  meals: [],
};

const input: TripInput = {
  originProvince: "big",
  days: 5,
  style: "mixed",
  pace: "balanced",
  interests: [],
  country: "jp",
};

describe("a province holding several bases", () => {
  it("routes through every base instead of ending after the first", () => {
    const plan = generateTrip(input, data);
    const clusters = new Set(plan.days.flatMap((d) => d.stops.map((s) => s.destinationId.split("-")[0])));
    expect([...clusters].sort()).toEqual(["east", "mid", "west"]);
    expect(plan.totalDays).toBeGreaterThanOrEqual(3);
  });

  it("moves between bases on a day that still visits something, inside the day's driving budget", () => {
    const plan = generateTrip(input, data);
    const moves = plan.days.filter((d) => d.day > 1 && d.stops[0].travelFromPreviousMinutes > 0);
    expect(moves.length).toBeGreaterThanOrEqual(2);
    for (const d of moves) {
      expect(d.stops.length).toBeGreaterThan(0);
      expect(d.estimatedTravelMinutes).toBeLessThanOrEqual(PACE[input.pace].activeMinutes);
    }
  });

  it("never titles a move inside one province as a province change", () => {
    const plan = generateTrip(input, data);
    expect(plan.days.map((d) => d.themeKey)).not.toContain("transfer");
  });

  it("eats on arrival when a long morning drive lands inside the lunch window", () => {
    // Set off at 08:00, arrive around noon: the visit must not run through the hour charged for
    // lunch. Checked only at departure, the engine "skipped" lunch and the chip fell back to 12:00
    // in the middle of the visit.
    const moves = generateTrip(input, data).days.filter((d) => d.day > 1 && d.stops[0].travelFromPreviousMinutes > 0);
    const landedAtLunch = moves.filter(
      (d) => d.stops[0].arrivalMinutes >= LUNCH_EARLIEST_MIN && d.stops[0].arrivalMinutes <= LUNCH_LATEST_MIN + MEAL_DURATION_MIN,
    );
    expect(landedAtLunch.length).toBeGreaterThan(0);
    for (const d of landedAtLunch) {
      const lunch = d.meals.find((m) => m.slot === "lunch")!;
      for (const s of d.stops) {
        const overlaps = s.arrivalMinutes < lunch.atMinutes + MEAL_DURATION_MIN && s.departureMinutes > lunch.atMinutes;
        const onSite = s.arrivalMinutes <= lunch.atMinutes && s.departureMinutes > lunch.atMinutes;
        expect(overlaps && !onSite, `d${d.day} ${s.destinationId} runs through lunch`).toBe(false);
      }
    }
  });
});
