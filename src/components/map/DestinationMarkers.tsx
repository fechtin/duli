import { useMemo } from "react";
import type { MotionValue } from "motion/react";
import type { Destination } from "@/lib/types";
import { useLivingStore } from "@/lib/store/useLivingStore";
import { cn } from "@/lib/utils/cn";
import { thumbSeedFor } from "@/lib/media/gallery";
import { PhotoMedallion } from "./PhotoMedallion";
import { Label } from "./MapLabel";
import { placeLabels } from "./labelCollision";
import { heartbeatGlow, rgba } from "./heartbeat";

export type MarkerDestination = Pick<Destination, "id" | "name" | "type" | "lng" | "lat" | "provinceSlug"> & {
  x: number;
  y: number;
  tier: 1 | 2 | 3;
};

/**
 * Pill geometry per tier, mirrored from the classes below: medallion, padding, gap and border in
 * screen px (`chrome`), the text's truncation width (`maxText`) and the pill height.
 */
const PILL = {
  1: { chrome: 50, maxText: 120, h: 38, font: "600 11px" },
  2: { chrome: 42, maxText: 104, h: 30, font: "500 10.5px" },
  3: { chrome: 34, maxText: 88, h: 26, font: "500 10px" },
} as const;

let measureCtx: CanvasRenderingContext2D | null | undefined;
const widthCache = new Map<string, number>();

/** Rendered width of a marker name, via canvas text metrics (cached; ~6px/char without canvas). */
function textWidth(name: string, tier: 1 | 2 | 3): number {
  const key = `${tier}|${name}`;
  const hit = widthCache.get(key);
  if (hit !== undefined) return hit;
  if (measureCtx === undefined) measureCtx = document.createElement("canvas").getContext("2d");
  let w = name.length * 6;
  if (measureCtx) {
    measureCtx.font = `${PILL[tier].font} Inter, ui-sans-serif, system-ui, sans-serif`;
    w = measureCtx.measureText(name).width;
  }
  widthCache.set(key, w);
  return w;
}

interface Props {
  items: MarkerDestination[];
  /** Camera scale, quantised by the caller: placement depends on zoom only, not on pan. */
  labelK: number;
  invK: MotionValue<number>;
  selectedId: string | null;
  tripOpen: boolean;
  onSelect: (d: MarkerDestination) => void;
}

/**
 * Destination markers: illustrated landmark pills.
 *
 * Zoomed into a province, a dozen pills inside a few kilometres around Da Lat stacked into an
 * unreadable pile. Names now go through a screen-space collision pass: the selected place always
 * keeps its name, then featured, then popular/trending, then the live heartbeat score. A marker
 * that loses keeps its medallion (still a button) and shows its name on hover or keyboard focus.
 */
export function DestinationMarkers({ items, labelK, invK, selectedId, tripOpen, onSelect }: Props) {
  const heartbeats = useLivingStore((s) => s.heartbeats);
  const named = useMemo(() => {
    if (tripOpen) return new Set<string>();
    return placeLabels(
      items.map((d) => ({
        id: d.id,
        x: d.x,
        y: d.y,
        w: PILL[d.tier].chrome + Math.min(PILL[d.tier].maxText, textWidth(d.name, d.tier)),
        h: PILL[d.tier].h,
        priority: d.id === selectedId ? Infinity : (4 - d.tier) * 1000 + (heartbeats[d.id]?.score ?? 0),
      })),
      labelK,
    );
  }, [items, labelK, selectedId, tripOpen, heartbeats]);

  return items.map((d) => {
    const isSelected = selectedId === d.id;
    const hb = heartbeats[d.id];
    const isTrending = hb?.signals.includes("trending");
    const isFestival = hb?.signals.includes("festival");
    const isSeasonal = hb?.signals.includes("seasonal");
    const isPerfect = hb?.signals.includes("perfect-weather");
    const glowColor = heartbeatGlow(hb);
    const showPulse = (isTrending || isFestival) && !isSelected;
    const showDot = (isSeasonal || isPerfect) && !isSelected && !showPulse;
    const hasName = named.has(d.id);
    // While a trip is open, off-route places keep their medallion but lose their name: the route
    // has to be the thing you read first, and the name is the part you do not need until you
    // decide to look.
    const nameless = tripOpen || !hasName;
    return (
      // A collapsed marker that is hovered or focused shows its name, so it must also rise above
      // the neighbours it now overlaps.
      <Label key={d.id} x={d.x} y={d.y} invK={invK} z={isSelected ? 30 : hasName ? 20 : 19} className="hover:!z-[29] focus-within:!z-[29]">
        <div className="relative">
          {showPulse && (
            <span
              aria-hidden
              className="heartbeat-ring pointer-events-none absolute inset-0 rounded-full"
              style={{ background: glowColor ? rgba(glowColor, 0.4) : "rgba(22,113,90,0.4)" }}
            />
          )}
          <button
            aria-label={d.name}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(d);
            }}
            className={cn(
              "group flex items-center rounded-full border bg-surface/95 shadow-[var(--shadow-e2)] backdrop-blur transition-all duration-150 hover:-translate-y-0.5 hover:scale-[1.06]",
              tripOpen
                ? "p-0.5"
                : d.tier === 1
                  ? hasName ? "gap-1.5 py-1 pl-1 pr-2.5" : "p-0.5 hover:gap-1.5 hover:pr-2.5 focus-visible:gap-1.5 focus-visible:pr-2.5"
                  : d.tier === 2
                    ? hasName ? "gap-1.5 py-0.5 pl-0.5 pr-2" : "p-0.5 hover:gap-1.5 hover:pr-2 focus-visible:gap-1.5 focus-visible:pr-2"
                    : hasName ? "gap-1 py-0.5 pl-0.5 pr-1.5" : "p-0.5 hover:gap-1 hover:pr-1.5 focus-visible:gap-1 focus-visible:pr-1.5",
              isSelected ? "border-primary ring-2 ring-primary/30" : "border-border",
              // Dimmed, never hidden, while a trip is open — exploring off-route is the whole
              // premise of the atlas. Hover restores full weight.
              tripOpen && !isSelected && "opacity-40 hover:opacity-100",
            )}
          >
            <PhotoMedallion seed={thumbSeedFor(d.id)} type={d.type} tier={d.tier}>
              {showDot && (
                <span
                  aria-hidden
                  className="seasonal-dot absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-surface"
                  style={{ background: glowColor ?? "var(--color-primary)" }}
                />
              )}
              {hb?.seasonalIcon && !showPulse && (
                <span className="absolute -bottom-1 -right-1 text-[9px] leading-none select-none">{hb.seasonalIcon}</span>
              )}
            </PhotoMedallion>
            {!tripOpen && (
              <span
                className={cn(
                  "truncate text-foreground",
                  nameless && "hidden group-hover:block group-focus-visible:block",
                  d.tier === 1
                    ? "max-w-[7.5rem] text-[11px] font-semibold"
                    : d.tier === 2
                      ? "max-w-[6.5rem] text-[10.5px] font-medium"
                      : "max-w-[5.5rem] text-[10px] font-medium",
                )}
              >
                {d.name}
              </span>
            )}
          </button>
        </div>
      </Label>
    );
  });
}
