import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useMapStore } from "@/lib/store/useMapStore";
import { useT } from "@/lib/i18n";
import { fade } from "@/design/motion";
import { useMediaQuery } from "@/lib/utils/useMediaQuery";

/**
 * A one-time gentle hint at the overview (no tutorial/onboarding — Bible 003 §2.1). `ref` lands on
 * the visible pill while it shows, so region names can keep out from under it (RegionLabels).
 *
 * On a phone it stands 10px above the floating tab bar (56px, lifted off the home indicator like
 * BottomNav): at `bottom-6` it sat behind the bar and nobody ever saw it. The overview reserves
 * the same band (fitView MOBILE_MAP_HINT), so the country is framed clear of it. Its right
 * padding keeps it out of the control column (MapControls, 44px at right-4), whose reset button
 * comes down to the same height; the pill may wrap to two lines there instead.
 */
export function MapHint({ ref }: { ref?: React.Ref<HTMLSpanElement> }) {
  const t = useT();
  const zoomLevel = useMapStore((s) => s.zoomLevel);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (zoomLevel > 0) setDismissed(true);
  }, [zoomLevel]);

  const show = !dismissed && zoomLevel === 0;
  // A finger has no wheel and does not click: "scroll to zoom" was wrong on every phone.
  const touch = useMediaQuery("(pointer: coarse)");

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          {...fade}
          className="pointer-events-none absolute inset-x-0 bottom-[calc(max(0.75rem,env(safe-area-inset-bottom))+4.25rem)] z-10 flex justify-center pl-4 pr-[4.75rem] md:bottom-8 md:px-4"
        >
          <span ref={ref} className="rounded-full bg-foreground/85 px-4 py-2 text-xs font-medium text-background shadow-[var(--shadow-e2)] backdrop-blur">
            {t(touch ? "map.hintTouch" : "map.hint")}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
