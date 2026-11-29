import { useMemo } from "react";
import { Map as MapIcon, Sparkles } from "lucide-react";
import { AppLink } from "@/components/ui/AppLink";
import { SiteFooter } from "@/components/shell/SiteFooter";
import { generateBrief } from "@/lib/living/briefGenerator";
import { atlasDate } from "@/lib/living/todayFeed";
import { inSeason } from "@/lib/living/livingCards";
import { COUNTRIES, COUNTRY_CODES, countryLabel } from "@/lib/country";
import { switchCountry } from "@/lib/country/switch";
import { countryPath } from "@/lib/seo/urls";
import { useCountryStore } from "@/lib/store/useCountryStore";
import { useContentStore } from "@/lib/store/useContentStore";
import { goToTab, tabPath } from "@/lib/store/tabs";
import { useUIStore } from "@/lib/store/useUIStore";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils/cn";
import { WeatherStrip } from "./WeatherStrip";
import { SeasonSection } from "./SeasonSection";
import { FestivalList } from "./FestivalList";
import { PickCard } from "./PickCard";

const TIME_ZONE = { vn: "Asia/Ho_Chi_Minh", kr: "Asia/Seoul" } as const;

/**
 * "Hôm nay" (049) — the home page. The map used to be the first screen, and a map is the same
 * picture on every visit; this page is what changes: the weather now, what is in season this
 * month, the festivals coming up, and one place a day.
 *
 * It is a page, not a map layer: it owns the `<h1>` (CrawlNav steps aside) and every card is an
 * `AppLink`, so the URL graph a crawler sees here is the same one a reader taps through.
 */
export function TodayPage() {
  const { t, locale } = useI18n();
  const country = useCountryStore((s) => s.country);
  const destinations = useContentStore((s) => s.destinations);
  const setAiOpen = useUIStore((s) => s.setAiOpen);
  const today = atlasDate(country);
  const brief = useMemo(() => generateBrief(t, locale, country), [t, locale, country, destinations]);
  const seasonCount = useMemo(() => inSeason(6, t, locale, country).length, [t, locale, country]);
  const name = countryLabel(country, locale);
  const dateLine = new Intl.DateTimeFormat(locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: TIME_ZONE[country],
  }).format(new Date());

  return (
    <div className="absolute inset-0 overflow-y-auto overscroll-contain bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-7 px-4 pb-32 pt-[calc(env(safe-area-inset-top)+5rem)] md:gap-9 md:px-6 md:pb-16 md:pt-8">
        <header className="flex flex-wrap items-end justify-between gap-3">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium uppercase tracking-wider text-muted">{dateLine}</span>
            <h1 className="font-display text-[26px] font-bold leading-tight text-foreground md:text-4xl">
              {t("today.title", { country: name })}
            </h1>
          </div>
          <div className="flex rounded-full border border-border bg-surface p-1">
            {COUNTRY_CODES.map((cc) => (
              <AppLink
                key={cc}
                to={countryPath(cc)}
                onNavigate={() => switchCountry(cc)}
                className={cn(
                  "flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-semibold transition-colors",
                  cc === country ? "bg-primary text-primary-foreground" : "text-muted hover:text-foreground",
                )}
              >
                <span aria-hidden>{COUNTRIES[cc].flag}</span>
                {countryLabel(cc, locale)}
              </AppLink>
            ))}
          </div>
        </header>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-7 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:gap-6">
          <section className="sidebar-theme flex flex-col justify-center gap-3 rounded-[22px] border border-[var(--sb-border-strong)] bg-[var(--sb-bg)] p-5 text-[color:var(--sb-text)] md:p-7">
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[color:var(--sb-gold)]">
              {brief.greeting}
            </span>
            <p className="font-display text-[19px] font-semibold leading-snug md:text-2xl">{brief.aiRecommendation}</p>
            <button
              onClick={() => setAiOpen(true)}
              className="inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-[color:var(--sb-gold)]"
            >
              <Sparkles size={16} /> {t("today.askAi")}
            </button>
          </section>
          <WeatherStrip country={country} />
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-7 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:gap-6">
          <div className="flex min-w-0 flex-col gap-7 md:gap-9">
            <SeasonSection country={country} />
            <PickCard country={country} today={today} />
          </div>
          <div className="flex min-w-0 flex-col gap-7">
            <FestivalList country={country} today={today} />
            <AppLink
              to={tabPath("map", country)}
              onNavigate={() => goToTab("map")}
              className="flex items-center gap-3.5 rounded-[18px] border border-border bg-surface p-3.5"
            >
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[var(--map-sea)]">
                <MapIcon size={26} className="text-[#0f2225]" />
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="text-[15px] font-semibold text-foreground">{t("today.openMap", { country: name })}</span>
                {seasonCount > 0 && (
                  <span className="text-[13px] text-muted">{t("today.openMapSub", { count: seasonCount })}</span>
                )}
              </span>
            </AppLink>
          </div>
        </div>
        <SiteFooter />
      </div>
    </div>
  );
}
