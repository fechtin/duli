import { AppLink } from "@/components/ui/AppLink";
import { livingOf } from "@/lib/living/atlases";
import type { LivingFestival } from "@/lib/living/livingAtlas";
import { upcomingFestivals, type FestivalWhen } from "@/lib/living/todayFeed";
import type { CountryCode } from "@/lib/types";
import { useI18n } from "@/lib/i18n";
import { FeedSection } from "./primitives";

type Festival = LivingFestival;

type TFn = (k: string, p?: Record<string, string | number>) => string;

/**
 * The date tile, in two deliberately different looks.
 *
 * A dated run (ongoing or counting down) is green: it is a promise backed by a source. A
 * festival only known by its months is a neutral calendar leaf — "THÁNG / 10–11" — because it
 * is a season, not a date, and should not look as certain as "12 ngày". Months are numbers in
 * every locale: month NAMES ("Tháng 10", "October") do not fit a 56px tile, and a range of them
 * wrapped into three ragged lines.
 */
function Badge({ when, t }: { when: FestivalWhen; t: TFn }) {
  if (when.kind === "months") {
    const ms = when.months;
    const range = ms.length > 1 ? `${ms[0]}–${ms[ms.length - 1]}` : String(ms[0]);
    return (
      <div className="flex h-14 w-14 shrink-0 flex-col overflow-hidden rounded-2xl border border-border bg-surface-2 text-center">
        <span className="bg-border/70 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-muted">
          {t("today.monthLabel")}
        </span>
        <span className="grid flex-1 place-items-center font-display text-[15px] font-bold tabular-nums text-foreground">
          {range}
        </span>
      </div>
    );
  }
  const ongoing = when.kind === "ongoing";
  return (
    <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-2xl bg-primary-soft text-primary">
      {ongoing ? (
        <span className="relative flex h-3 w-3" aria-hidden>
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:hidden" />
          <span className="relative inline-flex h-3 w-3 rounded-full bg-primary" />
        </span>
      ) : (
        <span className="font-display text-xl font-bold leading-none tabular-nums">{when.inDays}</span>
      )}
      <span className="mt-1 text-[10.5px] font-semibold leading-none">
        {ongoing ? t("today.now") : t(when.inDays === 1 ? "today.day" : "today.days")}
      </span>
    </div>
  );
}

/** One line under the name saying when, in words — the badge alone is too terse to read aloud. */
function whenText(when: FestivalWhen, t: TFn): string {
  if (when.kind === "ongoing") {
    return when.endsInDays === 0 ? t("today.lastDay") : t("today.ongoing", { count: when.endsInDays });
  }
  if (when.kind === "upcoming") return when.inDays === 1 ? t("today.tomorrow") : t("today.inDays", { count: when.inDays });
  return "";
}

/** "Lễ hội sắp tới" — ongoing first, then the soonest dated, then the ones only known by month. */
export function FestivalList({ country, today }: { country: CountryCode; today: string }) {
  const { t, locale } = useI18n();
  const living = livingOf(country);
  const items = upcomingFestivals(living.festivals, today, 4);
  if (!items.length) return null;

  const name = (f: Festival) => living.festivalName(f, locale);
  const description = (f: Festival) => living.festivalDescription(f, locale);

  return (
    <FeedSection title={t("today.festivals")}>
      <ul className="flex flex-col gap-2.5">
        {items.map(({ festival: f, when }) => {
          const target = living.target(f.destinationIds[0] ?? "");
          const inner = (
            <>
              <Badge when={when} t={t} />
              <div className="flex min-w-0 flex-col gap-0.5">
                <span className="text-[15px] font-semibold text-foreground">{name(f)}</span>
                {whenText(when, t) && <span className="text-[12.5px] font-medium text-primary">{whenText(when, t)}</span>}
                <span className="line-clamp-2 text-[13px] leading-snug text-muted">{description(f)}</span>
              </div>
            </>
          );
          const box = "flex items-center gap-3.5 rounded-2xl border border-border bg-surface p-3.5";
          return (
            <li key={f.id}>
              {target ? (
                <AppLink to={target.path} onNavigate={target.go} className={box}>
                  {inner}
                </AppLink>
              ) : (
                <div className={box}>{inner}</div>
              )}
            </li>
          );
        })}
      </ul>
    </FeedSection>
  );
}
