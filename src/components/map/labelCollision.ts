// Screen-space label placement for the map. Pure: no DOM, no React, so it is unit-tested.
//
// Every marker pill is counter-scaled to a constant screen size while its anchor rides the map, so
// two pills collide when their anchors are closer on screen than their half-widths add up to. That
// distance is `(map distance) x k` and does not depend on panning. What panning does change is
// which names reach the edge of what the reader can see (the `frame` of placeLabelSides), so the
// placement is recomputed on zoom and whenever that frame moves a few px (useMapViewport).

export interface LabelCandidate {
  id: string;
  /** Anchor in map space; the pill is centred on it, unless `ox` moves it. */
  x: number;
  y: number;
  /** Pill size in screen px, with its text showing. */
  w: number;
  h: number;
  /** Screen-px offset of the pill's centre from the anchor, for a name hung to one side of it. */
  ox?: number;
  /** Higher wins. `Infinity` is never dropped (the selected place). */
  priority: number;
  /** A name hung to one side (`ox`) that may hang on the other side when its own crosses `frame`. */
  flip?: boolean;
}

export interface Rect {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}

const overlaps = (a: Rect, b: Rect) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;
const inside = (a: Rect, b: Rect) => a.x0 >= b.x0 && a.x1 <= b.x1 && a.y0 >= b.y0 && a.y1 <= b.y1;

const GAP = 2;

/**
 * Greedy placement: walk candidates from highest priority down and keep each label whose rectangle
 * clears every label already kept. Returns the ids whose text should show, each mapped to whether
 * its name hangs on the mirrored side (`flip`); the rest keep only their medallion.
 *
 * `frame` is the part of the map the reader can see, in MAP units (the stage minus `coveredInsets`):
 * a name must lie wholly inside it, or it would run under the side panel, the sheet, the search bar
 * or off the screen. A `flip` name that crosses it, or that would touch a label already kept, hangs
 * on the other side of its disc instead. Labels of `Infinity` priority are fixed obstacles (discs,
 * the selected place) and are never bounded.
 * The frame and the anchors are both scaled by `k`, so a camera scale a few percent off the real
 * one moves a name relative to an edge by a few percent of its distance from it.
 *
 * O(n^2) over the markers on screen, which the viewport cull keeps to a few dozen.
 */
