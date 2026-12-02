import { Hono, type Context } from "hono";
import { cors } from "hono/cors";
import * as db from "./db";
import type { D1Like } from "./db";
import { mockProvider } from "../src/lib/ai";
import { createGatewayProvider } from "../src/lib/ai/gatewayProvider";
import type { AIContext, AIMessage, AIProvider } from "../src/lib/ai";
import type { Locale } from "../src/lib/i18n/dictionaries";
import { ok, fail, streamText } from "./respond";
import { registerContributionRoutes, CONTRIBUTION_PREFIX } from "./contributions";
import { registerCommentRoutes, type CommentUser } from "./comments";
import { buildMeta, injectMeta } from "./meta";
import { search } from "./search";
import { splitLocale, withLocale } from "../src/lib/seo/urls";
import { DEFAULT_COUNTRY, parseCountry } from "../src/lib/country/names";
import type { CountryCode } from "../src/lib/types";
import { generateTrip } from "../src/lib/itinerary/plan.ts";
import { ENGINE_VERSION } from "../src/lib/itinerary/config.ts";
import { itineraryPatterns } from "../src/data/itinerary-patterns.ts";
import type { TripInput, TripInterest, TripPace, TripStyle } from "../src/lib/itinerary/types.ts";

interface Env {
  ASSETS: { fetch: (req: Request) => Promise<Response> };
  DB: D1Like;
  UPLOADS: R2Bucket;
  FIREBASE_PROJECT_ID: string;
  /** Fechtin AI Gateway — OpenAI-compatible pool. Set via `wrangler secret put`. */
  FECHTIN_GATEWAY_URL?: string;
  FECHTIN_GATEWAY_KEY?: string;
}

// ── Firebase JWT verification via Google JWKS ──────────────────
const JWKS_URL =
  "https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com";

// Module-level cache: {keys, fetchedAt}
let jwksCache: { keys: Record<string, CryptoKey>; at: number } | null = null;

async function getJwks(): Promise<Record<string, CryptoKey>> {
  const now = Date.now();
  if (jwksCache && now - jwksCache.at < 3_600_000) return jwksCache.keys;

  const res = await fetch(JWKS_URL);
  const { keys } = await res.json() as { keys: (JsonWebKey & { kid: string })[] };
  const imported: Record<string, CryptoKey> = {};
  await Promise.all(
    keys.map(async (jwk) => {
      imported[jwk.kid] = await crypto.subtle.importKey(
        "jwk",
        jwk,
        { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
        false,
        ["verify"],
      );
    }),
  );
  jwksCache = { keys: imported, at: now };
  return imported;
}

interface TokenClaims { sub: string; aud: string; iss: string; exp: number; iat: number; name?: string; picture?: string }

async function verifyFirebaseToken(token: string, projectId: string): Promise<TokenClaims | null> {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;

    const header = JSON.parse(atob(parts[0])) as { kid: string; alg: string };
    const payloadRaw = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(payloadRaw), (ch) => ch.charCodeAt(0)))) as TokenClaims;

    const now = Math.floor(Date.now() / 1000);
    if (payload.exp < now) return null;
    if (payload.aud !== projectId) return null;
    if (payload.iss !== `https://securetoken.google.com/${projectId}`) return null;

    const keys = await getJwks();
    const key = keys[header.kid];
    if (!key) return null;

    const data = new TextEncoder().encode(`${parts[0]}.${parts[1]}`);
    const sig = Uint8Array.from(atob(parts[2].replace(/-/g, "+").replace(/_/g, "/")), (c) =>
      c.charCodeAt(0),
    );
    const valid = await crypto.subtle.verify({ name: "RSASSA-PKCS1-v1_5" }, key, sig, data);
    return valid ? payload : null;
  } catch {
    return null;
  }
}

type AuthCtx = { req: { header: (k: string) => string | undefined }; env: Env };

