import { describe, expect, it } from "vitest";
import { resolveAppHeight } from "./viewportLock";

/**
 * The shell is the viewport, full stop. The screen is deliberately not an input any more: a
 * previous revision lifted the shell to `screen.height` to chase the dead band WebKit 301108
 * leaves at the bottom of an iOS standalone window, and that was measured on-device to make
 * things worse — the bottom nav moved down by the inset and had its lower half clipped off by
 * the edge of the web view, while the band stayed. See the module header.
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
    // iPhone 16 Pro: the window reads 812 inside an 874pt screen. 812 is the truth — the missing
    // 62pt is outside the web view and no CSS height can paint there.
    expect(resolveAppHeight({ innerHeight: 812, visualHeight: 812 })).toBe(812);
  });

  it("survives a browser with no visualViewport", () => {
    expect(resolveAppHeight({ innerHeight: 740 })).toBe(740);
  });

  it("returns 0 rather than NaN when nothing is readable", () => {
    expect(resolveAppHeight({ innerHeight: 0 })).toBe(0);
  });
});
