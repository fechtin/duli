import { describe, expect, it } from "vitest";
import { litProvinceOf, tripHome } from "./litProvince";
import type { TripParams } from "@/lib/api/trip";
import type { DishWithRestaurants } from "@/lib/types";

const params = { originProvince: "lam-dong", days: 5, style: "mixed", pace: "balanced" } as TripParams;
const homeless = { id: "banh-can", originProvince: "ninh-thuan", restaurants: [] } as unknown as DishWithRestaurants;

describe("tripHome", () => {
  it("is the origin only while the form is open", () => {
    expect(tripHome("form", params)).toBe("lam-dong");
    expect(tripHome("ready", params)).toBeNull();
    expect(tripHome("loading", params)).toBeNull();
    expect(tripHome("idle", null)).toBeNull();
  });
});

describe("litProvinceOf", () => {
  it("lights the trip form's origin when nothing else claims the map", () => {
    expect(litProvinceOf(null, null, "form", params)).toBe("lam-dong");
  });

  it("lets a selection, then a homeless dish, outrank the form", () => {
    expect(litProvinceOf("da-nang", homeless, "form", params)).toBe("da-nang");
    expect(litProvinceOf(null, homeless, "form", params)).toBe("ninh-thuan");
  });

  it("lights nothing with nothing open", () => {
    expect(litProvinceOf(null, null, "idle", null)).toBeNull();
  });
});
