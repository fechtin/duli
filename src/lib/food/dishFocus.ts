import type { DishWithRestaurants, FocusTarget } from "@/lib/types";

/**
 * The province a dish stands for on the map: its home, but only while it has no restaurants.
 * With restaurants, they are the dish's map layer and own the framing; without, the home province
 * is the only thing that says where the dish comes from, so it is framed and lit instead. A dish
 * marks its province without selecting it: selecting would open the province panel over the dish.
 */
export const dishHome = (d: DishWithRestaurants | null): string | null =>
  d && !d.restaurants.length ? d.originProvince || null : null;

/** The camera request for an opened dish: frame its restaurants, else its home province. */
export function dishFocus(d: DishWithRestaurants): FocusTarget | null {
  const points = d.restaurants.map((r) => [r.lng, r.lat] as [number, number]);
  if (points.length) return { kind: "bounds", points, subject: "dish" };
  const home = dishHome(d);
  return home ? { kind: "province", slug: home } : null;
}
