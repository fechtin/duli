// Camera framing for a set of map points. Pure: no DOM, no React, so it is unit-tested.

import { FAN_DIST } from "./fanOut";
//
// The map container runs under the panels (the desktop side panel, the mobile sheet), so the
// centre of the container is not the centre of what the reader can see. Framing therefore happens
// in a FRAME: the container minus the insets of whatever covers it.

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

/** Share of the stage the mobile sheet covers when it opens: ResponsivePanel's peek height. */
export const SHEET_PEEK = 0.55;
/** Below this stage width the panel is a bottom sheet (Tailwind `md`), and a search bar floats on top. */
const SHEET_BELOW = 768;
/** The floating mobile search bar (MobileTopBar), with its fade. */
const MOBILE_TOP_BAR = 72;
/**
 * The floating mobile tab bar (BottomNav): 56 px of tabs lifted 12 px off the bottom edge. It is
 * always there and sits above the sheet, which covers it whenever a panel is open.
 */
const MOBILE_TAB_BAR = 72;
/**
 * The one-time map hint (MapHint): a 32 px pill plus 8 px clear. It shows at the overview only, so
 * only the overview counts it (`hint`). On a desktop it is lifted 32 px off the bottom of the
 * stage; on a phone it stands on the tab bar (8 px past the bar's band), or the bar hides it, and
 * may wrap to two lines (48 px) beside the control column.
 */
const MAP_HINT = 72;
const MOBILE_MAP_HINT = MOBILE_TAB_BAR + 8 + 48 + 8;

/** Share of the stage the expanded mobile sheet covers: ResponsivePanel's full height. */
export const SHEET_FULL = 0.88;

/**
 * The part of a `w x h` map stage that screen furniture hides: THE referee for what the reader can
 * see, used by every camera framing request.
 *
 * The panel counts at its resting size: the desktop side panel at `panelW`, the mobile sheet at its
 * peek. Framing always happens there; the expanded sheet (`sheetFull`) leaves only a strip under
 * the search bar, too thin to frame a province in, so the camera keeps its framing and slides it
 * into that strip instead (`sheetShift`).
 */
export function coveredInsets(w: number, h: number, panelOpen: boolean, panelW: number, hint = false, sheetFull = false): Insets {
  const sheet = w < SHEET_BELOW;
  const share = sheetFull ? SHEET_FULL : SHEET_PEEK;
  const bottom = sheet ? (panelOpen ? Math.max(MOBILE_TAB_BAR, Math.round(h * share)) : MOBILE_TAB_BAR) : 0;
  return {
    top: sheet ? MOBILE_TOP_BAR : 0,
    right: !sheet && panelOpen ? panelW : 0,
    bottom: hint ? Math.max(bottom, sheet ? MOBILE_MAP_HINT : MAP_HINT) : bottom,
    left: 0,
  };
}

/**
 * How far (screen px, negative = up) the camera slides while the mobile sheet is expanded: the
 * distance from the centre of the peek frame to the centre of the strip the expanded sheet leaves.
 * What was framed (a province, a place, a trip day) keeps its scale and stays in sight, and
 * collapsing the sheet slides it back to exactly the peek framing. Refitting the strip instead
 * would zoom a province out to a sliver and the collapse would land somewhere else.
 */
export function sheetShift(w: number, h: number, sheetFull: boolean): number {
  if (!sheetFull || w >= SHEET_BELOW) return 0;
  const midY = (ins: Insets) => (ins.top + Math.max(ins.top, h - ins.bottom)) / 2;
  return midY(coveredInsets(w, h, true, 0, false, true)) - midY(coveredInsets(w, h, true, 0));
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
  /** Screen px of what is drawn around each point, per side (names hang to the right of a disc). */
  pad: Insets;
  /**
   * Breathing room on top of `pad`, as a share of the frame's width (left, right) and height (top,
   * bottom): a fixed number of px reads as generous on a phone and as the bottom edge on a desktop.
   */
  margin?: number;
  minK: number;
  maxK: number;
}

/** The visible frame of a `w x h` container under `insets`; never thinner than MIN_FRAME a side. */
function frameOf(w: number, h: number, insets: Insets) {
  const fx0 = insets.left;
  const fy0 = insets.top;
  const fx1 = Math.max(fx0, w - insets.right);
  const fy1 = Math.max(fy0, h - insets.bottom);
  return { fx0, fy0, fx1, fy1, fw: Math.max(MIN_FRAME, fx1 - fx0), fh: Math.max(MIN_FRAME, fy1 - fy0) };
}

/** The camera at scale `k` that puts map-space point (`px`,`py`) at the centre of the visible frame. */
export function centreView(px: number, py: number, k: number, w: number, h: number, insets: Insets): View {
  const { fx0, fy0, fx1, fy1 } = frameOf(w, h, insets);
  return { k, x: (fx0 + fx1) / 2 - k * px, y: (fy0 + fy1) / 2 - k * py };
}

/**
 * The camera that shows map-space `box` filling `fill` of the visible frame's tighter side, centred
 * in it (a province: 0.62 leaves its neighbours as context).
 */
