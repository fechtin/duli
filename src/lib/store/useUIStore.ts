import { create } from "zustand";

type Theme = "light" | "dark";

function initialTheme(): Theme {
  if (typeof window === "undefined") return "light";
  const saved = window.localStorage.getItem("via.theme") as Theme | null;
  if (saved) return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

/** Hidden map layers, persisted. Stored as the HIDDEN set so "show everything" is the empty
 *  default and a fresh visitor gets the whole atlas without us writing anything. */
function initialHiddenLayers(): string[] {
  if (typeof window === "undefined") return [];
  return (window.localStorage.getItem("via.map.hiddenLayers") ?? "").split(",").filter(Boolean);
}

/**
 * Which Vietnam the map draws: the 34 provinces of 1 July 2025 (default) or the 63 before it.
 * Only the borders change — content stays keyed by the old provinces either way.
 */
export type MapEra = "2025" | "legacy";

function initialMapEra(): MapEra {
  if (typeof window === "undefined") return "2025";
  return window.localStorage.getItem("via.map.era") === "legacy" ? "legacy" : "2025";
}

interface UIState {
  theme: Theme;
  searchOpen: boolean;
  aiOpen: boolean;
  passportOpen: boolean;
  /** The personal sheet ("Cá nhân", 049): account, passport, language, theme, country. */
  settingsOpen: boolean;
  /** Destination id pending a check-in flow, or null. */
  checkinTarget: string | null;
  /** Dish id whose "contribute a real photo" sheet is open, or null (050). */
  contributeDishId: string | null;
  /**
   * Gallery lightbox: the tiles being viewed and which one is showing. Null when closed.
   * Only tiles that actually have a photo are ever put here — a gradient has nothing to enlarge.
   */
  lightbox: { images: { seed: string; caption: string; alt: string }[]; index: number } | null;
  /** Map layers switched OFF. Empty = show everything (see `src/lib/map/layers.ts`). */
  hiddenMapLayers: string[];
  mapEra: MapEra;
  /**
   * The mobile sheet is expanded (88%) rather than at its peek. Written by ResponsivePanel, the
   * only thing that knows; the map camera reads it to keep its focus in sight (fitView.sheetShift).
   */
  sheetFull: boolean;
  setSheetFull: (v: boolean) => void;

  toggleTheme: () => void;
  applyTheme: () => void;
  setSearchOpen: (v: boolean) => void;
  setAiOpen: (v: boolean) => void;
  setPassportOpen: (v: boolean) => void;
  setSettingsOpen: (v: boolean) => void;
  openCheckin: (destinationId: string) => void;
  closeCheckin: () => void;
  openContribute: (dishId: string) => void;
  closeContribute: () => void;
  openLightbox: (images: { seed: string; caption: string; alt: string }[], index: number) => void;
  closeLightbox: () => void;
  setLightboxIndex: (index: number) => void;
  toggleMapLayer: (layer: string) => void;
  showAllMapLayers: () => void;
  setMapEra: (era: MapEra) => void;
}

export const useUIStore = create<UIState>((set, get) => ({
  theme: initialTheme(),
  searchOpen: false,
  aiOpen: false,
  passportOpen: false,
  settingsOpen: false,
  checkinTarget: null,
  contributeDishId: null,
  lightbox: null,
  hiddenMapLayers: initialHiddenLayers(),
  mapEra: initialMapEra(),
  sheetFull: false,
  setSheetFull: (v) => set({ sheetFull: v }),

  setMapEra: (era) => {
    set({ mapEra: era });
    if (era === "legacy") window.localStorage.setItem("via.map.era", era);
    else window.localStorage.removeItem("via.map.era");
  },

  openLightbox: (images, index) => set({ lightbox: { images, index } }),
  closeLightbox: () => set({ lightbox: null }),
  setLightboxIndex: (index) => {
    const lb = get().lightbox;
    if (lb) set({ lightbox: { ...lb, index } });
  },

  toggleMapLayer: (layer) => {
    const hidden = get().hiddenMapLayers;
    const next = hidden.includes(layer) ? hidden.filter((l) => l !== layer) : [...hidden, layer];
    set({ hiddenMapLayers: next });
    window.localStorage.setItem("via.map.hiddenLayers", next.join(","));
  },

  showAllMapLayers: () => {
    set({ hiddenMapLayers: [] });
    window.localStorage.removeItem("via.map.hiddenLayers");
  },

  toggleTheme: () => {
    const next: Theme = get().theme === "light" ? "dark" : "light";
    set({ theme: next });
    window.localStorage.setItem("via.theme", next);
    get().applyTheme();
  },

  applyTheme: () => {
    const { theme } = get();
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
  },

  setSearchOpen: (v) => set({ searchOpen: v }),
  setAiOpen: (v) => set({ aiOpen: v }),
  setPassportOpen: (v) => set({ passportOpen: v }),
  setSettingsOpen: (v) => set({ settingsOpen: v }),
  openCheckin: (destinationId) => set({ checkinTarget: destinationId, aiOpen: false }),
  closeCheckin: () => set({ checkinTarget: null }),
  openContribute: (dishId) => set({ contributeDishId: dishId, aiOpen: false }),
  closeContribute: () => set({ contributeDishId: null }),
}));
