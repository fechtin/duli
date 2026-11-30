import { useTripStore, type TripStatus } from "./useTripStore";
import type { TripParams } from "@/lib/api/trip";

/**
 * How the trip layer rides in the URL. It is a query parameter on whatever path is underneath,
 * never a path of its own, because it sits beside the map hierarchy rather than in it:
 *   ?trip=<id>     a generated trip (`encodeTripId`, e.g. `lam-dong-5-mixed-balanced`)
 *   ?plan=<slug>   the planning form, open for that origin province
 *
 * The two layers stack differently against the map selection, and the URL says so:
 * - A trip is the BASE layer. A province or place opened from it stacks on top, so
 *   `/vn/lam-dong?trip=x` means "Lam Dong's panel over trip x". Cold load must apply the trip
 *   first and the selection after it, or opening the trip (which clears the selection so its
 *   own panel can surface) throws away the province the same URL names.
 * - The form is a step taken FROM a province. `/vn/lam-dong?plan=lam-dong` means "the form,
 *   opened from Lam Dong's panel": the path is the province Back and the close button return
 *   to (`returnTo`), not a selection, so it is never selected while the form is open.
 *
 * Only the origin of the form is kept. The days/style/pace knobs are a draft; a reload restoring
 * the defaults costs a tap, while carrying them would mint a second share format beside `?trip=`.
 */
export const TRIP_PARAM = "trip";
export const FORM_PARAM = "plan";

export type TripLayer = { kind: "trip"; id: string } | { kind: "form"; origin: string } | null;

interface TripLayerState {
  status: TripStatus;
  tripId: string | null;
  params: TripParams | null;
  returnTo: string | null;
}

/**
 * What the query string asks for. A generated trip outranks a form: it is a finished, shareable
 * thing, and the write-back never produces both. A form for a province this atlas does not have
 * names nothing, so it is dropped and the write-back heals the URL.
 */
export function tripLayerOf(search: string, isProvince: (slug: string) => boolean): TripLayer {
  const q = new URLSearchParams(search);
  const id = q.get(TRIP_PARAM);
  if (id) return { kind: "trip", id };
  const origin = q.get(FORM_PARAM);
  if (origin && isProvince(origin)) return { kind: "form", origin };
  return null;
}

/** The province the open form returns to, which the URL carries as its path. */
export const formHomeOf = (trip: TripLayerState): string | null => (trip.status === "form" ? trip.returnTo : null);

/** Add the trip layer's parameter, if any, to the query being written. */
export function writeTripLayer(q: URLSearchParams, trip: TripLayerState): void {
  if (trip.tripId) q.set(TRIP_PARAM, trip.tripId);
  else if (trip.status === "form" && trip.params) q.set(FORM_PARAM, trip.params.originProvince);
}

/**
 * Reconcile a generated trip with the URL. Runs BEFORE the map selection is applied: `openTrip`
 * clears the selection, and the selection the URL names belongs on top of the trip.
 * A form is left to `applyFormLayer`; anything else open closes, so Back out of the form or the
 * trip closes it.
 */
export function applyTripLayer(layer: TripLayer): void {
  const trip = useTripStore.getState();
  if (layer?.kind === "trip") {
    if (trip.tripId !== layer.id) trip.openTrip(layer.id);
  } else if (!layer && trip.status !== "idle") {
    trip.close();
  }
}

/**
 * Reconcile the planning form with the URL. Runs AFTER the map selection: opening the form
 * clears whatever is selected, since a province panel would sit above it in the stack.
 * An already-open form for the same origin is kept as is, so the re-run that fires when content
 * is ready does not throw away a draft the reader has started.
 */
export function applyFormLayer(layer: TripLayer, home: string | null): void {
  if (layer?.kind !== "form") return;
  const trip = useTripStore.getState();
  if (trip.status === "form" && trip.params?.originProvince === layer.origin) {
    if (trip.returnTo !== home) useTripStore.setState({ returnTo: home });
    return;
  }
  trip.openForm(layer.origin, home);
}
