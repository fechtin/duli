import { beforeEach, describe, expect, it } from "vitest";
import { useMapStore } from "./useMapStore";

// useUrlSync re-applies an unchanged URL once content is ready. On a cold `?trip=` link the
// trip panel has framed day 1 by then, so that second pass must leave the camera alone.
describe("clearSelection", () => {
  beforeEach(() => {
    useMapStore.setState({ selectedProvince: null, selectedDestination: null, hovered: null });
  });

  it("keeps a pending trip framing when nothing is selected", () => {
    const points: [number, number][] = [[108.4, 11.9], [108.5, 11.95]];
    useMapStore.getState().requestFocus({ kind: "bounds", points });
    const before = useMapStore.getState().focusRequest;
    useMapStore.getState().clearSelection();
    expect(useMapStore.getState().focusRequest).toBe(before);
    expect(useMapStore.getState().focusRequest.target.kind).toBe("bounds");
  });

  it("returns to the overview when it was framing a selection", () => {
    useMapStore.setState({ selectedProvince: "lam-dong" });
    const nonce = useMapStore.getState().focusRequest.nonce;
    useMapStore.getState().clearSelection();
    const after = useMapStore.getState();
    expect(after.selectedProvince).toBeNull();
    expect(after.focusRequest.nonce).toBe(nonce + 1);
    expect(after.focusRequest.target.kind).toBe("reset");
  });
});
