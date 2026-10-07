/**
 * The app shell is `position: fixed` and sized from `--app-h`, which this module measures.
 *
 * TWO separate things once produced the blank strip below the bottom nav on an iPhone, and
 * confusing them cost five rounds of fixes. Keep them apart:
 *
 * 1. A CASCADE BUG, now fixed. `<body class="h-full">` in index.html beat
 *    `body { height: var(--app-h) }` on specificity, so every number this module computed went
 *    into a custom property that no element read. src/lib/ui/shellHeight.test.ts guards it.
 *
 * 2. A WEBKIT BUG, which is NOT ours. WebKit 301108, "REGRESSION (iOS 26): <meta name=viewport>
 *    does not work correctly for viewport-fit=cover". In an iOS standalone PWA that asks for
 *    `viewport-fit=cover`, the layout viewport is sized as (screen − top safe-area inset) while
 *    being rendered from the physical top of the screen, so the shortfall — exactly the top inset,
 *    62pt on an iPhone 16 Pro — is left as a dead band at the BOTTOM that the page cannot paint
 *    into. `innerHeight`, `visualViewport.height`, `100vh`, `100dvh` and `100%` all agree on the
 *    short number, and they are all telling the truth: the web view really is that tall.
 *
 * A previous revision tried to out-smart (2) by treating `screen.height` as the real window and
 * lifting the shell to it. That is wrong and was measured to be wrong: the shell grew by 62pt, the
 * bottom nav moved 62pt down, its lower half was clipped away by the edge of the web view, and the
 * dead band stayed exactly where it was. Nothing a page does can paint outside its web view.
 * Do not reintroduce a lift here. The dead band is addressed in index.html, by not asking for the
 * full-bleed mode that triggers it.
 *
 * So: the measurement is simply the viewport, and the only subtlety left is the soft keyboard.
 * `visualViewport.height` shrinks while the keyboard is up and `innerHeight` does not, so the
 * larger of the two is taken — an open keyboard must not resize the shell.
 */

/** Everything the shell's height is decided from, so the decision itself can be tested. */
export interface ViewportReading {
  innerHeight: number;
  /** `visualViewport.height`, absent on browsers that don't have the API. */
  visualHeight?: number;
}

/** Chooses the shell height. See the file header for why the screen is deliberately not consulted. */
export function resolveAppHeight(r: ViewportReading): number {
  return Math.max(r.innerHeight || 0, r.visualHeight ?? 0);
}

function read(): ViewportReading {
  return {
    innerHeight: window.innerHeight,
    visualHeight: window.visualViewport?.height,
  };
}

export function lockViewportHeight(): void {
  const root = document.documentElement;
  let raf = 0;
  const timers: number[] = [];

  const apply = () => {
    raf = 0;
    const height = resolveAppHeight(read());
    if (height > 0) root.style.setProperty("--app-h", `${Math.round(height)}px`);
    // iOS scrolls the document to reveal a focused input even under `overflow: hidden`, and never
    // scrolls back, so the fixed shell is left riding above the window bottom.
    if (window.scrollY !== 0) window.scrollTo(0, 0);
  };

  /**
   * iOS reports the settled size only once a launch / keyboard / status-bar transition has
   * finished, and it does not reliably fire an event when it does. A single pass per trigger is
   * how the shell got stuck at a launch-time value for a whole session — nothing ever re-measured
   * until the next event, and a cold launch may see none. The burst keeps re-checking until
   * things stop moving; every pass is one property write, and coalescing on rAF keeps the common
   * case to a single frame.
   */
  const SETTLE_MS = [60, 150, 300, 600, 1200];

  const schedule = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(apply);
    while (timers.length) window.clearTimeout(timers.pop()!);
    for (const ms of SETTLE_MS) timers.push(window.setTimeout(apply, ms));
  };

  schedule();
  window.addEventListener("resize", schedule);
  window.addEventListener("orientationchange", schedule);
  window.addEventListener("pageshow", schedule);
  window.addEventListener("focusout", schedule);
  window.visualViewport?.addEventListener("resize", schedule);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) schedule();
  });
}
