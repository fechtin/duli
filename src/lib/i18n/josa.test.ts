import { describe, expect, it } from "vitest";
import { resolveJosa } from "./josa";
import { interpolate } from "./dictionaries";

describe("resolveJosa", () => {
  it("picks the form after a final consonant", () => {
    expect(resolveJosa("팔만대장경와(과) 순천만습지을(를)")).toBe("팔만대장경과 순천만습지를");
  });

  it("picks the form after an open syllable", () => {
    expect(resolveJosa("해인사와(과) 제주도을(를) 서울이(가) 부산은(는)")).toBe("해인사와 제주도를 서울이 부산은");
  });

  it("handles (으)로, including the final ㄹ exception", () => {
    expect(resolveJosa("부산(으)로")).toBe("부산으로");
    expect(resolveJosa("제주(으)로")).toBe("제주로");
    expect(resolveJosa("서울(으)로")).toBe("서울로");
  });

  it("looks past a closing bracket after the name", () => {
    expect(resolveJosa("도산서원 (안동)을(를)")).toBe("도산서원 (안동)을");
  });

  it("leaves the pair alone when there is no Hangul to judge by", () => {
    expect(resolveJosa("Hallasan을(를)")).toBe("Hallasan을(를)");
  });

  it("does not touch text without particle pairs", () => {
    expect(resolveJosa("Bánh mì (Hội An)")).toBe("Bánh mì (Hội An)");
  });

  it("runs as part of interpolation", () => {
    expect(interpolate("{month}월은 {a}와(과) {b}을(를) 둘러보기 좋은 때예요.", { month: 11, a: "해인사", b: "순천만습지" })).toBe(
      "11월은 해인사와 순천만습지를 둘러보기 좋은 때예요.",
    );
  });
});
