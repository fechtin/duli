import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { I18nProvider } from "@/lib/i18n";
import { lockViewportHeight } from "@/lib/ui/viewportLock";
import "./index.css";

// A deploy replaces the hashed chunks, so a tab opened before it fails to lazy-load the next
// panel (seen as a blank page). Reload once onto the new build; the timestamp guard stops a loop
// if the chunk is missing for some other reason.
window.addEventListener("vite:preloadError", (event) => {
  const KEY = "chunk-reload-at";
  let last = 0;
  try {
    last = Number(sessionStorage.getItem(KEY)) || 0;
  } catch {
    /* storage blocked: still reload, the guard just can't remember */
  }
  if (Date.now() - last < 30_000) return;
  try {
    sessionStorage.setItem(KEY, String(Date.now()));
  } catch {
    /* ignore */
  }
  event.preventDefault();
  window.location.reload();
});

// Before first paint: the shell is sized from --app-h, which starts as a value iOS may lie about.
lockViewportHeight();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <I18nProvider>
      <App />
    </I18nProvider>
  </StrictMode>,
);

// Offline support — register only in production to avoid caching the dev server (Bible 012 §17).
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  });
}
