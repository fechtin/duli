import { describe, expect, it } from "vitest";
import { dishFocus, dishHome } from "./dishFocus";
import type { DishWithRestaurants } from "@/lib/types";

const dish = (restaurants: { lng: number; lat: number }[], originProvince = "ha-giang") =>
  ({ id: "banh-tam-giac-mach", originProvince, restaurants }) as unknown as DishWithRestaurants;

describe("dishFocus", () => {
  it("frames a dish's restaurants at dish depth when it has some", () => {
    expect(dishFocus(dish([{ lng: 108.3, lat: 15.9 }]))).toEqual({ kind: "bounds", points: [[108.3, 15.9]], subject: "dish" });
  });

  it("falls back to the home province when there are no restaurants", () => {
    expect(dishFocus(dish([]))).toEqual({ kind: "province", slug: "ha-giang" });
  });

  it("asks for nothing when there is neither", () => {
    expect(dishFocus(dish([], ""))).toBeNull();
  });
});

describe("dishHome", () => {
  it("lights the home province only while no restaurants own the map", () => {
    expect(dishHome(dish([]))).toBe("ha-giang");
    expect(dishHome(dish([{ lng: 108.3, lat: 15.9 }]))).toBeNull();
    expect(dishHome(null)).toBeNull();
  });
});
