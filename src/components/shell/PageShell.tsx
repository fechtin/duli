import type { ReactNode } from "react";
import { SiteFooter } from "./SiteFooter";

/**
 * The frame of every scrolling page — Hôm nay, Ẩm thực, Lịch trình.
 *
 * Each page used to write its own: the same scroll box and column copied three times, and the
 * copies drifted (Trips at max-w-5xl beside the others' 6xl, different gaps), so switching tab
 * made the content jump in width. One frame means one width, one gutter, one rhythm, one footer.
 */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="absolute inset-0 overflow-y-auto overscroll-contain bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-7 px-4 pb-32 pt-[calc(env(safe-area-inset-top)+5rem)] md:gap-9 md:px-6 md:pb-16 md:pt-8">
        {children}
        <SiteFooter />
      </div>
    </div>
  );
}

/**
 * A page's title block. The page owns the `<h1>` (see CrawlNav's `panelOwnsHeading`), so the
 * heading lives here rather than being styled three slightly different ways.
 */
export function PageHeader({
  eyebrow,
  title,
  subtitle,
  aside,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-3">
      <div className="flex min-w-0 flex-col gap-1">
        {eyebrow && <span className="text-xs font-medium uppercase tracking-wider text-muted">{eyebrow}</span>}
        <h1 className="font-display text-[26px] font-bold leading-tight text-foreground md:text-4xl">{title}</h1>
        {subtitle && <p className="text-sm leading-relaxed text-muted md:text-base">{subtitle}</p>}
      </div>
      {aside}
    </header>
  );
}

/** Section heading shared by every page, so an h2 is the same size whichever tab it is on. */
export const SECTION_TITLE = "font-display text-[17px] font-semibold text-foreground md:text-xl";
