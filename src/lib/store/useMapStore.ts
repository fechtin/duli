import { create } from "zustand";
import { useFoodStore } from "@/lib/store/useFoodStore";
import { useSectionStore } from "@/lib/store/useSectionStore";
import type { FocusTarget } from "@/lib/types";

interface FocusRequest {
  target: FocusTarget;
  nonce: number;
}

interface MapState {
  /** Currently selected province slug (drives panel + highlight). */
  selectedProvince: string | null;
  /** Currently selected destination id. */
  selectedDestination: string | null;
  /** Hovered feature id (province slug or destination id) for live highlight. */
  hovered: string | null;
  /** Live zoom level 0..4 reported by the engine (Bible 005 §4). */
  zoomLevel: number;
  /** Imperative focus command consumed by the map engine. */
  focusRequest: FocusRequest;

  selectProvince: (slug: string | null) => void;
  selectDestination: (id: string | null, provinceSlug?: string) => void;
  setHovered: (id: string | null) => void;
  setZoomLevel: (z: number) => void;
  requestFocus: (target: FocusTarget) => void;
  /** Drop the selection and frame `focus` — the whole country unless told otherwise. */
  reset: (focus?: FocusTarget) => void;
  clearSelection: () => void;
}

/**
 * Picking a place dismisses whatever is stacked on top of the map.
 *
 * A dish outranks every map layer in `PanelContainer`, so with one open, tapping a province or a
 * marker changed the selection underneath and the reader saw nothing happen at all. This lives
 * on the store rather than on the seven call sites that select a place — the map, the search
 * overlay, the passport, the sr-only nav — because every one of them is the same intent, and the
 * next one added would have forgotten.
 *
 * `getState()` is read inside the action, never at module scope, so the import cycle with
 * useFoodStore (which reaches the other way for `openList`) is inert.
 */
const dismissDish = () => {
  if (useFoodStore.getState().openDishId) useFoodStore.getState().closeDish();
};

/**
 * Picking a place puts the reader in the map tab (049), so closing its panel lands on `/{cc}/map`
 * rather than dropping them out of the map onto the "Hôm nay" feed at `/{cc}`. Same reasoning
 * as `dismissDish`: one intent, many call sites, so it lives on the store.
 */
const enterMap = () => useSectionStore.getState().setSection("map");

export const useMapStore = create<MapState>((set, get) => ({
  selectedProvince: null,
  selectedDestination: null,
  hovered: null,
  zoomLevel: 0,
  focusRequest: { target: { kind: "reset" }, nonce: 0 },

  selectProvince: (slug) => {
    if (slug) {
      dismissDish();
      enterMap();
    }
    set({ selectedProvince: slug, selectedDestination: null });
    if (slug) get().requestFocus({ kind: "province", slug });
  },

  selectDestination: (id, provinceSlug) => {
    if (id) {
      dismissDish();
      enterMap();
    }
    set((s) => ({
      selectedDestination: id,
      selectedProvince: provinceSlug ?? s.selectedProvince,
    }));
  },

  setHovered: (id) => set({ hovered: id }),
  setZoomLevel: (z) => set((s) => (s.zoomLevel === z ? s : { zoomLevel: z })),

  requestFocus: (target) => set((s) => ({ focusRequest: { target, nonce: s.focusRequest.nonce + 1 } })),

  reset: (focus = { kind: "reset" }) => {
    set({ selectedProvince: null, selectedDestination: null, hovered: null });
    get().requestFocus(focus);
  },

  /**
   * Drop the map selection, returning the camera to the overview only when it was framing one.
   *
   * `useUrlSync` re-applies an unchanged URL once content is ready. On `/{cc}/food/{dish}` an
   * unconditional `reset()` there threw away the framing of the dish's restaurants, which lands
   * in between whenever the dish loads first.
   */
  clearSelection: () => {
    const { selectedProvince, selectedDestination } = get();
    if (selectedProvince || selectedDestination) get().reset();
    else set({ hovered: null });
  },
}));
