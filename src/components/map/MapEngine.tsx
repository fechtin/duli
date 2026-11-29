import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion, useTransform } from "motion/react";
import { UtensilsCrossed } from "lucide-react";
import { useFoodStore } from "@/lib/store/useFoodStore";
import { useTripStore } from "@/lib/store/useTripStore";
import { type MapModel } from "@/lib/map/projection";
import { getMapModel } from "@/lib/map/mapModelCache";
import { useCamera } from "@/lib/map/useCamera";
import { COAST_GLOW } from "@/lib/map/regionPalette";
import { ProvinceLayer } from "./ProvinceLayer";
import { useMapStore } from "@/lib/store/useMapStore";
import { useUIStore } from "@/lib/store/useUIStore";
import { usePanelOpen } from "@/lib/store/usePanelOpen";
import { useContentStore } from "@/lib/store/useContentStore";
import { useCountryStore } from "@/lib/store/useCountryStore";
import { getRegions } from "@/lib/api/content";
import { useT } from "@/lib/i18n";
import { useCountryName } from "@/lib/country/useCountryName";
import { cn } from "@/lib/utils/cn";
import { isLayerVisible } from "@/lib/map/layers";
import { TripRouteLayer } from "./TripRouteLayer";
import type { DayLegs } from "./TripRouteLayer";
import { tripDayColor } from "@/lib/map/tripPalette";
import { StopLabel } from "@/components/trip/primitives";
import { MapHint } from "./MapHint";
import { useLivingStore } from "@/lib/store/useLivingStore";
import { heartbeatGlow, rgba, signalPhase } from "./heartbeat";
import { Label } from "./MapLabel";
import { MapControls } from "./MapControls";
import { RegionLabels } from "./RegionLabels";
import { DestinationMarkers, type MarkerDestination } from "./DestinationMarkers";

type Box = { x0: number; y0: number; x1: number; y1: number };

/** Calm sea: depth gradient + a faint drifting wave band (GPU transform, low opacity). */
function MapSea() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 18%, var(--map-sea-hi) 0%, var(--color-map-sea) 45%, var(--map-sea-lo) 100%)",
        }}
      />
      <svg className="absolute -inset-x-1/4 inset-y-0 h-full w-[150%] opacity-[0.05]" preserveAspectRatio="none" aria-hidden>
        <defs>
          <pattern id="waves" width="160" height="40" patternUnits="userSpaceOnUse">
            <path d="M0 20 Q40 6 80 20 T160 20" fill="none" stroke="var(--color-secondary)" strokeWidth="2" />
            <path d="M0 32 Q40 18 80 32 T160 32" fill="none" stroke="var(--color-secondary)" strokeWidth="2" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#waves)" style={{ animation: "via-wave-drift 14s linear infinite" }} />
      </svg>
    </div>
  );
}

function Flag({ label }: { label: string }) {
  return (
    <span title={label} className="block">
      <svg width="20" height="22" viewBox="0 0 20 22" aria-label={label}>
        <rect x="3" y="1" width="1.4" height="20" rx="0.7" fill="#5b431f" />
        <path d="M4.4 2h12.5l-2.5 4 2.5 4H4.4z" fill="#da251d" />
        <path d="m9.4 5 .7 2.1h2.2l-1.8 1.3.7 2.1-1.8-1.3-1.8 1.3.7-2.1L6.5 7.1h2.2z" fill="#ff0" />
      </svg>
    </span>
  );
}

/** Vietnam-only sovereignty markers (map data, not editorial content). */
const ISLAND_FLAGS = [
  { id: "hoang-sa", name: "Quần đảo Hoàng Sa", lng: 111.8, lat: 16.5 }, // i18n-ignore — geographic proper noun (map data)
  { id: "truong-sa", name: "Quần đảo Trường Sa", lng: 114.3, lat: 9.2 }, // i18n-ignore — geographic proper noun (map data)
];

