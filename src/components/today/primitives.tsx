import type { ReactNode } from "react";
import { SECTION_TITLE } from "@/components/shell/PageShell";

/** A feed section: heading on the left, an optional link on the right (049). */
export function FeedSection({
  title,
  aside,
  children,
}: {
  title: string;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className={SECTION_TITLE}>{title}</h2>
        {aside}
      </div>
      {children}
    </section>
  );
}

/**
 * Horizontal scroller that bleeds to the screen edge on mobile and wraps into a grid on desktop.
 * The column count is fixed (2 on a tablet, 3 on a desktop) rather than auto-fill, so a caller can
 * hide the tail that would leave a half-empty last row — see `gridTail`.
 */
export function Rail({ children }: { children: ReactNode }) {
  return (
    <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-3">
      {children}
    </div>
  );
}

/**
 * Classes for item `i` of `n` in a `Rail` so the grid never ends on a ragged row: past the last
 * full row of 2 (tablet) or 3 (desktop) the card is hidden. The phone swipe row shows them all.
 */
export function gridTail(i: number, n: number): string {
  const md = n >= 2 && i >= Math.floor(n / 2) * 2;
  const lg = n >= 3 && i >= Math.floor(n / 3) * 3;
  return [md && "md:max-lg:hidden", lg && "lg:hidden"].filter(Boolean).join(" ");
}
