import { describe, expect, it } from "vitest";
import { layoutPills, type MapRestaurant } from "./RestaurantPills";
import { placeLabels } from "./labelCollision";

const pill = (id: string, x: number, y: number, name = "Cao lau Thanh"): MapRestaurant => ({ id, name, x, y, lng: 0, lat: 0 });

describe("layoutPills", () => {
  it("names every restaurant that has room and fans none out", () => {
    const l = layoutPills([pill("a", 0, 0), pill("b", 0, 200)], 1);
    expect(l.named).toEqual(new Map([["a", false], ["b", false]]));
    expect(l.offsets.size).toBe(0);
  });

  it("fans out restaurants that would stack, so no disc hides another", () => {
    const l = layoutPills([pill("a", 0, 0), pill("b", 5, 5)], 1);
    expect(l.offsets.size).toBe(2);
    const discs = l.obstacles.filter((o) => o.id.startsWith("rd:"));
    const [p, q] = discs;
    expect(Math.hypot(p.x - q.x, p.y - q.y)).toBeGreaterThanOrEqual(30);
  });

  it("hangs a name whose own side is taken on the other side of its disc", () => {
    // b's disc sits where a's name would run: a's name goes left instead.
    const l = layoutPills([pill("a", 0, 0), pill("b", 60, 0)], 1);
    expect(l.named).toEqual(new Map([["a", true], ["b", false]]));
    // b just below a: the first-ranked keeps its side, b's name hangs left, clear of a's.
    const l2 = layoutPills([pill("a", 0, 0), pill("b", 0, 36)], 1);
    expect(l2.named).toEqual(new Map([["a", false], ["b", true]]));
    expect(l2.obstacles.some((o) => o.id === "rd:b")).toBe(true);
  });

  it("yields only to a fixed obstacle (the selected place)", () => {
    const sel = { id: "m:sel", x: 80, y: 0, w: 60, h: 30, priority: 0 };
    expect(layoutPills([pill("a", 0, 0)], 1, [sel]).named).toEqual(new Map([["a", true]]));
    const both = [sel, { ...sel, id: "m:sel2", x: -80 }];
    expect(layoutPills([pill("a", 0, 0)], 1, both).named.has("a")).toBe(false);
    expect(layoutPills([pill("a", 0, 0)], 1).named.has("a")).toBe(true);
  });

  it("makes place names that touch a pill yield: its obstacles beat any place priority", () => {
    const l = layoutPills([pill("a", 0, 0)], 1);
    const place = { id: "place", x: 60, y: 0, w: 80, h: 30, priority: 1e6 };
    expect(placeLabels([...l.obstacles, place], 1).has("place")).toBe(false);
    expect(placeLabels([...l.obstacles, { ...place, y: 200 }], 1).has("place")).toBe(true);
  });

  it("places by zoom: pills that collide far out separate closer in", () => {
    const pills = [pill("a", 0, 0), pill("b", 1, 0), pill("c", 2, 0)];
    expect(layoutPills(pills, 10).named.size).toBe(2);
    expect(layoutPills(pills, 400).named.size).toBe(3);
  });
});
