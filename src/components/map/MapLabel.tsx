import { motion, type MotionValue } from "motion/react";
import { cn } from "@/lib/utils/cn";

/**
 * Overlay element pinned to a map point at constant screen size (shared counter-scale).
 *
 * `dx` shifts it sideways in MAP units (the wrapper lives inside the camera's scaled layer), for
 * labels that must step out of the way of screen furniture. `className` lands on the positioned
 * wrapper, which is what owns the stacking order.
 */
export function Label({
  x,
  y,
  invK,
  z = 10,
  dx,
  className,
  children,
}: {
  x: number;
  y: number;
  invK: MotionValue<number>;
  z?: number;
  dx?: MotionValue<number>;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("pointer-events-none absolute", className)} style={{ left: x, top: y, zIndex: z }}>
      <motion.div className="pointer-events-auto -translate-x-1/2 -translate-y-1/2 origin-center" style={{ scale: invK, x: dx }}>
        {children}
      </motion.div>
    </div>
  );
}
