import type { MouseEvent } from "react";
import { AppLink } from "@/components/ui/AppLink";
import { COUNTRIES, COUNTRY_CODES, countryLabel } from "@/lib/country";
import { switchCountry } from "@/lib/country/switch";
import { countryPath, withLocale } from "@/lib/seo/urls";
import { useCountryStore } from "@/lib/store/useCountryStore";
import { goToTab, tabPath, useActiveTab, useCurrentTab } from "@/lib/store/tabs";
import type { Tab } from "@/lib/store/useSectionStore";
import { useI18n } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/dictionaries";
import { cn } from "@/lib/utils/cn";

const TABS: Tab[] = ["today", "map", "food", "trips"];

/**
 * The end of a page (Hôm nay, Ẩm thực, Lịch trình). The atlas is an app shell with no document
 * end, so this lives inside each scrolling page rather than in the shell — the map has no bottom
 * to put it at.
 *
 * Every entry is a real `<a href>`: the language links point at this same page in that language,
 * the visible counterpart of the hreflang alternates the Worker already emits.
 *
 * Source notes are not here. They read as small print bolted onto the end of every page; the
 * weather credit now sits beside the weather (WeatherStrip), each photo carries its own author
 * and licence, and the general photo-source line lives at the bottom of "Cá nhân".
 */
export function SiteFooter() {
  const { t, locale, locales, setLocale } = useI18n();
  const country = useCountryStore((s) => s.country);
  const tab = useActiveTab();
  const current = useCurrentTab();
  const here = tabPath(tab, country);
  const name = countryLabel(country, locale);

  const link = (on: boolean) =>
    cn(
      "inline-flex min-h-8 items-center gap-1.5 text-sm transition-colors",
      on ? "font-medium text-foreground" : "text-muted hover:text-foreground",
    );
  const heading = "mb-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-faint";

  const onLocale = (l: Locale) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setLocale(l);
  };

  return (
    <footer className="mt-6 border-t border-border pt-8 md:mt-10 md:pt-10">
      <div className="flex flex-col gap-8 md:flex-row md:justify-between md:gap-12">
        <div className="flex max-w-xs flex-col gap-1.5">
          <span className="font-display text-lg font-bold text-foreground">{t("app.name")}</span>
          <span className="text-sm leading-relaxed text-muted">{t("app.tagline", { country: name })}</span>
        </div>

        <div className="grid grid-cols-2 gap-8 md:gap-16">
          <nav aria-label={t("footer.explore")} className="flex flex-col">
            <h2 className={heading}>{t("footer.explore")}</h2>
            {TABS.map((x) => (
              <AppLink key={x} to={tabPath(x, country)} onNavigate={() => goToTab(x)} className={link(x === current)}>
                {t(`tab.${x}`)}
              </AppLink>
            ))}
          </nav>

          <nav aria-label={t("footer.countries")} className="flex flex-col">
            <h2 className={heading}>{t("footer.countries")}</h2>
            {COUNTRY_CODES.map((cc) => (
              <AppLink key={cc} to={countryPath(cc)} onNavigate={() => switchCountry(cc)} className={link(cc === country)}>
                <span aria-hidden>{COUNTRIES[cc].flag}</span>
                {countryLabel(cc, locale)}
              </AppLink>
            ))}
          </nav>
        </div>
      </div>

      {/* One quiet bottom line: © on one side, the languages on the other. */}
      <div className="mt-8 flex flex-col-reverse gap-3 border-t border-border py-5 md:mt-10 md:flex-row md:items-center md:justify-between">
        <p className="text-xs text-faint">
          {t("footer.copyright", { year: new Date().getFullYear(), name: t("app.name") })}
        </p>
        <nav aria-label={t("nav.language")} className="flex flex-wrap items-center gap-x-4 gap-y-1">
          {locales.map((l) => (
            <a
              key={l.code}
              href={withLocale(l.code, here)}
              hrefLang={l.code}
              lang={l.code}
              onClick={onLocale(l.code)}
              aria-current={l.code === locale ? "true" : undefined}
              className={cn(
                "py-1.5 text-xs transition-colors",
                l.code === locale ? "font-semibold text-foreground" : "text-muted hover:text-foreground",
              )}
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
