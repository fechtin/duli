/**
 * Turning projected stops into an SVG path.
 *
 * A quadratic-bow chain, NOT Catmull-Rom, and that is a correctness decision rather than a
 * dependency one (`d3-shape` is not installed, but adding it would not help). Catmull-Rom
 * overshoots outside the convex hull of its control points; on Vietnam's coast — which is most of
 * this map — that overshoot lands in the sea and reads as though the traveller took a boat. A
 * bow-limited quadratic physically cannot leave the corridor between two stops.
 *
 * The bow sign is constant across a route so the arcs read as one consistent hand rather than
 * noise, and the offset is clamped so a 600 km transfer does not bulge halfway to Hainan.
 *
 * The floor never exceeds a quarter of the leg. A flat 6 px floor bent a 500 m downtown leg (about
 * half a map pixel) into a loop ten kilometres wide once a trip day was framed at city zoom. For
 * the same reason coordinates keep two decimals: one decimal of a map pixel is ~160 m, which put
 * the line's ends a dozen screen pixels off the stop discs at that zoom.
 */

export type Point = [number, number];

const BOW_RATIO = 0.14;
const BOW_MIN = 6;
const BOW_MAX = 60;
/** The bow never exceeds this share of the leg, or the arc turns into a loop. */
const BOW_LEG_CAP = 0.25;

const f = (v: number) => v.toFixed(2);

/** Build a path `d` through projected map-space points. Fewer than two points yields "". */
export function routePath(points: Point[]): string {
  if (points.length < 2) return "";
  let d = `M ${f(points[0][0])} ${f(points[0][1])}`;
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1];
    const [x1, y1] = points[i];
    const dx = x1 - x0;
    const dy = y1 - y0;
    const len = Math.hypot(dx, dy);
    if (len < 1e-3) {
      d += ` L ${f(x1)} ${f(y1)}`;
      continue;
    }
    const bow = Math.min(BOW_MAX, len * BOW_LEG_CAP, Math.max(BOW_MIN, len * BOW_RATIO));
    // Perpendicular, always the same side, so the whole route curves consistently.
    const nx = -dy / len;
    const ny = dx / len;
    const cx = (x0 + x1) / 2 + nx * bow;
    const cy = (y0 + y1) / 2 + ny * bow;
    d += ` Q ${f(cx)} ${f(cy)} ${f(x1)} ${f(y1)}`;
  }
  return d;
}
