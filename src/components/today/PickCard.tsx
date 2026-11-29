import { useMemo } from "react";
import { ArrowRight } from "lucide-react";
import { IllustratedImage, hasPhoto } from "@/components/ui/IllustratedImage";
import { AppLink } from "@/components/ui/AppLink";
import { thumbSeedFor } from "@/lib/media/gallery";
import { pickOfTheDay } from "@/lib/living/todayFeed";
import { useContentStore } from "@/lib/store/useContentStore";
import { useMapStore } from "@/lib/store/useMapStore";
import { destinationPath } from "@/lib/seo/urls";
import type { CountryCode } from "@/lib/types";
import { useT } from "@/lib/i18n";
import { FeedSection } from "./primitives";

/**
 * "Điểm đến hôm nay" — one place a day, drawn from every destination with a real photo.
 *
 * Reads the content store, so the name and summary are already in the reader's language and the
 * pool is exactly what the map would show. Until it loads there is nothing to pick, and the card
 * waits rather than flashing a placeholder.
 */
export function PickCard({ country, today }: { country: CountryCode; today: string }) {
  const t = useT();
  const destinations = useContentStore((s) => s.destinations);
  const loadedFor = useContentStore((s) => s.country);
  const dest = useMemo(() => {
    if (loadedFor !== country) return null;
    const pool = destinations.filter((d) => hasPhoto(thumbSeedFor(d.id)));
    const id = pickOfTheDay(
      pool.map((d) => d.id),
      today,
    );
    return pool.find((d) => d.id === id) ?? null;
  }, [destinations, loadedFor, country, today]);
  if (!dest) return null;

  const open = () => {
    useMapStore.getState().selectDestination(dest.id, dest.provinceSlug);
    useMapStore.getState().requestFocus({ kind: "point", lng: dest.lng, lat: dest.lat, zoom: 7 });
  };

  return (
    <FeedSection title={t("today.pick")}>
      <AppLink
        to={destinationPath(country, dest.provinceSlug, dest.slug)}
        onNavigate={open}
        className="group flex flex-col overflow-hidden rounded-[20px] border border-border bg-surface md:flex-row"
      >
        <div className="h-[220px] overflow-hidden md:h-auto md:min-h-[280px] md:flex-[3]">
          <IllustratedImage
            seed={thumbSeedFor(dest.id)}
            alt={dest.name}
            rounded={false}
            ambient
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-col justify-center gap-1.5 p-4 md:flex-[2] md:p-6">
          <span className="text-xs font-semibold uppercase tracking-wide text-muted">
            {t(`province.${dest.provinceSlug}`)}
          </span>
          <span className="font-display text-xl font-bold text-foreground md:text-2xl">{dest.name}</span>
          <span className="line-clamp-3 text-sm leading-relaxed text-muted">{dest.summary}</span>
          <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
            {t("today.open")} <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </AppLink>
    </FeedSection>
  );
}
