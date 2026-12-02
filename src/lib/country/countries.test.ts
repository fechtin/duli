import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";
import { ATLAS_CONTENT, ATLAS_FILES } from "@/data/atlases";
import { LIVING } from "@/lib/living/atlases";
import { COUNTRIES } from "./index";
import { COUNTRY_LABELS, COUNTRY_ORDER, DEFAULT_COUNTRY, parseCountry } from "./names";
import { COUNTRY_PROFILES } from "./profile";

const ROOT = process.cwd();

// 051 Phase 0. The atlas used to be binary — `q === "kr" ? "kr" : "vn"` — and a third country
// would have been served Vietnam without a single error. These tests are what keep it N-ary.

describe("parseCountry", () => {
  it("accepts every registered code and nothing else", () => {
    for (const cc of COUNTRY_ORDER) expect(parseCountry(cc)).toBe(cc);
    for (const bad of ["", "VN", "jp", "toString", "constructor", "__proto__", undefined, null, 7]) {
      expect(parseCountry(bad)).toBeUndefined();
    }
  });

  it("has a default that is itself a country", () => {
    expect(parseCountry(DEFAULT_COUNTRY)).toBe(DEFAULT_COUNTRY);
  });
});

describe("every country is complete", () => {
  const LOCALES = ["vi", "en", "ko", "ja", "zh"] as const;

  it.each(COUNTRY_ORDER)("%s: names, profile, geometry, content and living layer", (cc) => {
    for (const l of LOCALES) expect(COUNTRY_LABELS[cc][l]?.trim(), `${cc} label ${l}`).toBeTruthy();
    // An unknown IANA zone throws here instead of shifting "today" at runtime.
    expect(() => new Intl.DateTimeFormat("en", { timeZone: COUNTRY_PROFILES[cc].timeZone })).not.toThrow();
    expect(COUNTRY_PROFILES[cc].language).toMatch(/^[a-z]{2}$/);

    expect(existsSync(join(ROOT, `data/registry/${cc}.mjs`)), "registry").toBe(true);
    expect(existsSync(join(ROOT, "public", COUNTRIES[cc].geoFile)), "geometry").toBe(true);
    expect(COUNTRIES[cc].geoMeta.provinces.length).toBeGreaterThan(0);

    expect(ATLAS_CONTENT[cc].destinations.length).toBeGreaterThan(0);
    for (const p of [...ATLAS_FILES[cc].sources, ...ATLAS_FILES[cc].i18n]) {
      expect(existsSync(join(ROOT, p)), p).toBe(true);
    }
    expect(LIVING[cc]).toBeDefined();
  });

  it("keeps ids and slugs unique across atlases (D1 keys on them alone)", () => {
    const owner = new Map<string, string>();
    for (const cc of COUNTRY_ORDER) {
      const keys = [
        ...ATLAS_CONTENT[cc].destinations.map((d) => `destination:${d.id}`),
        ...ATLAS_CONTENT[cc].dishes.map((d) => `dish:${d.id}`),
        ...COUNTRIES[cc].geoMeta.provinces.map((p) => `province:${p.slug}`),
      ];
      for (const k of keys) {
        const prev = owner.get(k);
        expect(prev === undefined || prev === cc, `${k} is in both ${prev} and ${cc}`).toBe(true);
        owner.set(k, cc);
      }
    }
  });
});

describe("no code asks which country it is", () => {
  // `country === "kr"` is a two-way switch: every country that is not Korea becomes Vietnam.
  // Ask the profile (src/lib/country/profile.ts) or a per-country registry instead.
  const FORBIDDEN = [
    /(===|!==|==|!=)\s*["'](vn|kr)["']/,
    /["'](vn|kr)["']\s*(===|!==|==|!=)/,
    /\b(isKr|isVn|isVietnam|isKorea)\b/,
  ];
  // The registries themselves, and tests (which pin behaviour per country on purpose).
  const allowed = (rel: string) => rel.startsWith("src/lib/country/") || /\.test\.tsx?$/.test(rel);

  function* walk(dir: string): Generator<string> {
    for (const name of readdirSync(dir)) {
      if (name === "node_modules" || name.startsWith(".")) continue;
      const path = join(dir, name);
      if (statSync(path).isDirectory()) yield* walk(path);
      else if (/\.(ts|tsx|mjs)$/.test(name)) yield path;
    }
  }

  it("has no binary country comparison in src/, worker/ or scripts/", () => {
    const hits: string[] = [];
    for (const top of ["src", "worker", "scripts"]) {
      for (const path of walk(join(ROOT, top))) {
        const rel = relative(ROOT, path);
        if (allowed(rel)) continue;
        readFileSync(path, "utf8")
          .split("\n")
          .forEach((line, i) => {
            if (FORBIDDEN.some((re) => re.test(line))) hits.push(`${rel}:${i + 1}  ${line.trim()}`);
          });
      }
    }
    expect(hits).toEqual([]);
  });
});
