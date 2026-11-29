import { describe, expect, it } from "vitest";
import { tabOf } from "./useSectionStore";

const none = { section: "today" as const, dish: false, place: false, foodList: false, trip: false };

describe("tabOf", () => {
  it("falls back to the remembered section when nothing is open", () => {
    expect(tabOf(none)).toBe("today");
    expect(tabOf({ ...none, section: "trips" })).toBe("trips");
  });

  it("puts a place or an open trip on the map, whatever section it came from", () => {
    expect(tabOf({ ...none, place: true })).toBe("map");
    expect(tabOf({ ...none, section: "trips", trip: true })).toBe("map");
  });

  it("lets a dish outrank the place it was opened over, as the URL does", () => {
    expect(tabOf({ ...none, section: "map", place: true, dish: true })).toBe("food");
    expect(tabOf({ ...none, foodList: true })).toBe("food");
  });

  it("shows the cuisine index above an open trip, as the panel stack does", () => {
    expect(tabOf({ ...none, foodList: true, trip: true })).toBe("food");
  });
});
