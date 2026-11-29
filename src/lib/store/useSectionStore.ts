import { create } from "zustand";
import type { Missing } from "@/lib/seo/route";

/**
 * Which tab the reader is on when nothing more specific is open (049).
 *
 * `/{cc}` used to be the map; it is now the "Hôm nay" feed, and the map with nothing selected
 * lives at `/{cc}/map`. Those two URLs carry the same selection state (none), so something has
 * to remember which one the reader is on — that is this store, and only this.
 *
 * The URL is the referee: `useUrlSync` sets `section` from the path and writes it back. Food is
 * not here because `useFoodStore.listOpen` already owns the cuisine index.
 */
export type Section = "today" | "map" | "trips";

/** A path that names nothing: which part failed, and the segment that failed it. */
export interface NotFound {
  missing: Missing;
  slug: string;
}

interface SectionState {
  section: Section;
  /**
   * Bumped by every tab tap. The URL write-back normally replaces when the reader moves to a
   * shallower layer (closing a panel must not leave a forward entry), but a tab tap is a
   * navigation even when it lands shallower — Lịch trình → Hôm nay must be one Back away.
   */
  tabTaps: number;
  /**
   * Set while the URL resolves to nothing. It sits over the tab pages rather than being one of
   * them: the selection underneath is the empty one, and the first navigation away clears it
   * (`useUrlSync` is the only writer, so it is also the URL that decides).
   */
  notFound: NotFound | null;
  setSection: (s: Section) => void;
  markTabTap: () => void;
  setNotFound: (nf: NotFound | null) => void;
}

export const useSectionStore = create<SectionState>((set) => ({
  section: "today",
  tabTaps: 0,
  notFound: null,
  setSection: (section) => set((s) => (s.section === section ? s : { section })),
  markTabTap: () => set((s) => ({ tabTaps: s.tabTaps + 1 })),
  setNotFound: (notFound) => set((s) => (s.notFound === notFound ? s : { notFound })),
}));

export type Tab = "today" | "map" | "food" | "trips";

/**
 * The tab that is actually on screen, given every layer that can be open. Same precedence as
 * `PanelContainer` (dish > place > food index > trip): a dish is food; a place is drawn on the
 * map; the cuisine index is food; a trip is drawn on the map; otherwise the remembered section.
 */
export function tabOf(state: {
  section: Section;
  dish: boolean;
  place: boolean;
  foodList: boolean;
  trip: boolean;
}): Tab {
  if (state.dish) return "food";
  if (state.place) return "map";
  if (state.foodList) return "food";
  if (state.trip) return "map";
  return state.section;
}
