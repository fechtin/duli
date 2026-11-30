import { useCallback, useEffect, useMemo, useRef } from "react";
import { animate, useMotionValue, useMotionTemplate, useTransform, type AnimationPlaybackControls } from "motion/react";
import { springCamera } from "@/design/motion";
import type { MapModel } from "./projection";
import { boxOf, centreView, fillView, fitView, NO_INSETS, overviewView, sheetShift, type Insets, type View } from "./fitView";
import { useUIStore } from "@/lib/store/useUIStore";
import { mainlandK } from "./zoomLevel";

/**
 * How far in the camera may go, as a multiple of the whole-country fit.
 *
 * 18× was set when the atlas held province-scale landmarks tens of kilometres apart. It is far too
 * shallow now that a province carries eighteen city venues: measured, at 18× one kilometre spans
 * 9.5 screen pixels, so the eight entries inside downtown Đà Nẵng share **14 pixels** while their
 * labels are 120 wide. No amount of label suppression fixes a scale problem.
 *
 * 400× puts a kilometre at roughly 210 pixels, which is the point at which places 500 m apart
 * stop touching. See `CITY_DETAIL_RATIO` (zoomLevel.ts) for what the map stops drawing up there.
 */
const MAX_ZOOM_RATIO = 400;

/**
 * Up to this zoom (× overview) geometry strokes grow with the map as they always have; past it
 * they hold their screen width. See `strokeScale`.
 */
export const STROKE_FULL_RATIO = 2;

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

