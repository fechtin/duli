import { useMemo } from "react";
import { IllustratedImage } from "@/components/ui/IllustratedImage";
import { AppLink } from "@/components/ui/AppLink";
import { inSeason, livingTarget } from "@/lib/living/livingCards";
import { useContentStore } from "@/lib/store/useContentStore";
import { goToTab, tabPath } from "@/lib/store/tabs";
import type { CountryCode } from "@/lib/types";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils/cn";
import { FeedSection, Rail, gridTail } from "./primitives";

/** "Đang vào mùa" — this month's seasonal and flower calendars, each card opening its place. */
export function SeasonSection({ country, skip }: { country: CountryCode; skip?: string }) {
  const { t, locale } = useI18n();
  // Korean names come from the content store once it lands, so re-derive when it does.
  const destinations = useContentStore((s) => s.destinations);
  const items = useMemo(
    () =>
      inSeason(7, t, locale, country)
        // The hero already shows this place full-width; the same photo twice in one screen reads
        // as a mistake.
        .filter((h) => h.id !== skip)
        .slice(0, 6)
        .map((h) => ({ ...h, target: livingTarget(h.id, country) }))
        .filter((h) => h.target),
    [t, locale, country, destinations, skip],
  );
  if (!items.length) return null;

  return (
    <FeedSection
      title={t("today.inSeason")}
      aside={
        <AppLink
          to={tabPath("map", country)}
          onNavigate={() => goToTab("map")}
          className="shrink-0 text-sm font-semibold text-primary"
        >
          {t("today.seeOnMap")}
        </AppLink>
      }
    >
      <Rail>
        {items.map((h, i) => (
          <AppLink
            key={h.id}
            to={h.target!.path}
            onNavigate={h.target!.go}
            className={cn(
              "group flex w-[220px] shrink-0 flex-col overflow-hidden rounded-[18px] border border-border bg-surface md:w-auto",
              gridTail(i, items.length),
            )}
          >
            <div className="h-[132px] overflow-hidden">
              <IllustratedImage
                seed={h.seed}
                alt={h.name}
                rounded={false}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </div>
            <div className="flex flex-col gap-1 p-3">
              <span className="text-[15px] font-semibold text-foreground">{h.name}</span>
              <span className="line-clamp-2 text-[13px] leading-snug text-muted">{h.state}</span>
            </div>
          </AppLink>
        ))}
      </Rail>
    </FeedSection>
  );
}
