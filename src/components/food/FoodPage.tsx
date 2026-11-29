import { useMemo, useRef, useState } from "react";
import { getProvinceMeta, getRegions } from "@/lib/api/content";
import { fetchDishes } from "@/lib/api/food";
import { useAsync } from "@/lib/utils/useAsync";
import { useCountryStore } from "@/lib/store/useCountryStore";
import { useFoodStore } from "@/lib/store/useFoodStore";
import { useI18n } from "@/lib/i18n";
import { useCountryName } from "@/lib/country/useCountryName";
import { AppLink } from "@/components/ui/AppLink";
import { SiteFooter } from "@/components/shell/SiteFooter";
import { IllustratedImage, hasPhoto } from "@/components/ui/IllustratedImage";
import { Skeleton } from "@/components/ui/Skeleton";
import { dishPath } from "@/lib/seo/urls";
import { cn } from "@/lib/utils/cn";
import type { CountryCode, Dish, RegionId } from "@/lib/types";

/** Dishes shown per region before "Xem cả N món" — fills 2, 3 and 6 columns without an orphan. */
const PER_REGION = 6;

/**
 * The cuisine tab (`/{cc}/food`, 049) — a page, like "Hôm nay" and "Lịch trình".
 *
 * It used to be a bottom sheet over the map (042), which made sense while the map was the app:
 * the list sat on top of the thing it belonged to. With the map one tab among four, a list on a
 * sheet over a map it never draws on read as the old interface. A dish still opens over the
 * map, because that is where its restaurants are drawn.
 *
 * Only 67 of 149 Vietnamese dishes have a reviewed photo. A photo grid would be half empty
 * gradients, so within each region the photographed dishes come first and the rest wear their
 * own emoji on a quiet tile — a stand-in that names the dish rather than a blank that hides it.
 */
export function FoodPage() {
  const { t, locale } = useI18n();
  const country = useCountryStore((s) => s.country);
  const { country: countryName } = useCountryName();
  const openDish = useFoodStore((s) => s.openDish);
  const [region, setRegion] = useState<string | null>(null);
  const top = useRef<HTMLDivElement>(null);

  const { data: dishes, loading } = useAsync(() => fetchDishes(locale, country), [locale, country]);
  // Region order comes from the atlas itself (north → south), never from Object.keys order.
  const groups = useMemo(() => groupByRegion(dishes ?? [], country), [dishes, country]);
  const shown = region ? groups.filter((g) => g.key === region) : groups;

  const pick = (key: string | null) => {
    setRegion(key);
    top.current?.scrollIntoView({ block: "start" });
  };

  const chip = (on: boolean) =>
    cn(
      "flex h-10 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-semibold transition-colors",
      on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-surface text-foreground hover:bg-surface-2",
    );

  return (
    <div className="absolute inset-0 overflow-y-auto overscroll-contain bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 pb-32 pt-[calc(env(safe-area-inset-top)+5rem)] md:px-6 md:pb-16 md:pt-8">
        <header className="flex flex-col gap-1">
          {/* `/{cc}/food` is its own indexable URL, so this page owns the <h1> — see 040. */}
          <h1 className="font-display text-[26px] font-bold text-foreground md:text-4xl">{t("seo.cuisine")}</h1>
          {dishes && (
            <p className="text-sm leading-relaxed text-muted md:text-base">
              {t("seo.cuisineDesc", { count: dishes.length, country: countryName })}
            </p>
          )}
        </header>

        {loading || !dishes ? (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {Array.from({ length: 8 }, (_, i) => (
              <Skeleton key={i} className="h-[190px] w-full" />
            ))}
          </div>
        ) : (
          <>
            <div ref={top} className="no-scrollbar -mx-4 flex scroll-mt-24 gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:px-0">
              <button className={chip(region === null)} onClick={() => pick(null)} aria-pressed={region === null}>
                {t("food.all")}
                <span className="font-medium opacity-75">{dishes.length}</span>
              </button>
              {groups.map((g) => (
                <button key={g.key} className={chip(region === g.key)} onClick={() => pick(g.key)} aria-pressed={region === g.key}>
                  {t(g.labelKey)}
                  <span className="font-medium opacity-75">{g.dishes.length}</span>
                </button>
              ))}
            </div>

            {shown.map((g) => {
              const list = region ? g.dishes : g.dishes.slice(0, PER_REGION);
              return (
                <section key={g.key} className="flex flex-col gap-3">
                  <div className="flex items-baseline justify-between gap-3">
                    <h2 className="font-display text-[17px] font-semibold text-foreground md:text-xl">{t(g.labelKey)}</h2>
                    <span className="shrink-0 text-[13px] text-muted">{t("food.count", { count: g.dishes.length })}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 md:grid-cols-3 md:gap-4 lg:grid-cols-6">
                    {list.map((d) => (
                      <DishCard key={d.id} dish={d} country={country} onOpen={() => openDish(d.id)} />
                    ))}
                  </div>
                  {!region && g.dishes.length > PER_REGION && (
                    <button
                      onClick={() => pick(g.key)}
                      className="min-h-11 rounded-2xl border border-border-strong bg-surface text-sm font-semibold text-primary"
                    >
                      {t("food.more", { count: g.dishes.length })}
                    </button>
                  )}
                </section>
              );
            })}
          </>
        )}
        <SiteFooter />
      </div>
    </div>
  );
}

