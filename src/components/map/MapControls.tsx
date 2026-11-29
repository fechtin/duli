import { Minus, Plus, Locate } from "lucide-react";
import { useT } from "@/lib/i18n";
import { cn } from "@/lib/utils/cn";
import { MapLayerFilter } from "./MapLayerFilter";

export function MapControls({
  ref,
  onZoomIn,
  onZoomOut,
  onReset,
  panelOpen,
}: {
  /** Region labels measure this column to stay out from under it (RegionLabels). */
  ref?: React.Ref<HTMLDivElement>;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
  /** The desktop side panel is showing, so the right edge of the visible map has moved. */
  panelOpen: boolean;
}) {
  const t = useT();
  return (
    <div
      ref={ref}
      className={cn(
        // The controls belong to the right edge of the VISIBLE map, not of the container. With the
        // panel open they were rendered underneath it — measured at x 1374–1418 behind a panel
        // spanning 1040–1440, so zoom, reset and the layer filter were all unreachable.
        // Mobile is untouched: there the panel is a bottom sheet, not a right column.
        "absolute bottom-24 right-4 z-20 flex flex-col gap-2.5 transition-[right] duration-300 md:bottom-6",
        panelOpen ? "md:right-[calc(var(--panel-w)+1.25rem)]" : "md:right-5",
      )}
      // The controls sit inside the map's own gesture surface, which listens for pointer-down to
      // start a pan. Without this, reaching for zoom or the layer filter also grabs the map and a
      // few pixels of finger travel slide the whole atlas under your hand.
      onPointerDown={(e) => e.stopPropagation()}
      onPointerMove={(e) => e.stopPropagation()}
    >
      <div className="flex flex-col overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] text-[color:var(--glass-text)] shadow-[var(--glass-shadow)] backdrop-blur-xl">
        <button aria-label={t("map.zoomIn")} onClick={onZoomIn} className="grid h-11 w-11 place-items-center transition-colors hover:bg-[var(--glass-hover)] active:text-[color:var(--glass-gold)]">
          <Plus size={19} />
        </button>
        <div className="mx-2.5 h-px bg-[var(--glass-border)]" />
        <button aria-label={t("map.zoomOut")} onClick={onZoomOut} className="grid h-11 w-11 place-items-center transition-colors hover:bg-[var(--glass-hover)] active:text-[color:var(--glass-gold)]">
          <Minus size={19} />
        </button>
      </div>
      <MapLayerFilter />
      <button
        aria-label={t("map.reset")}
        onClick={onReset}
        className="grid h-11 w-11 place-items-center rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] text-[color:var(--glass-text)] shadow-[var(--glass-shadow)] backdrop-blur-xl transition-colors hover:bg-[var(--glass-hover)] hover:text-[color:var(--glass-gold)]"
      >
        <Locate size={19} />
      </button>
    </div>
  );
}
