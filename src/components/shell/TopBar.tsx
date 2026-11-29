import { Search, Sun, Moon, Sparkles, BookMarked } from "lucide-react";
import { useUIStore } from "@/lib/store/useUIStore";
import { useCountryStore } from "@/lib/store/useCountryStore";
import { goToTab, TAB_ORDER, tabPath, useCurrentTab } from "@/lib/store/tabs";
import { useT } from "@/lib/i18n";
import { cn } from "@/lib/utils/cn";
import { AppLink } from "@/components/ui/AppLink";
import { LanguageMenu } from "./LanguageMenu";
import { LoginButton } from "@/components/auth/LoginButton";

/**
 * Desktop top bar (049): brand, the four tabs, search, and the personal cluster.
 *
 * It replaced the left sidebar, whose nav items each found a home: the feed sections moved to
 * the "Hôm nay" page, Explore became the Map tab, AI and the passport stayed here. It sits on a
 * solid band rather than floating over the map, because on the Today and Trips pages there is no
 * map underneath — page content scrolls below it.
 */
export function TopBar() {
  const t = useT();
  const active = useCurrentTab();
  const country = useCountryStore((s) => s.country);
  const theme = useUIStore((s) => s.theme);
  const toggleTheme = useUIStore((s) => s.toggleTheme);
  const setSearchOpen = useUIStore((s) => s.setSearchOpen);
  const setAiOpen = useUIStore((s) => s.setAiOpen);
  const setPassportOpen = useUIStore((s) => s.setPassportOpen);

  return (
    <header className="sidebar-theme absolute inset-x-0 top-0 z-30 hidden h-16 items-center gap-3 border-b border-[var(--sb-border)] bg-[var(--sb-bg)] px-4 text-[color:var(--sb-text)] md:flex lg:gap-6 lg:px-5">
      <AppLink
        to={tabPath("today", country)}
        onNavigate={() => goToTab("today")}
        className="shrink-0 whitespace-nowrap font-display text-lg font-bold text-[color:var(--sb-gold)]"
      >
        FechTin Go
      </AppLink>

      <nav aria-label={t("tab.label")} className="flex shrink-0 items-center gap-0.5 lg:gap-1">
        {TAB_ORDER.map((tab) => {
          const on = active === tab;
          return (
            <AppLink
              key={tab}
              to={tabPath(tab, country)}
              onNavigate={() => goToTab(tab)}
              className={cn(
                "flex h-10 items-center whitespace-nowrap rounded-full px-3 text-sm lg:px-4 font-semibold transition-colors",
                on
                  ? // Gold stays a small mark on the dark chrome (the wordmark, icon hovers); a
                    // solid gold pill out-shouted the green the page itself uses for actions.
                    "bg-white/[0.13] text-white"
                  : "text-[color:var(--sb-text-dim)] hover:bg-[var(--sb-hover)] hover:text-[color:var(--sb-text)]",
              )}
            >
              <span aria-current={on ? "page" : undefined}>{t(`tab.${tab}`)}</span>
            </AppLink>
          );
        })}
      </nav>

      {/* On a tablet the bar cannot hold the brand, four tabs, a search pill and five icons, so
          below lg the pill collapses to an icon button; the label returns once there is room. */}
      <button
        onClick={() => setSearchOpen(true)}
        aria-label={t("search.placeholder")}
        className="ml-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--sb-border)] bg-[var(--sb-hover)] text-left text-sm text-[color:var(--sb-text-dim)] transition-colors hover:text-[color:var(--sb-text)] lg:w-full lg:max-w-xs lg:shrink lg:justify-start lg:gap-2.5 lg:px-4"
      >
        <Search size={16} className="shrink-0" />
        <span className="hidden truncate lg:inline">{t("search.placeholder")}</span>
      </button>

      <div className="flex shrink-0 items-center gap-0.5 lg:gap-1">
        <button
          aria-label={t("nav.guide")}
          onClick={() => setAiOpen(true)}
          className="grid h-10 w-10 place-items-center rounded-full text-[color:var(--sb-text-dim)] transition-colors hover:bg-[var(--sb-hover)] hover:text-[color:var(--sb-gold)]"
        >
          <Sparkles size={18} />
        </button>
        <button
          aria-label={t("nav.passport")}
          onClick={() => setPassportOpen(true)}
          className="grid h-10 w-10 place-items-center rounded-full text-[color:var(--sb-text-dim)] transition-colors hover:bg-[var(--sb-hover)] hover:text-[color:var(--sb-text)]"
        >
          <BookMarked size={18} />
        </button>
        <LoginButton />
        <LanguageMenu />
        <button
          aria-label={t("nav.theme")}
          onClick={toggleTheme}
          className="grid h-10 w-10 place-items-center rounded-full text-[color:var(--sb-text-dim)] transition-colors hover:bg-[var(--sb-hover)] hover:text-[color:var(--sb-text)]"
        >
          {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
        </button>
      </div>
    </header>
  );
}