async function claimsOf(c: AuthCtx): Promise<TokenClaims | null> {
  const token = c.req.header("Authorization")?.replace("Bearer ", "");
  if (!token) return null;
  const projectId = c.env.FIREBASE_PROJECT_ID ?? "fechtingo";
  return verifyFirebaseToken(token, projectId);
}

async function requireAuth(c: AuthCtx): Promise<string | null> {
  return (await claimsOf(c))?.sub ?? null;
}

/** The signed-in person as the verified token names them — never as the request body claims. */
async function requireUser(c: AuthCtx): Promise<CommentUser | null> {
  const p = await claimsOf(c);
  return p ? { uid: p.sub, name: p.name ?? "", picture: p.picture ?? "" } : null;
}

// ── App ────────────────────────────────────────────────────────
const app = new Hono<{ Bindings: Env }>();
const api = app.basePath("/api/v1");
api.use("*", cors());

/**
 * The atlas a request names: absent means the default (old clients send none), a known code is
 * itself, anything else is `null` — and a request about an atlas we do not have is a 400, not
 * the Vietnamese answer. "Anything that isn't kr is vn" is what this replaced.
 */
function requestedCountry(value: unknown): CountryCode | null {
  if (value === undefined || value === null || value === "") return DEFAULT_COUNTRY;
  return parseCountry(value) ?? null;
}
const unknownCountry = (c: Context) => fail(c, "unknown_country", "Unknown country", 400);

// Every route reading `?country=` goes through `cty`, which can then trust it.
api.use("*", async (c, next) => {
  if (requestedCountry(c.req.query("country")) === null) return unknownCountry(c);
  await next();
});

api.get("/health", (c) => ok(c, { status: "ok" }, 0));

// ── Content from D1 ───────────────────────────────────────────
const loc = (c: { req: { query: (k: string) => string | undefined } }) => c.req.query("locale");
/** Which atlas the request is about — already validated by the middleware above. */
const cty = (c: { req: { query: (k: string) => string | undefined } }): CountryCode =>
  requestedCountry(c.req.query("country")) ?? DEFAULT_COUNTRY;

api.get("/regions", async (c) => ok(c, await db.getRegions(c.env.DB, cty(c)), 3600));
api.get("/provinces", async (c) => ok(c, await db.getProvinces(c.env.DB, loc(c), cty(c)), 3600));
api.get("/destinations", async (c) => ok(c, await db.getDestinationsLight(c.env.DB, loc(c), cty(c)), 600));

api.get("/province/:slug", async (c) => {
  const bundle = await db.getProvinceBundle(c.env.DB, c.req.param("slug"), loc(c), cty(c));
  return bundle ? ok(c, bundle, 600) : fail(c, "not_found", "Province not found", 404);
});

api.get("/destination/:id", async (c) => {
  const d = await db.getDestination(c.env.DB, c.req.param("id"), loc(c), cty(c));
  return d ? ok(c, d, 600) : fail(c, "not_found", "Destination not found", 404);
});

// ── Food Explorer (Bible 026) ─────────────────────────────────
api.get("/food/dishes", async (c) =>
  ok(c, await db.getDishes(c.env.DB, c.req.query("province") || undefined, loc(c), cty(c)), 86400),
);

api.get("/food/dish/:id", async (c) => {
  const d = await db.getDish(c.env.DB, c.req.param("id"), loc(c), cty(c));
  return d ? ok(c, d, 43200) : fail(c, "not_found", "Dish not found", 404);
});

// ── Trip planner (docs/031.md, re-scoped to inter-province routes) ────────────
//
// GET rather than POST, and the plan is identified by its PARAMETERS rather than by a stored id.
// The engine is a pure function, so the parameters *are* the plan's identity: the response is
// edge-cacheable, the URL is shareable, and "regenerate day 3" is a seed change rather than server
// state. Five of the seven endpoints docs/031.md suggested are unnecessary because of it.

