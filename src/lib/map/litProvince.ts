import { dishHome } from "@/lib/food/dishFocus";
import { useFoodStore } from "@/lib/store/useFoodStore";
import { useMapStore } from "@/lib/store/useMapStore";
import { useTripStore, type TripStatus } from "@/lib/store/useTripStore";
import type { TripParams } from "@/lib/api/trip";
import type { DishWithRestaurants } from "@/lib/types";

/**
 * The province the trip form stands for on the map: the one being planned for. Only while the
 * form is open: a generated trip draws its own route and frames its days, and lighting one
 * province under a route that crosses several would say the trip stays there.
 */
export const tripHome = (status: TripStatus, params: TripParams | null): string | null =>
  status === "form" ? (params?.originProvince ?? null) : null;

/**
 * The one province the map lights. A selection is the reader's own pick and wins; otherwise the
 * layer on screen marks the province it is about without selecting it (selecting would open the
 * province panel over that layer): a dish with no restaurants its home, the trip form its origin.
 */
export const litProvinceOf = (
  selected: string | null,
  dish: DishWithRestaurants | null,
  status: TripStatus,
  params: TripParams | null,
): string | null => selected ?? dishHome(dish) ?? tripHome(status, params);

export function useLitProvince(): string | null {
  const selected = useMapStore((s) => s.selectedProvince);
  const dish = useFoodStore((s) => s.dish);
  const status = useTripStore((s) => s.status);
  const params = useTripStore((s) => s.params);
  return litProvinceOf(selected, dish, status, params);
}