export function placeLabelSides(items: readonly LabelCandidate[], k: number, frame?: Rect | null): Map<string, boolean> {
  const order = [...items].sort((a, b) => b.priority - a.priority || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  const bounds = frame && { x0: frame.x0 * k, y0: frame.y0 * k, x1: frame.x1 * k, y1: frame.y1 * k };
  const kept: Rect[] = [];
  const shown = new Map<string, boolean>();
  const rectOf = (it: LabelCandidate, ox: number): Rect => {
    const cx = it.x * k + ox;
    const cy = it.y * k;
    return { x0: cx - it.w / 2, y0: cy - it.h / 2, x1: cx + it.w / 2, y1: cy + it.h / 2 };
  };
  const pad = (r: Rect): Rect => ({ x0: r.x0 - GAP, y0: r.y0 - GAP, x1: r.x1 + GAP, y1: r.y1 + GAP });
  for (const it of order) {
    if (it.priority === Infinity) {
      kept.push(pad(rectOf(it, it.ox ?? 0)));
      shown.set(it.id, false);
      continue;
    }
    // Its own side first; a flippable name whose own side crosses the frame or is taken tries
    // the other.
    const sides = it.flip && it.ox ? [false, true] : [false];
    for (const flipped of sides) {
      const r = rectOf(it, flipped ? -it.ox! : (it.ox ?? 0));
      if (bounds && !inside(r, bounds)) continue;
      const padded = pad(r);
      if (kept.some((o) => overlaps(o, padded))) continue;
      kept.push(padded);
      shown.set(it.id, flipped);
      break;
    }
  }
  return shown;
}

/** `placeLabelSides` for labels that only show or not: the ids whose text should show. */
export const placeLabels = (items: readonly LabelCandidate[], k: number, frame?: Rect | null): Set<string> =>
  new Set(placeLabelSides(items, k, frame).keys());

export interface ScreenLabel {
  id: string;
  /** Centre in screen px. */
  x: number;
  y: number;
  /** Measured size in screen px. */
  w: number;
  h: number;
  /** Higher picks its spot first. */
  priority: number;
}

export interface Placement {
  /** Offset from the anchor in screen px. */
  dx: number;
  dy: number;
  hidden: boolean;
}

export interface PlaceAroundOptions {
  /** Screen furniture a label must step out from under (the control column): nudged left of. */
  obstacles?: readonly Rect[];
  /** Screen furniture a label may not touch but does not step sideways from (the map hint). */
  blocked?: readonly Rect[];
  /** Points a label should rather not cover (live place glows): soft, see POINT_COST. */
  points?: readonly { x: number; y: number }[];
  /** Breathing room between two labels, screen px. */
  gap?: number;
}

/** A covered point costs as much as moving this many px away from the anchor. */
const POINT_COST = 40;
/** Radius around a point that counts as covering it (the glow's bright core, not its halo). */
const POINT_R = 6;
/**
 * How far (screen px, each axis) a label may move just to uncover points. Beyond it a spot costs
 * FAR_COST extra, so only a hard collision sends a label further: drifting a name a label-height
 * away from its region to clear a glow ran it under the floating weather card on a phone.
 */
const NUDGE = 20;
const FAR_COST = 1000;

const rectAt = (l: ScreenLabel, dx: number, dy: number, pad: number): Rect => ({
  x0: l.x + dx - l.w / 2 - pad,
  y0: l.y + dy - l.h / 2 - pad,
  x1: l.x + dx + l.w / 2 + pad,
  y1: l.y + dy + l.h / 2 + pad,
});

/**
 * Place free-standing labels (region names) near their anchors without overlapping each other.
 *
 * Labels go highest priority first. Each tries its anchor and then a ring of nearby spots (up and
 * down by about half its own height, sideways by a quarter or half of its width), each first
 * nudged left of any obstacle it runs under. A spot that overlaps a label already placed, or still
 * sits on an obstacle or a blocked rectangle, is out. Of the rest the cheapest wins: cost is the
 * distance moved plus POINT_COST per point covered, and a spot beyond NUDGE only wins when no
 * nearer one is free. A label with no free spot is hidden, the last resort.
 */
export function placeAround(labels: readonly ScreenLabel[], opts: PlaceAroundOptions = {}): Map<string, Placement> {
  const { obstacles = [], blocked = [], points = [], gap = 4 } = opts;
  const order = [...labels].sort((a, b) => b.priority - a.priority || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  const kept: Rect[] = [];
  const out = new Map<string, Placement>();
  for (const l of order) {
    const sy = Math.max(8, Math.round(l.h * 0.6));
    const xs = [0, -l.w / 4, l.w / 4, -l.w / 2, l.w / 2];
    const ys = [0, -sy, sy, -2 * sy, 2 * sy, -3 * sy, 3 * sy];
    let best: Placement | null = null;
    let bestCost = Infinity;
    for (const oy of ys) {
      for (const ox of xs) {
        let dx = ox;
        for (const o of obstacles) dx += nudgeLeftOf(rectAt(l, dx, oy, 0), o);
        const r = rectAt(l, dx, oy, 0);
        if (obstacles.some((o) => overlaps(r, o)) || blocked.some((o) => overlaps(r, o))) continue;
        const padded = rectAt(l, dx, oy, gap / 2);
        if (kept.some((k) => overlaps(k, padded))) continue;
        let cost = Math.abs(ox) + Math.abs(oy) + (Math.abs(ox) > NUDGE || Math.abs(oy) > NUDGE ? FAR_COST : 0);
        for (const p of points) {
          if (p.x + POINT_R > r.x0 && p.x - POINT_R < r.x1 && p.y + POINT_R > r.y0 && p.y - POINT_R < r.y1) cost += POINT_COST;
        }
        if (cost < bestCost) {
          bestCost = cost;
          best = { dx, dy: oy, hidden: false };
        }
      }
    }
    if (!best) {
      out.set(l.id, { dx: 0, dy: 0, hidden: true });
      continue;
    }
    kept.push(rectAt(l, best.dx, best.dy, gap / 2));
    out.set(l.id, best);
  }
  return out;
}

/**
 * Horizontal shift (screen px, <= 0) that moves `label` clear of `obstacle` to its left, keeping
 * `gap` px between them. Zero when they do not share any rows or the label already clears it.
 * Used to keep region names out from under the map's control column on a phone.
 */
export function nudgeLeftOf(label: Rect, obstacle: Rect, gap = 8): number {
  if (label.y1 <= obstacle.y0 || label.y0 >= obstacle.y1) return 0;
  const limit = obstacle.x0 - gap;
  return label.x1 > limit ? limit - label.x1 : 0;
}
