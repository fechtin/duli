// Screen-space label placement for the map. Pure: no DOM, no React, so it is unit-tested.
//
// Every marker pill is counter-scaled to a constant screen size while its anchor rides the map, so
// two pills collide when their anchors are closer on screen than their half-widths add up to. That
// distance is `(map distance) x k` and does not depend on panning, which is why placement is a
// function of the camera scale alone and only needs recomputing on zoom.

export interface LabelCandidate {
  id: string;
  /** Anchor in map space; the pill is centred on it. */
  x: number;
  y: number;
  /** Pill size in screen px, with its text showing. */
  w: number;
  h: number;
  /** Higher wins. `Infinity` is never dropped (the selected place). */
  priority: number;
}

export interface Rect {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}

const overlaps = (a: Rect, b: Rect) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;

/**
 * Greedy placement: walk candidates from highest priority down and keep each label whose rectangle
 * clears every label already kept. Returns the ids whose text should show; the rest keep only
 * their medallion. `gap` is extra breathing room in screen px around each pill.
 *
 * O(n^2) over the markers on screen, which the viewport cull keeps to a few dozen.
 */
export function placeLabels(items: readonly LabelCandidate[], k: number, gap = 2): Set<string> {
  const order = [...items].sort((a, b) => b.priority - a.priority || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  const kept: Rect[] = [];
  const shown = new Set<string>();
  for (const it of order) {
    const cx = it.x * k;
    const cy = it.y * k;
    const r = { x0: cx - it.w / 2 - gap, y0: cy - it.h / 2 - gap, x1: cx + it.w / 2 + gap, y1: cy + it.h / 2 + gap };
    if (it.priority !== Infinity && kept.some((o) => overlaps(o, r))) continue;
    kept.push(r);
    shown.add(it.id);
  }
  return shown;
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
