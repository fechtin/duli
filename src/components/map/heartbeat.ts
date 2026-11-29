import type { HeartbeatResult } from "@/lib/living/types";

/** Dominant heartbeat signal → ambient glow color (festival > trending > seasonal > ai-pick >
 *  perfect-weather). Drives both the always-on glow halo and the marker pulse/dot (023). */
export function heartbeatGlow(hb?: HeartbeatResult): string | null {
  if (!hb) return null;
  const s = hb.signals;
  if (s.includes("festival"))        return "#b9842a"; // accent / gold
  if (s.includes("trending"))        return "#d2604f"; // danger / red
  if (s.includes("seasonal"))        return "#16715a"; // primary / green
  if (s.includes("ai-pick"))         return "#8b5cf6"; // violet halo
  if (s.includes("perfect-weather")) return "#246c88"; // secondary / blue
  return null;
}

/** Hex → rgba() at the given alpha. */
export function rgba(hex: string, a: number): string {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

/** Stable per-destination phase offset so live signals breathe out of sync (organic, not a
 *  metronome). Negative delay starts each animation mid-cycle. */
export function signalPhase(id: string): string {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) | 0;
  return `${-(Math.abs(h) % 3600)}ms`;
}
