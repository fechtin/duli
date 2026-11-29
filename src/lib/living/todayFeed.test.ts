import { describe, expect, it } from "vitest";
import { atlasDate, daysBetween, festivalWhen, pickOfTheDay, upcomingFestivals } from "./todayFeed";

const fest = (id: string, months: number[], occurrences?: { start: string; end: string }[]) => ({
  id,
  months,
  occurrences: occurrences?.map((o) => ({ ...o, sourceUrl: "https://example.org" })),
});

describe("atlasDate", () => {
  it("turns the day over in the atlas's timezone, not the reader's", () => {
    // 18:30 UTC on the 28th is already 01:30 on the 29th in Hà Nội and 03:30 in Seoul.
    const now = new Date("2026-11-28T18:30:00Z");
    expect(atlasDate("vn", now)).toBe("2026-11-29");
    expect(atlasDate("kr", now)).toBe("2026-11-29");
    expect(atlasDate("vn", new Date("2026-11-28T16:30:00Z"))).toBe("2026-11-28");
  });

  it("counts whole days across a month and a year boundary", () => {
    expect(daysBetween("2026-11-29", "2026-12-25")).toBe(26);
    expect(daysBetween("2026-11-29", "2027-02-06")).toBe(69);
  });
});

describe("festivalWhen", () => {
  it("reports a run in progress with the days left", () => {
    expect(festivalWhen(fest("a", [10, 11], [{ start: "2026-10-25", end: "2026-12-31" }]), "2026-11-29")).toEqual({
      kind: "ongoing",
      endsInDays: 32,
    });
  });

  it("counts down to the next dated run inside the horizon", () => {
    expect(festivalWhen(fest("tet", [1, 2], [{ start: "2027-02-06", end: "2027-02-10" }]), "2026-11-29")).toEqual({
      kind: "upcoming",
      inDays: 69,
    });
  });

  it("does not count down to something months away", () => {
    // Chuseok 2027 is ~290 days out and outside its months — no card at all.
    expect(festivalWhen(fest("c", [9, 10], [{ start: "2027-09-14", end: "2027-09-16" }]), "2026-11-29")).toBeNull();
  });

  it("falls back to the months when nobody has published dates", () => {
    expect(festivalWhen(fest("x", [12]), "2026-11-29")).toEqual({ kind: "months", months: [12] });
    expect(festivalWhen(fest("y", [4]), "2026-11-29")).toBeNull();
  });

  it("wraps December into January for the 'next month' check", () => {
    expect(festivalWhen(fest("z", [1]), "2026-12-15")).toEqual({ kind: "months", months: [1] });
  });
});

describe("upcomingFestivals", () => {
  it("orders ongoing, then soonest dated, then month-only", () => {
    const list = upcomingFestivals(
      [
        fest("months-only", [11, 12]),
        fest("tet", [1, 2], [{ start: "2027-02-06", end: "2027-02-10" }]),
        fest("xmas", [12], [{ start: "2026-12-24", end: "2026-12-25" }]),
        fest("now", [10, 11], [{ start: "2026-10-25", end: "2026-12-31" }]),
      ],
      "2026-11-29",
      4,
    );
    expect(list.map((x) => x.festival.id)).toEqual(["now", "xmas", "tet", "months-only"]);
  });
});

describe("pickOfTheDay", () => {
  const ids = Array.from({ length: 344 }, (_, i) => `d-${String(i).padStart(3, "0")}`);

  it("visits every destination once before repeating", () => {
    const seen = new Set<string>();
    for (let i = 0; i < ids.length; i++) {
      const day = new Date(Date.UTC(2026, 0, 1) + i * 86400_000).toISOString().slice(0, 10);
      seen.add(pickOfTheDay(ids, day)!);
    }
    expect(seen.size).toBe(ids.length);
  });

  it("is stable for a day and independent of input order", () => {
    expect(pickOfTheDay([...ids].reverse(), "2026-11-29")).toBe(pickOfTheDay(ids, "2026-11-29"));
  });

  it("returns null for an empty pool", () => {
    expect(pickOfTheDay([], "2026-11-29")).toBeNull();
  });
});
