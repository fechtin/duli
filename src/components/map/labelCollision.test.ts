import { describe, expect, it } from "vitest";
import { nudgeLeftOf, placeAround, placeLabelSides, placeLabels, type LabelCandidate, type ScreenLabel } from "./labelCollision";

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

  it("offsets a pill by `ox`, so a name hung to the right of its anchor collides on that side only", () => {
    const disc = { id: "disc", x: 0, y: 0, w: 24, h: 24, priority: Infinity };
    // A 100px name starting 20px right of its anchor at x=-140 ends at x=-20: clear of the disc.
    const left = { id: "left", x: -140, y: 0, w: 100, h: 24, ox: 70, priority: 1 };
    // The same name anchored at x=-60 would end at x=+60, across the disc.
    const across = { id: "across", x: -60, y: 100, w: 100, h: 24, ox: 70, priority: 1 };
    expect(placeLabels([disc, left], 1).has("left")).toBe(true);
    expect(placeLabels([disc, { ...across, y: 0 }], 1).has("across")).toBe(false);
  });

  it("breaks priority ties by id so the result is stable across renders", () => {
    const shown = placeLabels([pill("z", 0, 0, 1), pill("m", 10, 0, 1)], 1);
    expect(shown).toEqual(new Set(["m"]));
  });
});

