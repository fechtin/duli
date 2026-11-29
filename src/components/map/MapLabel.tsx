import { motion, type MotionValue } from "motion/react";
import { cn } from "@/lib/utils/cn";

/**
 * Overlay element pinned to a map point at constant screen size (shared counter-scale).
 *
 * `dx`/`dy` shift it in MAP units (the wrapper lives inside the camera's scaled layer), for labels
 * that must step out of the way of each other or of screen furniture. `className` lands on the positioned
 * wrapper, which is what owns the stacking order.
 */
export function Label({
  x,
  y,
  invK,
  z = 10,
  dx,
  dy,
  className,
  children,
}: {
  x: number;
  y: number;
  invK: MotionValue<number>;
  z?: number;
  dx?: MotionValue<number>;
  dy?: MotionValue<number>;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("pointer-events-none absolute left-0 top-0", className)} style={{ transform: `translate(${x}px, ${y}px)`, zIndex: z }}>
      <motion.div className="pointer-events-auto -translate-x-1/2 -translate-y-1/2 origin-center" style={{ scale: invK, x: dx, y: dy }}>
        {children}
      </motion.div>
    </div>
  );
}
