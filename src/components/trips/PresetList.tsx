import { useMemo, useState } from "react";
import { ChevronRight, Route } from "lucide-react";
import type { TripPreset } from "@/data/trip-presets";
import type { TripStyle } from "@/lib/itinerary/types";
import type { CountryCode } from "@/lib/types";
import { AppLink } from "@/components/ui/AppLink";
import { useT } from "@/lib/i18n";
import { cn } from "@/lib/utils/cn";
import { openPreset, presetParams, tripHref } from "./tripLinks";

const GROUPS_SHOWN = 3;

/**
 * Every ready-made itinerary, grouped under the province it starts from, with a style filter.
 *
 * A filter that would return a single row is not offered: "Ẩm thực" alone would show only Chợ
 * Lớn, which reads as a broken filter rather than a short list.
 */
export function PresetList({ presets, country }: { presets: TripPreset[]; country: CountryCode }) {
  const t = useT();
  const [style, setStyle] = useState<TripStyle | "all">("all");
  const [expanded, setExpanded] = useState(false);

  const styles = useMemo(() => {
    const count = new Map<TripStyle, number>();
    for (const p of presets) count.set(p.style, (count.get(p.style) ?? 0) + 1);
    return [...count].filter(([, n]) => n >= 2).map(([s]) => s);
  }, [presets]);

  const groups = useMemo(() => {
    const by = new Map<string, TripPreset[]>();
    for (const p of presets) {
      if (style !== "all" && p.style !== style) continue;
      by.set(p.provinceSlug, [...(by.get(p.provinceSlug) ?? []), p]);
    }
    return [...by];
  }, [presets, style]);

  const shown = expanded ? groups : groups.slice(0, GROUPS_SHOWN);
  const hidden = groups.slice(GROUPS_SHOWN);
  const hiddenCount = hidden.reduce((n, [, ps]) => n + ps.length, 0);

  const chip = (on: boolean) =>
    cn(
      "h-10 shrink-0 rounded-full border px-4 text-[13px] font-semibold transition-colors",
      on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-surface text-foreground hover:bg-surface-2",
    );

  return (
    <div className="flex flex-col gap-4">
      {styles.length > 1 && (
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:px-0">
          <button className={chip(style === "all")} onClick={() => setStyle("all")} aria-pressed={style === "all"}>
            {t("trips.all")}
          </button>
          {styles.map((s) => (
            <button key={s} className={chip(style === s)} onClick={() => setStyle(s)} aria-pressed={style === s}>
              {t(`trip.style.${s}`)}
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {shown.map(([slug, ps]) => (
          <div key={slug} className="flex flex-col gap-2">
            <div className="flex items-baseline justify-between">
              <h3 className="text-[15px] font-semibold text-foreground">{t(`province.${slug}`)}</h3>
              <span className="text-[13px] text-muted">{t("trips.count", { count: ps.length })}</span>
            </div>
            <ul className="overflow-hidden rounded-2xl border border-border bg-surface">
              {ps.map((p, i) => (
                <li key={p.id} className={cn(i > 0 && "border-t border-border")}>
                  <AppLink
                    to={tripHref(country, presetParams(p))}
                    onNavigate={() => openPreset(p)}
                    className="flex min-h-14 items-center gap-3 px-3.5 py-2 hover:bg-surface-2"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
                      <Route size={18} />
                    </span>
                    {/* The label already carries the length ("… · 5 ngày") in every locale. */}
                    <span className="flex-1 text-[15px] text-foreground">{t(p.labelKey)}</span>
                    <ChevronRight size={16} className="shrink-0 text-faint" />
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {!expanded && hidden.length > 0 && (
        <button
          onClick={() => setExpanded(true)}
          className="min-h-12 rounded-2xl border border-border-strong bg-surface text-[15px] font-semibold text-primary"
        >
          {t("trips.more", { provinces: hidden.length, count: hiddenCount })}
        </button>
      )}
    </div>
  );
}