describe("placeLabelSides within the visible frame", () => {
  // Map units; at k = 2 the frame is 0..1040 x 0..800 screen px (a 1440 stage, a 400 px panel).
  const frame = { x0: 0, y0: 0, x1: 520, y1: 400 };

  it("drops a centred name that would run under the panel or off an edge, keeping the rest", () => {
    // 100 px pills: x=500 -> 950..1050 crosses x1=1040; y=5 -> -5..25 crosses the top.
    const items = [pill("ok", 200, 200, 1), pill("panel", 500, 200, 9), pill("top", 200, 5, 9)];
    expect(placeLabels(items, 2, frame)).toEqual(new Set(["ok"]));
    // The same names show once the camera leaves them room.
    expect(placeLabels(items, 2)).toEqual(new Set(["ok", "panel", "top"]));
  });

  it("hangs a flippable name on the other side of its disc when its own side crosses the frame", () => {
    // Disc at 1000 px; the name 20..120 px right of it would end at 1120, past 1040.
    const name = { id: "n", x: 500, y: 200, w: 100, h: 24, ox: 70, priority: 1, flip: true };
    expect(placeLabelSides([name], 2, frame)).toEqual(new Map([["n", true]]));
    expect(placeLabelSides([{ ...name, x: 300 }], 2, frame)).toEqual(new Map([["n", false]]));
    // Not flippable: it collapses to its disc instead.
    expect(placeLabelSides([{ ...name, flip: false }], 2, frame).has("n")).toBe(false);
  });

  it("hangs a flippable name on the other side when its own side is taken", () => {
    const name = { id: "n", x: 300, y: 200, w: 100, h: 24, ox: 70, priority: 1, flip: true };
    const rightDisc = { id: "d", x: 335, y: 200, w: 28, h: 28, priority: Infinity };
    expect(placeLabelSides([rightDisc, name], 2, frame).get("n")).toBe(true);
    expect(placeLabelSides([rightDisc, { ...name, flip: false }], 2, frame).has("n")).toBe(false);
  });

  it("collapses a name when neither side fits, or the free side is taken", () => {
    const wide = { id: "w", x: 500, y: 200, w: 1200, h: 24, ox: 610, priority: 1, flip: true };
    expect(placeLabelSides([wide], 2, frame).has("w")).toBe(false);
    const name = { id: "n", x: 500, y: 200, w: 100, h: 24, ox: 70, priority: 1, flip: true };
    const leftDisc = { id: "d", x: 465, y: 200, w: 28, h: 28, priority: Infinity };
    expect(placeLabelSides([leftDisc, name], 2, frame).has("n")).toBe(false);
  });

  it("never bounds a fixed obstacle: a disc or the selected place stays even off screen", () => {
    const sel = { ...pill("sel", 600, 200, Infinity) };
    expect(placeLabels([sel], 2, frame).has("sel")).toBe(true);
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

describe("placeAround", () => {
  const lbl = (id: string, x: number, y: number, w = 100, h = 20, priority = 1): ScreenLabel => ({ id, x, y, w, h, priority });

  it("leaves labels that do not touch on their anchors", () => {
    const out = placeAround([lbl("a", 0, 0), lbl("b", 0, 100)]);
    expect(out.get("a")).toEqual({ dx: 0, dy: 0, hidden: false });
    expect(out.get("b")).toEqual({ dx: 0, dy: 0, hidden: false });
  });

  it("moves the lower-priority one of two overlapping labels until they clear", () => {
    const out = placeAround([lbl("big", 0, 0, 160, 20, 2), lbl("small", 40, 10, 80, 20, 1)]);
    expect(out.get("big")).toEqual({ dx: 0, dy: 0, hidden: false });
    const s = out.get("small")!;
    expect(s.hidden).toBe(false);
    const sy0 = 10 + s.dy - 10;
    const sy1 = 10 + s.dy + 10;
    const sx0 = 40 + s.dx - 40;
    const sx1 = 40 + s.dx + 40;
    // Clear of big's box (-80..80 x -10..10) on at least one axis.
    expect(sy0 >= 10 || sy1 <= -10 || sx0 >= 80 || sx1 <= -80).toBe(true);
  });

  it("hides a label that has nowhere to go", () => {
    // A wall of high-priority labels around the anchor.
    const wall = [];
    for (let i = -6; i <= 6; i++) for (let j = -6; j <= 6; j++) wall.push(lbl(`w${i},${j}`, i * 100, j * 20, 100, 20, 10));
    const out = placeAround([...wall, lbl("lost", 0, 0, 100, 20, 1)], { gap: 0 });
    expect(out.get("lost")!.hidden).toBe(true);
  });

  it("steps left of an obstacle it runs under", () => {
    const controls = { x0: 330, y0: 550, x1: 374, y1: 750 };
    const out = placeAround([lbl("a", 300, 600)], { obstacles: [controls] });
    const a = out.get("a")!;
    expect(300 + a.dx + 50).toBeLessThanOrEqual(322);
    expect(a.dy).toBe(0);
  });

  it("never lands on a blocked rectangle", () => {
    const hint = { x0: -200, y0: 20, x1: 200, y1: 50 };
    const out = placeAround([lbl("a", 0, 30)], { blocked: [hint] });
    const a = out.get("a")!;
    expect(30 + a.dy + 10 <= 20 || 30 + a.dy - 10 >= 50).toBe(true);
  });

  it("moves off a live point when a short step does it", () => {
    const a = placeAround([lbl("a", 0, 0)], { points: [{ x: 0, y: 8 }] }).get("a")!;
    expect(a.hidden).toBe(false);
    expect(Math.abs(a.dy) + Math.abs(a.dx)).toBeGreaterThan(0);
  });
});

describe("placeAround reach", () => {
  it("does not drift a label far from its anchor just to uncover points", () => {
    // Points above and below within a nudge: staying near beats a long trip.
    const pts = [-40, -20, 0, 20, 40].map((y) => ({ x: 0, y }));
    const a = placeAround([{ id: "a", x: 0, y: 0, w: 100, h: 20, priority: 1 }], { points: pts }).get("a")!;
    expect(Math.abs(a.dy)).toBeLessThanOrEqual(20);
    expect(Math.abs(a.dx)).toBeLessThanOrEqual(20);
  });

  it("still goes far when a hard collision leaves nothing near", () => {
    const big = { id: "big", x: 0, y: 0, w: 300, h: 30, priority: 2 };
    const a = placeAround([big, { id: "a", x: 0, y: 0, w: 100, h: 20, priority: 1 }]).get("a")!;
    expect(a.hidden).toBe(false);
    expect(Math.abs(a.dy)).toBeGreaterThan(20);
  });
});
