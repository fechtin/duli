/**
 * Vietnam's 2025 provincial merger — 63 provinces became 34 on 1 July 2025
 * (Nghị quyết 202/2025/QH15 of the National Assembly, 12 June 2025).
 *
 * Every new province is a UNION of whole old provinces, so the new map is built by dissolving the
 * old boundaries (scripts/build-map.mjs) — no second source of geometry to keep in sync.
 *
 * Editorial content (D1, URLs, panels) stays keyed by the 63 old slugs: a page about Mũi Né is
 * still a page about the old Bình Thuận, now inside Lâm Đồng. This table is only the join between
 * the two eras, read by the map (which borders to draw) and the province panel (which line to show).
 *
 * `id` is the new province's key, and also its name key (`province.<id>` in the UI dictionary).
 * Each new province carries the name of one old one, so `id` is that old slug — except Huế, which
 * dropped "Thừa Thiên" when it became a centrally-run city on 1 January 2025.
 * `members[0]` is the province whose name (and seat) the new one keeps.
 */
export interface MergedProvince {
  id: string;
  members: string[];
}

export const MERGER_EFFECTIVE = "2025-07-01";

export const VN_MERGED_PROVINCES: MergedProvince[] = [
  // ── Unchanged (11) ──
  { id: "ha-noi", members: ["ha-noi"] },
  { id: "hue", members: ["thua-thien-hue"] },
  { id: "lai-chau", members: ["lai-chau"] },
  { id: "dien-bien", members: ["dien-bien"] },
  { id: "son-la", members: ["son-la"] },
  { id: "lang-son", members: ["lang-son"] },
  { id: "quang-ninh", members: ["quang-ninh"] },
  { id: "thanh-hoa", members: ["thanh-hoa"] },
  { id: "nghe-an", members: ["nghe-an"] },
  { id: "ha-tinh", members: ["ha-tinh"] },
  { id: "cao-bang", members: ["cao-bang"] },
  // ── Merged (23) ──
  { id: "tuyen-quang", members: ["tuyen-quang", "ha-giang"] },
  { id: "lao-cai", members: ["lao-cai", "yen-bai"] },
  { id: "thai-nguyen", members: ["thai-nguyen", "bac-kan"] },
  { id: "phu-tho", members: ["phu-tho", "vinh-phuc", "hoa-binh"] },
  { id: "bac-ninh", members: ["bac-ninh", "bac-giang"] },
  { id: "hung-yen", members: ["hung-yen", "thai-binh"] },
  { id: "hai-phong", members: ["hai-phong", "hai-duong"] },
  { id: "ninh-binh", members: ["ninh-binh", "ha-nam", "nam-dinh"] },
  { id: "quang-tri", members: ["quang-tri", "quang-binh"] },
  { id: "da-nang", members: ["da-nang", "quang-nam"] },
  { id: "quang-ngai", members: ["quang-ngai", "kon-tum"] },
  { id: "gia-lai", members: ["gia-lai", "binh-dinh"] },
  { id: "khanh-hoa", members: ["khanh-hoa", "ninh-thuan"] },
  { id: "lam-dong", members: ["lam-dong", "dak-nong", "binh-thuan"] },
  { id: "dak-lak", members: ["dak-lak", "phu-yen"] },
  { id: "ho-chi-minh", members: ["ho-chi-minh", "binh-duong", "ba-ria-vung-tau"] },
  { id: "dong-nai", members: ["dong-nai", "binh-phuoc"] },
  { id: "tay-ninh", members: ["tay-ninh", "long-an"] },
  { id: "can-tho", members: ["can-tho", "soc-trang", "hau-giang"] },
  { id: "vinh-long", members: ["vinh-long", "ben-tre", "tra-vinh"] },
  { id: "dong-thap", members: ["dong-thap", "tien-giang"] },
  { id: "ca-mau", members: ["ca-mau", "bac-lieu"] },
  { id: "an-giang", members: ["an-giang", "kien-giang"] },
];

const BY_MEMBER = new Map<string, MergedProvince>(
  VN_MERGED_PROVINCES.flatMap((m) => m.members.map((slug) => [slug, m] as const)),
);

/** The new province an old one now belongs to, or undefined for a non-VN slug. */
export function mergedProvinceOf(oldSlug: string): MergedProvince | undefined {
  return BY_MEMBER.get(oldSlug);
}
