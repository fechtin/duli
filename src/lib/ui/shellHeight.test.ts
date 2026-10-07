import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

/**
 * The shell's height lives in one place: `body { height: var(--app-h) }` in src/index.css,
 * fed by lockViewportHeight(). A Tailwind height utility on <html> or <body> in index.html
 * silently wins that cascade — `.h-full` is a class (0,1,0) emitted after @layer base, so it
 * beats the element rule (0,0,1) — and pins the fixed shell to the initial containing block,
 * i.e. the short viewport iOS standalone reports. That is the blank strip under the bottom nav,
 * and it survived four fixes because every one of them wrote a number nothing read.
 */
describe("app shell height", () => {
  // Comments are stripped first: this file's own warning in index.html names the tags it warns
  // about, and a regex looking for an opening tag would happily match the one inside it.
  const html = readFileSync(new URL("../../../index.html", import.meta.url), "utf8").replace(/<!--[\s\S]*?-->/g, "");
  const HEIGHT_UTILITY = /\b(h|min-h|max-h)-/;

  for (const tag of ["html", "body"] as const) {
    it(`<${tag}> carries no height utility that would shadow --app-h`, () => {
      const open = html.match(new RegExp(`<${tag}\\b[^>]*>`))?.[0] ?? "";
      const classAttr = open.match(/\sclass="([^"]*)"/)?.[1] ?? "";
      expect(classAttr).not.toMatch(HEIGHT_UTILITY);
    });
  }

  it("does not ask iOS for the full-bleed status bar that WebKit 301108 mis-sizes", () => {
    // `black-translucent` makes an installed iOS PWA size its web view as (screen - top inset)
    // while drawing it from the top of the screen, leaving a dead band along the bottom that no
    // CSS can paint into. See the note beside the tag in index.html.
    const style = html.match(/<meta\s+name="apple-mobile-web-app-status-bar-style"[^>]*content="([^"]*)"/)?.[1];
    expect(style).toBeDefined();
    expect(style).not.toBe("black-translucent");
  });

  it("index.css is still the one place the shell's height is set", () => {
    const css = readFileSync(new URL("../../index.css", import.meta.url), "utf8");
    expect(css).toMatch(/height:\s*var\(--app-h\)/);
  });
});
