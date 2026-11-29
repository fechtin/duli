import festivalCalendar from "@/data/living/festival-calendar.json";
import { krFestivals, type KrFestivalEntry } from "@/data/kr/living";
import { krFestivalDescription, krFestivalName } from "@/data/kr/living-i18n";
import { AppLink } from "@/components/ui/AppLink";
import { livingTarget } from "@/lib/living/livingCards";
import { localizeFestivalDescription, localizeFestivalName } from "@/lib/living/livingI18n";
import { upcomingFestivals, type FestivalWhen } from "@/lib/living/todayFeed";
import type { CountryCode } from "@/lib/types";
import { useI18n, type Locale } from "@/lib/i18n";
import { FeedSection } from "./primitives";

type Festival = KrFestivalEntry;

/** A month in the reader's own short form: "thg 11", "Nov", "11月", "11월". */
function monthLabel(m: number, locale: Locale): string {
  return new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" }).format(new Date(Date.UTC(2026, m - 1, 1)));
}

/** The date badge: a countdown when the run is dated, the months when it is not. */
function Badge({ when, locale, t }: { when: FestivalWhen; locale: Locale; t: (k: string, p?: Record<string, string | number>) => string }) {
  let big: string;
  let small: string;
  if (when.kind === "ongoing") {
    big = "●";
    small = t("today.now");
  } else if (when.kind === "upcoming") {
    big = String(when.inDays);
    small = t(when.inDays === 1 ? "today.day" : "today.days");
  } else {
    const ms = when.months;
    big = monthLabel(ms[0], locale);
    small = ms.length > 1 ? `– ${monthLabel(ms[ms.length - 1], locale)}` : "";
  }
  return (
    <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-primary-soft text-primary">
      <div className="flex flex-col items-center leading-none">
        <span className="font-display text-[15px] font-bold">{big}</span>
        <span className="mt-1 text-[10.5px] font-semibold">{small}</span>
      </div>
    </div>
  );
}

/** One line under the name saying when, in words — the badge alone is too terse to read aloud. */
function whenText(when: FestivalWhen, t: (k: string, p?: Record<string, string | number>) => string): string {
  if (when.kind === "ongoing") {
    return when.endsInDays === 0 ? t("today.lastDay") : t("today.ongoing", { count: when.endsInDays });
  }
  if (when.kind === "upcoming") return when.inDays === 1 ? t("today.tomorrow") : t("today.inDays", { count: when.inDays });
  return "";
}

/** "Lễ hội sắp tới" — ongoing first, then the soonest dated, then the ones only known by month. */
export function FestivalList({ country, today }: { country: CountryCode; today: string }) {
  const { t, locale } = useI18n();
  const source: Festival[] =
    country === "kr" ? krFestivals : (festivalCalendar as { festivals: Festival[] }).festivals;
  const items = upcomingFestivals(source, today, 4);
  if (!items.length) return null;

  const name = (f: Festival) =>
    country === "kr" ? krFestivalName(f.id, f.name, locale) : localizeFestivalName(f.id, f.name, locale);
  const description = (f: Festival) =>
    country === "kr"
      ? krFestivalDescription(f.id, f.description, locale)
      : localizeFestivalDescription(f.id, f.description, locale);

  return (
    <FeedSection title={t("today.festivals")}>
      <ul className="flex flex-col gap-2.5">
        {items.map(({ festival: f, when }) => {
          const target = livingTarget(f.destinationIds[0] ?? "", country);
          const inner = (
            <>
              <Badge when={when} locale={locale} t={t} />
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
