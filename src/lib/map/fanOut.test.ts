import { describe, expect, it } from "vitest";
import { fanOut, type FanPoint } from "./fanOut";

const drawn = (pts: FanPoint[], k: number, out: ReturnType<typeof fanOut>) =>
  pts.map((p) => {
    const o = out.get(p.id) ?? { dx: 0, dy: 0 };
    return [p.x * k + o.dx, p.y * k + o.dy] as const;
  });

const minGap = (xy: (readonly [number, number])[]) => {
  let m = Infinity;
  for (let i = 0; i < xy.length; i++)
    for (let j = i + 1; j < xy.length; j++) m = Math.min(m, Math.hypot(xy[i][0] - xy[j][0], xy[i][1] - xy[j][1]));
  return m;
};

describe("fanOut", () => {
  it("leaves points with room alone", () => {
    expect(fanOut([{ id: "a", x: 0, y: 0 }, { id: "b", x: 100, y: 0 }], 1, 28).size).toBe(0);
  });

  it("separates a stack so no two discs are closer than minDist", () => {
    const pts = [
      { id: "a", x: 0, y: 0 },
      { id: "b", x: 0.5, y: 0.2 },
      { id: "c", x: 0.2, y: 0.6 },
    ];
    const out = fanOut(pts, 10, 28);
    expect(out.size).toBe(3);
    expect(minGap(drawn(pts, 10, out))).toBeGreaterThanOrEqual(28 - 1e-6);
  });

  it("fans points on one exact spot, starting at the top", () => {
    const pts = [
      { id: "a", x: 5, y: 5 },
      { id: "b", x: 5, y: 5 },
    ];
    const out = fanOut(pts, 1, 28);
    expect(out.get("a")!.dx).toBeCloseTo(0);
    expect(out.get("a")!.dy).toBeCloseTo(-14);
    expect(out.get("b")!.dy).toBeCloseTo(14);
  });

  it("keeps each point on its own side of the ring", () => {
    const pts = [
      { id: "west", x: 0, y: 0 },
      { id: "east", x: 1, y: 0 },
    ];
    const out = fanOut(pts, 1, 28);
    expect(out.get("west")!.dx).toBeLessThan(0);
    expect(out.get("east")!.dx).toBeGreaterThan(0);
  });

  it("only fans the cluster that needs it", () => {
    const out = fanOut([{ id: "a", x: 0, y: 0 }, { id: "b", x: 1, y: 0 }, { id: "far", x: 500, y: 0 }], 1, 28);
    expect([...out.keys()].sort()).toEqual(["a", "b"]);
  });

  it("re-checks a fanned disc against a neighbour outside its cluster", () => {
    // a and b share a spot and fan to y = -14 and 14; c stands 40 px away, clear of the spot but
    // 26 px from b's ring position. The fan must take c in rather than draw b onto it.
    const pts = [
      { id: "a", x: 0, y: 0 },
      { id: "b", x: 0, y: 0 },
      { id: "c", x: 0, y: 40 },
    ];
    const out = fanOut(pts, 1, 28);
    expect(out.has("c")).toBe(true);
    expect(minGap(drawn(pts, 1, out))).toBeGreaterThanOrEqual(28 - 1e-6);
  });

  it("leaves no two discs closer than minDist across a dense scatter", () => {
    // Deterministic pseudo-random scatter: a chain of near-misses that cascades merges.
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 120;
    const pts = Array.from({ length: 12 }, (_, i) => ({ id: String(i), x: rnd(), y: rnd() }));
    const out = fanOut(pts, 1, 28);
    expect(minGap(drawn(pts, 1, out))).toBeGreaterThanOrEqual(28 - 1e-6);
  });
});
