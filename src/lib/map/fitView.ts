// Camera framing for a set of map points. Pure: no DOM, no React, so it is unit-tested.
//
// The map container runs under the panels (the desktop side panel, the mobile sheet), so the
// centre of the container is not the centre of what the reader can see. Framing therefore happens
// in a FRAME: the container minus the insets of whatever covers it.

import type { ScreenRect } from "@/lib/types";

export interface Insets {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export interface Box {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}

export interface View {
  k: number;
  x: number;
  y: number;
}

export const NO_INSETS: Insets = { top: 0, right: 0, bottom: 0, left: 0 };

/**
 * How much of `container` the docked panel `cover` hides, as an inset from ONE edge.
 *
 * A panel is docked to an edge (the side panel to the right, the sheet to the bottom), so the
 * inset is taken from the edge that leaves the most map visible. Both rects in the same space.
 */
export function insetsFrom(container: ScreenRect, cover: ScreenRect): Insets {
  const l = Math.max(container.left, cover.left);
  const r = Math.min(container.right, cover.right);
  const t = Math.max(container.top, cover.top);
  const b = Math.min(container.bottom, cover.bottom);
  if (r <= l || b <= t) return NO_INSETS;
  const W = container.right - container.left;
  const H = container.bottom - container.top;
  const options: [Insets, number][] = [
    [{ ...NO_INSETS, right: container.right - l }, (l - container.left) * H],
    [{ ...NO_INSETS, left: r - container.left }, (container.right - r) * H],
    [{ ...NO_INSETS, bottom: container.bottom - t }, (t - container.top) * W],
    [{ ...NO_INSETS, top: b - container.top }, (container.bottom - b) * W],
  ];
  return options.reduce((best, o) => (o[1] > best[1] ? o : best))[0];
}

export const addInsets = (a: Insets, b: Insets): Insets => ({
  top: a.top + b.top,
  right: a.right + b.right,
  bottom: a.bottom + b.bottom,
  left: a.left + b.left,
});

export const boxOf = (points: readonly (readonly [number, number])[]): Box => {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const [x, y] of points) {
    x0 = Math.min(x0, x); y0 = Math.min(y0, y);
    x1 = Math.max(x1, x); y1 = Math.max(y1, y);
  }
  return { x0, y0, x1, y1 };
};

/** A frame never shrinks below this many px a side: a sliver still frames the points, smaller. */
const MIN_FRAME = 40;

export interface FitOptions {
  /** Screen-px breathing room inside the frame, per side (names hang to the right of a disc). */
  pad: Insets;
  minK: number;
  maxK: number;
}

/**
 * The camera (scale `k`, translate `x`,`y`) that fits map-space `box` inside the part of a
 * `w × h` container left by `insets`, centred in that part. A zero-size box (one stop) lands at
 * `maxK`, which is why the caller's `maxK` is the only thing between a one-stop day and street level.
 */
export function fitView(box: Box, w: number, h: number, insets: Insets, { pad, minK, maxK }: FitOptions): View {
  const fx0 = insets.left;
  const fy0 = insets.top;
  const fx1 = Math.max(fx0, w - insets.right);
  const fy1 = Math.max(fy0, h - insets.bottom);
  const fw = Math.max(MIN_FRAME, fx1 - fx0);
  const fh = Math.max(MIN_FRAME, fy1 - fy0);
  // Padding gives way in a narrow frame: at most a quarter of the frame on each side.
  const px = Math.min(pad.left + pad.right, fw / 2);
  const py = Math.min(pad.top + pad.bottom, fh / 2);
  const bw = box.x1 - box.x0;
  const bh = box.y1 - box.y0;
  const kw = bw > 0 ? (fw - px) / bw : Infinity;
  const kh = bh > 0 ? (fh - py) / bh : Infinity;
  const k = Math.max(minK, Math.min(maxK, kw, kh));
  // Centre of the padded frame, so an asymmetric pad shifts the points away from its wide side.
  const padShiftX = pad.left + pad.right > 0 ? ((pad.left - pad.right) / (pad.left + pad.right)) * (px / 2) : 0;
  const padShiftY = pad.top + pad.bottom > 0 ? ((pad.top - pad.bottom) / (pad.top + pad.bottom)) * (py / 2) : 0;
  const cx = (fx0 + fx1) / 2 + padShiftX;
  const cy = (fy0 + fy1) / 2 + padShiftY;
  return { k, x: cx - k * ((box.x0 + box.x1) / 2), y: cy - k * ((box.y0 + box.y1) / 2) };
}

/**
 * How close a framed set of points may bring the camera, as a multiple of the overview.
 *
 * One stop has no extent, so the fit alone would land at the camera's street-level limit; it gets
 * a city view instead (the depth where the atlas still has relief, CITY_DETAIL_RATIO). Several
 * stops may need to go much closer: a downtown day stands a few hundred metres apart, and the old
 * fixed minimum span (about 145 km) framed Ho Chi Minh City's three central stops together with
 * the neighbouring province, piling their discs into one. 300x puts a kilometre at roughly 160 px.
 */
export const fitRatioFor = (points: readonly (readonly [number, number])[]): number => {
  const b = boxOf(points);
  return b.x1 - b.x0 > 0 || b.y1 - b.y0 > 0 ? 300 : 40;
};

/** Room around framed trip stops: each name hangs up to ~130 px to the right of its disc. */
export const STOP_FIT_PAD: Insets = { top: 56, right: 150, bottom: 56, left: 56 };
