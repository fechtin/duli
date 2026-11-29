import { Search, Sparkles } from "lucide-react";
import { useUIStore } from "@/lib/store/useUIStore";
import { useT } from "@/lib/i18n";
import { useActiveTab } from "@/lib/store/tabs";
import { useFoodStore } from "@/lib/store/useFoodStore";

/**
 * Mobile header (049): search pill + AI guide, floating over whatever tab is showing.
 *
 * Search used to be a bottom-nav tab; the tab bar now holds the five sections, so search moves
 * up here where the thumb reaches it less often but the eye finds it first. The account avatar
 * moved into "Cá nhân".
 */
export function MobileTopBar() {
  const t = useT();
  const setSearchOpen = useUIStore((s) => s.setSearchOpen);
  const setAiOpen = useUIStore((s) => s.setAiOpen);
  // On the scrolling pages the status bar is drawn over the page (always, in an installed iOS
  // app), so text scrolled up under it collided with the clock. Over the map that is fine — the
  // map is a picture — but a page needs the band painted. The band reaches down behind the
  // search pill and fades out below it: without it, headings scrolled half under the pill and
  // were cut mid-letter between the pill and the AI button.
  const page = useActiveTab();
  const dishOpen = useFoodStore((s) => Boolean(s.openDishId));
  const paintStatusBar = page === "today" || page === "trips" || (page === "food" && !dishOpen);

  return (
    <>
      {paintStatusBar && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[calc(env(safe-area-inset-top)+5.25rem)] bg-gradient-to-b from-background from-75% to-transparent md:hidden"
        />
      )}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center gap-2 p-3 pt-safe md:hidden">
        <button
          onClick={() => setSearchOpen(true)}
          className="pointer-events-auto flex h-12 min-w-0 flex-1 items-center gap-2.5 rounded-full border border-border bg-surface/90 px-4 text-left text-sm text-muted shadow-[var(--shadow-e2)] backdrop-blur-xl"
        >
          <Search size={17} className="shrink-0" />
          <span className="truncate">{t("search.placeholder")}</span>
        </button>
        <button
          aria-label={t("nav.guide")}
          onClick={() => setAiOpen(true)}
          className="pointer-events-auto grid h-12 w-12 shrink-0 place-items-center rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg-strong)] text-[color:var(--glass-gold)] shadow-[var(--shadow-e2)] backdrop-blur-xl"
        >
          <Sparkles size={19} />
        </button>
      </div>
    </>
  );
}
