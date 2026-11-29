import { describe, expect, it } from "vitest";
import { addInsets, boxOf, fitRatioFor, fitView, insetsFrom, NO_INSETS } from "./fitView";

const PAD = { top: 10, right: 10, bottom: 10, left: 10 };
const opts = { pad: PAD, minK: 0.1, maxK: 1000 };

/** Screen position of a map point under a view. */
const at = (v: { k: number; x: number; y: number }, [x, y]: [number, number]) => [v.x + v.k * x, v.y + v.k * y];

describe("insetsFrom", () => {
  const container = { left: 0, top: 64, right: 1440, bottom: 900 };

  it("reads a right-docked side panel as a right inset", () => {
    expect(insetsFrom(container, { left: 1040, top: 64, right: 1440, bottom: 900 })).toEqual({ ...NO_INSETS, right: 400 });
  });

  it("reads a bottom sheet as a bottom inset", () => {
    const phone = { left: 0, top: 0, right: 390, bottom: 844 };
    expect(insetsFrom(phone, { left: 0, top: 101, right: 390, bottom: 844 })).toEqual({ ...NO_INSETS, bottom: 743 });
  });

  it("ignores a cover that does not overlap the map", () => {
    expect(insetsFrom(container, { left: 0, top: 0, right: 1440, bottom: 64 })).toEqual(NO_INSETS);
  });

  it("adds up", () => {
    expect(addInsets({ ...NO_INSETS, top: 72 }, { ...NO_INSETS, bottom: 10 })).toEqual({ ...NO_INSETS, top: 72, bottom: 10 });
  });
});

describe("fitView", () => {
  it("fits the points inside the frame left by the insets, not the container", () => {
    const pts: [number, number][] = [[10, 10], [12, 11]];
    const v = fitView(boxOf(pts), 1000, 800, { ...NO_INSETS, right: 400 }, opts);
    for (const p of pts) {
      const [sx, sy] = at(v, p);
      expect(sx).toBeGreaterThanOrEqual(10 - 1e-9);
      expect(sx).toBeLessThanOrEqual(600 - 10 + 1e-9);
      expect(sy).toBeGreaterThanOrEqual(10 - 1e-9);
      expect(sy).toBeLessThanOrEqual(790 + 1e-9);
    }
    // Centred in the visible 600px, so the box's centre lands at x = 300.
    expect(at(v, [11, 10.5])[0]).toBeCloseTo(300);
  });

  it("fits tightly: the limiting side fills the padded frame", () => {
    const v = fitView({ x0: 0, y0: 0, x1: 100, y1: 10 }, 1000, 800, NO_INSETS, opts);
    expect(v.k).toBeCloseTo(9.8);
  });

  it("stops at maxK, so one stop does not land at street level", () => {
    const v = fitView(boxOf([[5, 5]]), 1000, 800, NO_INSETS, { ...opts, maxK: 40 });
    expect(v.k).toBe(40);
    expect(at(v, [5, 5])).toEqual([500, 400]);
  });

  it("pushes the points away from the wide side of an asymmetric pad", () => {
    const v = fitView(boxOf([[0, 0], [10, 0]]), 1000, 800, NO_INSETS, { ...opts, pad: { top: 0, bottom: 0, left: 50, right: 150 } });
    const [l] = at(v, [0, 0]);
    const [r] = at(v, [10, 0]);
    expect(l).toBeCloseTo(50);
    expect(r).toBeCloseTo(850);
  });

  it("still frames the points in a sliver above a tall sheet", () => {
    const pts: [number, number][] = [[0, 0], [1, 1]];
    const v = fitView(boxOf(pts), 390, 844, { ...NO_INSETS, top: 72, bottom: 743 }, { ...opts, pad: { top: 56, right: 150, bottom: 56, left: 56 } });
    for (const p of pts) {
      const [, sy] = at(v, p);
      expect(sy).toBeGreaterThanOrEqual(72 - 1e-9);
      expect(sy).toBeLessThanOrEqual(112 + 1e-9);
    }
  });
});

describe("fitRatioFor", () => {
  it("gives one stop a city view and several stops room to separate", () => {
    expect(fitRatioFor([[1, 1]])).toBeLessThan(fitRatioFor([[1, 1], [1.001, 1]]));
    expect(fitRatioFor([[1, 1], [1, 1]])).toBe(fitRatioFor([[1, 1]]));
  });
});
