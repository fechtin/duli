import { describe, expect, it } from "vitest";
import { gridTail } from "./primitives";

/** Which of `n` cards stay visible at a given column count. */
const visible = (n: number, hiddenClass: string) =>
  Array.from({ length: n }, (_, i) => gridTail(i, n)).filter((c) => !c.split(" ").includes(hiddenClass)).length;

describe("gridTail", () => {
  it("leaves only full rows on a 3-column desktop", () => {
    for (const n of [3, 4, 5, 6, 7]) expect(visible(n, "lg:hidden") % 3).toBe(0);
  });
  it("leaves only full rows on a 2-column tablet", () => {
    for (const n of [2, 3, 4, 5]) expect(visible(n, "md:max-lg:hidden") % 2).toBe(0);
  });
  it("hides nothing when there are too few cards to fill one row", () => {
    expect(gridTail(0, 1)).toBe("");
    expect(gridTail(1, 2)).toBe("");
  });
});
