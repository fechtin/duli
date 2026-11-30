import { describe, expect, it } from "vitest";
import { coveredInsets, fillView, overviewView, type Box } from "./fitView";
import { CITY_DETAIL_RATIO, mainlandK, zoomLevel } from "./zoomLevel";

// Vietnam's model is 1000 map units wide and about twice as tall; Lam Dong's box is about this.
const MW = 1000;
const MH = 1960;
const MAINLAND: Box = { x0: 0, y0: 0, x1: MW, y1: MH };
const PROVINCE: Box = { x0: 560, y0: 1450, x1: 743, y1: 1615 };

/** The level a stage of `w x h` reports after framing `box` with the panel open, as MapEngine does. */
function levelAfter(w: number, h: number, frame: (ins: ReturnType<typeof coveredInsets>) => { k: number }) {
  const ins = coveredInsets(w, h, true, 400);
  const { k } = frame(ins);
  return zoomLevel(k, mainlandK(w, h, MW, MH), w - ins.left - ins.right, h - ins.top - ins.bottom, MW, MH);
}

const STAGES = {
  desktop: [1440, 836],
  "tablet portrait": [820, 1116],
  "md edge portrait": [768, 960],
  "tablet landscape": [1024, 704],
  phone: [390, 844],
} as const;

describe("zoomLevel", () => {
  it.each(Object.entries(STAGES))("a framed province is at least province level on a %s stage", (_, [w, h]) => {
    // The bug: a 400 px side panel on a portrait tablet left a 420 px frame, and a province framed
    // in it measured against the full 1116 px tall stage came out as level 1, with no places.
    expect(levelAfter(w, h, (ins) => fillView(PROVINCE, w, h, ins, 0.62, 0, Infinity))).toBeGreaterThanOrEqual(2);
  });

  it.each(Object.entries(STAGES))("the country overview is level 0 on a %s stage", (_, [w, h]) => {
    expect(levelAfter(w, h, (ins) => overviewView(MAINLAND, MAINLAND, w, h, ins))).toBe(0);
  });

  it("measures levels 0..4 in the visible frame, not the container", () => {
    const baseK = mainlandK(820, 1116, MW, MH);
    // The same camera scale reads as closer when a panel leaves only half the stage visible.
    expect(zoomLevel(baseK * 2.6, baseK, 820, 1116, MW, MH)).toBe(1);
    expect(zoomLevel(baseK * 2.6, baseK, 420, 1116, MW, MH)).toBe(2);
  });

  it("starts level 5 where the geometry runs out, whatever the frame", () => {
    const baseK = mainlandK(1440, 836, MW, MH);
    expect(zoomLevel(baseK * CITY_DETAIL_RATIO, baseK, 1040, 836, MW, MH)).toBe(5);
    expect(zoomLevel(baseK * (CITY_DETAIL_RATIO - 1), baseK, 40, 40, MW, MH)).toBe(4);
  });
});
