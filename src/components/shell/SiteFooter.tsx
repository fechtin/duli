import type { MouseEvent } from "react";
import { AppLink } from "@/components/ui/AppLink";
import { COUNTRIES, COUNTRY_CODES, countryLabel } from "@/lib/country";
import { switchCountry } from "@/lib/country/switch";
import { countryPath, withLocale } from "@/lib/seo/urls";
import { useCountryStore } from "@/lib/store/useCountryStore";
import { goToTab, tabPath, useActiveTab } from "@/lib/store/tabs";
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
 * the visible counterpart of the hreflang alternates the Worker already emits. The per-photo
 * author and licence stay on the photo (Lightbox); this line only names where they come from.
 */
export function SiteFooter() {
  const { t, locale, locales, setLocale } = useI18n();
  const country = useCountryStore((s) => s.country);
  const tab = useActiveTab();
  const here = tabPath(tab, country);
  const name = countryLabel(country, locale);

  const link = (on: boolean) =>
    cn("inline-flex min-h-9 items-center gap-1.5 text-sm transition-colors", on ? "font-semibold text-foreground" : "text-muted hover:text-foreground");

  const onLocale = (l: Locale) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setLocale(l);
  };

  return (
    <footer className="mt-4 flex flex-col gap-6 border-t border-border pt-7 md:mt-8">
      <div className="flex flex-col gap-1">
        <span className="font-display text-lg font-bold text-foreground">{t("app.name")}</span>
        <span className="text-sm text-muted">{t("app.tagline", { country: name })}</span>
      </div>

      <div className="grid grid-cols-2 gap-6 md:grid-cols-3">
        <nav aria-label={t("footer.explore")} className="flex flex-col gap-1">
          <h2 className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted">{t("footer.explore")}</h2>
          {TABS.map((x) => (
            <AppLink key={x} to={tabPath(x, country)} onNavigate={() => goToTab(x)} className={link(x === tab)}>
              {t(`tab.${x}`)}
            </AppLink>
          ))}
        </nav>

        <nav aria-label={t("footer.countries")} className="flex flex-col gap-1">
          <h2 className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted">{t("footer.countries")}</h2>
          {COUNTRY_CODES.map((cc) => (
            <AppLink key={cc} to={countryPath(cc)} onNavigate={() => switchCountry(cc)} className={link(cc === country)}>
              <span aria-hidden>{COUNTRIES[cc].flag}</span>
              {countryLabel(cc, locale)}
            </AppLink>
          ))}
        </nav>

        <nav aria-label={t("nav.language")} className="col-span-2 flex flex-col gap-1 md:col-span-1">
          <h2 className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted">{t("nav.language")}</h2>
          <div className="flex flex-wrap gap-x-4 md:flex-col md:gap-x-0">
            {locales.map((l) => (
              <a
                key={l.code}
                href={withLocale(l.code, here)}
                hrefLang={l.code}
                lang={l.code}
                onClick={onLocale(l.code)}
                aria-current={l.code === locale ? "true" : undefined}
                className={link(l.code === locale)}
              >
                {l.label}
              </a>
            ))}
          </div>
        </nav>
      </div>

      <div className="flex flex-col gap-1.5 border-t border-border pt-5 text-xs leading-relaxed text-muted">
        <p>{t("footer.photoCredits")}</p>
        <p>{t("footer.weatherCredits")}</p>
        <p>{t("footer.copyright", { year: new Date().getFullYear(), name: t("app.name") })}</p>
      </div>
    </footer>
  );
}
