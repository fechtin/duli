import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";
import { useMapStore } from "./useMapStore";
import { useTripStore } from "./useTripStore";
import { applyFormLayer, applyTripLayer, formHomeOf, tripLayerOf, writeTripLayer } from "./tripUrl";
import { depthOfUrl } from "./urlDepth";

// A real id: `encodeTripId` writes origin-days-style-pace.
const TRIP = "lam-dong-5-mixed-balanced";
const isProvince = (slug: string) => ["lam-dong", "da-nang"].includes(slug);

/** What the URL write-back would produce from the stores, minus the path's country prefix. */
function written(): { segments: string[]; search: string } {
  const trip = useTripStore.getState();
  const map = useMapStore.getState();
  const q = new URLSearchParams();
  writeTripLayer(q, trip);
  const province = map.selectedProvince ?? formHomeOf(trip);
  return { segments: province ? [province] : ["map"], search: q.toString() ? `?${q}` : "" };
}

// The plan fetch is irrelevant here; keep it pending instead of failing against no server.
vi.stubGlobal("fetch", () => new Promise(() => {}));
afterAll(() => vi.unstubAllGlobals());

describe("tripLayerOf", () => {
  it("reads a generated trip and the planning form", () => {
    expect(tripLayerOf(`?trip=${TRIP}`, isProvince)).toEqual({ kind: "trip", id: TRIP });
    expect(tripLayerOf("?plan=lam-dong", isProvince)).toEqual({ kind: "form", origin: "lam-dong" });
    expect(tripLayerOf("", isProvince)).toBeNull();
  });

  it("lets a finished trip outrank a form, and drops a form for no province", () => {
    expect(tripLayerOf(`?plan=da-nang&trip=${TRIP}`, isProvince)).toEqual({ kind: "trip", id: TRIP });
    expect(tripLayerOf("?plan=atlantis", isProvince)).toBeNull();
  });
});

describe("the planning form in the URL", () => {
  beforeEach(() => {
    useTripStore.getState().close();
    useMapStore.getState().reset();
  });

  it("keeps the province path while open, one rung deeper so opening it pushes", () => {
    useMapStore.getState().selectProvince("lam-dong");
    const before = written();
    useTripStore.getState().openForm("lam-dong");
    const after = written();
    expect(after).toEqual({ segments: ["lam-dong"], search: "?plan=lam-dong" });
    expect(depthOfUrl(after.segments, after.search)).toBeGreaterThan(depthOfUrl(before.segments, before.search));
  });

  it("a form opened with no province behind it sits on the section path", () => {
    useTripStore.getState().openForm("da-nang");
    expect(written()).toEqual({ segments: ["map"], search: "?plan=da-nang" });
  });

  it("cold load of the form URL reproduces the form, returning to its province", () => {
    applyTripLayer(tripLayerOf("?plan=lam-dong", isProvince));
    applyFormLayer(tripLayerOf("?plan=lam-dong", isProvince), "lam-dong");
    const trip = useTripStore.getState();
    expect(trip.status).toBe("form");
    expect(trip.returnTo).toBe("lam-dong");
    expect(useMapStore.getState().selectedProvince).toBeNull();
    expect(written()).toEqual({ segments: ["lam-dong"], search: "?plan=lam-dong" });
    useTripStore.getState().dismiss();
    expect(useMapStore.getState().selectedProvince).toBe("lam-dong");
  });

  it("re-applying the same URL keeps the reader's draft", () => {
    applyFormLayer({ kind: "form", origin: "lam-dong" }, "lam-dong");
    useTripStore.getState().setParams({ days: 3 });
    applyFormLayer({ kind: "form", origin: "lam-dong" }, "lam-dong");
    expect(useTripStore.getState().params?.days).toBe(3);
  });

  it("Back to the bare province path closes the form", () => {
    useMapStore.getState().selectProvince("lam-dong");
    useTripStore.getState().openForm("lam-dong");
    // applyFromUrl on `/vn/lam-dong`: trip layer, then the selection, then the form.
    applyTripLayer(null);
    useMapStore.getState().selectProvince("lam-dong");
    applyFormLayer(null, null);
    expect(useTripStore.getState().status).toBe("idle");
    expect(written()).toEqual({ segments: ["lam-dong"], search: "" });
  });
});

describe("a trip link on a province path", () => {
  beforeEach(() => {
    useTripStore.getState().close();
    useMapStore.getState().reset();
  });

  it("opens the trip AND keeps the province on top of it, as in the app", () => {
    // In the app: a trip is open, the reader taps Lam Dong.
    useTripStore.getState().openTrip(TRIP);
    useMapStore.getState().selectProvince("lam-dong");
    const inApp = written();
    expect(inApp).toEqual({ segments: ["lam-dong"], search: `?trip=${TRIP}` });

    // Cold load of that URL, in applyFromUrl's order.
    useTripStore.getState().close();
    useMapStore.getState().reset();
    applyTripLayer(tripLayerOf(inApp.search, isProvince));
    useMapStore.getState().selectProvince("lam-dong");
    applyFormLayer(tripLayerOf(inApp.search, isProvince), null);
    expect(useTripStore.getState().tripId).toBe(TRIP);
    expect(useMapStore.getState().selectedProvince).toBe("lam-dong");
    expect(written()).toEqual(inApp);
  });

  it("a re-run with the trip already open does not regenerate it", () => {
    useTripStore.getState().openTrip(TRIP);
    useMapStore.getState().selectProvince("lam-dong");
    applyTripLayer({ kind: "trip", id: TRIP });
    expect(useMapStore.getState().selectedProvince).toBe("lam-dong");
  });

  it("a form in the URL replaces a generated trip", () => {
    useTripStore.getState().openTrip(TRIP);
    applyTripLayer({ kind: "form", origin: "da-nang" });
    applyFormLayer({ kind: "form", origin: "da-nang" }, null);
    expect(useTripStore.getState()).toMatchObject({ status: "form", tripId: null });
  });
});