const STYLES: TripStyle[] = ["nature", "heritage", "food", "beach", "mixed"];
const PACES: TripPace[] = ["relaxed", "balanced", "packed"];
const INTERESTS: TripInterest[] = ["heritage", "nature", "beach", "mountain", "city", "spiritual", "food"];

api.get("/trip/plan", async (c) => {
  const origin = (c.req.query("origin") ?? "").trim();
  if (!origin) return fail(c, "bad_request", "Missing origin province", 400);

  const days = Number(c.req.query("days") ?? 5);
  if (!Number.isInteger(days) || days < 2 || days > 10) {
    return fail(c, "bad_request", "days must be an integer between 2 and 10", 400);
  }

  const style = (c.req.query("style") ?? "mixed") as TripStyle;
  if (!STYLES.includes(style)) return fail(c, "bad_request", "Unknown style", 400);
  const pace = (c.req.query("pace") ?? "balanced") as TripPace;
  if (!PACES.includes(pace)) return fail(c, "bad_request", "Unknown pace", 400);

  // Sorted and de-duplicated so permutations of the same request share one edge-cache entry —
  // Cloudflare keys on the full query string.
  const interests = [...new Set((c.req.query("interests") ?? "").split(",").filter(Boolean))]
    .filter((i): i is TripInterest => INTERESTS.includes(i as TripInterest))
    .sort();
  const pinned = [...new Set((c.req.query("pinned") ?? "").split(",").filter(Boolean))].sort();
  const country = cty(c);

  const provinces = await db.getProvinceNodes(c.env.DB, country);
  if (!provinces.some((p) => p.slug === origin)) {
    return fail(c, "not_found", "Province not found", 404);
  }

  // The whole country's places, because the radius ladder decides its own reach and this is a few
  // hundred rows — cheaper than querying twice to find out what to query for.
  const [places, meals] = await Promise.all([
    db.getItineraryPlaces(c.env.DB, provinces.map((p) => p.slug), country),
    db.getRestaurantsByProvinces(c.env.DB, provinces.map((p) => p.slug), country),
  ]);

  const input: TripInput = { originProvince: origin, days, style, pace, interests, country, pinned };
  const plan = generateTrip(input, { places, provinces, meals, patterns: itineraryPatterns });

  // A trip that could not be built is a 200 with a shortened plan and a notice, never an error:
  // `fail()` only types 400/404/500, and "your area has less content than you asked for" is
  // information the UI should render, not a failure the client has to interpret.
  return ok(c, { ...plan, engineVersion: ENGINE_VERSION }, 3600);
});

// ── Search ────────────────────────────────────────────────────
api.get("/search", async (c) => ok(c, await search(c.env.DB, c.req.query("q") ?? "", cty(c), loc(c)), 60));

// ── AI ────────────────────────────────────────────────────────
/**
 * Real answers come from the Fechtin Gateway; without credentials the templated mock still
 * serves, so local dev needs no key and a missing secret degrades instead of 500ing.
 * Built per request — Workers isolates are reused, but `env` is only available here.
 */
function aiProvider(env: Env): AIProvider {
  if (!env.FECHTIN_GATEWAY_KEY) return mockProvider;
  return createGatewayProvider({
    baseUrl: env.FECHTIN_GATEWAY_URL ?? "https://gw.fechtin.com/v1",
    apiKey: env.FECHTIN_GATEWAY_KEY,
  });
}

/** Content is looked up here, from D1 — the client sends ids only, never the facts themselves. */
async function aiContext(env: Env, body: Record<string, unknown>): Promise<AIContext | null> {
  const country = requestedCountry(body.country);
  if (!country) return null;
  const locale = (body.locale as Locale) ?? "vi";
  const destinationId = body.destinationId as string | undefined;
  const destination = destinationId
    ? (await db.getDestination(env.DB, destinationId, locale, country)) ?? undefined
    : undefined;
  const provinceSlug = (body.provinceSlug as string | undefined) ?? destination?.provinceSlug;
  const provinceBundle = provinceSlug
    ? (await db.getProvinceBundle(env.DB, provinceSlug, locale, country)) ?? undefined
    : undefined;
  return { locale, country, destinationId, provinceSlug, destination, provinceBundle };
}

