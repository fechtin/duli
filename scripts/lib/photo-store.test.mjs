import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { cpSync, existsSync, mkdirSync, mkdtempSync, rmSync, symlinkSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import sharp from "sharp";

// photo-store writes under the repo root it derives from its own location, so the test runs a
// COPY of the lib inside a throwaway root — never the real public/img or manifest.
const REPO = resolve(__dirname, "../..");
let root, store, server, url;

beforeAll(async () => {
  root = mkdtempSync(join(tmpdir(), "photo-store-"));
  mkdirSync(join(root, "scripts/lib"), { recursive: true });
  for (const f of ["photo-store.mjs", "image-sources.mjs", "credit.mjs"]) {
    cpSync(join(REPO, "scripts/lib", f), join(root, "scripts/lib", f));
  }
  symlinkSync(join(REPO, "node_modules"), join(root, "node_modules"));
  store = await import(join(root, "scripts/lib/photo-store.mjs"));

  const jpeg = (width, background) =>
    sharp({ create: { width, height: Math.round(width / 1.5), channels: 3, background } }).jpeg().toBuffer();
  const files = { "/big": await jpeg(2400, "#3a7"), "/small": await jpeg(900, "#a37") };
  server = createServer((q, s) => s.end(files[q.url])).listen(0);
  await new Promise((r) => server.on("listening", r));
  url = (p) => `http://127.0.0.1:${server.address().port}${p}`;
});

afterAll(() => {
  server?.close();
  if (root) rmSync(root, { recursive: true, force: true });
});

const has = (p) => existsSync(join(root, "public/img", p));

describe("storePhoto", () => {
  it("stores what photoIndex reads, replaces in place, and never cuts from a stale source", async () => {
    const m = { "x-1": { src: "/img/x-1.webp", dest: "x", order: 0, sourceTitle: "old" } };

    const a = await store.storePhoto(m, "x", { url: url("/big"), license: "CC BY-SA 4.0", via: "t", sourceTitle: "A" });
    expect(a).toEqual({ seed: "x-2", hasLg: true });
    expect(m["x-2"]).toMatchObject({ dest: "x", order: 1, lg: true });
    expect(m["x-2"].reviewedAt).toBeUndefined(); // unreviewed path stays distinguishable
    expect(has("x-2.webp") && has("lg/x-2.webp") && has("thumb/x-2.webp")).toBe(true);

    // ND licence: no thumb (a crop is a derivative). Reviewed: dated.
    const b = await store.storePhoto(m, "x", { url: url("/small"), license: "CC BY-ND 4.0", via: "t" }, { reviewed: true });
    expect(b).toEqual({ seed: "x-3", hasLg: false });
    expect(m["x-3"].reviewedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(has("thumb/x-3.webp")).toBe(false);

    // Replacing x-2 reuses its temp file name. libvips caches inputs by path, so reading the
    // download by path cut every derivative from the OLD 2400px photo — and kept a lightbox copy.
    const c = await store.storePhoto(m, "x", { url: url("/small"), license: "CC0", via: "t", sourceTitle: "C" }, { replace: "x-2" });
    expect(c).toEqual({ seed: "x-2", hasLg: false });
    expect(m["x-2"]).toMatchObject({ order: 1, sourceTitle: "C" });
    expect(m["x-2"].lg).toBeUndefined();
    expect(has("lg/x-2.webp")).toBe(false);
    expect((await sharp(join(root, "public/img/x-2.webp")).metadata()).width).toBe(900);
    expect(has("_tmp/x-2.webp")).toBe(false);

    await expect(store.storePhoto(m, "y", { url: url("/small") }, { replace: "x-1" })).rejects.toThrow(/không phải ảnh của y/);
  });
});
