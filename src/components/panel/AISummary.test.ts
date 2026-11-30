import { describe, expect, it } from "vitest";
import { midSentence } from "./AISummary";

describe("midSentence", () => {
  it("keeps English month names capitalised", () => {
    expect(midSentence("April–May (cherry blossom)")).toBe("April–May (cherry blossom)");
    expect(midSentence("September–November")).toBe("September–November");
  });

  it("lowers only the first letter, keeping names inside the phrase", () => {
    expect(midSentence("Tháng 1–2, dịp Tết")).toBe("tháng 1–2, dịp Tết");
    expect(midSentence("Year-round, best in Da Lat")).toBe("year-round, best in Da Lat");
  });

  it("leaves scripts without case alone", () => {
    expect(midSentence("10~11월(단풍)")).toBe("10~11월(단풍)");
  });
});
