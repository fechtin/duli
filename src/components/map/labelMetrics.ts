// Text widths for map labels that are placed before they render (collision needs their size up
// front). Canvas text metrics, cached per font; ~6px per character where there is no canvas.

const SANS = "Inter, ui-sans-serif, system-ui, sans-serif";

let measureCtx: CanvasRenderingContext2D | null | undefined;
const widthCache = new Map<string, number>();

/** Rendered width of `text` in `font` ("600 11px"), plus `tracking` px per character. */
export function textWidth(text: string, font: string, tracking = 0): number {
  const key = `${font}|${tracking}|${text}`;
  const hit = widthCache.get(key);
  if (hit !== undefined) return hit;
  if (measureCtx === undefined) measureCtx = typeof document === "undefined" ? null : document.createElement("canvas").getContext("2d");
  let w = text.length * 6;
  if (measureCtx) {
    measureCtx.font = `${font} ${SANS}`;
    w = measureCtx.measureText(text).width;
  }
  w += tracking * text.length;
  widthCache.set(key, w);
  return w;
}
