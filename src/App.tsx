import { lazy, Suspense, useEffect, useState } from "react";
import { PanelContainer } from "@/components/panel/PanelContainer";
import { TopBar } from "@/components/shell/TopBar";
import { MobileTopBar } from "@/components/shell/MobileTopBar";
import { WeatherWidget } from "@/components/shell/WeatherWidget";
import { BottomNav } from "@/components/shell/BottomNav";
import { CrawlNav } from "@/components/shell/CrawlNav";
import { OfflineIndicator } from "@/components/OfflineIndicator";
import { useDocumentMeta } from "@/lib/seo/useDocumentMeta";
import { useUIStore } from "@/lib/store/useUIStore";
import { useContentStore } from "@/lib/store/useContentStore";
import { useCountryStore } from "@/lib/store/useCountryStore";
import { useUrlSync } from "@/lib/store/useUrlSync";
import { useI18n } from "@/lib/i18n";
import { useAuthStore } from "@/lib/store/useAuthStore";
import { useActiveTab } from "@/lib/store/tabs";
import { useFoodStore } from "@/lib/store/useFoodStore";
import { TodayPage } from "@/components/today/TodayPage";
import { NotFoundPage } from "@/components/shell/NotFoundPage";
import { useSectionStore } from "@/lib/store/useSectionStore";
import { cn } from "@/lib/utils/cn";

const Overlays = lazy(() => import("@/components/Overlays"));
const loadMap = () => import("@/components/map/MapEngine").then((m) => ({ default: m.MapEngine }));
const MapEngine = lazy(loadMap);
const FoodPage = lazy(() => import("@/components/food/FoodPage").then((m) => ({ default: m.FoodPage })));
const TripsHome = lazy(() => import("@/components/trips/TripsHome").then((m) => ({ default: m.TripsHome })));

export default function App() {
  const applyTheme = useUIStore((s) => s.applyTheme);
  const setSearchOpen = useUIStore((s) => s.setSearchOpen);
  const loadContent = useContentStore((s) => s.load);
  const country = useCountryStore((s) => s.country);
  const { locale } = useI18n();
  const tab = useActiveTab();
  // A URL that names nothing (see useUrlSync) shows its own page over the empty selection.
  const notFound = useSectionStore((s) => Boolean(s.notFound));

  // The map is no longer the first screen (049), so its chunk and its geometry wait until the
  // reader goes there — then it stays mounted, hidden rather than unmounted, so coming back keeps
  // the camera where it was. `visibility`, never `display:none`: the camera measures its box.
  // A dish opens over the map, where its restaurants are drawn; the cuisine list itself is a page.
  const dishOpen = useFoodStore((s) => Boolean(s.openDishId));
  const mapVisible = tab === "map" || (tab === "food" && dishOpen);
  const [mapMounted, setMapMounted] = useState(mapVisible);
  if (mapVisible && !mapMounted) setMapMounted(true);

  // Warm the map chunk once the first screen is idle, so the first tap on "Bản đồ" is instant.
  useEffect(() => {
    const id = window.setTimeout(() => void loadMap(), 2500);
    return () => window.clearTimeout(id);
  }, []);

  useUrlSync();
  useDocumentMeta();

  useEffect(() => {
    applyTheme();
  }, [applyTheme]);

  // Listen to Firebase auth state changes.
  useEffect(() => {
    const unsub = useAuthStore.getState().init();
    return unsub;
  }, []);

  // (Re)load lightweight content whenever the language or the active atlas changes.
  useEffect(() => {
    loadContent(locale, country);
  }, [loadContent, locale, country]);

  // Global search shortcut (Cmd/Ctrl+K or "/").
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = ["INPUT", "TEXTAREA"].includes((e.target as HTMLElement)?.tagName);
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setSearchOpen]);

  return (
    <main className="relative h-full w-full overflow-hidden bg-background">
      {/* Page subject + the province link graph — see the component for why the map can't be it. */}
      <CrawlNav />

      <TopBar />
      <MobileTopBar />
      <BottomNav />

      {/* The stage: everything below the desktop top bar. Panels are absolute inside it, so they
          start under the bar rather than behind it. */}
      <div className="absolute inset-x-0 bottom-0 top-0 md:top-16">
        {mapMounted && (
          <div className={cn("absolute inset-0", !mapVisible && "invisible")} aria-hidden={!mapVisible}>
            <Suspense fallback={null}>
              <MapEngine />
            </Suspense>
            {mapVisible && <WeatherWidget />}
          </div>
        )}
        {notFound ? <NotFoundPage /> : tab === "today" && <TodayPage />}
        {tab === "food" && !dishOpen && (
          <Suspense fallback={null}>
            <FoodPage />
          </Suspense>
        )}
        {tab === "trips" && (
          <Suspense fallback={null}>
            <TripsHome />
          </Suspense>
        )}
        <PanelContainer />
      </div>
      <OfflineIndicator />
      <Suspense fallback={null}>
        <Overlays />
      </Suspense>
    </main>
  );
}
