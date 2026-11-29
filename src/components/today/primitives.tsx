import type { ReactNode } from "react";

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
        <h2 className="font-display text-[17px] font-semibold text-foreground md:text-xl">{title}</h2>
        {aside}
      </div>
      {children}
    </section>
  );
}

/** Horizontal scroller that bleeds to the screen edge on mobile and wraps into a grid on desktop. */
export function Rail({ children }: { children: ReactNode }) {
  return (
    <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-[repeat(auto-fill,minmax(220px,1fr))] md:overflow-visible md:px-0">
      {children}
    </div>
  );
}
