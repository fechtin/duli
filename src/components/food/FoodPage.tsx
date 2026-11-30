import { useMemo, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { getProvinceMeta, getRegions } from "@/lib/api/content";
import { fetchDishes } from "@/lib/api/food";
import { useAsync } from "@/lib/utils/useAsync";
import { useCountryStore } from "@/lib/store/useCountryStore";
import { useFoodStore } from "@/lib/store/useFoodStore";
import { useI18n } from "@/lib/i18n";
import { useCountryName } from "@/lib/country/useCountryName";
import { AppLink } from "@/components/ui/AppLink";
import { PageHeader, PageShell, SECTION_TITLE } from "@/components/shell/PageShell";
import { hasPhoto } from "@/components/ui/IllustratedImage";
import { DishThumb } from "./DishThumb";
import { Skeleton } from "@/components/ui/Skeleton";
import { dishPath } from "@/lib/seo/urls";
import { cn } from "@/lib/utils/cn";
import type { CountryCode, Dish, RegionId } from "@/lib/types";

/** Dishes shown per region before "Xem them" — fills 2, 3 and 6 columns without an orphan. */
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
 * gradients, so within each region the photographed dishes come first and the rest get a quiet
 * `DishThumb` tile — the name under it carries the card.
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

  const [expanded, setExpanded] = useState<ReadonlySet<string>>(() => new Set());

  const pick = (key: string | null) => {
    setRegion(key);
    top.current?.scrollIntoView({ block: "start" });
  };

  // Collapsing a long group would leave the reader far below it, so bring its heading back
  // into view when it was scrolled past.
  const toggle = (key: string) => {
    const closing = expanded.has(key);
    setExpanded((s) => {
      const next = new Set(s);
      if (closing) next.delete(key);
      else next.add(key);
      return next;
    });
    if (closing) {
      const el = document.getElementById(`food-${key}`);
      if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: "start" });
    }
  };

  const chip = (on: boolean) =>
    cn(
      "flex h-10 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-semibold transition-colors",
      on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-surface text-foreground hover:bg-surface-2",
    );

  return (
    <PageShell>
      {/* `/{cc}/food` is its own indexable URL, so this page owns the <h1> — see 040. */}
      <PageHeader
        title={t("seo.cuisine")}
        subtitle={dishes ? t("seo.cuisineDesc", { count: dishes.length, country: countryName }) : undefined}
      />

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
            const open = expanded.has(g.key);
            const list = region || open ? g.dishes : g.dishes.slice(0, PER_REGION);
            return (
              <section key={g.key} id={`food-${g.key}`} className="flex scroll-mt-24 flex-col gap-3">
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className={SECTION_TITLE}>{t(g.labelKey)}</h2>
                  <span className="shrink-0 text-[13px] text-muted">{t("food.count", { count: g.dishes.length })}</span>
                </div>
                <div className="grid grid-cols-2 gap-2.5 md:grid-cols-3 md:gap-4 lg:grid-cols-6">
                  {list.map((d) => (
                    <DishCard key={d.id} dish={d} country={country} onOpen={() => openDish(d.id)} />
                  ))}
                </div>
                {/* A quiet text toggle that expands the group in place. It used to be a full-width
                    bordered button that jumped to the region filter: heavier than the cards it
                    served, and it moved the reader somewhere else to see six more dishes. */}
                {!region && g.dishes.length > PER_REGION && (
                  <button
                    onClick={() => toggle(g.key)}
                    aria-expanded={open}
                    className="inline-flex min-h-11 items-center gap-1 self-center px-3 text-[13px] font-semibold text-primary hover:underline"
                  >
                    {t(open ? "common.viewLess" : "common.viewMore")}
                    <ChevronDown size={15} className={cn("transition-transform", open && "rotate-180")} />
                  </button>
                )}
              </section>
            );
          })}
        </>
      )}
    </PageShell>
  );
}

function DishCard({ dish, country, onOpen }: { dish: Dish; country: CountryCode; onOpen: () => void }) {
  const origin = getProvinceMeta(dish.originProvince, country);
  return (
    <AppLink
      to={dishPath(country, dish.id)}
      onNavigate={onOpen}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:bg-surface-2"
    >
      <div className="h-[112px] overflow-hidden md:h-[150px]">
        <DishThumb
          id={dish.id}
          alt={dish.name}
          className="h-full w-full"
          imgClassName="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
          iconSize={34}
        />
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
