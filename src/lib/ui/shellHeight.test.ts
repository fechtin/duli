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

  const css = readFileSync(new URL("../../index.css", import.meta.url), "utf8");

  it("index.css is still the one place the shell's height is set", () => {
    expect(css).toMatch(/height:\s*var\(--app-h\)/);
  });

  it("gives the document the screen's height in an installed iOS 26 app (WebKit 301108)", () => {
    // The layout viewport an iOS 26 home-screen app gets is short by the top inset and clips
    // fixed content at that edge; WebKit grants the full viewport only once the document itself
    // is at least screen-tall. That is a page-level rule — a taller fixed shell was tried twice
    // and only moved the nav down into the clip. The `min(100lvh, …)` cap keeps an app with an
    // opaque status bar (inset 0, 100lvh over-reported — WebKit 316008) from scrolling.
    const standalone = css.match(/@media\s*\(display-mode:\s*standalone\)\s*\{([\s\S]*?)\n\s*\}/)?.[1] ?? "";
    expect(standalone).toMatch(/html\s*\{[^}]*min-height:\s*min\(\s*100lvh\s*,\s*calc\(\s*100%\s*\+\s*env\(safe-area-inset-top\)\s*\)\s*\)/);
  });

  it("the document rule, not the shell, is what grows — resolveAppHeight stays the viewport", () => {
    // If the shell is ever lifted again this is where it shows: the only place the screen may be
    // consulted is nowhere. viewportLock.test.ts covers the function; this covers the source.
    const lock = readFileSync(new URL("./viewportLock.ts", import.meta.url), "utf8").replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, "");
    expect(lock).not.toMatch(/screen\.(height|availHeight)/);
  });
});
