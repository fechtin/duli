import { describe, expect, it } from "vitest";
import { resolveAppHeight } from "./viewportLock";

/**
 * The shell is the viewport, full stop. The screen is deliberately not an input any more: two
 * previous revisions lifted the shell to `screen.height` to chase the band WebKit 301108 leaves
 * at the bottom of an iOS 26 standalone window, and that was measured on-device to make things
 * worse — the bottom nav moved down by the inset and had its lower half clipped at the short
 * viewport edge, while the band stayed. The band is closed by the standalone `html` min-height
 * rule in index.css, after which the viewport this function reads is the full screen anyway.
 */
describe("resolveAppHeight", () => {
  it("is the window height", () => {
    expect(resolveAppHeight({ innerHeight: 812 })).toBe(812);
  });

  it("keeps the soft keyboard from shrinking the shell", () => {
    expect(resolveAppHeight({ innerHeight: 812, visualHeight: 430 })).toBe(812);
  });

  it("uses the larger reading when only the visual viewport is up to date", () => {
    expect(resolveAppHeight({ innerHeight: 700, visualHeight: 812 })).toBe(812);
  });

  it("does not inflate a short window towards any screen size", () => {
    // iPhone 17: the window reads 812 inside an 874pt screen while the document is short. Fixed
    // content is clipped at 812, so a taller shell only loses its bottom; the document rule in
    // index.css is what turns this reading into 874.
    expect(resolveAppHeight({ innerHeight: 812, visualHeight: 812 })).toBe(812);
  });

  it("survives a browser with no visualViewport", () => {
    expect(resolveAppHeight({ innerHeight: 740 })).toBe(740);
  });

  it("returns 0 rather than NaN when nothing is readable", () => {
    expect(resolveAppHeight({ innerHeight: 0 })).toBe(0);
  });
});
