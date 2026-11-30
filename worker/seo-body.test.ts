import { describe, it, expect } from "vitest";
import { countryBody, dishBody, foodBody } from "./seo-body";

// Dish emoji are never shown: they are often the wrong food (banh trang nuong wore a pizza).
// Crawlers read these bodies, so the rule holds here as much as in the app.
const EMOJI = /\p{Extended_Pictographic}/u;
const dish = { id: "banh-trang-nuong-da-lat", name: "Bánh tráng nướng Đà Lạt", emoji: "🍕", summary: "s" };

describe("crawler bodies carry no dish emoji", () => {
  it("country page dish list", () => {
    const html = countryBody("vn", "vi", [], [dish]);
    expect(html).toContain(">Bánh tráng nướng Đà Lạt</a>");
    expect(html).not.toMatch(EMOJI);
  });

  it("cuisine index", () => {
    expect(foodBody("vn", "vi", [dish])).not.toMatch(EMOJI);
  });

  it("dish page heading", () => {
    const html = dishBody("vn", "vi", { ...dish, story: "", ingredients: [], flavor: "" });
    expect(html).toMatch(/<h1[^>]*>Bánh tráng nướng Đà Lạt<\/h1>/);
    expect(html).not.toMatch(EMOJI);
  });
});
