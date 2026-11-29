import { memo } from "react";
import type { MapModel } from "@/lib/map/projection";
import { COAST_GLOW, regionColor } from "@/lib/map/regionPalette";

/** Lighten (amt>0) / darken (amt<0) a hex color. */
function shade(hex: string, amt: number): string {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255;
  let g = (n >> 8) & 255;
  let b = n & 255;
  const target = amt < 0 ? 0 : 255;
  const p = Math.abs(amt);
  r = Math.round(r + (target - r) * p);
  g = Math.round(g + (target - g) * p);
  b = Math.round(b + (target - b) * p);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

/**
 * A stroke width that holds its screen size at city zoom. `--map-stroke` comes from the camera
 * (useCamera's strokeScale); `vector-effect` alone cannot cancel the camera's CSS scale.
 */
const SCALE = "var(--map-stroke, 1)";
const stroke = (w: number) => `calc(${w}px * ${SCALE})`;

/** What one painted land shape needs — an old province, or a 2025 province made of several. */
interface Paint {
  key: string;
  d: string;
  regionId: string;
  color: string;
  /** Old slugs inside the shape: hover/selection of any of them lights the whole shape. */
  members: string[];
}

/**
 * Static terrain layer (silhouette lift shadow + region relief gradients). Memoized so it never
 * re-renders on camera moves — only on selection/hover changes.
 *
 * Two eras (`useUIStore.mapEra`). In "2025" the visible land is the 34 merged outlines, and the
 * 63 old shapes sit on top as invisible hit targets: content is keyed by the old provinces, so a
 * click on Mũi Né still opens the old Bình Thuận, while what you see is the new Lâm Đồng. The fill
 * MUST come from the merged path, not from old paths with their borders hidden — each path gets its
 * own top-to-bottom relief gradient, and stacking several shows as seams where no border is.
 */
export const ProvinceLayer = memo(function ProvinceLayer({
  model,
  regions,
  active,
  selectedProvince,
  hovered,
  dark,
  cityZoom,
  merged,
  onEnter,
  onLeave,
  onSelect,
}: {
  model: MapModel;
  regions: { id: string; color: string }[];
  active: Set<string>;
  selectedProvince: string | null;
  hovered: string | null;
  dark: boolean;
  /** Zoomed past the detail the simplified geometry can honestly support. */
  cityZoom: boolean;
  /** Draw the 34 provinces of 2025 (only takes effect when the model carries them). */
  merged: boolean;
  onEnter: (slug: string) => void;
  onLeave: () => void;
  onSelect: (slug: string) => void;
}) {
  const glow = dark ? COAST_GLOW.dark : COAST_GLOW.light;
  const colorOf = new Map(regions.map((r) => [r.id, r.color]));
  const useMerged = merged && model.merged.length > 0;
  const shapes: Paint[] = useMerged
    ? model.merged.map((m) => ({ key: m.id, d: m.d, regionId: m.regionId, color: colorOf.get(m.regionId) ?? "#888", members: m.members }))
    : model.provinces.map((p) => ({ key: p.slug, d: p.d, regionId: p.regionId, color: p.color, members: [p.slug] }));

  return (
    <svg
      width={model.width}
      height={model.height}
      viewBox={`0 0 ${model.width} ${model.height}`}
      className="absolute inset-0 overflow-visible"
    >
      <defs>
        {regions.map((r) => {
          const base = regionColor(r.id, dark, r.color);
          return (
            <linearGradient key={r.id} id={`relief-${r.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={shade(base, dark ? 0.14 : 0.2)} />
              <stop offset="55%" stopColor={base} />
              <stop offset="100%" stopColor={shade(base, dark ? -0.3 : -0.24)} />
            </linearGradient>
          );
        })}
      </defs>

      {/* Coastline glow — two layered strokes; fill+stroke inside a group with GROUP opacity
          so overlapping province paths composite into one uniform silhouette halo (no seams,
          no SVG blur — 025 §Ràng buộc). Land is repainted opaquely on top. */}
      <g fill={glow.color} stroke={glow.color} strokeLinejoin="round" opacity={cityZoom ? 0 : glow.wide} aria-hidden style={{ transition: "opacity 220ms", strokeWidth: stroke(11) }}>
        {shapes.map((p) => (
          <path key={p.key} d={p.d} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
      <g fill={glow.color} stroke={glow.color} strokeLinejoin="round" opacity={cityZoom ? 0 : glow.near} aria-hidden style={{ transition: "opacity 220ms", strokeWidth: stroke(3.5) }}>
        {shapes.map((p) => (
          <path key={p.key} d={p.d} vectorEffect="non-scaling-stroke" />
        ))}
      </g>

      {/* Raised-island shadow (daylight only — Night Atlas gets its depth from the glow). */}
      {!dark && !cityZoom && (
        <g transform="translate(3 14)" fill="#0a201c" opacity="0.18" aria-hidden>
          {shapes.map((p) => (
            <path key={p.key} d={p.d} />
          ))}
        </g>
      )}

      {/* Opaque land base — keeps the translucent relief fills from mixing with the glow. */}
      <g fill="var(--map-land-base)" aria-hidden>
        {shapes.map((p) => (
          <path key={p.key} d={p.d} />
        ))}
      </g>

      {/* Land with region relief gradient. */}
      {shapes.map((p) => {
        const isSelected = !!selectedProvince && p.members.includes(selectedProvince);
        const isHovered = !!hovered && p.members.includes(hovered);
        const isActive = p.members.some((m) => active.has(m));
        const base = regionColor(p.regionId, dark, p.color);
        const hit = !useMerged;
        return (
          <path
            key={p.key}
            d={p.d}
            data-slug={hit ? p.key : undefined}
            data-province={useMerged ? p.key : undefined}
            fill={`url(#relief-${p.regionId})`}
            fillOpacity={isSelected ? 1 : isHovered ? 0.97 : isActive ? 0.92 : 0.82}
            stroke={isSelected || isHovered ? (dark ? glow.color : "var(--color-surface)") : shade(base, dark ? 0.4 : -0.3)}
            strokeOpacity={isSelected || isHovered ? 0.95 : 0.4}
            style={{ strokeWidth: stroke(isSelected ? 1.6 : 0.6) }}
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            className={hit ? "cursor-pointer transition-[fill-opacity] duration-150" : "pointer-events-none transition-[fill-opacity] duration-150"}
            {...(hit && {
              onPointerEnter: () => onEnter(p.key),
              onPointerLeave: onLeave,
              onClick: () => onSelect(p.key),
            })}
          />
        );
      })}

      {/* 2025: the whole new province lights up, so trace the old one whose page is open. */}
      {useMerged &&
        model.provinces
          .filter((p) => p.slug === selectedProvince && (model.merged.find((m) => m.members.includes(p.slug))?.members.length ?? 1) > 1)
          .map((p) => (
            <path
              key={`old-${p.slug}`}
              d={p.d}
              fill="none"
              stroke={dark ? glow.color : "var(--color-surface)"}
              strokeOpacity={0.9}
              style={{ strokeWidth: stroke(1.2), strokeDasharray: `calc(4px * ${SCALE}) calc(3px * ${SCALE})` }}
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              pointerEvents="none"
              aria-hidden
            />
          ))}

      {/* 2025: the old provinces as invisible hit targets over the merged land. */}
      {useMerged &&
        model.provinces.map((p) => (
          <path
            key={p.slug}
            d={p.d}
            data-slug={p.slug}
            fill="none"
            pointerEvents="fill"
            className="cursor-pointer"
            onPointerEnter={() => onEnter(p.slug)}
            onPointerLeave={onLeave}
            onClick={() => onSelect(p.slug)}
          />
        ))}
    </svg>
  );
});
