import { useMemo } from "react";
import type { MotionValue } from "motion/react";
import { Label } from "./MapLabel";
import { placeLabels, type LabelCandidate, type Rect } from "./labelCollision";
import { textWidth } from "./labelMetrics";
import { markerSize, type MarkerDestination } from "./DestinationMarkers";

export interface ProvinceName {
  id: string;
  name: string;
  /** Map space; the name sits a little above it. */
  cx: number;
  cy: number;
  /** Larger provinces keep their name first. */
  area: number;
  selected: boolean;
}

/** Map units the name sits above the centroid, clear of the marker that is often right on it. */
const LIFT = 14;
/** Mirrored from the classes below: 11px medium, 0.04em tracking, one line. */
const FONT = "500 11px";
const TRACKING = 0.44;
const H = 16;
const NONE: readonly LabelCandidate[] = [];

interface Props {
  provinces: ProvinceName[];
  /** Markers on screen and which of them show their name: they own the space, provinces yield. */
  markers: MarkerDestination[];
  named: Set<string>;
  /** Other pills on the map as drawn (an open dish's restaurants), also fixed obstacles. */
  fixed?: readonly LabelCandidate[];
  labelK: number;
  /** The part of the map left visible (useMapViewport): a name crossing it is left out. */
  frame: Rect | null;
  invK: MotionValue<number>;
}

/**
 * Province names at mid zoom, the lowest priority on the map. Place pills used to draw straight
 * over them ("Lam Dong" under a stack of Da Lat pills), and neighbouring names over each other in
 * the dense deltas. Every marker, named or collapsed to its medallion, is a fixed obstacle; then
 * names go largest province first (the selected one ahead of all) and a name that would touch a
 * marker or a name already placed is left out. The land is still there to click.
 */
export function ProvinceLabels({ provinces, markers, named, fixed: pills = NONE, labelK, frame, invK }: Props) {
  const shown = useMemo(() => {
    const fixed: LabelCandidate[] = [...pills, ...markers.map((d) => ({ id: `m:${d.id}`, x: d.x, y: d.y, ...markerSize(d, named.has(d.id)), priority: Infinity }))];
    const names: LabelCandidate[] = provinces.map((p) => ({
      id: p.id,
      x: p.cx,
      y: p.cy - LIFT,
      w: textWidth(p.name, FONT, TRACKING),
      h: H,
      priority: p.selected ? Number.MAX_VALUE : p.area,
    }));
    return placeLabels([...fixed, ...names], labelK, frame);
  }, [provinces, markers, named, pills, labelK, frame]);

  return provinces
    .filter((p) => shown.has(p.id))
    .map((p) => (
      <Label key={p.id} x={p.cx} y={p.cy - LIFT} invK={invK}>
        <span className="map-label-halo whitespace-nowrap text-[11px] font-medium tracking-[0.04em] text-foreground/75">{p.name}</span>
      </Label>
    ));
}
