import { useCallback, useEffect, useRef } from "react";
import { useMapStore } from "./useMapStore";
import { useFoodStore } from "./useFoodStore";
import { useTripStore } from "./useTripStore";
import { useContentStore, findDestinationBySlug } from "./useContentStore";
import { useCountryStore } from "./useCountryStore";
import { useSectionStore } from "./useSectionStore";
import { getProvinceMeta } from "@/lib/api/content";
import { fetchDishes } from "@/lib/api/food";
import { getStoredLocale } from "@/lib/i18n";
import { resolveRoute } from "@/lib/seo/route";
import type { NotFound } from "./useSectionStore";
import { isCountryCode } from "@/lib/country";
import {
  countryPath,
  destinationPath,
  dishPath,
  foodPath,
  mapPath,
  provincePath,
  sectionOfSegment,
  splitLocale,
  tripsPath,
  withLocale,
} from "@/lib/seo/urls";
import type { CountryCode } from "@/lib/types";

/**
 * Two-way sync between selection state and the URL (Bible 005 §3.3 — navigate by camera,
 * then sync the URL). Two shapes share the space after the country:
 *   /{country}/{province}/{destination}   — the map hierarchy
 *   /{country}/food/{dish}                — the cuisine index and its dishes (043)
 *   /{country}/map, /{country}/trips      — tab landings (049); bare /{country} is "Hôm nay"
 * `food`, `map` and `trips` are the first segments that name a section rather than a province
 * (`SECTION_SEGMENTS`); every one is answered before the province lookup.
 *
 * Each deeper layer PUSHES a history entry so the browser Back button steps back one layer
 * (dish → destination → province → map); shallower moves REPLACE, so closing never leaves
 * dangling forward entries.
 *
 * A dish OWNS the URL while it is open, even when opened over a province: it is the subject of
 * the page, and one dish is one URL. The map selection underneath survives in state, so closing
 * still returns to it.
 *
 * The country prefix is the source of truth for which atlas is on screen; the persisted
 * useCountryStore value only decides where a bare "/" lands.
 */

/**
 * Layer depth of the current selection, used to decide push vs replace.
 *
 * A trip is orthogonal to the province → destination → dish hierarchy: it is a context you keep
 * open while drilling into places. Half a rung expresses that without renumbering anything —
 * opening a trip still pushes (so Back closes it) and closing still replaces.
 */
function depthOf(
  hasDish: boolean,
  hasDest: boolean,
  hasProvinceOrFood: boolean,
  hasTrip = false,
  hasSection = false,
) {
  // `/{cc}/map` and `/{cc}/trips` (049) sit a quarter rung above the "Hôm nay" feed at `/{cc}`:
  // entering one from the feed pushes (Back returns to the feed), and a province opened from the
  // map pushes again, so Back out of it lands on the bare map rather than skipping to the feed.
  const base = hasDish ? 3 : hasDest ? 2 : hasProvinceOrFood ? 1 : hasSection ? 0.25 : 0;
  return hasTrip ? base + 0.5 : base;
}

/**
 * Split the path into country + selection. Legacy links minted before the country prefix
 * (/{province}/{destination}, still live in the sitemap and in shared links) resolve against
 * Vietnam and get rewritten in place.
 */
function parsePath(pathname: string): {
  country: CountryCode;
  segments: string[];
  legacy: boolean;
  /** First segment that is neither a country nor a legacy province: nothing to resolve against. */
  unknownHead: string | null;
} {
  // The locale prefix belongs to I18nProvider, not to selection state — strip it and forget it.
  const { path } = splitLocale(pathname);
  const segments = path.split("/").filter(Boolean);
  if (isCountryCode(segments[0])) {
    return { country: segments[0], segments: segments.slice(1), legacy: false, unknownHead: null };
  }
  if (segments[0] && getProvinceMeta(segments[0], "vn")) {
    return { country: "vn", segments, legacy: true, unknownHead: null };
  }
  return { country: useCountryStore.getState().country, segments: [], legacy: false, unknownHead: segments[0] ?? null };
}

