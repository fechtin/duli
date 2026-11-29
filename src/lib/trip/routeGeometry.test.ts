import { describe, expect, it } from "vitest";
import { routePath } from "./routeGeometry";

/** Control point of the first quadratic segment. */
const control = (d: string) => d.split(" Q ")[1].split(" ").slice(0, 2).map(Number);

describe("routePath", () => {
  it("bends a downtown leg gently instead of looping it", () => {
    // Two stops half a map pixel apart: about 500 m.
    const [cx, cy] = control(routePath([[100, 100], [100.5, 100]]));
    expect(Math.hypot(cx - 100.25, cy - 100)).toBeLessThanOrEqual(0.5 * 0.25 + 0.01);
  });

  it("keeps the floor for a leg long enough to carry it", () => {
    const [cx, cy] = control(routePath([[0, 0], [30, 0]]));
    expect(Math.hypot(cx - 15, cy)).toBeCloseTo(6, 1);
  });

  it("keeps enough precision to end on the stop at city zoom", () => {
    expect(routePath([[1.234, 5.678], [9.876, 5.432]])).toMatch(/9\.88 5\.43$/);
  });
});
