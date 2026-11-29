import { useEffect, useMemo, useRef } from "react";
import { motion, motionValue, type MotionValue } from "motion/react";
import { useLivingStore } from "@/lib/store/useLivingStore";
import { Label } from "./MapLabel";
import { placeAround } from "./labelCollision";
import { heartbeatGlow } from "./heartbeat";

interface Camera {
  x: MotionValue<number>;
  y: MotionValue<number>;
  scale: MotionValue<number>;
}

interface Props {
  labels: { id: string; name: string; cx: number; cy: number }[];
  /** Destinations in map space: the ones with a live glow are spots a name should not cover. */
  places: readonly { id: string; x: number; y: number }[];
  /**
   * Name pills on the map (a dish's restaurants) in map space, rendered with `data-map-pill={id}`:
   * a disc on the point with the name hanging to its right (or left, `data-map-pill-left`).
   * A region name never covers one: the pill is what the reader opened the map for.
   */
  pills: readonly { id: string; x: number; y: number }[];
  invK: MotionValue<number>;
  cam: Camera;
  /** The map container: label and controls rectangles are measured relative to it. */
  containerRef: React.RefObject<HTMLDivElement | null>;
  /** The zoom/layers/locate column on the right edge. */
  controlsRef: React.RefObject<HTMLDivElement | null>;
  /** The overview hint pill at the bottom, while it shows. */
  hintRef: React.RefObject<HTMLSpanElement | null>;
}

interface Slot {
  dx: MotionValue<number>;
  dy: MotionValue<number>;
  opacity: MotionValue<number>;
}

/**
 * Region names at the overview.
 *
 * Korea's seven regions are packed into a country a third the length of Vietnam, and at the
 * overview their names are wider than the regions they name: on a phone "VUNG THU DO SEOUL" ran
 * into "GANGWON" and "HONAM (JEOLLA)" into the Busan name. So all names are placed together, in
 * screen space, on every camera move (labelCollision.placeAround): each steps a little away from
 * its centroid until it clears the names already placed, the control column, the hint and any
 * restaurant pill, preferring spots that leave the live place glows uncovered; a name with nowhere
 * to go is hidden. Placement writes motion values directly, without a React render.
 */
export function RegionLabels({ labels, places, pills, invK, cam, containerRef, controlsRef, hintRef }: Props) {
  const heartbeats = useLivingStore((s) => s.heartbeats);
  const glows = useMemo(() => places.filter((p) => heartbeatGlow(heartbeats[p.id])), [places, heartbeats]);
  const els = useRef(new Map<string, HTMLSpanElement>());
  // One set of motion values per label id, kept across renders.
  const slots = useRef(new Map<string, Slot>());
  const slotFor = (id: string) => {
    let s = slots.current.get(id);
    if (!s) {
      s = { dx: motionValue(0), dy: motionValue(0), opacity: motionValue(1) };
      slots.current.set(id, s);
    }
    return s;
  };

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const box = containerRef.current?.getBoundingClientRect();
      const ctl = controlsRef.current?.getBoundingClientRect();
      const hint = hintRef.current?.getBoundingClientRect();
      if (!box) return;
      const rel = (r: DOMRect) => ({ x0: r.left - box.left, y0: r.top - box.top, x1: r.right - box.left, y1: r.bottom - box.top });
      const k = cam.scale.get();
      const ox = cam.x.get();
      const oy = cam.y.get();
      const items = labels.flatMap((r) => {
        const el = els.current.get(r.id);
        if (!el) return [];
        // The span is counter-scaled, so its layout size IS its screen size. A word longer than
        // the wrap width overflows the box, so take the scroll width.
        const w = Math.max(el.offsetWidth, el.scrollWidth);
        // Longest names first: they have the fewest spots that fit, the short ones move around them.
        return [{ id: r.id, x: ox + r.cx * k, y: oy + r.cy * k, w, h: el.offsetHeight, priority: w }];
      });
      // Pills are counter-scaled, so their layout size is their screen size; the centre comes from
      // the camera rather than a measured rect, which may still be a frame behind it.
      const pillAt = new Map(pills.map((p) => [p.id, p]));
      const pillRects = [...(containerRef.current?.querySelectorAll<HTMLElement>("[data-map-pill]") ?? [])].flatMap((el) => {
        const p = pillAt.get(el.dataset.mapPill ?? "");
        if (!p) return [];
        const cx = ox + p.x * k;
        const cy = oy + p.y * k;
        // The disc sits on the point; the name runs right of it, or left (`data-map-pill-left`).
        const x0 = el.dataset.mapPillLeft ? cx + el.offsetHeight / 2 - el.offsetWidth : cx - el.offsetHeight / 2;
        return [{ x0, y0: cy - el.offsetHeight / 2, x1: x0 + el.offsetWidth, y1: cy + el.offsetHeight / 2 }];
      });
      const placed = placeAround(items, {
        obstacles: ctl ? [rel(ctl)] : [],
        blocked: [...(hint ? [rel(hint)] : []), ...pillRects],
        points: glows.map((p) => ({ x: ox + p.x * k, y: oy + p.y * k })),
      });
      for (const [id, p] of placed) {
        const s = slotFor(id);
        // Offsets are applied inside the camera's scaled layer, so they go back to map units.
        s.dx.set(p.dx / k);
        s.dy.set(p.dy / k);
        s.opacity.set(p.hidden ? 0 : 1);
      }
    };
    const sched = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const unsub = [cam.x.on("change", sched), cam.y.on("change", sched), cam.scale.on("change", sched)];
    // Size changes too: fonts arriving, the phone rotating, the side panel moving the controls.
    const ro = new ResizeObserver(sched);
    for (const el of els.current.values()) ro.observe(el);
    if (containerRef.current) ro.observe(containerRef.current);
    update();
    return () => {
      unsub.forEach((u) => u());
      ro.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cam.x, cam.y, cam.scale, containerRef, controlsRef, hintRef, labels, glows, pills]);

  return labels.map((r) => {
    const s = slotFor(r.id);
    return (
      <Label key={r.id} x={r.cx} y={r.cy} invK={invK} dx={s.dx} dy={s.dy}>
        {/* On a phone the longest names, one line at 0.2em tracking, ran off the screen edge, so
            there they wrap onto two centred lines with tighter tracking. */}
        <motion.span
          ref={(el: HTMLSpanElement | null) => {
            if (el) els.current.set(r.id, el);
            else els.current.delete(r.id);
          }}
          style={{ opacity: s.opacity }}
          className="map-label-halo block w-max max-w-[10.5rem] text-center font-display text-[13px] font-semibold uppercase leading-tight tracking-[0.12em] text-foreground/80 transition-opacity duration-200 md:max-w-none md:whitespace-nowrap md:tracking-[0.2em]"
        >
          {r.name}
        </motion.span>
      </Label>
    );
  });
}
