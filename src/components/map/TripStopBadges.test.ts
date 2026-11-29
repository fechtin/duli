import { describe, expect, it } from "vitest";
import { layoutStops, placeStopNames, type TripBadge } from "./TripStopBadges";

const stop = (id: string, order: number, x: number, y: number, name = "Pho co Hoi An"): TripBadge => ({
  id, name, order, day: 1, x, y, lng: 0, lat: 0, provinceSlug: "quang-nam",
});

describe("placeStopNames", () => {
  it("names every stop that has room", () => {
    expect([...placeStopNames([stop("a", 1, 0, 0), stop("b", 2, 0, 100)], 1, null).keys()]).toEqual(["a", "b"]);
  });

  it("never lets a name cover another stop's disc", () => {
    // b's disc sits 40px right of a, inside where a's name would run; b's own name has room.
    // a's name hangs left of its disc instead.
    const shown = placeStopNames([stop("a", 1, 0, 0), stop("b", 2, 40, 0)], 1, null);
    expect(shown).toEqual(new Map([["a", true], ["b", false]]));
    // With a disc on both sides, a keeps only its disc.
    const boxed = placeStopNames([stop("a", 1, 0, 0), stop("b", 2, 40, 0), stop("c", 3, -40, 0)], 1, null);
    expect(boxed.has("a")).toBe(false);
  });

  it("names two close stops once neither name reaches the other's disc", () => {
    // b just below and right of a sits in a's name, which hangs left; moved apart, both hang right.
    const shown = placeStopNames([stop("a", 1, 0, 0), stop("b", 2, 30, 30)], 1, null);
    expect(shown.get("a")).toBe(true);
    const apart = placeStopNames([stop("a", 1, 0, 0), stop("b", 2, -200, 31)], 1, null);
    expect([...apart.keys()].sort()).toEqual(["a", "b"]);
  });

  it("always names the selected stop, even over a neighbour's disc", () => {
    const shown = placeStopNames([stop("a", 1, 0, 0), stop("b", 2, 40, 0)], 1, "a");
    expect(shown.has("a")).toBe(true);
  });

  it("separates the same stops once the camera zooms in", () => {
    const stops = [stop("a", 1, 0, 0), stop("b", 2, 40, 0)];
    expect([...placeStopNames(stops, 10, null).keys()]).toEqual(["a", "b"]);
  });
});

describe("layoutStops", () => {
  // Three downtown stops a few hundred metres apart: one pile at this zoom.
  const pile = [stop("a", 1, 0, 0, "Dinh Doc Lap"), stop("b", 2, 2, 1, "Pho di bo"), stop("c", 3, 1, -2, "Nha tho")];

  it("fans out a pile of the day's discs instead of stacking them", () => {
    const { offsets } = layoutStops(pile, 1, 4, null);
    expect(offsets.size).toBe(3);
  });

  it("names against where the discs are drawn", () => {
    // At k = 4 the discs touch; once fanned, at least the first stop keeps its name.
    const { named } = layoutStops(pile, 1, 4, null);
    expect(named.size).toBeGreaterThan(0);
  });

  it("does not fan another day's dimmed disc", () => {
    const other = { ...stop("z", 1, 0.5, 0.5), day: 3 };
    const { offsets } = layoutStops([...pile, other], 1, 4, null);
    expect(offsets.has("z")).toBe(false);
  });

  it("leaves stops that already stand apart where they are", () => {
    expect(layoutStops(pile, 1, 100, null).offsets.size).toBe(0);
  });
});
