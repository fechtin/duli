import { useMemo } from "react";
import type { MotionValue } from "motion/react";
import { UtensilsCrossed } from "lucide-react";
import type { Restaurant } from "@/lib/types";
import { cn } from "@/lib/utils/cn";
import { fanOut, type Offset } from "@/lib/map/fanOut";
import { Label } from "./MapLabel";
import { placeLabelSides, type LabelCandidate, type Rect } from "./labelCollision";
import { textWidth } from "./labelMetrics";
import { markerSize, type MarkerDestination } from "./DestinationMarkers";

export type MapRestaurant = Pick<Restaurant, "id" | "name" | "lng" | "lat"> & {
  /** Map space. */
  x: number;
  y: number;
};

/**
 * Pill geometry in screen px, mirrored from the classes below. The disc is a 24px utensil badge
 * in 2px of padding and a 1px border, so a collapsed pill is a 30px circle centred on the point.
 * The name hangs to its right: a 6px gap, then the name (11px semibold, max-w 8rem), 10px of
 * right padding and the border.
 */
const DISC = 30;
const nameWidth = (r: MapRestaurant) => Math.min(128, textWidth(r.name, "600 11px")) + 11;
/** Discs closer than this (screen px, centre to centre) are fanned out, as trip stops are. */
const FAN_DIST = 36;

export interface PillLayout {
  /** Screen-px shift of each fanned-out disc from its true point; absent when it has room. */
  offsets: Map<string, Offset>;
  /** Restaurants whose name shows, each mapped to whether it hangs left of its disc. */
  named: Map<string, boolean>;
  /** The pills as drawn, as fixed obstacles for the place and province names placed after them. */
  obstacles: LabelCandidate[];
}

const discAt = (id: string, x: number, y: number): LabelCandidate => ({ id: `rd:${id}`, x, y, w: DISC + 4, h: DISC + 4, priority: Infinity });
const nameAt = (r: MapRestaurant, x: number, y: number, priority: number, left = false): LabelCandidate => {
  const w = nameWidth(r);
  const ox = DISC / 2 + 6 + w / 2;
  return { id: r.id, x, y, w, h: DISC + 4, ox: left ? -ox : ox, priority, flip: true };
};

/**
 * Restaurant pill layout at camera scale `k`, the same rules as trip stops (TripStopBadges):
 * discs that would stack are fanned out on a ring, then every disc is a fixed obstacle (a name
 * must never hide a restaurant) and names go in the dish's own ranking order; a name that would
 * touch a disc or a name already placed is left out, and that pill shows it on hover or focus.
 *
 * While a dish is open its restaurants are the subject of the map, so they place first: only
 * `fixed` (the selected place) is ahead of them, and place markers yield to `obstacles`. A name
 * that would cross `frame` (the part of the map left visible) hangs left of its disc instead, or
 * is left out when that crosses it too.
 */
export function layoutPills(pills: readonly MapRestaurant[], k: number, fixed: readonly LabelCandidate[] = [], frame: Rect | null = null): PillLayout {
  const offsets = fanOut(pills, k, FAN_DIST);
  const drawn = pills.map((r) => {
    const o = offsets.get(r.id);
    return o ? { ...r, x: r.x + o.dx / k, y: r.y + o.dy / k } : r;
  });
  const discs = drawn.map((r) => discAt(r.id, r.x, r.y));
  const shown = placeLabelSides([...fixed.map((f) => ({ ...f, priority: Infinity })), ...discs, ...drawn.map((r, i) => nameAt(r, r.x, r.y, -i))], k, frame);
  const named = new Map(pills.flatMap((r) => (shown.has(r.id) ? [[r.id, shown.get(r.id)!] as const] : [])));
  const obstacles = [...discs, ...drawn.filter((r) => named.has(r.id)).map((r) => ({ ...nameAt(r, r.x, r.y, Infinity, named.get(r.id)), id: `rn:${r.id}` }))];
  return { offsets, named, obstacles };
}

const EMPTY: PillLayout = { offsets: new Map(), named: new Map(), obstacles: [] };

/** `layoutPills` with the selected place marker (if on screen) ahead of the pills. */
export function usePillLayout(pills: readonly MapRestaurant[], markers: readonly MarkerDestination[], labelK: number, frame: Rect | null, selectedId: string | null): PillLayout {
  return useMemo(() => {
    if (!pills.length) return EMPTY;
    const sel = markers.find((d) => d.id === selectedId);
    return layoutPills(pills, labelK, sel ? [{ id: `m:${sel.id}`, x: sel.x, y: sel.y, ...markerSize(sel, true), priority: Infinity }] : [], frame);
  }, [pills, markers, labelK, frame, selectedId]);
}

interface Props {
  items: readonly MapRestaurant[];
  layout: PillLayout;
  invK: MotionValue<number>;
  onSelect: (r: MapRestaurant) => void;
}

/**
 * Restaurant pills, visible while a dish is open (026 §Food Explorer Map). The utensil disc sits
 * ON the restaurant and the name hangs to its right, as on a trip stop. Centred pills used to
 * cover the place pills around them ("Cao lau Thanh" over "Pho co Hoi An") and each other, and a
 * 300x zoom was the only thing that pulled them apart. Rendered with `data-map-pill` so region
 * names (RegionLabels) step out of their way.
 */
export function RestaurantPills({ items, layout, invK, onSelect }: Props) {
  return items.map((r) => {
    const fan = layout.offsets.get(r.id);
    const hasName = layout.named.has(r.id);
    const left = hasName && layout.named.get(r.id);
    return (
      <Label key={`rest-${r.id}`} x={r.x} y={r.y} invK={invK} z={hasName ? 26 : 25} className="hover:!z-[29] focus-within:!z-[29]">
        {/* An invisible box the size of the collapsed pill is what the Label centres on the point;
            the button lays its disc exactly over it and lets the name run off to the right, or to
            the left where the right side is covered. */}
        <div className="relative" style={fan && { transform: `translate(${fan.dx}px, ${fan.dy}px)` }}>
          {fan && (
            <svg aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 overflow-visible" width="0" height="0">
              <line x1={0} y1={0} x2={-fan.dx} y2={-fan.dy} stroke="var(--color-accent)" strokeWidth={1.5} />
              <circle cx={-fan.dx} cy={-fan.dy} r={3} fill="var(--color-accent)" stroke="var(--color-surface)" strokeWidth={1} />
            </svg>
          )}
          <span aria-hidden className="invisible block h-[30px] w-[30px]" />
          <button
            aria-label={r.name}
            data-map-pill={r.id}
            data-map-pill-left={left || undefined}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(r);
            }}
            className={cn(
              "group absolute top-1/2 flex -translate-y-1/2 items-center whitespace-nowrap rounded-full border border-accent/50 bg-surface/95 p-0.5 shadow-[var(--shadow-e2)] backdrop-blur transition-transform duration-150 hover:scale-[1.06]",
              left ? "right-0 flex-row-reverse" : "left-0",
              hasName ? (left ? "gap-1.5 pl-2.5" : "gap-1.5 pr-2.5") : "hover:gap-1.5 hover:pr-2.5 focus-visible:gap-1.5 focus-visible:pr-2.5",
            )}
          >
            <span className="grid h-6 w-6 place-items-center rounded-full bg-accent/15 text-accent">
              <UtensilsCrossed size={13} />
            </span>
            <span className={cn("max-w-[8rem] truncate text-[11px] font-semibold text-foreground", !hasName && "hidden group-hover:block group-focus-visible:block")}>
              {r.name}
            </span>
          </button>
        </div>
      </Label>
    );
  });
}
