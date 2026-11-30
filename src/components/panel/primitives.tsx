import { type ReactNode } from "react";
import { motion } from "motion/react";
import { duration, easeOut } from "@/design/motion";
import { photoMeta } from "@/components/ui/IllustratedImage";

/** A revealed section — progressive disclosure with a gentle rise (Bible 003 §2.4). */
export function Section({ title, index = 0, children }: { title?: string; index?: number; children: ReactNode }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: duration.medium, ease: easeOut, delay: Math.min(index * 0.05, 0.3) }}
      className="px-5 py-4"
    >
      {title && <h3 className="mb-2.5 text-sm font-semibold text-foreground">{title}</h3>}
      {children}
    </motion.section>
  );
}

export function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-border py-2.5 last:border-0">
      <span className="text-sm text-muted">{label}</span>
      <span className="text-right text-sm font-medium text-foreground">{value}</span>
    </div>
  );
}

export function Divider() {
  return <div className="mx-5 h-px bg-border" />;
}

/**
 * The hero photo's credit, as a small badge in the photo's top-left corner.
 *
 * The image's own credit line sits at its bottom edge — exactly where a panel paints its title
 * block, so the author's name landed on top of the subtitle. Same fix as TodayHero: render the
 * photo with `credit={false}` and draw this instead. Top-left, because top-right is the desktop
 * close button and top-centre is the mobile grab handle.
 */
export function HeroCredit({ seed }: { seed: string | undefined }) {
  const photo = photoMeta(seed);
  // A generated picture has no author (I7), so it gets no badge: the only panel that shows one
  // (DishPanel) explains it in the strip right under the hero, and a chip said it twice.
  if (!photo?.credit) return null;
  return (
    <span className="absolute left-4 top-3.5 max-w-[60%] truncate rounded-full bg-black/35 px-2 py-0.5 text-[11px] text-white/80 backdrop-blur-sm">
      © {photo.credit}
    </span>
  );
}
