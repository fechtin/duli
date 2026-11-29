// Spiderfy: fan out points that would stack on screen. Pure, so it is unit-tested.
//
// Trip stops can stand a few hundred metres apart (a palace, a walking street and a cathedral in
// one downtown block). Even with the camera framing the day as tightly as it is allowed to, their
// discs can land on top of each other. Hiding one under another loses a stop; instead each stack
// is laid out on a small ring around its centre, and the caller draws a leader back to the true
// spot.

/** Trip stop discs closer than this (screen px, centre to centre) are fanned out: "1.2" is ~30 wide. */
export const FAN_DIST = 36;

export interface FanPoint {
  id: string;
  /** Map space. */
  x: number;
  y: number;
}

export interface Offset {
  /** Screen px from the point's true position to where its disc is drawn. */
  dx: number;
  dy: number;
}

/**
 * Offsets for points whose discs would overlap at camera scale `k`. Points closer than `minDist`
 * screen px (transitively) form a cluster; a cluster of n > 1 goes on a ring whose neighbours
 * stand `minDist` apart, keeping each point on the side of the ring it really lies on so leaders
 * do not cross. Points with room are absent from the result.
 */
export function fanOut(points: readonly FanPoint[], k: number, minDist: number): Map<string, Offset> {
  const n = points.length;
  const parent = points.map((_, i) => i);
  const find = (i: number): number => (parent[i] === i ? i : (parent[i] = find(parent[i])));
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const d = Math.hypot((points[i].x - points[j].x) * k, (points[i].y - points[j].y) * k);
      if (d < minDist) parent[find(i)] = find(j);
    }
  }
  const clusters = new Map<number, number[]>();
  points.forEach((_, i) => {
    const r = find(i);
    clusters.set(r, [...(clusters.get(r) ?? []), i]);
  });

  const out = new Map<string, Offset>();
  for (const members of clusters.values()) {
    if (members.length < 2) continue;
    const m = members.length;
    const cx = members.reduce((s, i) => s + points[i].x * k, 0) / m;
    const cy = members.reduce((s, i) => s + points[i].y * k, 0) / m;
    // Chord between ring neighbours = minDist.
    const R = minDist / (2 * Math.sin(Math.PI / m));
    // Points sharing one spot have no side; they start at the top and go clockwise, in input order.
    const angle = (i: number) => {
      const ax = points[i].x * k - cx;
      const ay = points[i].y * k - cy;
      return Math.hypot(ax, ay) < 1e-6 ? -Math.PI / 2 : Math.atan2(ay, ax);
    };
    const sorted = members.map((i, order) => ({ i, a: angle(i), order })).sort((p, q) => p.a - q.a || p.order - q.order);
    const step = (2 * Math.PI) / m;
    // Rotate the evenly spaced ring so it sits as close as it can to the points' own bearings.
    const sy = sorted.reduce((s, p, j) => s + Math.sin(p.a - j * step), 0);
    const sx = sorted.reduce((s, p, j) => s + Math.cos(p.a - j * step), 0);
    const base = Math.hypot(sx, sy) < 1e-6 ? -Math.PI / 2 : Math.atan2(sy, sx);
    sorted.forEach(({ i }, j) => {
      const a = base + j * step;
      out.set(points[i].id, { dx: cx + R * Math.cos(a) - points[i].x * k, dy: cy + R * Math.sin(a) - points[i].y * k });
    });
  }
  return out;
}