function DishCard({ dish, country, onOpen }: { dish: Dish; country: CountryCode; onOpen: () => void }) {
  const origin = getProvinceMeta(dish.originProvince, country);
  const seed = `dish-${dish.id}`;
  return (
    <AppLink
      to={dishPath(country, dish.id)}
      onNavigate={onOpen}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:bg-surface-2"
    >
      <div className="h-[112px] overflow-hidden md:h-[150px]">
        {hasPhoto(seed) ? (
          <IllustratedImage
            seed={seed}
            alt={dish.name}
            ratio="4/3"
            rounded={false}
            credit={false}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
          />
        ) : (
          <div className="grid h-full w-full place-items-center bg-primary-soft text-[40px] md:text-[52px]" aria-hidden>
            {dish.emoji}
          </div>
        )}
      </div>
      <div className="flex flex-col gap-0.5 p-2.5 md:p-3.5">
        <span className="text-sm font-semibold leading-snug text-foreground md:text-[15px]">{dish.name}</span>
        <span className="hidden text-[13px] leading-snug text-muted md:line-clamp-2">{dish.summary}</span>
        {origin && <span className="truncate text-xs text-muted">{origin.name}</span>}
      </div>
    </AppLink>
  );
}

interface DishGroup {
  key: string;
  /** Dictionary key for the heading — region names live in the UI dictionary, never in the data. */
  labelKey: string;
  dishes: Dish[];
}

/** Photographed dishes first, then the rest; the fetch order (featured first) within each half. */
const photoFirst = (list: Dish[]) => [
  ...list.filter((d) => hasPhoto(`dish-${d.id}`)),
  ...list.filter((d) => !hasPhoto(`dish-${d.id}`)),
];

/**
 * Bucket dishes by the region of their origin province, in the atlas's own north → south order.
 *
 * A dish whose origin province doesn't resolve would silently vanish from a filter-per-region
 * pass, so unmatched ones get their own trailing group instead of being dropped — a missing
 * card on a page whose whole job is "all of them" is the one bug worth guarding against here.
 */
function groupByRegion(dishes: Dish[], cc: CountryCode): DishGroup[] {
  const byRegion = new Map<RegionId, Dish[]>();
  const orphans: Dish[] = [];

  for (const d of dishes) {
    const region = getProvinceMeta(d.originProvince, cc)?.regionId;
    if (!region) {
      orphans.push(d);
      continue;
    }
    const list = byRegion.get(region);
    if (list) list.push(d);
    else byRegion.set(region, [d]);
  }

  const groups: DishGroup[] = getRegions(cc)
    .filter((r) => byRegion.has(r.id))
    .map((r) => ({ key: r.id, labelKey: `region.${r.id}`, dishes: photoFirst(byRegion.get(r.id)!) }));

  if (orphans.length) groups.push({ key: "other", labelKey: "food.indexOther", dishes: photoFirst(orphans) });
  return groups;
}
