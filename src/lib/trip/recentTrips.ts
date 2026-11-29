// "Gần đây" on the itineraries tab (049): the last few trips this browser opened.
//
// A trip is fully described by its id (`encodeTripId`), so remembering the id is remembering the
// trip. It lives in localStorage because it is a per-reader convenience — losing it (private
// window, cleared site data) costs nothing but the shortcut, so every access is guarded.

const KEY = "via.trips.recent";
const MAX = 5;

export function recentTrips(): string[] {
  try {
    const raw = window.localStorage.getItem(KEY);
    const list = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(list) ? list.filter((x): x is string => typeof x === "string").slice(0, MAX) : [];
  } catch {
    return [];
  }
}

export function rememberTrip(id: string): void {
  try {
    const next = [id, ...recentTrips().filter((x) => x !== id)].slice(0, MAX);
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage unavailable — the shortcut simply isn't kept.
  }
}
