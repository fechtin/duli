// The map's zoom level (Bible 005 §4). Pure: no DOM, no React, so it is unit-tested.

/**
 * Where the atlas runs out of geometry.
 *
 * The province outlines are mapshaper-simplified for a country-wide view; past roughly 40× fit,
 * a "coastline" is a handful of straight segments kilometres long and the coastal glow inflates
 * into a white band across half the screen. That reads as a broken map. Beyond this ratio the map
 * drops the decorative relief and shows a plain ground instead — honest about being a pin board at
 * street scale rather than pretending to detail it does not have.
 */
export const CITY_DETAIL_RATIO = 40;

/** Share of a box the mainland fills when it is "the whole country" (useCamera's `baseK`). */
export const MAINLAND_FILL = 0.95;

/** The scale at which the `mw x mh` mainland fills a `w x h` box. */
export const mainlandK = (w: number, h: number, mw: number, mh: number) => Math.min(w / mw, h / mh) * MAINLAND_FILL;

/**
 * Levels 0..4 say how much of the country the reader can SEE: 0 the whole of it, 1 a region, 2 a
 * province, 3 a place, 4 a point of interest. So they are measured against the mainland fitted
 * into the visible frame (`frameW x frameH`, the stage minus `coveredInsets`), the same frame
 * every camera target is framed in.
 *
 * Measured against the whole container instead, a side panel covering half a portrait tablet
 * framed a province in 420 px while the unit stayed the 1116 px tall stage: Lam Dong came out as
 * level 1 and drew no places at all.
 *
 * Level 5 is about geometry, not what is visible: it starts where the outlines run out of detail
 * (CITY_DETAIL_RATIO), an absolute scale, so it stays measured against `baseK`, the mainland
 * fitted into the whole container. The frame is never larger than the container, so the two
 * never disagree on order.
 */
export function zoomLevel(k: number, baseK: number, frameW: number, frameH: number, mw: number, mh: number): number {
  if (k / baseK >= CITY_DETAIL_RATIO) return 5;
  const ratio = k / mainlandK(Math.max(1, frameW), Math.max(1, frameH), mw, mh);
  return ratio < 1.4 ? 0 : ratio < 3 ? 1 : ratio < 6 ? 2 : ratio < 11 ? 3 : 4;
}
