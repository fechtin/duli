import { CircleUser, Map, Route, Sun, UtensilsCrossed } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useUIStore } from "@/lib/store/useUIStore";
import { useCountryStore } from "@/lib/store/useCountryStore";
import { goToTab, tabPath, useCurrentTab } from "@/lib/store/tabs";
import type { Tab } from "@/lib/store/useSectionStore";
import { useT } from "@/lib/i18n";
import { cn } from "@/lib/utils/cn";
import { AppLink } from "@/components/ui/AppLink";

const ICONS: Record<Tab, LucideIcon> = { today: Sun, map: Map, food: UtensilsCrossed, trips: Route };

/**
 * Mobile tab bar (049) — a floating glass capsule, lifted off the home indicator.
 *
 * Four tabs are real links (`AppLink`), so each is a crawlable URL and survives cmd-click; the
 * fifth, "Cá nhân", opens the personal sheet and has no URL of its own, like Settings before it.
 * The active tab wears a gold pill behind its icon rather than a dot — a dot was too small to
 * read at arm's length. It sits above the bottom sheet (z-40 over the sheet's z-30): with the
 * cuisine index open as a sheet, a bar underneath it left no way to change tab.
 */
export function BottomNav() {
  const t = useT();
  const active = useCurrentTab();
  const country = useCountryStore((s) => s.country);
  const meOpen = useUIStore((s) => s.settingsOpen);
  const setMeOpen = useUIStore((s) => s.setSettingsOpen);

  const item = (on: boolean) =>
    cn(
      "flex min-h-[56px] flex-1 flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors",
      on ? "text-[color:var(--glass-gold)]" : "text-[color:var(--glass-text-dim)] active:text-[color:var(--glass-text)]",
    );
  const pill = (on: boolean) =>
    cn(
      "grid h-[30px] w-[52px] place-items-center rounded-full transition-colors",
      on && "bg-[var(--glass-gold-soft)]",
    );

  return (
    <nav
      aria-label={t("tab.label")}
      className="pointer-events-none absolute inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 md:hidden"
    >
      <div className="pointer-events-auto flex items-stretch rounded-[24px] border border-[var(--glass-border)] bg-[var(--glass-bg-strong)] px-1 shadow-[var(--glass-shadow)] backdrop-blur-xl">
        {(["today", "map", "food", "trips"] as Tab[]).map((tab) => {
          const Icon = ICONS[tab];
          const on = active === tab && !meOpen;
          return (
            <AppLink key={tab} to={tabPath(tab, country)} onNavigate={() => goToTab(tab)} className={item(on)}>
              <span className={pill(on)} aria-hidden>
                <Icon size={20} strokeWidth={on ? 2.2 : 1.9} />
              </span>
              <span aria-current={on ? "page" : undefined}>{t(`tab.${tab}`)}</span>
            </AppLink>
          );
        })}
        <button onClick={() => setMeOpen(true)} className={item(meOpen)}>
          <span className={pill(meOpen)} aria-hidden>
            <CircleUser size={20} strokeWidth={meOpen ? 2.2 : 1.9} />
          </span>
          {t("tab.me")}
        </button>
      </div>
    </nav>
  );
}