/** A chat panel needs a few turns of memory, not an unbounded transcript to pay for. */
const MAX_TURNS = 12;
const MAX_CHARS = 2000;

function sanitizeMessages(input: unknown): AIMessage[] {
  if (!Array.isArray(input)) return [];
  return input
    .filter((m): m is AIMessage => {
      const r = (m as AIMessage)?.role;
      return (r === "user" || r === "assistant") && typeof (m as AIMessage).content === "string";
    })
    .slice(-MAX_TURNS)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
}

api.post("/ai/chat", async (c) => {
  const body = await c.req.json<Record<string, unknown>>();
  const messages = sanitizeMessages(body.messages);
  if (!messages.length) return fail(c, "bad_request", "No messages", 400);
  const ctx = await aiContext(c.env, body);
  return ctx ? streamText(aiProvider(c.env).streamChat(messages, ctx)) : unknownCountry(c);
});
api.post("/ai/summary", async (c) => {
  const body = await c.req.json<Record<string, unknown>>();
  const ctx = await aiContext(c.env, body);
  return ctx ? streamText(aiProvider(c.env).summary(ctx)) : unknownCountry(c);
});
api.post("/ai/caption", async (c) => {
  const body = await c.req.json<Record<string, unknown>>();
  const ctx = await aiContext(c.env, body);
  return ctx ? ok(c, { caption: await aiProvider(c.env).caption(ctx) }, 0) : unknownCountry(c);
});

// ── File uploads → R2 ────────────────────────────────────────
api.post("/upload", async (c) => {
  const form = await c.req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return fail(c, "bad_request", "No file", 400);
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
  if (!["jpg", "jpeg", "png", "webp", "gif"].includes(ext))
    return fail(c, "bad_request", "Unsupported file type", 400);
  if (file.size > 10 * 1024 * 1024)
    return fail(c, "bad_request", "File too large (max 10 MB)", 400);
  const prefix = (form.get("prefix") as string | null) ?? "uploads";
  if (prefix.startsWith(CONTRIBUTION_PREFIX)) return fail(c, "bad_request", "Reserved prefix", 400);
  const key = `${prefix}/${crypto.randomUUID()}.${ext}`;
  await c.env.UPLOADS.put(key, file.stream(), {
    httpMetadata: { contentType: file.type || "image/jpeg" },
  });
  return ok(c, { url: `/api/v1/uploads/${key}` }, 0);
});

api.get("/uploads/*", async (c) => {
  const key = c.req.path.replace("/api/v1/uploads/", "");
  // Ảnh đóng góp chưa duyệt không bao giờ được phục vụ công khai (050).
  if (key.startsWith(CONTRIBUTION_PREFIX)) return fail(c, "not_found", "File not found", 404);
  const obj = await c.env.UPLOADS.get(key);
  if (!obj) return fail(c, "not_found", "File not found", 404);
  const headers = new Headers();
  obj.writeHttpMetadata(headers);
  headers.set("Cache-Control", "public, max-age=31536000, immutable");
  return new Response(obj.body, { headers });
});

registerContributionRoutes(api, requireAuth);
registerCommentRoutes(api, requireUser);

// ── User checkins (requires Firebase auth) ────────────────────
interface CheckinRow {
  id: string;
  destination_id: string;
  destination_name: string;
  province_slug: string;
  caption: string;
  photo_seed: string;
  photo_url: string | null;
  created_at: number;
  country: string;
}

