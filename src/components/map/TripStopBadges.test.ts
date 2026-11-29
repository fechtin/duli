import { describe, expect, it } from "vitest";
import { placeStopNames, type TripBadge } from "./TripStopBadges";

const stop = (id: string, order: number, x: number, y: number, name = "Pho co Hoi An"): TripBadge => ({
  id, name, order, day: 1, x, y, lng: 0, lat: 0, provinceSlug: "quang-nam",
});

describe("placeStopNames", () => {
  it("names every stop that has room", () => {
    expect(placeStopNames([stop("a", 1, 0, 0), stop("b", 2, 0, 100)], 1, null)).toEqual(new Set(["a", "b"]));
  });

  it("never lets a name cover another stop's disc", () => {
    // b's disc sits 40px right of a, inside where a's name would run; b's own name has room.
    const shown = placeStopNames([stop("a", 1, 0, 0), stop("b", 2, 40, 0)], 1, null);
    expect(shown.has("a")).toBe(false);
    expect(shown.has("b")).toBe(true);
  });

  it("names two close stops once neither name reaches the other's disc", () => {
    // b just below and right of a sits in a's name; moved left and down, both fit.
    const shown = placeStopNames([stop("a", 1, 0, 0), stop("b", 2, 30, 30)], 1, null);
    expect(shown.has("a")).toBe(false);
    const apart = placeStopNames([stop("a", 1, 0, 0), stop("b", 2, -200, 31)], 1, null);
    expect(apart).toEqual(new Set(["a", "b"]));
  });

  it("always names the selected stop, even over a neighbour's disc", () => {
    const shown = placeStopNames([stop("a", 1, 0, 0), stop("b", 2, 40, 0)], 1, "a");
    expect(shown.has("a")).toBe(true);
  });

  it("separates the same stops once the camera zooms in", () => {
    const stops = [stop("a", 1, 0, 0), stop("b", 2, 40, 0)];
    expect(placeStopNames(stops, 10, null)).toEqual(new Set(["a", "b"]));
  });
});