export function fillView(box: Box, w: number, h: number, insets: Insets, fill: number, minK: number, maxK: number): View {
  const { fw, fh } = frameOf(w, h, insets);
  const bw = Math.max(1, box.x1 - box.x0);
  const bh = Math.max(1, box.y1 - box.y0);
  const k = Math.max(minK, Math.min(maxK, Math.min(fw / bw, fh / bh) * fill));
  return centreView((box.x0 + box.x1) / 2, (box.y0 + box.y1) / 2, k, w, h, insets);
}

/**
 * The camera (scale `k`, translate `x`,`y`) that fits map-space `box` inside the part of a
 * `w × h` container left by `insets`, centred in that part. A zero-size box (one stop) lands at
 * `maxK`, which is why the caller's `maxK` is the only thing between a one-stop day and street level.
 */
export function fitView(box: Box, w: number, h: number, insets: Insets, { pad: drawn, margin = 0, minK, maxK }: FitOptions): View {
  const { fx0, fy0, fx1, fy1, fw, fh } = frameOf(w, h, insets);
  const mx = margin * fw;
  const my = margin * fh;
  const pad = { top: drawn.top + my, right: drawn.right + mx, bottom: drawn.bottom + my, left: drawn.left + mx };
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
 * trip stops may need to go much closer: a downtown day stands a few hundred metres apart, and the
 * old fixed minimum span (about 145 km) framed Ho Chi Minh City's three central stops together
 * with the neighbouring province, piling their discs into one. 300x puts a kilometre at roughly
 * 160 px.
 *
 * A dish's restaurants (`subject: "dish"`) never go past DISH_FIT_RATIO. They are the answer to
 * "where do I eat this", which reads as a town on a coast, not a street plan: at 300x two Hoi An
 * restaurants a few hundred metres apart filled the screen with plain ground, no coast, no
 * province, nothing to say where they are. Pills that still touch at this depth fan out and
 * de-collide by name instead, as trip stops do (RestaurantPills).
 */
export const fitRatioFor = (points: readonly (readonly [number, number])[], subject: "trip" | "dish" = "trip"): number => {
  if (subject === "dish") return DISH_FIT_RATIO;
  const b = boxOf(points);
  return b.x1 - b.x0 > 0 || b.y1 - b.y0 > 0 ? 300 : 40;
};

/** Deepest framing for a dish's restaurants: the town and its stretch of coast, with relief. */
export const DISH_FIT_RATIO = 34;

/**
 * How far a stop's badge reaches from the stop, in screen px. Half its 30 px name pill (with ring
 * and shadow), plus how far fanOut may draw a disc off its stop: a pile of four on a ring whose
 * neighbours stand FAN_DIST apart. Its name hangs up to ~145 px to the right of the disc; on the
 * left it only flips there when the right side is covered, so the disc alone counts.
 */
const BADGE_HALF = 18;
const FAN_REACH = Math.ceil(FAN_DIST / (2 * Math.sin(Math.PI / 4)));
const NAME_REACH = 145;
export const STOP_FIT_PAD: Insets = {
  top: BADGE_HALF + FAN_REACH,
  right: NAME_REACH + FAN_REACH,
  bottom: BADGE_HALF + FAN_REACH,
  left: BADGE_HALF + FAN_REACH,
};
/**
 * Breathing room around framed stops and restaurants, past their badges: 8% of the frame a side.
 * The old fixed 56 px held the stop CENTRE that far in, which left a day's last stop and its name
 * pill on the bottom edge of a desktop map (836 px tall) and the badges of a fanned pile past it.
 */
export const STOP_FIT_MARGIN = 0.08;

/**
 * Breathing room around the country overview: 5% of the frame a side. Framed edge to edge, Lung Cu
 * touched the header and the Truong Sa ran off the bottom of a desktop map.
 */
export const OVERVIEW_MARGIN = 0.05;

/**
 * How much smaller the overview may draw the mainland to bring the distant archipelagos into the
 * frame. Wide stages pay little for them; a portrait phone would halve the mainland, the very
 * thing a reader picks provinces on, so there the archipelagos stay a pan away.
 */
export const OVERVIEW_EXTENT_COST = 0.8;

/**
 * The country overview inside the visible frame, with OVERVIEW_MARGIN around it: everything drawn
 * (`extent`, the archipelagos included) when that keeps the mainland at OVERVIEW_EXTENT_COST of
 * its own fit or more, otherwise the `mainland` box. No zoom limits: the camera's floor follows
 * the overview, not the other way round (useCamera).
 */
export function overviewView(extent: Box, mainland: Box, w: number, h: number, insets: Insets): View {
  const fit = (box: Box) => fitView(box, w, h, insets, { pad: NO_INSETS, margin: OVERVIEW_MARGIN, minK: 0, maxK: Infinity });
  const all = fit(extent);
  const main = fit(mainland);
  return all.k >= OVERVIEW_EXTENT_COST * main.k ? all : main;
}