/** Dish ids the dish list has already ruled out, so a re-run of `applyFromUrl` doesn't flash. */
const missingDishes = new Set<string>();

/** Re-attach whatever locale prefix the URL currently carries. */
function localised(path: string): string {
  return withLocale(splitLocale(window.location.pathname).locale, path);
}

function currentUrlDepth() {
  const { segments } = parsePath(window.location.pathname);
  const q = new URLSearchParams(window.location.search);
  // Both shapes have two segments, but they sit on different rungs: `/vn/food/pho-bo` is a dish
  // (3) and `/vn/quang-nam/hoi-an` a destination (2). Reading the second segment alone would put
  // a dish on the destination rung and make Back out of it replace instead of pop.
  const section = sectionOfSegment(segments[0]);
  const isFood = section === "food";
  const isTab = section === "map" || section === "trips";
  const hasDish = (isFood && Boolean(segments[1])) || q.has("dish");
  return depthOf(
    hasDish,
    !isFood && !isTab && Boolean(segments[1]),
    isFood || section === null,
    q.has("trip"),
    isTab,
  );
}

export function useUrlSync() {
  const selectedProvince = useMapStore((s) => s.selectedProvince);
  const selectedDestination = useMapStore((s) => s.selectedDestination);
  const openDishId = useFoodStore((s) => s.openDishId);
  const foodListOpen = useFoodStore((s) => s.listOpen);
  // Subscribed for the dependency array only — the effect reads .getState(), see its comment.
  const tripId = useTripStore((s) => s.tripId);
  const country = useCountryStore((s) => s.country);
  const section = useSectionStore((s) => s.section);
  const tabTaps = useSectionStore((s) => s.tabTaps);
  const seenTaps = useRef(0);
  const ready = useContentStore((s) => s.ready);
  const applied = useRef(false);
  const prevDepth = useRef(currentUrlDepth());
  /** Destination slug from a deep link that content hasn't loaded yet (see the write-back effect). */
  const pendingDest = useRef<string | null>(null);

  /** Dish id from the URL whose existence the dish list hasn't confirmed yet. */
  const pendingDish = useRef<string | null>(null);

  /**
   * Show the not-found page for the current URL. The selection underneath is the empty one, so
   * the write-back below can tell "still on the dead link" (it would write the bare country
   * path) from "the reader went somewhere" (anything else), and leaves the URL alone until then.
   */
  const declareNotFound = useCallback((nf: NotFound) => {
    useSectionStore.getState().setNotFound(nf);
    useFoodStore.getState().closeDish();
    useFoodStore.getState().closeList();
    useTripStore.getState().close();
    useMapStore.getState().reset();
    useSectionStore.getState().setSection("today");
  }, []);

  const applyFromUrl = useCallback(() => {
    const { country: cc, segments, legacy, unknownHead } = parsePath(window.location.pathname);
    const map = useMapStore.getState();
    const food = useFoodStore.getState();
    applied.current = true;
    pendingDest.current = null;
    pendingDish.current = null;

    // Country first — province lookups below are resolved against the active atlas.
    const switchedAtlas = useCountryStore.getState().country !== cc;
    useCountryStore.getState().setCountry(cc);
    // A new atlas starts at its overview; the last focus target belongs to the old geometry.
    const unframe = () => (switchedAtlas ? map.reset() : map.clearSelection());

    const route = resolveRoute(segments, unknownHead, (slug) => Boolean(getProvinceMeta(slug, cc)));
    // `/vn/food/pho-bo` — the second segment is a dish id, not a destination slug. `?dish=` is
    // the pre-043 form: the Worker 301s it, but an in-app history entry can still carry one, so
    // it is accepted here and the write-back below rewrites it to the path form.
    const dishId =
      route.kind === "notFound" ? null : (route.kind === "food" && route.dish) || new URLSearchParams(window.location.search).get("dish");

    // A destination slug can only be judged once this atlas's destination list is in. An empty
    // list after `ready` is a failed fetch (it resolves to []), not proof the place is gone.
    const content = useContentStore.getState();
    const placeKnown = content.ready && content.country === cc && content.destinations.length > 0;
    const place = route.kind === "province" && route.place ? findDestinationBySlug(route.province, route.place) : undefined;
    const notFound: NotFound | null =
      route.kind === "notFound"
        ? { missing: route.missing, slug: route.slug }
        : route.kind === "province" && route.place && !place && placeKnown
          ? { missing: "place", slug: route.place }
          : dishId && missingDishes.has(`${cc}:${dishId}`)
            ? { missing: "dish", slug: dishId }
            : null;
    if (notFound) {
      declareNotFound(notFound);
      prevDepth.current = currentUrlDepth();
      return;
    }
    useSectionStore.getState().setNotFound(null);

    // The cuisine index shares the province rung but resolves against no geometry. A dish URL
    // opens the index underneath it, so closing the dish lands on the list.
    if (route.kind === "food") food.openList();
    else food.closeList();

    if (route.kind === "food") {
      // `openList` above cleared the selection. The camera stays: an open dish frames its own.
    } else if (route.kind === "section" && route.section !== "today") {
      // Order matters: a province selection would itself switch the section to "map".
      // `unframe`, not `reset` (here and for the bare path below): this pass re-runs on
      // the same URL once content is ready, and by then a `?trip=` link's day 1 is already
      // framed; an unconditional reset (run after the trip panel's own effect, since App is its
      // ancestor) sent the camera back to the overview. With nothing selected there is nothing
      // to un-frame, and the initial camera is the overview anyway.
      unframe();
      useSectionStore.getState().setSection(route.section);
    } else if (route.kind === "province") {
      if (place) {
        map.selectDestination(place.id, route.province);
        map.requestFocus({ kind: "point", lng: place.lng, lat: place.lat, zoom: 7 });
      } else if (route.place) {
        // Content isn't loaded yet — show the province, but remember the destination so the
        // write-back effect doesn't strip it from the URL before we can resolve it.
        pendingDest.current = route.place;
        map.selectProvince(route.province);
      } else {
        map.selectProvince(route.province);
      }
    } else {
      // The bare country path: the Today feed.
      unframe();
      useSectionStore.getState().setSection("today");
    }

    // Reconcile the dish layer. Read the id LIVE rather than off the `food` snapshot taken
    // above: the calls in between mutate the store, and a stale id here silently skipped
    // `openDish` on the second pass of a deep link (042).
    if (dishId) {
      if (useFoodStore.getState().openDishId !== dishId) food.openDish(dishId);
      // `openDish` closes itself on any failed fetch, offline included, so it cannot be the
      // referee. The dish list is: an id absent from a list that did load names nothing.
      pendingDish.current = dishId;
      const taps = useSectionStore.getState().tabTaps;
      fetchDishes(getStoredLocale(), cc).then((all) => {
        if (pendingDish.current !== dishId) return;
        pendingDish.current = null;
        if (!all.length || all.some((d) => d.id === dishId)) return;
        missingDishes.add(`${cc}:${dishId}`);
        // Only if the reader is still on this dish: no tab tap, no place picked, no other dish.
        const f = useFoodStore.getState();
        const m = useMapStore.getState();
        const moved =
          useSectionStore.getState().tabTaps !== taps ||
          Boolean(m.selectedProvince || m.selectedDestination) ||
          (f.openDishId !== null && f.openDishId !== dishId);
        if (moved) return;
        declareNotFound({ missing: "dish", slug: dishId });
        prevDepth.current = currentUrlDepth();
      });
    } else if (useFoodStore.getState().openDishId) {
      food.closeDish();
    }

    // Reconcile the trip layer, which rides alongside rather than on top of the map context.
    const tripParam = new URLSearchParams(window.location.search).get("trip");
    const trip = useTripStore.getState();
    if (tripParam) {
      if (trip.tripId !== tripParam) trip.openTrip(tripParam);
    } else if (trip.tripId) {
      trip.close();
    }

    // Upgrade a legacy (country-less) link in place, keeping the same history entry.
    if (legacy) {
      const { path } = splitLocale(window.location.pathname);
      window.history.replaceState(null, "", `${localised(`/vn${path}`)}${window.location.search}`);
    }

    prevDepth.current = currentUrlDepth();
  }, [declareNotFound]);

  // Apply on mount and re-resolve once content (for destination deep-links) is ready.
  useEffect(() => {
    applyFromUrl();
  }, [ready, applyFromUrl]);

  useEffect(() => {
    window.addEventListener("popstate", applyFromUrl);
    return () => window.removeEventListener("popstate", applyFromUrl);
  }, [applyFromUrl]);

  // Reflect selection changes back into the URL. Read LIVE store state (not the subscribed
  // props): on first mount this effect runs in the same commit as applyFromUrl, whose
  // selectProvince() already updated the store synchronously — the props here are still the
  // stale nulls from the initial render and would clobber a deep-link URL back to "/".
  useEffect(() => {
    if (!applied.current) return;
    const live = useMapStore.getState();
    // A deep link like /vn/quang-nam/hoi-an-ancient-town lands before the destination list has
    // loaded; writing back now would drop the destination segment and the retry (once content
    // is ready) would find nothing left to resolve.
    if (pendingDest.current && !live.selectedDestination) return;
    // Same for a dish whose fetch failed before the dish list could say whether it exists.
    if (pendingDish.current && !useFoodStore.getState().openDishId) return;
    const cc = useCountryStore.getState().country;
    const { openDishId: dishId, listOpen } = useFoodStore.getState();
    const tripId = useTripStore.getState().tripId;
    const tab = useSectionStore.getState().section;

    // An open dish is the page's subject and takes the URL outright (043) — one dish, one URL,
    // whatever map view it was opened over. Below it, a map selection outranks the index even
    // while the index stays open in state; closing either falls back to what is underneath.
    let path = countryPath(cc);
    if (dishId) {
      path = dishPath(cc, dishId);
    } else if (live.selectedDestination) {
      const d = useContentStore.getState().destinations.find((x) => x.id === live.selectedDestination);
      if (d) path = destinationPath(cc, d.provinceSlug, d.slug);
    } else if (live.selectedProvince) {
      path = provincePath(cc, live.selectedProvince);
    } else if (listOpen) {
      path = foodPath(cc);
    } else if (tab === "map") {
      path = mapPath(cc);
    } else if (tab === "trips") {
      path = tripsPath(cc);
    }
    path = localised(path);
    // Build the query rather than appending one parameter. The old single-append form silently
    // dropped every other parameter on the first selection change, which `tasks/lessons.md`
    // records biting twice. `?dish=` used to live here too, until 043 gave it a path.
    const q = new URLSearchParams();
    if (tripId) q.set("trip", tripId);
    const qs = q.toString();
    if (qs) path += `?${qs}`;

    const nextDepth = depthOf(
      Boolean(dishId),
      Boolean(live.selectedDestination),
      Boolean(live.selectedProvince) || listOpen,
      Boolean(tripId),
      tab !== "today",
    );
    const current = window.location.pathname + window.location.search;
    // A tab tap is a navigation whichever way it moves (see `useSectionStore.tabTaps`).
    const tapped = useSectionStore.getState().tabTaps !== seenTaps.current;
    seenTaps.current = useSectionStore.getState().tabTaps;
    // A dead link keeps its URL (the reader should see what they followed) until they navigate:
    // a tab tap, or any selection, which writes something other than the empty country path.
    if (useSectionStore.getState().notFound) {
      if (!tapped && path === localised(countryPath(cc))) {
        prevDepth.current = nextDepth;
        return;
      }
      useSectionStore.getState().setNotFound(null);
    }
    if (path !== current) {
      // Deeper than before, or a tab tap → push a real back-target; otherwise replace in place.
      if (tapped || nextDepth > prevDepth.current) window.history.pushState(null, "", path);
      else window.history.replaceState(null, "", path);
    }
    prevDepth.current = nextDepth;
  }, [selectedProvince, selectedDestination, openDishId, foodListOpen, country, tripId, section, tabTaps]);
}
