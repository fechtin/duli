import { describe, expect, it } from "vitest";
import { depthOf, depthOfUrl } from "./urlDepth";

describe("depthOfUrl", () => {
  it("orders the map hierarchy", () => {
    const today = depthOfUrl([], "");
    const map = depthOfUrl(["map"], "");
    const province = depthOfUrl(["lam-dong"], "");
    const place = depthOfUrl(["lam-dong", "da-lat"], "");
    const dish = depthOfUrl(["food", "pho-bo"], "");
    expect(today).toBeLessThan(map);
    expect(map).toBeLessThan(province);
    expect(province).toBeLessThan(place);
    expect(place).toBeLessThan(dish);
    expect(depthOfUrl(["food"], "")).toBe(province);
  });

  it("puts the form and a trip half a rung above what they sit on", () => {
    expect(depthOfUrl(["lam-dong"], "?plan=lam-dong")).toBe(depthOfUrl(["lam-dong"], "") + 0.5);
    expect(depthOfUrl(["trips"], "?plan=da-nang")).toBe(depthOfUrl(["trips"], "") + 0.5);
    expect(depthOfUrl(["lam-dong"], "?trip=lam-dong-5-mixed-balanced")).toBe(1.5);
  });

  it("agrees with the depth the write-back computes from state", () => {
    // form over a province: province rung (via returnTo) + the trip half rung
    expect(depthOfUrl(["lam-dong"], "?plan=lam-dong")).toBe(depthOf(false, false, true, true, true));
    expect(depthOfUrl(["map"], "?trip=x-5-mixed-balanced")).toBe(depthOf(false, false, false, true, true));
  });
});