/** Screen-space camera over a fixed map of `model.width × model.height` px. */
export function useCamera(model: MapModel | null) {
  const containerRef = useRef<HTMLDivElement>(null);
  const k = useMotionValue(1);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const size = useRef({ w: 1, h: 1 });
  const baseK = useRef(1);
  /** The scale of the last country overview: the camera may always zoom out that far. */
  const overviewK = useRef(Infinity);
  const anim = useRef<AnimationPlaybackControls[]>([]);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinchPrev = useRef<{ dist: number; cx: number; cy: number } | null>(null);

  const stopAnim = useCallback(() => {
    anim.current.forEach((a) => a.stop());
    anim.current = [];
  }, []);


  // `baseK` (the mainland filling the container) stays the unit every zoom ratio is measured in;
  // an overview that frames the archipelagos can sit below 0.85 of it, so the floor gives way.
  const limits = useCallback(
    () => ({ min: Math.min(baseK.current * 0.85, overviewK.current), max: baseK.current * MAX_ZOOM_RATIO }),
    [],
  );

  const setK = useCallback(
    (next: number) => {
      const { min, max } = limits();
      k.set(clamp(next, min, max));
    },
    [k, limits],
  );

  // Views are framed at the sheet's peek; while it is expanded they slide up into the strip it
  // leaves (sheetShift). `yTarget` is where `y` is headed, so a snap change mid-glide adds to it.
  const sheetFull = useUIStore((s) => s.sheetFull);
  const shiftY = useRef(0);
  const yTarget = useRef(0);

  /** Move (or glide) the camera to a computed view. */
  const goTo = useCallback(
    (v: View, animated: boolean) => {
      stopAnim();
      const vy = v.y + shiftY.current;
      yTarget.current = vy;
      if (animated) {
        anim.current = [
          animate(k, v.k, springCamera),
          animate(x, v.x, springCamera),
          animate(y, vy, springCamera),
        ];
      } else {
        k.set(v.k);
        x.set(v.x);
        y.set(vy);
      }
    },
    [k, x, y, stopAnim],
  );

  useEffect(() => {
    if (size.current.w === 1) return; // not measured yet: nothing framed to keep in sight
    const next = sheetShift(size.current.w, size.current.h, sheetFull);
    const delta = next - shiftY.current;
    shiftY.current = next;
    if (!delta) return;
    const from = y.isAnimating() ? yTarget.current : y.get();
    yTarget.current = from + delta;
    anim.current.push(animate(y, from + delta, springCamera));
  }, [sheetFull, y]);

  /**
   * Frame map-space points inside the part of the container `insets` leave visible, no closer
   * than `maxRatio` × the overview (see `fitRatioFor`).
   */
  const fitPoints = useCallback(
    (points: readonly (readonly [number, number])[], insets: Insets, pad: Insets, margin: number, maxRatio: number, animated = true) => {
      if (!points.length) return;
      const { w, h } = size.current;
      const { min, max } = limits();
      const maxK = Math.min(max, baseK.current * maxRatio);
      goTo(fitView(boxOf(points), w, h, insets, { pad, margin, minK: min, maxK }), animated);
    },
    [limits, goTo],
  );

  /**
   * The whole country (the archipelagos too, where they cost little: overviewView) in the part
   * of the container `insets` leave visible. Framed in the full container, an open panel hid part of it: the side panel pushed the
   * south under the map controls, and the mobile sheet hid everything below the north.
   */
  const fitAll = useCallback(
    (insets: Insets = NO_INSETS, animated = true) => {
      if (!model) return;
      const { w, h } = size.current;
      const [x0, y0, x1, y1] = model.extent;
      const v = overviewView({ x0, y0, x1, y1 }, { x0: 0, y0: 0, x1: model.width, y1: model.height }, w, h, insets);
      overviewK.current = v.k;
      goTo(v, animated);
    },
    [model, goTo],
  );

  /** Frame a map-space bbox (a province) in the part of the container `insets` leave visible. */
  const focusBox = useCallback(
    (bbox: [number, number, number, number], insets: Insets, animated = true) => {
      const { w, h } = size.current;
      const { min, max } = limits();
      goTo(fillView({ x0: bbox[0], y0: bbox[1], x1: bbox[2], y1: bbox[3] }, w, h, insets, 0.62, min, max), animated);
    },
    [limits, goTo],
  );

  /**
   * Center on a map-space point, in the part of the container `insets` leave visible, at
   * `ratio x overview` zoom (Bible 005 §13 fly-to). `keepCloser` only pans when the camera is
   * already closer than `ratio`.
   */
  const focusPoint = useCallback(
    (px: number, py: number, ratio: number, insets: Insets, animated = true, keepCloser = false) => {
      const { w, h } = size.current;
      const { min, max } = limits();
      const nk = clamp(Math.max(baseK.current * ratio, keepCloser ? k.get() : 0), min, max);
      goTo(centreView(px, py, nk, w, h, insets), animated);
    },
    [k, limits, goTo],
  );

  // Recompute base scale (overview fit) when the container resizes.
  useEffect(() => {
    const el = containerRef.current;
    if (!el || !model) return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      const first = size.current.w === 1;
      size.current = { w: r.width, h: r.height };
      baseK.current = mainlandK(r.width, r.height, model.width, model.height);
      if (first) fitAll(NO_INSETS, false);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [model, fitAll]);

  const local = (e: { clientX: number; clientY: number }) => {
    const r = containerRef.current!.getBoundingClientRect();
    return { px: e.clientX - r.left, py: e.clientY - r.top };
  };

  const zoomAt = useCallback(
    (px: number, py: number, factor: number) => {
      const { min, max } = limits();
      const nk = clamp(k.get() * factor, min, max);
      const wx = (px - x.get()) / k.get();
      const wy = (py - y.get()) / k.get();
      x.set(px - wx * nk);
      y.set(py - wy * nk);
      k.set(nk);
    },
    [k, x, y, limits],
  );

  const onWheel = useCallback(
    (e: React.WheelEvent) => {
      e.preventDefault();
      stopAnim();
      const { px, py } = local(e);
      zoomAt(px, py, Math.exp(-e.deltaY * 0.0016));
    },
    [stopAnim, zoomAt],
  );

  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      (e.target as Element).setPointerCapture?.(e.pointerId);
      pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
      stopAnim();
    },
    [stopAnim],
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      const pts = pointers.current;
      if (!pts.has(e.pointerId)) return;
      const prev = pts.get(e.pointerId)!;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (pts.size === 1) {
        x.set(x.get() + (e.clientX - prev.x));
        y.set(y.get() + (e.clientY - prev.y));
      } else if (pts.size === 2) {
        const [a, b] = [...pts.values()];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        const r = containerRef.current!.getBoundingClientRect();
        const cx = (a.x + b.x) / 2 - r.left;
        const cy = (a.y + b.y) / 2 - r.top;
        if (pinchPrev.current) {
          zoomAt(cx, cy, dist / pinchPrev.current.dist);
          x.set(x.get() + (cx - pinchPrev.current.cx));
          y.set(y.get() + (cy - pinchPrev.current.cy));
        }
        pinchPrev.current = { dist, cx, cy };
      }
    },
    [x, y, zoomAt],
  );

  const endPointer = useCallback((e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) pinchPrev.current = null;
  }, []);

  const onDoubleClick = useCallback(
    (e: React.MouseEvent) => {
      stopAnim();
      const { px, py } = local(e);
      zoomAt(px, py, 1.9);
    },
    [stopAnim, zoomAt],
  );

  // Keyboard controls (Bible 005 §18).
  const panBy = useCallback(
    (dx: number, dy: number) => {
      stopAnim();
      x.set(x.get() + dx);
      y.set(y.get() + dy);
    },
    [x, y, stopAnim],
  );

  const zoomCenter = useCallback(
    (factor: number) => {
      stopAnim();
      zoomAt(size.current.w / 2, size.current.h / 2, factor);
    },
    [stopAnim, zoomAt],
  );

  const transform = useMotionTemplate`translate(${x}px, ${y}px) scale(${k})`;

  /**
   * Multiplier for SVG stroke widths inside the camera layer, published as `--map-stroke`.
   *
   * `vector-effect: non-scaling-stroke` does not undo the camera: it only cancels scaling INSIDE
   * the SVG, and the camera scales the SVG's parent with a CSS transform. So a 0.6-unit province
   * border was 28 screen px at city zoom, a cyan band across the map. Strokes multiplied by this
   * keep their overview look and stop growing past STROKE_FULL_RATIO.
   */
  const strokeScale = useTransform(k, (v) => Math.min(1, (baseK.current * STROKE_FULL_RATIO) / v));

  const handlers = useMemo(
    () => ({
      onWheel,
      onPointerDown,
      onPointerMove,
      onPointerUp: endPointer,
      onPointerCancel: endPointer,
      onDoubleClick,
    }),
    [onWheel, onPointerDown, onPointerMove, endPointer, onDoubleClick],
  );

  return { containerRef, transform, strokeScale, handlers, fitAll, focusBox, focusPoint, fitPoints, panBy, zoomCenter, scale: k, x, y, size, baseK, setK };
}