export function MapEngine() {
  const t = useT();
  const country = useCountryStore((s) => s.country);
  const { country: countryName } = useCountryName();
  const [model, setModel] = useState<MapModel | null>(null);
  const [error, setError] = useState(false);
  const [vp, setVp] = useState<Box | null>(null);
  // Camera scale for label collision, quantised to ~4% steps so a zoom gesture re-places names a
  // handful of times rather than every frame. Panning never changes it (see labelCollision).
  const [labelK, setLabelK] = useState(1);
  const controlsRef = useRef<HTMLDivElement>(null);

  const selectedProvince = useMapStore((s) => s.selectedProvince);
  const selectedDestination = useMapStore((s) => s.selectedDestination);
  const hovered = useMapStore((s) => s.hovered);
  const zoomLevel = useMapStore((s) => s.zoomLevel);
  const focusRequest = useMapStore((s) => s.focusRequest);
  const setHovered = useMapStore((s) => s.setHovered);
  const setZoomLevel = useMapStore((s) => s.setZoomLevel);
  const selectProvince = useMapStore((s) => s.selectProvince);
  const selectDestination = useMapStore((s) => s.selectDestination);
  const requestFocus = useMapStore((s) => s.requestFocus);

  const cam = useCamera(model, { onZoomLevel: setZoomLevel });
  const invK = useTransform(cam.scale, (v) => 1 / v);
  const down = useRef<{ x: number; y: number; moved: boolean } | null>(null);

  const dark = useUIStore((s) => s.theme) === "dark";
  const glow = dark ? COAST_GLOW.dark : COAST_GLOW.light;

  // Cinematic intro (025 §1.4) — coastline draws itself, then the land fades in.
  const reducedMotion = useReducedMotion();
  const [intro, setIntro] = useState(true);
  useEffect(() => {
    if (!model || !intro) return;
    if (reducedMotion) {
      setIntro(false);
      return;
    }
    const tid = setTimeout(() => setIntro(false), 2400);
    return () => clearTimeout(tid);
  }, [model, intro, reducedMotion]);
  const showIntro = intro && !reducedMotion;

  // Geometry follows the active atlas; switching country swaps the whole model (and replays
  // the cinematic intro, since `model` goes null first).
  useEffect(() => {
    let alive = true;
    setModel(null);
    setError(false);
    setIntro(true);
    getMapModel(country)
      .then((m) => alive && setModel(m))
      .catch(() => alive && setError(true));
    return () => {
      alive = false;
    };
  }, [country]);

  useEffect(() => {
    if (!model) return;
    const tgt = focusRequest.target;
    if (tgt.kind === "reset") cam.fitAll();
    else if (tgt.kind === "province") {
      const shape = model.provinces.find((p) => p.slug === tgt.slug);
      if (shape) cam.focusBox(shape.bbox);
    } else if (tgt.kind === "point") {
      const [px, py] = model.project([tgt.lng, tgt.lat]);
      cam.focusPoint(px, py, tgt.zoom);
    } else if (tgt.kind === "bounds") {
      const pts = tgt.points.map((p) => model.project(p));
      if (pts.length === 1) {
        cam.focusPoint(pts[0][0], pts[0][1], tgt.minZoom ?? 7);
      } else if (pts.length > 1) {
        let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
        for (const [x, y] of pts) {
          x0 = Math.min(x0, x); y0 = Math.min(y0, y);
          x1 = Math.max(x1, x); y1 = Math.max(y1, y);
        }
        // Two stops 800 m apart fit a ~4px box, which would slam into the max-zoom clamp and land
        // at street level. Inflate to a minimum span so a tight day still reads as a map.
        const MIN = 90;
        if (x1 - x0 < MIN) { const c = (x0 + x1) / 2; x0 = c - MIN / 2; x1 = c + MIN / 2; }
        if (y1 - y0 < MIN) { const c = (y0 + y1) / 2; y0 = c - MIN / 2; y1 = c + MIN / 2; }
        cam.focusBox([x0, y0, x1, y1]);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusRequest.nonce, model]);

  // Viewport culling — recompute the visible map-space box on camera moves (rAF-throttled),
  // so only on-screen markers/labels render (Bible 005 §20).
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
      const pad = 96;
      const next = { x0: (-x - pad) / k, y0: (-y - pad) / k, x1: (w - x + pad) / k, y1: (h - y + pad) / k };
      setLabelK((prev) => (Math.abs(Math.log(k / prev)) > 0.04 ? k : prev));
      setVp((prev) =>
        prev && Math.abs(prev.x0 - next.x0) < 6 && Math.abs(prev.y0 - next.y0) < 6 && Math.abs(prev.x1 - next.x1) < 6
          ? prev
          : next,
      );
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
  }, [cam.x, cam.y, cam.scale, cam.size, model]);

  const destinations = useContentStore((s) => s.destinations);
  const regions = getRegions(country);

  // Food layer (026 §Food Explorer Map) — an open dish projects its restaurants.
  const openDishData = useFoodStore((s) => s.dish);
  // ── Trip route ──────────────────────────────────────────────────────────
  // Selecting raw state and deriving with useMemo: a Zustand v5 selector that builds an array
  // re-renders forever (tasks/lessons.md).
  const tripPlan = useTripStore((s) => s.plan);
  const tripActiveDay = useTripStore((s) => s.activeDay);
  const tripOpen = Boolean(tripPlan);
  const hiddenMapLayers = useUIStore((s) => s.hiddenMapLayers);
  // Vietnam's 34 provinces of 2025 unless the traveller asked for the old 63 (MapLayerFilter).
  const mergedEra = useUIStore((s) => s.mapEra) === "2025" && country === "vn";
  const panelOpen = usePanelOpen();

  const tripLegs = useMemo<DayLegs[]>(() => {
    if (!model || !tripPlan) return [];
    const byId = new Map(destinations.map((d) => [d.id, d]));
    const project = (id: string) => {
      const d = byId.get(id);
      return d ? (model.project([d.lng, d.lat]) as [number, number]) : null;
    };
    const out: DayLegs[] = [];
    let previousLast: [number, number] | null = null;
    for (const day of tripPlan.days) {
      const points = day.stops.map((s) => project(s.destinationId)).filter(Boolean) as [number, number][];
      if (!points.length) continue;
      out.push({ day: day.day, points, transferFrom: previousLast ?? undefined });
      previousLast = points[points.length - 1];
    }
    return out;
  }, [model, tripPlan, destinations]);

  /** Stops get their own numbered badge, so their ordinary marker must not draw underneath it. */
  const tripStopIds = useMemo(
    () => new Set((tripPlan?.days ?? []).flatMap((d) => d.stops.map((s) => s.destinationId))),
    [tripPlan],
  );

  const tripBadges = useMemo(() => {
    if (!model || !tripPlan) return [];
    const byId = new Map(destinations.map((d) => [d.id, d]));
    return tripPlan.days.flatMap((day) =>
      day.stops.flatMap((stop) => {
        const d = byId.get(stop.destinationId);
        if (!d) return [];
        const [x, y] = model.project([d.lng, d.lat]);
        return [{ id: stop.destinationId, name: d.name, order: stop.order, day: day.day, x, y, lng: d.lng, lat: d.lat, provinceSlug: d.provinceSlug }];
      }),
    );
  }, [model, tripPlan, destinations]);

  const projectedRestaurants = useMemo(() => {
    if (!model || !openDishData) return [];
    return openDishData.restaurants.map((r) => {
      const [x, y] = model.project([r.lng, r.lat]);
      return { ...r, x, y };
    });
  }, [model, openDishData]);

  // Init heartbeat scores once destinations are loaded
  const initLiving = useLivingStore((s) => s.init);
  const getHeartbeat = useLivingStore((s) => s.getHeartbeat);
  useEffect(() => {
    if (destinations.length > 0) {
      initLiving(destinations.map((d) => d.id));
    }
  }, [destinations, initLiving]);
  const active = useMemo(() => new Set(destinations.map((d) => d.provinceSlug)), [destinations]);

  const regionLabels = useMemo(() => {
    if (!model) return [];
    // Same shapes the land is coloured by — in 2025 a merged province takes ONE region's colour,
    // so averaging the old provinces would park a label over land painted another region's hue.
    const shapes = mergedEra && model.merged.length ? model.merged : model.provinces;
    return regions.map((r) => {
      const members = shapes.filter((p) => p.regionId === r.id);
      const cx = members.reduce((s, p) => s + p.cx, 0) / (members.length || 1);
      const cy = members.reduce((s, p) => s + p.cy, 0) / (members.length || 1);
      return { id: r.id, name: t(`region.${r.id}`), cx, cy };
    });
  }, [model, regions, t, mergedEra]);

  /** One label per province of the era on screen — 34 merged names, or the 63 old ones. */
  const provinceLabels = useMemo(() => {
    if (!model) return [];
    if (mergedEra && model.merged.length) return model.merged;
    return model.provinces.map((p) => ({ id: p.slug, members: [p.slug], cx: p.cx, cy: p.cy }));
  }, [model, mergedEra]);

  const projectedDestinations = useMemo(() => {
    if (!model) return [];
    return destinations.map((d) => {
      const [x, y] = model.project([d.lng, d.lat]);
      const tier: 1 | 2 | 3 = d.featured ? 1 : d.badges.some((b) => b === "popular" || b === "trending") ? 2 : 3;
      return { ...d, x, y, tier };
    });
  }, [model, destinations]);

  const projectedFlags = useMemo(() => {
    if (!model || country !== "vn") return [];
    return ISLAND_FLAGS.map((f) => {
      const [x, y] = model.project([f.lng, f.lat]);
      return { ...f, x, y };
    });
  }, [model, country]);

  const inView = useCallback((x: number, y: number) => !vp || (x >= vp.x0 && x <= vp.x1 && y >= vp.y0 && y <= vp.y1), [vp]);

  // Stable handlers so ProvinceLayer's memo holds across camera-driven re-renders.
  const onEnter = useCallback((slug: string) => setHovered(slug), [setHovered]);
  const onLeave = useCallback(() => setHovered(null), [setHovered]);
  const onSelectProvince = useCallback(
    (slug: string) => {
      if (down.current?.moved) return;
      selectProvince(slug);
    },
    [selectProvince],
  );

  const onSelectDestination = useCallback(
    (d: MarkerDestination) => {
      if (down.current?.moved) return;
      selectDestination(d.id, d.provinceSlug);
      requestFocus({ kind: "point", lng: d.lng, lat: d.lat, zoom: 7 });
    },
    [selectDestination, requestFocus],
  );

  if (error) {
    return (
      <div className="grid h-full place-items-center bg-map-sea p-8 text-center">
        <p className="max-w-xs text-sm text-muted">{t("common.error")}</p>
      </div>
    );
  }
  if (!model) {
    return (
      <div className="grid h-full place-items-center bg-map-sea">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-primary" />
          <p className="text-sm text-muted">{t("map.loading", { country: countryName })}</p>
        </div>
      </div>
    );
  }

  const showProvinceLabels = zoomLevel >= 1;
  const showMarkers = zoomLevel >= 2;
  // Max tier shown: tier 1 (featured) → tier 2 (popular/trending) → tier 3 (rest).
  const maxMarkerTier = zoomLevel >= 4 ? 3 : zoomLevel >= 3 ? 2 : 1;

  return (
    <div
      ref={cam.containerRef}
      className="relative h-full w-full touch-none overflow-hidden bg-map-sea outline-none [contain:strict]"
      role="application"
      aria-label={t("app.tagline", { country: countryName })}
      data-zoom-level={zoomLevel}
      tabIndex={0}
      {...cam.handlers}
      onKeyDown={(e) => {
        const step = 64;
        switch (e.key) {
          case "ArrowUp": e.preventDefault(); cam.panBy(0, step); break;
          case "ArrowDown": e.preventDefault(); cam.panBy(0, -step); break;
          case "ArrowLeft": e.preventDefault(); cam.panBy(step, 0); break;
          case "ArrowRight": e.preventDefault(); cam.panBy(-step, 0); break;
          case "+": case "=": e.preventDefault(); cam.zoomCenter(1.3); break;
          case "-": case "_": e.preventDefault(); cam.zoomCenter(1 / 1.3); break;
          case "0": e.preventDefault(); useMapStore.getState().reset(); break;
          case "Escape":
            if (selectedDestination) selectDestination(null);
            else if (selectedProvince) useMapStore.getState().reset();
            break;
        }
      }}
      onPointerDown={(e) => {
        down.current = { x: e.clientX, y: e.clientY, moved: false };
        cam.handlers.onPointerDown(e);
      }}
      onPointerMove={(e) => {
        if (down.current && Math.hypot(e.clientX - down.current.x, e.clientY - down.current.y) > 5)
          down.current.moved = true;
        cam.handlers.onPointerMove(e);
      }}
    >
      <MapSea />

      <motion.div
        className="absolute left-0 top-0 origin-top-left"
        style={{ width: model.width, height: model.height, transform: cam.transform }}
      >
        <motion.div
          className="absolute inset-0"
          initial={showIntro ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
        <ProvinceLayer
          model={model}
          regions={regions}
          active={active}
          selectedProvince={selectedProvince}
          hovered={hovered}
          dark={dark}
          cityZoom={zoomLevel >= 5}
          merged={mergedEra}
          onEnter={onEnter}
          onLeave={onLeave}
          onSelect={onSelectProvince}
        />

        {/* Route sits above the land and below every Label (all of which set a positive z-index). */}
        <TripRouteLayer
          legs={tripLegs}
          activeDay={tripActiveDay}
          dark={dark}
          width={model.width}
          height={model.height}
          invK={invK}
        />

        {/* Island flags — territorial markers in the East Sea (always shown). */}
        {projectedFlags.map((f) => (
          <Label key={f.id} x={f.x} y={f.y} invK={invK} z={12}>
            <div className="flex flex-col items-center">
              <Flag label={f.name} />
            </div>
          </Label>
        ))}

        {/* Region labels at the overview, kept out from under the control column. */}
        {!showProvinceLabels && (
          <RegionLabels labels={regionLabels} invK={invK} cam={cam} containerRef={cam.containerRef} controlsRef={controlsRef} />
        )}

        {/* Province labels (mid zoom, culled to viewport). */}
        {showProvinceLabels &&
          provinceLabels
            .filter((p) => (p.members.some((m) => active.has(m)) || (!!selectedProvince && p.members.includes(selectedProvince))) && inView(p.cx, p.cy))
            .map((p) => (
              <Label key={p.id} x={p.cx} y={p.cy - 14} invK={invK}>
                <span className="map-label-halo whitespace-nowrap text-[11px] font-medium tracking-[0.04em] text-foreground/75">
                  {t(`province.${p.id}`)}
                </span>
              </Label>
            ))}

        {/* Ambient heartbeat glow — a soft breathing halo at every destination with a live
            signal, shown at ALL zoom levels. At overview zoom (markers hidden) this is the only
            cue → "ánh sáng nhẹ, không icon, không popup" (023 §Heartbeat Redesign). */}
        {projectedDestinations
          .filter((d) => inView(d.x, d.y))
          .map((d) => {
            const hb = getHeartbeat(d.id);
            const glowHex = heartbeatGlow(hb);
            if (!glowHex) return null;
            const size = 34 + Math.round(((hb?.score ?? 0) / 100) * 38); // 34..72px screen
            const phase = signalPhase(d.id);
            return (
              <Label key={`glow-${d.id}`} x={d.x} y={d.y} invK={invK} z={5}>
                <span aria-hidden className="pointer-events-none relative block" style={{ width: size, height: size }}>
                  {/* Breathing halo — soft, wide falloff */}
                  <span
                    className="ambient-glow absolute inset-0"
                    style={{
                      background: `radial-gradient(circle, ${rgba(glowHex, 0.5)} 0%, ${rgba(glowHex, 0.18)} 45%, transparent 70%)`,
                      animationDelay: phase,
                    }}
                  />
                  {/* Radar ring — expands past the halo and fades */}
                  <span
                    className="signal-ping absolute inset-0"
                    style={{ border: `1.5px solid ${rgba(glowHex, 0.85)}`, animationDelay: phase }}
                  />
                  {/* Luminous core — crisp center with a white keyline so it reads on light seas */}
                  <span
                    className="signal-core absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 border border-white/80"
                    style={{ background: glowHex, boxShadow: `0 0 8px 2px ${rgba(glowHex, 0.65)}`, animationDelay: phase }}
                  />
                </span>
              </Label>
            );
          })}

        {/* Destination markers — illustrated landmarks, culled to viewport and tier, names
            de-collided in screen space. */}
        {showMarkers && (
          <DestinationMarkers
            items={projectedDestinations.filter(
              (d) =>
                d.tier <= maxMarkerTier &&
                inView(d.x, d.y) &&
                !tripStopIds.has(d.id) &&
                // Trip stops are exempt above: the traveller asked for those by name, so a layer
                // switch must not delete a stop out of their own itinerary.
                isLayerVisible(d.type, hiddenMapLayers),
            )}
            labelK={labelK}
            invK={invK}
            selectedId={selectedDestination}
            tripOpen={tripOpen}
            onSelect={onSelectDestination}
          />
        )}

        {/* Trip stop badges. HTML in a <Label>, not SVG: every point-anchored chip in this app is
            counter-scaled HTML so it keeps a constant screen size, while SVG is reserved for
            geometry that should scale with the map.

            Deliberately NOT gated on `showMarkers` — a five-day route is read at overview zoom,
            where ordinary markers are hidden. To stop twelve badges colliding down there, only the
            active day's badges render below zoom level 2. Same precedent as restaurant markers,
            which are also ungated while a dish is open.

            The badge reads `day.order`, not `order` — see `StopLabel`. It costs ~8px of width in
            an area that is already the densest thing on the map, and that is the right trade: a
            bare `2` next to another bare `2` in a different hue is a puzzle, not a label. */}
        {tripBadges
          .filter((b) => inView(b.x, b.y) && (zoomLevel >= 2 || tripActiveDay === 0 || tripActiveDay === b.day))
          .map((b) => {
            const onDay = tripActiveDay === 0 || tripActiveDay === b.day;
            // The whole-route view is about SHAPE; the day view is about detail. Labelling all
            // thirteen stops at once buried the city centre under its own captions.
            const showName = tripActiveDay !== 0 && tripActiveDay === b.day;
            const c = tripDayColor(b.day - 1, dark);
            return (
              <Label key={`trip-${b.id}`} x={b.x} y={b.y} invK={invK} z={onDay ? 28 : 22}>
                <button
                  aria-label={b.name}
                  onClick={(e) => {
                    e.stopPropagation();
                    selectDestination(b.id, b.provinceSlug);
                    requestFocus({ kind: "point", lng: b.lng, lat: b.lat, zoom: 8 });
                  }}
                  className={cn(
                    "flex items-center rounded-full border shadow-[var(--shadow-e2)] backdrop-blur transition-opacity",
                    showName
                      ? "gap-1.5 border-border bg-surface/95 py-0.5 pl-0.5 pr-2.5"
                      : onDay
                        ? "border-transparent p-0"
                        : "border-transparent p-0 opacity-45",
                  )}
                >
                  <span
                    className="grid h-6 min-w-6 place-items-center rounded-full px-1.5 text-[11px] font-bold"
                    style={{ background: c.line, color: c.ink, boxShadow: "0 0 0 2px var(--color-surface)" }}
                  >
                    <StopLabel day={b.day} order={b.order} />
                  </span>
                  {showName && (
                    <span className="max-w-[7rem] truncate text-[11px] font-semibold text-foreground">{b.name}</span>
                  )}
                </button>
              </Label>
            );
          })}

        {/* Restaurant markers — visible while a dish is open (026 §Food Explorer Map). */}
        {projectedRestaurants
          .filter((r) => inView(r.x, r.y))
          .map((r) => (
            <Label key={`rest-${r.id}`} x={r.x} y={r.y} invK={invK} z={26}>
              <button
                aria-label={r.name}
                onClick={(e) => {
                  e.stopPropagation();
                  if (down.current?.moved) return;
                  requestFocus({ kind: "point", lng: r.lng, lat: r.lat, zoom: 9 });
                }}
                className="group flex items-center gap-1.5 rounded-full border border-accent/50 bg-surface/95 py-1 pl-1 pr-2.5 shadow-[var(--shadow-e2)] backdrop-blur transition-transform duration-150 hover:-translate-y-0.5 hover:scale-[1.06]"
              >
                <span className="grid h-6 w-6 place-items-center rounded-full bg-accent/15 text-accent">
                  <UtensilsCrossed size={13} />
                </span>
                <span className="max-w-[8rem] truncate text-[11px] font-semibold text-foreground">{r.name}</span>
              </button>
            </Label>
          ))}
        </motion.div>

        {/* Intro overlay — the coastline draws itself in glow color, then fades out. */}
        {showIntro && (
          <svg
            width={model.width}
            height={model.height}
            viewBox={`0 0 ${model.width} ${model.height}`}
            className="pointer-events-none absolute inset-0 overflow-visible"
            aria-hidden
          >
            <g fill="none" stroke={glow.color} strokeWidth={1.6} strokeLinejoin="round">
              {(mergedEra && model.merged.length
                ? model.merged.map((m) => ({ key: m.id, d: m.d }))
                : model.provinces.map((p) => ({ key: p.slug, d: p.d }))
              ).map((p) => (
                <motion.path
                  key={p.key}
                  d={p.d}
                  vectorEffect="non-scaling-stroke"
                  initial={{ pathLength: 0, opacity: 0.9 }}
                  animate={{ pathLength: 1, opacity: 0 }}
                  transition={{
                    pathLength: { duration: 1.3, ease: "easeInOut" },
                    opacity: { delay: 1.5, duration: 0.7 },
                  }}
                />
              ))}
            </g>
          </svg>
        )}
      </motion.div>

      {/* Atmospheric vignette — draws the eye to the country (screen-space, above the map). */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10"
        style={{ background: "radial-gradient(120% 100% at 50% 45%, transparent 58%, var(--map-vignette) 100%)" }}
      />

      <MapControls
        ref={controlsRef}
        panelOpen={panelOpen}
        onZoomIn={() => cam.setK(cam.scale.get() * 1.5)}
        onZoomOut={() => cam.setK(cam.scale.get() / 1.5)}
        onReset={() => useMapStore.getState().reset()}
      />
      <MapHint />
    </div>
  );
}
