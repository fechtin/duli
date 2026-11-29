import { ArrowRight, Sparkles } from "lucide-react";
import { AppLink } from "@/components/ui/AppLink";
import { IllustratedImage, photoMeta } from "@/components/ui/IllustratedImage";
import type { LivingTarget } from "@/lib/living/livingCards";
import { useUIStore } from "@/lib/store/useUIStore";
import { useT } from "@/lib/i18n";

/**
 * The first thing on the Today page: the brief, painted over a photo of the place it recommends.
 *
 * It used to be a dark empty panel stretched to the height of the weather column beside it — on
 * a desktop the whole first screen held two sentences and five temperatures and not a single
 * picture. The brief names this month's first in-season place, so that place's photo is the one
 * picture the sentence is already about. With no photo the illustrated fallback stays, darkened
 * by the same scrim, so the text never sits on a bright sky.
 */
export function TodayHero({
  greeting,
  text,
  seed,
  place,
  target,
}: {
  greeting: string;
  text: string;
  seed?: string;
  place?: string;
  target?: LivingTarget | null;
}) {
  const t = useT();
  const setAiOpen = useUIStore((s) => s.setAiOpen);
  const credit = photoMeta(seed)?.credit;

  return (
    <section className="relative isolate flex min-h-[300px] flex-col justify-end overflow-hidden rounded-[22px] bg-[#13262a] md:min-h-[360px]">
      {seed && (
        <IllustratedImage
          seed={seed}
          alt={place ?? ""}
          rounded={false}
          credit={false}
          ambient
          ambientPriority={0}
          className="absolute inset-0 -z-10 h-full w-full"
        />
      )}
      {/* Scrim: dark where the text sits (bottom-left), clear where the picture is. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/45 to-black/10 md:bg-gradient-to-tr md:from-black/85 md:via-black/40 md:to-transparent"
      />
      {credit && (
        <span className="absolute right-3 top-3 rounded-full bg-black/35 px-2 py-0.5 text-[11px] text-white/80 backdrop-blur-sm">
          © {credit}
        </span>
      )}

      {/* pt-12 keeps the first line clear of the credit badge when a long brief grows the card. */}
      <div className="flex max-w-2xl flex-col gap-2.5 p-5 pt-12 text-white [text-shadow:0_1px_14px_rgba(0,0,0,0.35)] md:p-8 md:pt-14">
        <span className="text-xs font-semibold uppercase tracking-[0.08em] text-white/75">{greeting}</span>
        <p className="font-display text-[21px] font-bold leading-snug [text-wrap:balance] md:text-[30px] md:leading-tight">
          {text}
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-2.5">
          {target && (
            <AppLink
              to={target.path}
              onNavigate={target.go}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-[#13262a] transition-colors hover:bg-white/90"
            >
              {place ? place : t("today.open")} <ArrowRight size={15} />
            </AppLink>
          )}
          <button
            onClick={() => setAiOpen(true)}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/40 bg-white/10 px-4 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
          >
            <Sparkles size={15} /> {t("today.askAi")}
          </button>
        </div>
      </div>
    </section>
  );
}
