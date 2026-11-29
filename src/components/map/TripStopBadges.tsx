import { useMemo } from "react";
import type { MotionValue } from "motion/react";
import { tripDayColor } from "@/lib/map/tripPalette";
import { StopLabel } from "@/components/trip/primitives";
import { cn } from "@/lib/utils/cn";
import { Label } from "./MapLabel";
import { FAN_DIST, fanOut } from "@/lib/map/fanOut";
import { placeLabelSides, type LabelCandidate, type Rect } from "./labelCollision";
import { textWidth } from "./labelMetrics";

export interface TripBadge {
  id: string;
  name: string;
  order: number;
  day: number;
  /** Map space. */
  x: number;
  y: number;
  lng: number;
  lat: number;
  provinceSlug: string;
}

/**
 * Badge geometry in screen px, mirrored from the classes below. The numbered disc is h-6 with
 * px-1.5 around 11px bold digits and a 2px surface ring. The name hangs to its right: a 6px gap,
 * the name (max-w 7rem), 10px of right padding and a 1px border, in a 30px tall pill.
 */
const DISC = 24;
const discWidth = (b: TripBadge) => Math.max(DISC, 12 + textWidth(`${b.day}.${b.order}`, "700 11px"));
const nameWidth = (b: TripBadge) => Math.min(112, textWidth(b.name, "600 11px")) + 11;

/**
 * The day's discs are fixed obstacles (a name must never hide a stop), then names go in visiting
 * order; a name that would touch a disc or a name already placed, or cross `frame` (the part of
 * the map left visible), hangs to the left of its disc instead, and is left out when that side
 * fails too. The selected stop always keeps its name, as the selected place does. Returns the
 * named stops, each mapped to whether its name hangs left. Pure apart from the cached text metrics.
 */
export function placeStopNames(day: readonly TripBadge[], k: number, selectedId: string | null, frame: Rect | null = null): Map<string, boolean> {
  const discs: LabelCandidate[] = day.map((b) => ({ id: `disc:${b.id}`, x: b.x, y: b.y, w: discWidth(b) + 4, h: DISC + 4, priority: Infinity }));
  const names: LabelCandidate[] = day.map((b) => {
    const w = nameWidth(b);
    return { id: b.id, x: b.x, y: b.y, w, h: DISC + 6, ox: discWidth(b) / 2 + 6 + w / 2, priority: b.id === selectedId ? Infinity : -b.order, flip: true };
  });
  const shown = placeLabelSides([...discs, ...names], k, frame);
  for (const d of discs) shown.delete(d.id);
  return shown;
}

interface Props {
  badges: TripBadge[];
  /** 0 = whole route. */
  activeDay: number;
  dark: boolean;
  /** Camera scale, quantised by the caller. */
  labelK: number;
  /** The part of the map left visible, in map units (useMapViewport). */
  frame: Rect | null;
  selectedId: string | null;
  invK: MotionValue<number>;
  onSelect: (b: TripBadge) => void;
}

/**
 * Where each stop's disc is drawn: the stops of the active day (every stop, on the whole route)
 * that would stack at this zoom are fanned out on a ring. Names are then placed against the discs
 * where they are DRAWN, not where the stops stand.
 */
export function layoutStops(badges: readonly TripBadge[], activeDay: number, k: number, selectedId: string | null, frame: Rect | null = null) {
  const lit = badges.filter((b) => activeDay === 0 || b.day === activeDay);
  const offsets = fanOut(lit, k, FAN_DIST);
  const drawn = lit.map((b) => {
    const o = offsets.get(b.id);
    return o ? { ...b, x: b.x + o.dx / k, y: b.y + o.dy / k } : b;
  });
  const named = activeDay === 0 ? new Map<string, boolean>() : placeStopNames(drawn, k, selectedId, frame);
  return { offsets, named };
}

/**
 * Trip stop badges. HTML in a <Label>, not SVG: every point-anchored chip in this app is
 * counter-scaled HTML so it keeps a constant screen size, while SVG is reserved for geometry that
 * should scale with the map.
 *
 * Deliberately NOT gated on the marker zoom: a five-day route is read at overview zoom, where
 * ordinary markers are hidden (the caller shows only the active day's badges down there).
 *
 * The badge reads `day.order`, not `order` (see `StopLabel`): a bare `2` next to another bare `2`
 * in a different hue is a puzzle, not a label.
 *
 * The numbered disc sits ON the stop, where the route line ends, and the name hangs to its right.
 * The whole pill used to be centred on the stop, so the route ended under the name, and two
 * named stops close together simply stacked: Chua Cau stands two hundred metres from the middle
 * of Hoi An's old town, so "1.2 Pho co Hoi An" lay under "1.3 Chua Cau" with only its last
 * letter sticking out. Names now go through placeStopNames; a stop that loses keeps its disc and
 * shows its name on hover or keyboard focus. Stops too close to separate even then are fanned out
 * (layoutStops) with a leader back to the true spot.
 */
