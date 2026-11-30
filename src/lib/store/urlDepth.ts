import { sectionOfSegment } from "@/lib/seo/urls";
import { FORM_PARAM, TRIP_PARAM } from "./tripUrl";

/**
 * Layer depth of a selection, used by `useUrlSync` to decide push vs replace: a deeper layer
 * pushes (Back steps out of it), a shallower one replaces (closing leaves no forward entry).
 *
 * A trip is orthogonal to the province -> destination -> dish hierarchy: it is a context you keep
 * open while drilling into places. Half a rung expresses that without renumbering anything:
 * opening a trip still pushes (so Back closes it) and closing still replaces. The planning form
 * rides the same half rung on top of the province it was opened from, which is why a form
 * opened from a province pushes and Back lands on that province again.
 */
export function depthOf(
  hasDish: boolean,
  hasDest: boolean,
  hasProvinceOrFood: boolean,
  hasTrip = false,
  hasSection = false,
) {
  // `/{cc}/map` and `/{cc}/trips` (049) sit a quarter rung above the "Hom nay" feed at `/{cc}`:
  // entering one from the feed pushes (Back returns to the feed), and a province opened from the
  // map pushes again, so Back out of it lands on the bare map rather than skipping to the feed.
  const base = hasDish ? 3 : hasDest ? 2 : hasProvinceOrFood ? 1 : hasSection ? 0.25 : 0;
  return hasTrip ? base + 0.5 : base;
}

/**
 * The depth a URL names. Must agree with what the write-back computes from state for the URL
 * it writes, or every write would look like a move and push a duplicate entry.
 *
 * @param segments  path segments after the country and locale
 */
export function depthOfUrl(segments: string[], search: string): number {
  const q = new URLSearchParams(search);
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
    q.has(TRIP_PARAM) || q.has(FORM_PARAM),
    isTab,
  );
}
