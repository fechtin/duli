import { Fragment } from "react";
import { mergedProvinceOf } from "@/data/vn-merger-2025";
import { profileOf } from "@/lib/country/profile";
import type { CountryCode } from "@/lib/types";
import { useI18n, useT } from "@/lib/i18n";
import { useMapStore } from "@/lib/store/useMapStore";
import { provincePath } from "@/lib/seo/urls";
import { AppLink } from "@/components/ui/AppLink";

/**
 * One line under a Vietnamese province's title saying where it sits after 1 July 2025.
 *
 * Content is still written per old province, so the panel for Bình Thuận stays Bình Thuận — this
 * line is what tells a reader looking at the new map that it is now part of Lâm Đồng (or, on Lâm
 * Đồng's own page, which provinces joined it). Unchanged provinces get nothing.
 * The other provinces are real links, so the merger is also a path between their pages.
 */
export function MergerNote({ slug, country }: { slug: string; country: CountryCode }) {
  const t = useT();
  const { locale } = useI18n();
  const selectProvince = useMapStore((s) => s.selectProvince);
  // The merger table speaks Vietnamese slugs; only an atlas with border eras asks it.
  const merged = profileOf(country).borderEras ? mergedProvinceOf(slug) : undefined;
  if (!merged || merged.members.length < 2) return null;

  const keepsName = merged.members[0] === slug;
  // Old slugs to link, and the dictionary key that names each one in this sentence: the joined
  // provinces by their own names, or the new province by ITS name (Huế, not Thừa Thiên Huế).
  const targets = keepsName
    ? merged.members.slice(1).map((s) => ({ slug: s, nameKey: `province.${s}` }))
    : [{ slug: merged.members[0], nameKey: `province.${merged.id}` }];

  // Word order differs per locale (ko/ja put the name first), so split the template around a
  // marker instead of assuming the name comes last.
  const MARK = "\u0000";
  const [before, after = ""] = t(keepsName ? "panel.merger.with" : "panel.merger.into", {
    provinces: MARK,
    province: MARK,
  }).split(MARK);
  const parts = new Intl.ListFormat(locale, { type: "conjunction" }).formatToParts(targets.map((x) => x.slug));

  return (
    <p className="mt-1.5 text-xs font-medium text-white/85 [text-shadow:0_1px_8px_rgba(0,0,0,0.4)]">
      {before}
      {parts.map((part, i) => {
        const target = part.type === "element" ? targets.find((x) => x.slug === part.value) : undefined;
        if (!target) return <Fragment key={i}>{part.value}</Fragment>;
        return (
          <AppLink
            key={i}
            to={provincePath(country, target.slug)}
            onNavigate={() => selectProvince(target.slug)}
            className="font-semibold text-white underline decoration-white/40 underline-offset-2 hover:decoration-white"
          >
            {t(target.nameKey)}
          </AppLink>
        );
      })}
      {after}
    </p>
  );
}
