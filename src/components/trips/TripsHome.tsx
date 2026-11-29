import { useMemo, useState } from "react";
import { History, Route } from "lucide-react";
import { tripPresets } from "@/data/trip-presets";
import { IllustratedImage } from "@/components/ui/IllustratedImage";
import { AppLink } from "@/components/ui/AppLink";
import { SiteFooter } from "@/components/shell/SiteFooter";
import { decodeTripId } from "@/lib/api/trip";
import { getProvinces } from "@/lib/api/content";
import { inSeason, livingTarget } from "@/lib/living/livingCards";
import { recentTrips } from "@/lib/trip/recentTrips";
import { useCountryStore } from "@/lib/store/useCountryStore";
import { useTripStore } from "@/lib/store/useTripStore";
import { useI18n } from "@/lib/i18n";
import { PresetList } from "./PresetList";
import { openPreset, presetParams, tripHref } from "./tripLinks";

const PICKER_SHOWN = 6;

/**
 * The itineraries tab (049). Before it, the planner could only be reached from inside a province
 * panel and nothing was saved, so a reader arriving here for the first time would have met an
 * empty page. It opens instead on things to do: pick a province and plan, take an itinerary that
 * fits the season, or browse every ready-made one — and, from the second visit, "Gần đây".
 */
export function TripsHome() {
  const { t, locale } = useI18n();
  const country = useCountryStore((s) => s.country);
  const openForm = useTripStore((s) => s.openForm);
  const [allProvinces, setAllProvinces] = useState(false);

  const presets = useMemo(() => tripPresets.filter((p) => p.country === country), [country]);

  // Provinces with presets first (the ones the engine is calibrated on), in preset order; the
  // rest of the atlas behind "Tỉnh khác…", alphabetical in the reader's language.
  const picker = useMemo(() => {
    const withPresets = [...new Set(presets.map((p) => p.provinceSlug))];
    const rest = getProvinces(country)
      .map((p) => p.slug)
      .filter((s) => !withPresets.includes(s))
      .sort((a, b) => t(`province.${a}`).localeCompare(t(`province.${b}`), locale));
    return [...withPresets, ...rest];
  }, [presets, country, t, locale]);
  const shownProvinces = allProvinces ? picker : picker.slice(0, PICKER_SHOWN);

  // "Hợp mùa này": a preset whose province is where something is in season this month.
  const seasonal = useMemo(() => {
    const out: { preset: (typeof presets)[number]; seed: string; why: string; place: string }[] = [];
    for (const h of inSeason(8, t, locale, country)) {
      const province = livingTarget(h.id, country)?.path.split("/")[2];
      const preset = presets.find((p) => p.provinceSlug === province && !out.some((o) => o.preset.id === p.id));
      if (preset) out.push({ preset, seed: h.seed, why: h.state, place: h.name });
    }
    return out.slice(0, 4);
  }, [presets, t, locale, country]);

  const recent = useMemo(
    () => recentTrips().map((id) => ({ id, params: decodeTripId(id) })).filter((r) => r.params),
    [],
  );

  const subtitle = presets.length
    ? t("trips.subtitle", { count: presets.length, provinces: new Set(presets.map((p) => p.provinceSlug)).size })
    : t("trips.subtitleNoPresets");

  return (
    <div className="absolute inset-0 overflow-y-auto overscroll-contain bg-background">
      <div className="mx-auto flex max-w-5xl flex-col gap-7 px-4 pb-32 pt-[calc(env(safe-area-inset-top)+5rem)] md:px-6 md:pb-16 md:pt-8">
        <header className="flex flex-col gap-1">
          <h1 className="font-display text-[26px] font-bold text-foreground md:text-4xl">{t("trips.title")}</h1>
          <p className="text-sm text-muted md:text-base">{subtitle}</p>
        </header>

        {recent.length > 0 && (
          <section className="flex flex-col gap-3">
            <h2 className="font-display text-[17px] font-semibold text-foreground">{t("trips.recent")}</h2>
            <ul className="flex flex-col gap-2">
              {recent.map(({ id, params }) => (
                <li key={id}>
                  <AppLink
                    to={tripHref(country, params!)}
                    onNavigate={() => useTripStore.getState().openTrip(id)}
                    className="flex min-h-14 items-center gap-3 rounded-2xl border border-border bg-surface px-3.5 py-2"
                  >
                    <History size={18} className="shrink-0 text-primary" />
                    <span className="text-[15px] text-foreground">
                      {t(`province.${params!.originProvince}`)} · {t("trip.form.dayCount", { count: params!.days })} ·{" "}
                      {t(`trip.style.${params!.style}`)}
                    </span>
                  </AppLink>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="sidebar-theme flex flex-col gap-4 rounded-[22px] bg-[var(--sb-bg)] p-5 text-[color:var(--sb-text)] md:p-7">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[color:var(--sb-gold)]">
              {t("trips.create")}
            </span>
            <h2 className="font-display text-xl font-bold">{t("trips.where")}</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {shownProvinces.map((slug) => (
              <button
                key={slug}
                onClick={() => openForm(slug)}
                className="min-h-11 rounded-full border border-[var(--sb-border-strong)] bg-[var(--sb-hover)] px-4 text-sm font-medium transition-colors hover:border-white/40"
              >
                {t(`province.${slug}`)}
              </button>
            ))}
            {!allProvinces && picker.length > PICKER_SHOWN && (
              <button
                onClick={() => setAllProvinces(true)}
                className="min-h-11 rounded-full bg-white px-4 text-sm font-semibold text-[#13262a] transition-colors hover:bg-white/90"
              >
                {t("trips.otherProvince")}
              </button>
            )}
          </div>
          <span className="text-[13px] text-[color:var(--sb-text-dim)]">{t("trips.next")}</span>
        </section>

        {seasonal.length > 0 && (
          <section className="flex flex-col gap-3">
            <div className="flex flex-col gap-0.5">
              <h2 className="font-display text-[17px] font-semibold text-foreground md:text-xl">{t("trips.inSeason")}</h2>
              <span className="text-[13px] text-muted">{t("trips.inSeasonSub")}</span>
            </div>
            <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-[repeat(auto-fill,minmax(240px,1fr))] md:px-0">
              {seasonal.map(({ preset, seed, why, place }) => (
                <AppLink
                  key={preset.id}
                  to={tripHref(country, presetParams(preset))}
                  onNavigate={() => openPreset(preset)}
                  className="flex w-[260px] shrink-0 flex-col overflow-hidden rounded-[18px] border border-border bg-surface md:w-auto"
                >
                  <div className="h-[140px] overflow-hidden">
                    <IllustratedImage seed={seed} alt={place} rounded={false} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex flex-col gap-1 p-3.5">
                    <span className="flex items-center gap-1.5 text-[15px] font-semibold text-foreground">
                      <Route size={15} className="shrink-0 text-primary" />
                      {t(preset.labelKey)}
                    </span>
                    <span className="text-[13px] text-muted">
                      {place} · {why}
                    </span>
                  </div>
                </AppLink>
              ))}
            </div>
          </section>
        )}

        {presets.length > 0 && (
          <section className="flex flex-col gap-3">
            <h2 className="font-display text-[17px] font-semibold text-foreground md:text-xl">{t("trips.presets")}</h2>
            <PresetList presets={presets} country={country} />
          </section>
        )}
        <SiteFooter />
      </div>
    </div>
  );
}
