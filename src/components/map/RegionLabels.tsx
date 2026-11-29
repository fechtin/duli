import { useEffect, useRef } from "react";
import { useMotionValue, type MotionValue } from "motion/react";
import { Label } from "./MapLabel";
import { nudgeLeftOf } from "./labelCollision";

interface Camera {
  x: MotionValue<number>;
  y: MotionValue<number>;
  scale: MotionValue<number>;
}

interface Props {
  labels: { id: string; name: string; cx: number; cy: number }[];
  invK: MotionValue<number>;
  cam: Camera;
  /** The map container: label and controls rectangles are measured relative to it. */
  containerRef: React.RefObject<HTMLDivElement | null>;
  /** The zoom/layers/locate column on the right edge. */
  controlsRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Region names at the overview. On a phone the country fills the width and the control column
 * sits over its south-east coast, which is exactly where the Central Highlands name lands. A
 * label that would run under the controls steps left until it clears them; everything else
 * stays on its centroid. Recomputed on every camera move, without a React render.
 */
export function RegionLabels({ labels, invK, cam, containerRef, controlsRef }: Props) {
  return (
    <>
      {/* On a phone the country is a tall, narrow shape and the longest region names, one line at
          0.2em tracking, ran off the screen edge, so there the names wrap onto two centred lines
          with tighter tracking. */}
      {labels.map((r) => (
        <RegionLabel key={r.id} r={r} invK={invK} cam={cam} containerRef={containerRef} controlsRef={controlsRef} />
      ))}
    </>
  );
}

function RegionLabel({
  r,
  invK,
  cam,
  containerRef,
  controlsRef,
}: Omit<Props, "labels"> & { r: Props["labels"][number] }) {
  const textRef = useRef<HTMLSpanElement>(null);
  const dx = useMotionValue(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = textRef.current;
      const box = containerRef.current?.getBoundingClientRect();
      const ctl = controlsRef.current?.getBoundingClientRect();
      if (!el || !box || !ctl) return;
      const k = cam.scale.get();
      // The span is counter-scaled, so its layout size IS its screen size.
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const sx = cam.x.get() + r.cx * k;
      const sy = cam.y.get() + r.cy * k;
      const shift = nudgeLeftOf(
        { x0: sx - w / 2, y0: sy - h / 2, x1: sx + w / 2, y1: sy + h / 2 },
        { x0: ctl.left - box.left, y0: ctl.top - box.top, x1: ctl.right - box.left, y1: ctl.bottom - box.top },
      );
      dx.set(shift / k);
    };
    const sched = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const unsub = [cam.x.on("change", sched), cam.y.on("change", sched), cam.scale.on("change", sched)];
    // Size changes too: fonts arriving, the phone rotating, the side panel moving the controls.
    const ro = new ResizeObserver(sched);
    if (textRef.current) ro.observe(textRef.current);
    if (containerRef.current) ro.observe(containerRef.current);
    update();
    return () => {
      unsub.forEach((u) => u());
      ro.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [cam.x, cam.y, cam.scale, containerRef, controlsRef, r.cx, r.cy, dx]);

  return (
    <Label x={r.cx} y={r.cy} invK={invK} dx={dx}>
      <span
        ref={textRef}
        className="map-label-halo block w-max max-w-[10.5rem] text-center font-display text-[13px] font-semibold uppercase leading-tight tracking-[0.12em] text-foreground/80 md:max-w-none md:whitespace-nowrap md:tracking-[0.2em]"
      >
        {r.name}
      </span>
    </Label>
  );
}
