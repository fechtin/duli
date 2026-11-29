import { useMemo } from "react";
import { Compass, Map as MapIcon, MapPin, Sun, UtensilsCrossed } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { AppLink } from "@/components/ui/AppLink";
import { PageHeader, PageShell, SECTION_TITLE } from "@/components/shell/PageShell";
import { getProvinces } from "@/lib/api/content";
import { fetchDishes } from "@/lib/api/food";
import { searchContent, type SearchResult } from "@/lib/api/search";
import { useI18n } from "@/lib/i18n";
import { destinationPath, dishPath, provincePath, splitLocale } from "@/lib/seo/urls";
import { suggestionQueries } from "@/lib/seo/route";
import { goToTab, tabPath } from "@/lib/store/tabs";
import { useContentStore } from "@/lib/store/useContentStore";
import { useCountryStore } from "@/lib/store/useCountryStore";
import { useFoodStore } from "@/lib/store/useFoodStore";
import { useMapStore } from "@/lib/store/useMapStore";
import { useSectionStore, type Tab } from "@/lib/store/useSectionStore";
import { useAsync } from "@/lib/utils/useAsync";

const WAYS: { tab: Tab; icon: LucideIcon }[] = [
  { tab: "today", icon: Sun },
  { tab: "map", icon: MapIcon },
  { tab: "food", icon: UtensilsCrossed },
];

const KIND_ICON: Record<SearchResult["kind"], LucideIcon> = {
  province: Compass,
  destination: MapPin,
  dish: UtensilsCrossed,
};

const CARD = "flex items-center gap-3.5 rounded-[18px] border border-border bg-surface p-3.5 transition-colors hover:bg-surface-2";

/**
 * The page for a URL that names nothing (`useSectionStore.notFound`). It used to be the Today
 * feed wearing the dead URL, so a stale or mistyped link looked like it had worked. It owns the
 * `<h1>` (CrawlNav steps aside) and every way out is a real link.
 */
export function NotFoundPage() {
  const { t, locale } = useI18n();
  const notFound = useSectionStore((s) => s.notFound);
  const country = useCountryStore((s) => s.country);
  const destinations = useContentStore((s) => s.destinations);
  const { data: dishes } = useAsync(() => fetchDishes(locale, country), [locale, country]);

  // "Did you mean": the bad segment read as words, through the same search the overlay uses.
  // An unknown country prefix has no atlas to search, so it gets none.
  const suggestions = useMemo(() => {
    if (!notFound || notFound.missing === "page") return [];
    const provinces = getProvinces(country);
    for (const q of suggestionQueries(notFound.slug)) {
      const hits = searchContent(q, provinces, destinations, 4, dishes ?? []);
      if (hits.length) return hits;
    }
    return [];
  }, [notFound, country, destinations, dishes]);

  const linkOf = (r: SearchResult): { to: string; go: () => void; title: string; sub: string } | null => {
    if (r.kind === "dish") {
      return {
        to: dishPath(country, r.id),
        go: () => useFoodStore.getState().openDish(r.id),
        title: r.title,
        sub: t("seo.cuisine"),
      };
    }
    if (r.kind === "province") {
      return {
        to: provincePath(country, r.id),
        go: () => useMapStore.getState().selectProvince(r.id),
        title: t(`province.${r.id}`),
        sub: t("tab.map"),
      };
    }
    const d = destinations.find((x) => x.id === r.id);
    if (!d) return null;
    return {
      to: destinationPath(country, d.provinceSlug, d.slug),
      go: () => {
        const map = useMapStore.getState();
        map.selectDestination(d.id, d.provinceSlug);
        map.requestFocus({ kind: "point", lng: d.lng, lat: d.lat, zoom: 7 });
      },
      title: d.name,
      sub: t(`province.${d.provinceSlug}`),
    };
  };

  const path = decodeSafe(splitLocale(window.location.pathname).path);

  return (
    <PageShell>
      <PageHeader eyebrow="404" title={t("notFound.title")} subtitle={t("notFound.body", { path })} />

      {suggestions.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className={SECTION_TITLE}>{t("notFound.didYouMean")}</h2>
          <ul className="grid grid-cols-[minmax(0,1fr)] gap-2.5 md:grid-cols-2">
            {suggestions.map((r) => {
              const link = linkOf(r);
              if (!link) return null;
              const Icon = KIND_ICON[r.kind];
              return (
                <li key={`${r.kind}:${r.id}`}>
                  <AppLink to={link.to} onNavigate={link.go} className={CARD}>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
                      <Icon size={20} />
                    </span>
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <span className="truncate text-[15px] font-semibold text-foreground">{link.title}</span>
                      <span className="truncate text-[13px] text-muted">{link.sub}</span>
                    </span>
                  </AppLink>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section className="flex flex-col gap-3">
        <h2 className={SECTION_TITLE}>{t("notFound.elsewhere")}</h2>
        <ul className="grid grid-cols-[minmax(0,1fr)] gap-2.5 md:grid-cols-3">
          {WAYS.map(({ tab, icon: Icon }) => (
            <li key={tab}>
              <AppLink to={tabPath(tab, country)} onNavigate={() => goToTab(tab)} className={CARD}>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
                  <Icon size={20} />
                </span>
                <span className="text-[15px] font-semibold text-foreground">{t(`tab.${tab}`)}</span>
              </AppLink>
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}

function decodeSafe(s: string): string {
  try {
    return decodeURI(s);
  } catch {
    return s;
  }
}