export function TripStopBadges({ badges, activeDay, dark, labelK, frame, selectedId, invK, onSelect }: Props) {
  const { offsets, named } = useMemo(
    () => layoutStops(badges, activeDay, labelK, selectedId, frame),
    [badges, activeDay, labelK, selectedId, frame],
  );

  return badges.map((b) => {
    const fan = offsets.get(b.id);
    const onDay = activeDay === 0 || activeDay === b.day;
    // The whole-route view is about SHAPE; the day view is about detail. Labelling all thirteen
    // stops at once buried the city centre under its own captions.
    const inDay = activeDay !== 0 && activeDay === b.day;
    const showName = inDay && named.has(b.id);
    const left = showName && named.get(b.id);
    const c = tripDayColor(b.day - 1, dark);
    // Another day's stop, while one day is selected: a plain dot at the stop, under everything of
    // the selected day. Drawn as a full numbered disc it stacked with its own day's discs on top of
    // and around the selected stops (it is never fanned, never an obstacle for their names), and
    // in a city with stops on several days that pile was the loudest thing on the map.
    if (!onDay) {
      return (
        <Label key={`trip-${b.id}`} x={b.x} y={b.y} invK={invK} z={18}>
          <span
            aria-hidden
            className="pointer-events-none block h-2 w-2 rounded-full opacity-70"
            style={{ background: c.line, boxShadow: "0 0 0 1.5px var(--color-surface)" }}
          />
        </Label>
      );
    }
    const disc = (
      <span
        className="grid h-6 min-w-6 place-items-center rounded-full px-1.5 text-[11px] font-bold"
        style={{ background: c.line, color: c.ink, boxShadow: "0 0 0 2px var(--color-surface), var(--shadow-e2)" }}
      >
        <StopLabel day={b.day} order={b.order} />
      </span>
    );
    return (
      <Label
        key={`trip-${b.id}`}
        x={b.x}
        y={b.y}
        invK={invK}
        z={showName ? 28 : 27}
        className={inDay ? "hover:!z-[29] focus-within:!z-[29]" : undefined}
      >
        {/* An invisible copy of the disc sizes the box the Label centres on the stop; the button
            lays its own disc exactly over it (offset by its 1px border and 2px padding) and lets
            the name run off to the right, or to the left where the right side is covered. */}
        <div className="relative" style={fan && { transform: `translate(${fan.dx}px, ${fan.dy}px)` }}>
          {/* A fanned-out disc keeps a leader back to where the stop really is. */}
          {fan && (
            <svg aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 overflow-visible" width="0" height="0">
              <line x1={0} y1={0} x2={-fan.dx} y2={-fan.dy} stroke={c.line} strokeWidth={1.5} />
              <circle cx={-fan.dx} cy={-fan.dy} r={3} fill={c.line} stroke="var(--color-surface)" strokeWidth={1} />
            </svg>
          )}
          <span aria-hidden className="invisible block">
            {disc}
          </span>
          <button
            aria-label={b.name}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(b);
            }}
            className={cn(
              "group absolute top-1/2 flex -translate-y-1/2 items-center whitespace-nowrap rounded-full border py-0.5 pl-0.5 pr-0.5 transition-opacity",
              left ? "-right-[3px] flex-row-reverse" : "-left-[3px]",
              showName
                ? cn("gap-1.5 border-border bg-surface/95 shadow-[var(--shadow-e2)] backdrop-blur", left ? "pl-2.5" : "pr-2.5")
                : inDay
                  ? "border-transparent hover:gap-1.5 hover:border-border hover:bg-surface/95 hover:pr-2.5 focus-visible:gap-1.5 focus-visible:border-border focus-visible:bg-surface/95 focus-visible:pr-2.5"
                  : "border-transparent",
            )}
          >
            {disc}
            {inDay && (
              <span
                className={cn(
                  "max-w-[7rem] truncate text-[11px] font-semibold text-foreground",
                  !showName && "hidden group-hover:block group-focus-visible:block",
                )}
              >
                {b.name}
              </span>
            )}
          </button>
        </div>
      </Label>
    );
  });
}
