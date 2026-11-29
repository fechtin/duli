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
 * do not cross. A ring can reach a disc outside its cluster (a fanned 2.2 landing on a lone 1.3),
 * so clusters whose drawn discs still collide are merged and laid out again until none do. Merges
 * only ever join clusters, so this ends within n rounds. Points with room are absent from the result.
 */
export function fanOut(points: readonly FanPoint[], k: number, minDist: number): Map<string, Offset> {
  const n = points.length;
  const parent = points.map((_, i) => i);
  const find = (i: number): number => (parent[i] === i ? i : (parent[i] = find(parent[i])));
  const union = (i: number, j: number): boolean => {
    const a = find(i);
    const b = find(j);
    if (a === b) return false;
    parent[a] = b;
    return true;
  };
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (Math.hypot((points[i].x - points[j].x) * k, (points[i].y - points[j].y) * k) < minDist) union(i, j);
    }
  }
  for (;;) {
    const out = layout(points, k, minDist, find);
    const at = points.map((p) => {
      const o = out.get(p.id);
      return [p.x * k + (o?.dx ?? 0), p.y * k + (o?.dy ?? 0)];
    });
    let merged = false;
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        // A hair under minDist: ring neighbours stand exactly minDist apart, give or take rounding.
        if (find(i) !== find(j) && Math.hypot(at[i][0] - at[j][0], at[i][1] - at[j][1]) < minDist - 1e-6) {
          merged = union(i, j) || merged;
        }
      }
    }
    if (!merged) return out;
  }
}

/** One ring per cluster of `find`, centred on its members' true centroid. */
function layout(points: readonly FanPoint[], k: number, minDist: number, find: (i: number) => number): Map<string, Offset> {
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
