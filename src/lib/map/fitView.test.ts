import { describe, expect, it } from "vitest";
import { addInsets, boxOf, centreView, coveredInsets, DISH_FIT_RATIO, fillView, fitRatioFor, fitView, NO_INSETS, OVERVIEW_EXTENT_COST, OVERVIEW_MARGIN, overviewView, SHEET_FULL, SHEET_PEEK, sheetShift, STOP_FIT_MARGIN, STOP_FIT_PAD } from "./fitView";
import { fanOut, FAN_DIST } from "./fanOut";

const PAD = { top: 10, right: 10, bottom: 10, left: 10 };
const opts = { pad: PAD, minK: 0.1, maxK: 1000 };

/** Screen position of a map point under a view. */
const at = (v: { k: number; x: number; y: number }, [x, y]: [number, number]) => [v.x + v.k * x, v.y + v.k * y];

describe("coveredInsets", () => {
  it("hides the desktop side panel at its width", () => {
    expect(coveredInsets(1440, 836, true, 400)).toEqual({ ...NO_INSETS, right: 400 });
    expect(coveredInsets(1440, 836, false, 400)).toEqual(NO_INSETS);
  });

  it("hides the mobile search and tab bars always, and the sheet at its peek while a panel is open", () => {
    expect(coveredInsets(390, 844, false, 400)).toEqual({ ...NO_INSETS, top: 72, bottom: 72 });
    expect(coveredInsets(390, 844, true, 400)).toEqual({ ...NO_INSETS, top: 72, bottom: Math.round(844 * SHEET_PEEK) });
  });

  it("counts the map hint at the bottom only when asked (the overview), under any bar that already covers it", () => {
    expect(coveredInsets(1440, 836, false, 400, true)).toEqual({ ...NO_INSETS, bottom: 72 });
    // On a phone the hint stands on the tab bar, so the overview reserves the bar and the pill.
    expect(coveredInsets(390, 844, false, 400, true)).toEqual({ ...NO_INSETS, top: 72, bottom: 136 });
    expect(coveredInsets(390, 844, true, 400, true).bottom).toBe(Math.round(844 * SHEET_PEEK));
  });

  it("hides the expanded sheet only when asked, and never on a desktop", () => {
    expect(coveredInsets(390, 844, true, 400, false, true).bottom).toBe(Math.round(844 * SHEET_FULL));
    expect(coveredInsets(1440, 836, true, 400, false, true)).toEqual({ ...NO_INSETS, right: 400 });
  });
});

describe("sheetShift", () => {
  const box = { x0: 100, y0: 100, x1: 200, y1: 180 };

  it("is zero at the peek and on a desktop", () => {
    expect(sheetShift(390, 844, false)).toBe(0);
    expect(sheetShift(1440, 836, true)).toBe(0);
  });

  it("slides a peek framing up into the strip the expanded sheet leaves, at the same scale", () => {
    for (const [w, h] of [[390, 844], [360, 780]]) {
      const peek = coveredInsets(w, h, true, 0);
      const full = coveredInsets(w, h, true, 0, false, true);
      const v = fillView(box, w, h, peek, 0.62, 0.1, 1000);
      const shifted = { ...v, y: v.y + sheetShift(w, h, true) };
      const [, cy] = at(shifted, [150, 140]);
      // The framed centre lands mid-strip, between the search bar and the sheet's top edge.
      expect(cy).toBeCloseTo((full.top + (h - full.bottom)) / 2, 6);
      expect(cy).toBeGreaterThan(full.top);
      expect(cy).toBeLessThan(h - full.bottom);
      // Collapsing undoes it exactly: the peek framing comes back.
      expect(shifted.y - sheetShift(w, h, true)).toBe(v.y);
    }
  });

  it("adds up", () => {
    expect(addInsets({ ...NO_INSETS, top: 72 }, { ...NO_INSETS, bottom: 10 })).toEqual({ ...NO_INSETS, top: 72, bottom: 10 });
  });
});