api.get("/me/checkins", async (c) => {
  const uid = await requireAuth(c);
  if (!uid) return fail(c, "unauthorized", "Login required", 401);

  const rows = await c.env.DB.prepare(
    "SELECT id, destination_id, destination_name, province_slug, caption, photo_seed, photo_url, created_at, country FROM checkins WHERE uid = ? ORDER BY created_at DESC",
  )
    .bind(uid)
    .all<CheckinRow>();

  const checkins = rows.results.map((r) => ({
    id: r.id,
    country: r.country ?? "vn",
    destinationId: r.destination_id,
    destinationName: r.destination_name,
    provinceSlug: r.province_slug,
    caption: r.caption,
    photoSeed: r.photo_seed,
    photoUrl: r.photo_url ?? undefined,
    createdAt: r.created_at,
  }));
  return ok(c, checkins, 0);
});

api.post("/me/checkins", async (c) => {
  const uid = await requireAuth(c);
  if (!uid) return fail(c, "unauthorized", "Login required", 401);

  const body = await c.req.json<{
    id: string; destinationId: string; destinationName: string;
    provinceSlug: string; caption: string; photoSeed: string;
    photoUrl?: string; createdAt: number; country?: string;
  }>();
  const country = requestedCountry(body.country);
  if (!country) return unknownCountry(c);

  await c.env.DB.prepare(
    `INSERT OR REPLACE INTO checkins
       (id, uid, destination_id, destination_name, province_slug, caption, photo_seed, photo_url, created_at, country)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  )
    .bind(
      body.id, uid, body.destinationId, body.destinationName,
      body.provinceSlug, body.caption, body.photoSeed,
      body.photoUrl ?? null, body.createdAt, country,
    )
    .all();

  return ok(c, { ok: true }, 0);
});

api.delete("/me/checkins/:id", async (c) => {
  const uid = await requireAuth(c);
  if (!uid) return fail(c, "unauthorized", "Login required", 401);
  await c.env.DB.prepare("DELETE FROM checkins WHERE id = ? AND uid = ?")
    .bind(c.req.param("id"), uid)
    .all();
  return ok(c, { ok: true }, 0);
});

api.notFound((c) => fail(c, "not_found", "Unknown endpoint", 404));

/** Paths served straight off disk — never a page, so they skip the routing lookups below. */
const STATIC_PREFIXES = ["assets", "img", "icons", "geo", "video"];

app.all("*", async (c) => {
  const url = new URL(c.req.url);
  const { locale, path, redundant } = splitLocale(url.pathname);

  // "/vi/…" renders exactly what "/…" renders. Collapse it before both get indexed.
  if (redundant) return c.redirect(`${path}${url.search}`, 301);

  const first = path.split("/").filter(Boolean)[0];

  // Pre-043 dish overlays: /{cc}?dish=x, plus every map view one could be opened over
  // (/vn/quang-nam?dish=x). They are indexed and shared, and dishes have a page of their own
  // now, so send them there rather than letting them resolve to a second copy.
  const legacyDish = url.searchParams.get("dish");
  if (legacyDish) {
    const cc = parseCountry(first) ?? DEFAULT_COUNTRY;
    const rest = new URLSearchParams(url.search);
    rest.delete("dish");
    const qs = rest.toString();
    const target = withLocale(locale, `/${cc}/food/${encodeURIComponent(legacyDish)}`);
    return c.redirect(`${target}${qs ? `?${qs}` : ""}`, 301);
  }

  // Links minted before the country prefix (/{province}/…) are indexed and shared — send
  // crawlers to the canonical /vn/… form instead of letting them 404 into the SPA.
  if (first && !parseCountry(first) && !first.includes(".") && !STATIC_PREFIXES.includes(first)) {
    const row = await c.env.DB.prepare("SELECT slug FROM provinces WHERE slug = ? AND country = 'vn'")
      .bind(first)
      .first<{ slug: string }>();
    if (row) return c.redirect(`${withLocale(locale, `/vn${path}`)}${url.search}`, 301);
  }

  const res = await c.env.ASSETS.fetch(c.req.raw);
  // Only touch the SPA shell (index.html); static assets pass through untouched.
  if (!(res.headers.get("content-type") ?? "").includes("text/html")) return res;
  return injectMeta(res, await buildMeta(c.env, url));
});

export default app;
