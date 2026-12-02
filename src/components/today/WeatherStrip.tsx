import { useEffect, useState } from "react";
import { Cloud, CloudFog, CloudLightning, CloudRain, CloudSun, Sun } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { CITY_COORDS, fetchCityWeather, wmoToCondition } from "@/lib/living/weather";
import type { WeatherCondition, WeatherData } from "@/lib/living/types";
import type { CountryCode } from "@/lib/types";
import { useT } from "@/lib/i18n";
import { FeedSection } from "./primitives";

const COND_ICON: Record<WeatherCondition, LucideIcon> = {
  "sunny": Sun,
  "partly-cloudy": CloudSun,
  "cloudy": Cloud,
  "foggy": CloudFog,
  "rainy": CloudRain,
  "stormy": CloudLightning,
};

/** Cities with a place on the first screen — the ones a trip is most often planned around. */
const CITIES: Record<CountryCode, string[]> = {
  vn: ["ha-noi", "da-nang", "da-lat", "ho-chi-minh", "phu-quoc"],
  kr: ["seoul", "busan", "jeju", "gangneung", "gyeongju"],
  jp: ["tokyo", "osaka", "kyoto", "sapporo", "naha"],
};

/**
 * Live weather in five cities (Open-Meteo, cached three hours per city by `fetchCityWeather`).
 * A city whose request fails is left out rather than shown as a blank tile; if all fail, the
 * section disappears — the page never shows a number it does not have.
 */
export function WeatherStrip({ country }: { country: CountryCode }) {
  const t = useT();
  const [rows, setRows] = useState<{ key: string; data: WeatherData }[]>([]);

  useEffect(() => {
    let alive = true;
    setRows([]);
    Promise.all(CITIES[country].map(async (key) => ({ key, data: await fetchCityWeather(key) }))).then((all) => {
      if (alive) setRows(all.filter((r): r is { key: string; data: WeatherData } => r.data !== null));
    });
    return () => {
      alive = false;
    };
  }, [country]);

  if (!rows.length) return null;

  return (
    <FeedSection
      title={t("today.weather")}
      aside={
        // CC BY 4.0 asks for the credit; it belongs next to the numbers it covers, not in a footer.
        <a
          href="https://open-meteo.com/"
          target="_blank"
          rel="noopener"
          title={t("footer.weatherCredits")}
          className="shrink-0 text-xs text-faint transition-colors hover:text-muted"
        >
          Open-Meteo
        </a>
      }
    >
      {/* One compact row: it is context for the page, not its subject. Five even columns on a
          desktop (a 2-column grid left an orphan tile and out-weighed the photos), a swipe row on
          a phone and a tablet, where five columns squeeze the condition down to an ellipsis. The
          row bleeds to the page edge, so its margin tracks PageShell's gutter. */}
      <div className="no-scrollbar -mx-4 flex gap-2.5 overflow-x-auto px-4 md:-mx-6 md:px-6 lg:mx-0 lg:grid lg:grid-cols-5 lg:px-0">
        {rows.map(({ key, data }) => {
          const cond = wmoToCondition(data.weatherCode);
          const Icon = COND_ICON[cond];
          return (
            <div
              key={key}
              className="flex shrink-0 items-center gap-3 rounded-2xl border border-border bg-surface px-3.5 py-2.5 lg:min-w-0"
            >
              <Icon size={26} strokeWidth={1.8} className="shrink-0 text-primary" aria-hidden />
              <div className="flex min-w-0 flex-col">
                <span className="truncate text-[13px] text-muted">{CITY_COORDS[key]?.name}</span>
                <span className="flex items-baseline gap-1.5 whitespace-nowrap">
                  <span className="font-display text-xl font-bold text-foreground">{Math.round(data.temperatureC)}°</span>
                  <span className="truncate text-xs text-muted">{t(`weather.cond.${cond}`)}</span>
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </FeedSection>
  );
}
