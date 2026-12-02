// The "Hôm nay" page's data (049): pure functions of (calendar, date), so the page is a view and
// every rule about what counts as "today" is tested here rather than eyeballed in a browser.

import type { CountryCode } from "@/lib/types";
import { profileOf } from "@/lib/country/profile";

/** One dated run of a festival. A date without a source is never written — see check:content. */
export interface FestivalOccurrence {
  /** Inclusive, `YYYY-MM-DD`, local to the atlas. */
  start: string;
  end: string;
  /** Page that states these dates. */
  sourceUrl?: string;
  /** A fixed civil date (Christmas) that needs no source. Exactly one of the two is set. */
  fixedDate?: boolean;
}

export interface FestivalLike {
  id: string;
  months: number[];
  occurrences?: FestivalOccurrence[];
}

export type FestivalWhen =
  | { kind: "ongoing"; endsInDays: number }
  | { kind: "upcoming"; inDays: number }
  /** No dated run near: the calendar only knows its months, and the card says so. */
  | { kind: "months"; months: number[] };

/** A wall-clock reading in `timeZone`: what a calendar or a clock on the wall there shows. */
export function zonedParts(timeZone: string, now: Date = new Date()): { date: string; hour: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? "";
  return { date: `${get("year")}-${get("month")}-${get("day")}`, hour: Number(get("hour")) };
}

/** Today's calendar date in the atlas's own timezone, as `YYYY-MM-DD`. The day turns over in Hà Nội, not in the reader's browser. */
export function atlasDate(country: CountryCode, now: Date = new Date()): string {
  return zonedParts(profileOf(country).timeZone, now).date;
}

const dayNumber = (ymd: string) => Math.round(Date.parse(`${ymd}T00:00:00Z`) / 86400_000);
export const daysBetween = (from: string, to: string) => dayNumber(to) - dayNumber(from);

/** How far ahead a dated festival is worth announcing. */
const HORIZON_DAYS = 120;

/**
 * When a festival is, relative to `today` — or `null` when it is not worth a card.
 *
 * A dated run wins over the month list: "còn 13 ngày" beats "Tháng 11–12". The month list is
 * the fallback for festivals nobody has published dates for yet, and it only speaks for the
 * current month or the next.
 */
export function festivalWhen(f: FestivalLike, today: string): FestivalWhen | null {
  for (const o of f.occurrences ?? []) {
    if (o.start <= today && today <= o.end) return { kind: "ongoing", endsInDays: daysBetween(today, o.end) };
  }
  const next = (f.occurrences ?? [])
    .filter((o) => o.start > today)
    .sort((a, b) => a.start.localeCompare(b.start))[0];
  if (next && daysBetween(today, next.start) <= HORIZON_DAYS) {
    return { kind: "upcoming", inDays: daysBetween(today, next.start) };
  }
  const month = Number(today.slice(5, 7));
  const following = (month % 12) + 1;
  if (f.months.includes(month) || f.months.includes(following)) return { kind: "months", months: f.months };
  return null;
}

/** Ongoing first, then the soonest dated, then month-only — at most `limit`. */
export function upcomingFestivals<F extends FestivalLike>(
  festivals: F[],
  today: string,
  limit = 3,
): { festival: F; when: FestivalWhen }[] {
  const rank = (w: FestivalWhen) =>
    w.kind === "ongoing" ? -1 : w.kind === "upcoming" ? w.inDays : HORIZON_DAYS + 1;
  return festivals
    .map((festival) => ({ festival, when: festivalWhen(festival, today) }))
    .filter((x): x is { festival: F; when: FestivalWhen } => x.when !== null)
    .sort((a, b) => rank(a.when) - rank(b.when))
    .slice(0, limit);
}

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

/**
 * The destination of the day: a full cycle through `ids` before any repeats.
 *
 * The old pool was ten hand-picked ids on `dayOfYear % 10`, so a reader coming back daily saw
 * the same place again after ten days. Here the pool is every destination with a real photo,
 * walked with a stride coprime to its size — which visits each index exactly once per cycle —
 * and a stride near the golden ratio so consecutive days land far apart on the list (and so,
 * since ids sort by region, far apart on the map).
 */
export function pickOfTheDay(ids: string[], today: string): string | null {
  if (!ids.length) return null;
  const sorted = [...ids].sort();
  const n = sorted.length;
  let stride = Math.max(1, Math.round(n * 0.618));
  while (gcd(stride, n) !== 1) stride++;
  const day = dayNumber(today);
  return sorted[(((day * stride) % n) + n) % n];
}
