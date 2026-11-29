import { useState, type ReactNode, type UIEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { useIsDesktop } from "@/lib/utils/useMediaQuery";
import { panelTransition } from "@/design/motion";
import { useT } from "@/lib/i18n";
import { cn } from "@/lib/utils/cn";

interface Props {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  /** Stable key so content swaps animate (province <-> destination). */
  contentKey?: string;
}

/**
 * Right panel on desktop, draggable bottom sheet on mobile (Bible 002 §5, 007 §14/§15).
 * Never a popup/modal that covers the map.
 */
export function ResponsivePanel({ open, onClose, children, contentKey }: Props) {
  const isDesktop = useIsDesktop();
  const t = useT();
  // Which content has been scrolled off its top. Keyed on `contentKey` so a freshly swapped
  // panel (which remounts at scrollTop 0) starts with the handle back over its photo.
  const [scrolledKey, setScrolledKey] = useState<string | undefined | null>(null);
  const scrolled = scrolledKey === contentKey;
  const onScroll = (e: UIEvent<HTMLDivElement>) => {
    const past = e.currentTarget.scrollTop > 4;
    if (past !== scrolled) setScrolledKey(past ? contentKey : null);
  };

  if (isDesktop) {
    return (
      <AnimatePresence>
        {open && (
          <motion.aside
            key="panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={panelTransition}
            className="absolute right-0 top-0 z-30 flex h-full w-[var(--panel-w)] flex-col border-l border-border bg-surface shadow-[var(--shadow-e3)]"
            aria-label={t("panel.aria")}
          >
            {/* A solid surface + shadow, not frosted glass: the panel scrolls beneath this button,
                and a translucent disc over body text reads as a stray glyph in the paragraph. */}
            <button
              onClick={onClose}
              aria-label={t("panel.close")}
              className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full border border-border bg-surface text-muted shadow-[var(--shadow-e2)] transition-colors hover:bg-surface-2 hover:text-foreground"
            >
              <X size={18} />
            </button>
            <div key={contentKey} className="no-scrollbar h-full overflow-y-auto overscroll-contain">
              {children}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="absolute inset-0 z-20 bg-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            key="sheet"
            className="absolute inset-x-0 bottom-0 z-30 flex max-h-[88%] flex-col overflow-hidden rounded-t-[var(--radius-sheet)] border-t border-border bg-surface shadow-[var(--shadow-e3)]"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={panelTransition}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.6 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 120 || info.velocity.y > 600) onClose();
            }}
          >
            {/* At rest the grab handle floats over the hero photo: a permanent surface-coloured
                strip put a white bar above a square-cornered image, which read as a seam between
                two loose layers. Once the content scrolls, though, a floating pill lands on
                buttons and text — so the strip turns solid and the content passes beneath it. */}
            <div
              className={cn(
                "absolute inset-x-0 top-0 z-10 flex h-6 justify-center pt-2.5 transition-colors duration-150",
                scrolled ? "border-b border-border bg-surface" : "pointer-events-none",
              )}
            >
              <span
                className={cn(
                  "h-1.5 w-10 rounded-full",
                  scrolled ? "bg-border-strong" : "bg-white/70 shadow-[0_1px_3px_rgba(0,0,0,0.45)]",
                )}
              />
            </div>
            {/* The tab bar floats above the sheet (049) — it is the app's primary navigation, so a
                panel may never cover it. The bottom padding clears it: bar (68px) + its lift. */}
            <div
              key={contentKey}
              onScroll={onScroll}
              className="no-scrollbar overflow-y-auto overscroll-contain pb-[calc(max(0.75rem,env(safe-area-inset-bottom))+5rem)]"
            >
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
