import { Search, Sparkles } from "lucide-react";
import { useUIStore } from "@/lib/store/useUIStore";
import { useT } from "@/lib/i18n";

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

  return (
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
  );
}
