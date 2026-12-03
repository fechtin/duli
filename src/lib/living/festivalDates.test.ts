import { describe, expect, it } from "vitest";
import festivalCalendar from "@/data/living/festival-calendar.json";
import { krFestivals } from "@/data/kr/living";
import { jpFestivals } from "@/data/jp/living";
import type { FestivalOccurrence } from "./todayFeed";

/**
 * A countdown is a promise ("còn 13 ngày"), so every date behind one must say where it came from
 * (049). The calendars only knew months until then, and a date typed from memory — "the mud
 * festival is mid-July" — is exactly the kind of fact this repo has had to retract before (see
 * the provenance notes). A festival with no published dates keeps showing its months instead.
 */
const all: { id: string; occurrences?: FestivalOccurrence[] }[] = [
  ...(festivalCalendar.festivals as { id: string; occurrences?: FestivalOccurrence[] }[]),
  ...krFestivals,
  ...jpFestivals,
];
const runs = all.flatMap((f) => (f.occurrences ?? []).map((o) => [f.id, o] as const));
const ymd = /^\d{4}-\d{2}-\d{2}$/;

describe("festival occurrences", () => {
  it("has dated runs to check", () => {
    expect(runs.length).toBeGreaterThan(5);
  });

  it.each(runs)("%s: dates are real calendar days and in order", (_id, o) => {
    for (const d of [o.start, o.end]) {
      expect(d).toMatch(ymd);
      expect(new Date(`${d}T00:00:00Z`).toISOString().slice(0, 10)).toBe(d);
    }
    expect(o.end >= o.start).toBe(true);
  });

  it.each(runs)("%s: names its source — a URL, or a fixed civil date", (_id, o) => {
    expect(Boolean(o.sourceUrl) !== Boolean(o.fixedDate)).toBe(true);
    if (o.sourceUrl) expect(o.sourceUrl).toMatch(/^https:\/\//);
  });
});
