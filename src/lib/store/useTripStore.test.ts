import { beforeEach, describe, expect, it } from "vitest";
import { useMapStore } from "./useMapStore";
import { useTripStore } from "./useTripStore";

const target = () => useMapStore.getState().focusRequest.target;

describe("trip form and the map", () => {
  beforeEach(() => {
    useTripStore.getState().close();
    useMapStore.getState().reset();
  });

  it("keeps the origin framed instead of dropping to the overview", () => {
    useMapStore.getState().selectProvince("lam-dong");
    useTripStore.getState().openForm("lam-dong");
    expect(useMapStore.getState().selectedProvince).toBeNull();
    expect(target()).toEqual({ kind: "province", slug: "lam-dong" });
  });

  it("closing the form goes back to the province it was opened from", () => {
    useMapStore.getState().selectProvince("lam-dong");
    useTripStore.getState().openForm("lam-dong");
    useTripStore.getState().dismiss();
    expect(useTripStore.getState().status).toBe("idle");
    expect(useMapStore.getState().selectedProvince).toBe("lam-dong");
    expect(target()).toEqual({ kind: "province", slug: "lam-dong" });
  });

  it("a form opened with no province behind it closes to the overview", () => {
    useTripStore.getState().openForm("da-nang");
    expect(target()).toEqual({ kind: "province", slug: "da-nang" });
    useTripStore.getState().dismiss();
    expect(useMapStore.getState().selectedProvince).toBeNull();
    expect(target()).toEqual({ kind: "reset" });
  });
});