describe("centreView / fillView", () => {
  const phone = { ...NO_INSETS, top: 72, bottom: 464 };

  it("puts a point at the centre of the visible frame, not of the container", () => {
    const v = centreView(100, 50, 3, 390, 844, phone);
    expect(at(v, [100, 50])).toEqual([195, (72 + 380) / 2]);
  });

  it("fills the tighter side of the visible frame and centres the box in it", () => {
    const v = fillView({ x0: 0, y0: 0, x1: 100, y1: 100 }, 390, 844, phone, 0.62, 0.1, 1000);
    expect(v.k).toBeCloseTo((308 * 0.62) / 100);
    expect(at(v, [50, 50])[1]).toBeCloseTo(226);
    const [, top] = at(v, [0, 0]);
    const [, bottom] = at(v, [100, 100]);
    expect(top).toBeGreaterThan(72);
    expect(bottom).toBeLessThan(380);
  });

  it("clamps to the camera's limits", () => {
    expect(fillView({ x0: 0, y0: 0, x1: 1, y1: 1 }, 390, 844, NO_INSETS, 1, 0.1, 50).k).toBe(50);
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

describe("stop framing", () => {
  const stopOpts = { pad: STOP_FIT_PAD, margin: STOP_FIT_MARGIN, minK: 0.1, maxK: 1000 };

  it("adds a margin that grows with the frame, on top of what is drawn", () => {
    const pts: [number, number][] = [[0, 0], [0, 100]];
    // A desktop map beside the side panel: 1040 x 836 visible.
    const v = fitView(boxOf(pts), 1440, 836, { ...NO_INSETS, right: 400 }, stopOpts);
    const [, bottom] = at(v, [0, 100]);
    expect(836 - bottom).toBeCloseTo(STOP_FIT_PAD.bottom + 836 * STOP_FIT_MARGIN);
    // Well clear of the edge: the old fixed pad held the stop 56 px from it.
    expect(836 - bottom).toBeGreaterThan(100);
  });

  it("keeps a fanned pile's discs and pills inside the visible frame", () => {
    // Four stops on a corner of the box, fanned at the fitted scale.
    const pts: [number, number][] = [[0, 0], [100, 80], [100, 80.01], [100.01, 80], [100.01, 80.01]];
    const insets = { ...NO_INSETS, top: 72, bottom: 464 };
    const v = fitView(boxOf(pts), 390, 844, insets, stopOpts);
    const fan = fanOut(pts.map(([x, y], i) => ({ id: String(i), x, y })), v.k, FAN_DIST);
    for (const [i, p] of pts.entries()) {
      const o = fan.get(String(i)) ?? { dx: 0, dy: 0 };
      const [sx, sy] = at(v, p);
      expect(sy + o.dy + 15).toBeLessThanOrEqual(844 - 464);
      expect(sy + o.dy - 15).toBeGreaterThanOrEqual(72);
      expect(sx + o.dx - 15).toBeGreaterThanOrEqual(0);
    }
  });
});

describe("fitRatioFor", () => {
  it("gives one stop a city view and several stops room to separate", () => {
    expect(fitRatioFor([[1, 1]])).toBeLessThan(fitRatioFor([[1, 1], [1.001, 1]]));
    expect(fitRatioFor([[1, 1], [1, 1]])).toBe(fitRatioFor([[1, 1]]));
  });

  it("keeps a dish's restaurants at a town view, however close they stand", () => {
    const near: [number, number][] = [[1, 1], [1.001, 1]];
    expect(fitRatioFor(near, "dish")).toBe(DISH_FIT_RATIO);
    expect(fitRatioFor([[1, 1]], "dish")).toBe(DISH_FIT_RATIO);
    // Shallower than a trip day and than the depth where the atlas drops its relief (40x).
    expect(DISH_FIT_RATIO).toBeLessThan(fitRatioFor(near, "trip"));
    expect(DISH_FIT_RATIO).toBeLessThan(40);
  });
});

describe("overviewView", () => {
  // The VN atlas: mainland box 1000 x 1934; everything drawn (Truong Sa to the south-east) wider.
  const mainland = { x0: 0, y0: 0, x1: 1000, y1: 1934 };
  const extent = { x0: 17, y0: 14, x1: 1821, y1: 2031 };

  /** Asserts `box` sits inside the visible frame with OVERVIEW_MARGIN, filling its tighter side. */
  const expectFramed = (v: { k: number; x: number; y: number }, box: typeof extent, w: number, h: number, ins: typeof NO_INSETS) => {
    const [ax, ay] = at(v, [box.x0, box.y0]);
    const [bx, by] = at(v, [box.x1, box.y1]);
    const fw = w - ins.left - ins.right;
    const fh = h - ins.top - ins.bottom;
    const eps = 0.5;
    expect(ax).toBeGreaterThanOrEqual(ins.left + OVERVIEW_MARGIN * fw - eps);
    expect(bx).toBeLessThanOrEqual(w - ins.right - OVERVIEW_MARGIN * fw + eps);
    expect(ay).toBeGreaterThanOrEqual(ins.top + OVERVIEW_MARGIN * fh - eps);
    expect(by).toBeLessThanOrEqual(h - ins.bottom - OVERVIEW_MARGIN * fh + eps);
    expect(Math.min(ax - ins.left, w - ins.right - bx) < OVERVIEW_MARGIN * fw + 1 || Math.min(ay - ins.top, h - ins.bottom - by) < OVERVIEW_MARGIN * fh + 1).toBe(true);
  };

  it.each([
    ["desktop", 1440, 836, coveredInsets(1440, 836, false, 400, true)],
    ["desktop, panel open", 1440, 836, coveredInsets(1440, 836, true, 400, true)],
    ["tablet", 820, 1116, coveredInsets(820, 1116, false, 400, true)],
    // The sheet leaves a short, wide frame: height binds, so the archipelagos come almost free.
    ["phone, sheet open", 390, 844, coveredInsets(390, 844, true, 400, true)],
  ] as const)("frames everything drawn, archipelagos included, where they cost little (%s)", (_, w, h, ins) => {
    const v = overviewView(extent, mainland, w, h, ins);
    expectFramed(v, extent, w, h, ins);
    expect(v.k).toBeGreaterThanOrEqual(OVERVIEW_EXTENT_COST * overviewView(mainland, mainland, w, h, ins).k);
  });

  it.each([
    ["phone", 390, 844, coveredInsets(390, 844, false, 400, true)],
    ["small phone", 360, 740, coveredInsets(360, 740, false, 400, true)],
  ] as const)("frames the mainland when the archipelagos would shrink it too far (%s)", (_, w, h, ins) => {
    const v = overviewView(extent, mainland, w, h, ins);
    expectFramed(v, mainland, w, h, ins);
  });
});
