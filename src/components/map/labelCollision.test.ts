import { describe, expect, it } from "vitest";
import { nudgeLeftOf, placeLabels, type LabelCandidate } from "./labelCollision";

const pill = (id: string, x: number, y: number, priority: number): LabelCandidate => ({ id, x, y, w: 100, h: 30, priority });

describe("placeLabels", () => {
  it("keeps every label when nothing overlaps", () => {
    const items = [pill("a", 0, 0, 1), pill("b", 200, 0, 1), pill("c", 0, 100, 1)];
    expect(placeLabels(items, 1)).toEqual(new Set(["a", "b", "c"]));
  });

  it("drops the lower-priority label of an overlapping pair", () => {
    const shown = placeLabels([pill("low", 0, 0, 1), pill("high", 50, 10, 5)], 1);
    expect(shown).toEqual(new Set(["high"]));
  });

  it("separates the same anchors once the camera zooms in", () => {
    const items = [pill("a", 0, 0, 2), pill("b", 30, 0, 1)];
    expect(placeLabels(items, 1).has("b")).toBe(false);
    // At 5x the anchors are 150px apart, wider than two 50px half-widths.
    expect(placeLabels(items, 5).has("b")).toBe(true);
  });

  it("never drops an Infinity-priority label, even when it lands on a kept one", () => {
    const shown = placeLabels([pill("featured", 0, 0, 10), pill("selected", 10, 0, Infinity)], 1);
    expect(shown.has("selected")).toBe(true);
    expect(shown.has("featured")).toBe(false);
  });

  it("is greedy: a dropped label does not block a third one", () => {
    // b overlaps a and c, a and c do not overlap each other.
    const items = [pill("a", 0, 0, 3), pill("b", 60, 0, 2), pill("c", 120, 0, 1)];
    expect(placeLabels(items, 1)).toEqual(new Set(["a", "c"]));
  });

  it("breaks priority ties by id so the result is stable across renders", () => {
    const shown = placeLabels([pill("z", 0, 0, 1), pill("m", 10, 0, 1)], 1);
    expect(shown).toEqual(new Set(["m"]));
  });
});

describe("nudgeLeftOf", () => {
  const controls = { x0: 330, y0: 550, x1: 374, y1: 750 };

  it("shifts a label that runs under the controls back to their left edge minus the gap", () => {
    expect(nudgeLeftOf({ x0: 240, y0: 560, x1: 350, y1: 580 }, controls, 8)).toBe(-28);
  });

  it("leaves a label above or below the controls alone", () => {
    expect(nudgeLeftOf({ x0: 240, y0: 500, x1: 360, y1: 540 }, controls)).toBe(0);
    expect(nudgeLeftOf({ x0: 240, y0: 760, x1: 360, y1: 790 }, controls)).toBe(0);
  });

  it("leaves a label that already clears the controls alone", () => {
    expect(nudgeLeftOf({ x0: 100, y0: 600, x1: 300, y1: 620 }, controls)).toBe(0);
  });
});
