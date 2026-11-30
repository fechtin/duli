import { useEffect, useState } from "react";
import type { MotionValue } from "motion/react";
import { coveredInsets, type Box, type Insets } from "./fitView";
import type { MapModel } from "./projection";
import { zoomLevel } from "./zoomLevel";
import { useUIStore } from "@/lib/store/useUIStore";

interface Camera {
  containerRef: React.RefObject<HTMLDivElement | null>;
  size: React.RefObject<{ w: number; h: number }>;
  baseK: React.RefObject<number>;
  scale: MotionValue<number>;
  x: MotionValue<number>;
  y: MotionValue<number>;
}

/**
 * `coveredInsets` for the live map container, with the side panel at its CSS width. Framing asks
 * for the resting sheet (the default); only what is on screen right now passes `sheetFull`.
 */
export function stageInsets(cam: Camera, panelOpen: boolean, hint = false, sheetFull = false): Insets {
  const el = cam.containerRef.current;
  const panelW = el ? parseFloat(getComputedStyle(el).getPropertyValue("--panel-w")) || 0 : 0;
  return coveredInsets(cam.size.current.w, cam.size.current.h, panelOpen, panelW, hint, sheetFull);
}

/** Screen px of the cull box beyond each container edge: markers just off screen are already there. */
const CULL_PAD = 96;
/**
 * Skip moves under this many SCREEN px. A fixed 6 map units was 280px at city zoom, so a framed
 * trip day kept a stale box and culled its own last stops.
 */
const CULL_TOL = 24;
/** The visible frame follows the camera closer than the cull box: a name near an edge is decided by it. */
const FRAME_TOL = 6;

const near = (a: Box | null, b: Box, tol: number) =>
  !!a && [a.x0 - b.x0, a.y0 - b.y0, a.x1 - b.x1, a.y1 - b.y1].every((d) => Math.abs(d) < tol);

/**
 * What the camera shows, for the layers that place things on screen, recomputed on camera moves
 * (rAF-throttled):
 * - `vp`: the map-space box to cull markers and labels to (Bible 005 §20), padded past the edges;
 * - `labelK`: the camera scale for label collision, quantised to ~4% steps so a zoom gesture
 *   re-places names a handful of times rather than every frame;
 * - `frame`: the map-space box the reader can actually see, the container minus `coveredInsets`
 *   (side panel, sheet peek, search bar). No name may cross it (labelCollision.placeLabelSides).
 *   With the sheet expanded that is the strip above it.
 * It also reports the zoom level (`onZoomLevel`), measured in the frame at the sheet's peek
 * (zoomLevel.ts): expanding the sheet does not bring the camera any closer, and measured in the
 * strip every view would read as street level.
 */
export function useMapViewport(cam: Camera, model: MapModel | null, panelOpen: boolean, onZoomLevel: (level: number) => void) {
  const [vp, setVp] = useState<Box | null>(null);
  const [frame, setFrame] = useState<Box | null>(null);
  const [labelK, setLabelK] = useState(1);
  const sheetFull = useUIStore((s) => s.sheetFull);

  useEffect(() => {
    if (!model) return;
    let raf = 0;
    let pending = false;
    const update = () => {
      pending = false;
      const k = cam.scale.get();
      const x = cam.x.get();
      const y = cam.y.get();
      const { w, h } = cam.size.current;
      const ins = stageInsets(cam, panelOpen, false, sheetFull);
      const rest = stageInsets(cam, panelOpen);
      const cull = { x0: (-x - CULL_PAD) / k, y0: (-y - CULL_PAD) / k, x1: (w - x + CULL_PAD) / k, y1: (h - y + CULL_PAD) / k };
      const seen = { x0: (ins.left - x) / k, y0: (ins.top - y) / k, x1: (w - ins.right - x) / k, y1: (h - ins.bottom - y) / k };
      setLabelK((prev) => (Math.abs(Math.log(k / prev)) > 0.04 ? k : prev));
      setVp((prev) => (near(prev, cull, CULL_TOL / k) ? prev : cull));
      setFrame((prev) => (near(prev, seen, FRAME_TOL / k) ? prev : seen));
      onZoomLevel(zoomLevel(k, cam.baseK.current, w - rest.left - rest.right, h - rest.top - rest.bottom, model.width, model.height));
    };
    const sched = () => {
      if (!pending) {
        pending = true;
        raf = requestAnimationFrame(update);
      }
    };
    const unsub = [cam.x.on("change", sched), cam.y.on("change", sched), cam.scale.on("change", sched)];
    update();
    return () => {
      unsub.forEach((u) => u());
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cam.x, cam.y, cam.scale, cam.size, model, panelOpen, sheetFull, onZoomLevel]);

  return { vp, frame, labelK };
}
