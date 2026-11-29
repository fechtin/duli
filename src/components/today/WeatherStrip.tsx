import { useEffect, useState } from "react";
import { CITY_COORDS, fetchCityWeather, wmoToCondition } from "@/lib/living/weather";
import type { WeatherData } from "@/lib/living/types";
import type { CountryCode } from "@/lib/types";
import { useT } from "@/lib/i18n";
import { FeedSection } from "./primitives";

/** Cities with a place on the first screen — the ones a trip is most often planned around. */
const CITIES: Record<CountryCode, string[]> = {
  vn: ["ha-noi", "da-nang", "da-lat", "ho-chi-minh", "phu-quoc"],
  kr: ["seoul", "busan", "jeju", "gangneung", "gyeongju"],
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
    <FeedSection title={t("today.weather")}>
      <div className="no-scrollbar -mx-4 flex gap-2.5 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-2 md:px-0">
        {rows.map(({ key, data }) => (
          <div
            key={key}
            className="flex w-[112px] shrink-0 flex-col gap-0.5 rounded-2xl border border-border bg-surface p-3 md:w-auto"
          >
            <span className="text-[13px] text-muted">{CITY_COORDS[key]?.name}</span>
            <span className="font-display text-2xl font-bold text-foreground">{Math.round(data.temperatureC)}°</span>
            <span className="text-xs text-muted">{t(`weather.cond.${wmoToCondition(data.weatherCode)}`)}</span>
          </div>
        ))}
      </div>
    </FeedSection>
  );
}
