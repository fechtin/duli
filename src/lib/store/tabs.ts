import { useFoodStore } from "./useFoodStore";
import { useMapStore } from "./useMapStore";
import { useSectionStore, tabOf, type Tab } from "./useSectionStore";
import { useTripStore } from "./useTripStore";
import { countryPath, foodPath, mapPath, tripsPath } from "@/lib/seo/urls";
import type { CountryCode } from "@/lib/types";

/**
 * The five primary destinations (049): four tabs with a URL, and "Cá nhân", which is a sheet.
 *
 * Each tab is an `AppLink`, so it needs both an href (for crawlers, new-tab and the status bar)
 * and an action (the in-app navigation). Both come from here so they cannot disagree — the
 * action only mutates state, and `useUrlSync` writes the same path the href names.
 */
export const TAB_ORDER: Tab[] = ["today", "map", "food", "trips"];

export function tabPath(tab: Tab, cc: CountryCode): string {
  switch (tab) {
    case "today":
      return countryPath(cc);
    case "map":
      return mapPath(cc);
    case "food":
      return foodPath(cc);
    case "trips":
      return tripsPath(cc);
  }
}

/**
 * Leave whatever is open and land on a tab.
 *
 * Today and Trips are pages, not map layers, so they close every map layer — otherwise `tabOf`
 * would keep reporting "map" and the page would never appear. The map tab keeps a selected place
 * and an open trip (tapping "Bản đồ" while reading Hội An should not throw Hội An away) but drops
 * the food layers, which sit above it. Food opens its index; a dish on top of it closes.
 */
export function goToTab(tab: Tab): void {
  const food = useFoodStore.getState();
  const map = useMapStore.getState();
  const section = useSectionStore.getState();
  section.markTabTap();
  if (food.openDishId) food.closeDish();

  if (tab === "food") {
    // The cuisine tab is a page (049): a trip drawn on the map behind it would surface as its
    // panel over the page, so it closes like it does for Today and Trips.
    useTripStore.getState().close();
    food.openList();
    return;
  }
  if (food.listOpen) food.closeList();

  if (tab === "map") {
    section.setSection("map");
    return;
  }
  // Today / Trips. `reset()` before `setSection`: nothing here selects a place, but the order
  // matches `applyFromUrl`, where a selection would itself switch the section to "map".
  map.reset();
  useTripStore.getState().close();
  section.setSection(tab);
}

/** The tab on screen right now — the one hook every tab bar reads. */
export function useActiveTab(): Tab {
  const section = useSectionStore((s) => s.section);
  const dish = useFoodStore((s) => Boolean(s.openDishId));
  const foodList = useFoodStore((s) => s.listOpen);
  const place = useMapStore((s) => Boolean(s.selectedProvince || s.selectedDestination));
  const trip = useTripStore((s) => s.status !== "idle");
  return tabOf({ section, dish, place, foodList, trip });
}

/**
 * The tab a tab bar marks as current. None on a dead link: the empty selection under the
 * not-found page would otherwise light up Today and announce it as the page.
 */
export function useCurrentTab(): Tab | null {
  const tab = useActiveTab();
  const notFound = useSectionStore((s) => Boolean(s.notFound));
  return notFound ? null : tab;
}
