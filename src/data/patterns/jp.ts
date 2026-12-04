/**
 * Mined co-occurrence — Japan (051): Tokyo, Kyoto, Nara, Osaka, Kanagawa, Hokkaido, Okinawa,
 * Nagano, Kagoshima.
 *
 * Only the LARGEST well-attested group is stored, never also its sub-pairs: `patternBonus` pays
 * once per matching pattern, so storing [Sensō-ji, Akihabara] (8 sources) beside the east-Tokyo
 * group that already contains it would pay the same edge twice. The sub-pair counts are in the
 * comments, as the evidence the group stands on.
 *
 * Observed but deliberately NOT stored:
 *
 * - "Leftover" days that cross a city: Kyoto's Fushimi Inari + Kinkaku-ji (3, two of them Vietnamese
 *   pages), Fushimi + Nijō, Fushimi + Nishiki, Nijō + Arashiyama; Tokyo's Tsukiji + Akihabara (two
 *   tourism boards, each with other stops that day). They are what a third day mops up, not a
 *   route anyone plans; seeding a day from them would send it across town.
 * - Names that do not map to one atlas id: "Imperial Palace" (the East Gardens are not named),
 *   "Tsukiji or Toyosu", "Arashiyama" alone, "Noboribetsu" without Jigokudani, Yasaka-jinja/pagoda
 *   read as Gion, Ninenzaka/Sannenzaka read as Kiyomizu-dera. Dropped, as central.ts's Linh Ứng rule
 *   says: when a name is ambiguous, drop the observation rather than guess.
 * - Pairs every source puts on SEPARATE days: Matsumoto castle + Kamikochi (three official plans,
 *   consecutive days; one bus tour joins them), Kabira Bay + Taketomi (0 of 4), Ōdōri + Otaru,
 *   Kagoshima city + Ibusuki. Matsumoto + Zenkō-ji is explicitly advised against.
 * - Single-source eastern-Hokkaido legs (Shiretoko Five Lakes + Mashū, Mashū + Kushiro marsh): both
 *   about two hours' drive apart, which the leg rule refuses anyway. Asahiyama zoo + Blue Pond (2,
 *   both as optional add-ons) — too weak to seize a day.
 * - Cross-prefecture days (Arashiyama + Nara, Byōdō-in + Tōdai-ji, Tokyo + Kamakura): groups live
 *   inside one province.
 * - Base behaviour: Nara, Kamakura, Hakone, Himeji and Kobe are day trips from Kyoto/Osaka/Tokyo in
 *   nearly every plan; Hokkaido is Sapporo + Furano/Asahikawa + Hakodate, the east by car. That is
 *   `buildBases`' job, not a pattern.
 * - Places that pair strongly but have no atlas row (Sannenzaka, Yasaka, Pontochō, Shinsaibashi,
 *   Kuromon, Harajuku, Tokyo Tower, Hasedera, Komachi-dōri, Kouri Island…) are listed in
 *   tasks/051-more-countries.md as destination candidates.
 */
import type { ItineraryPattern } from "./types.ts";

const READ_AT = "2026-12-05";

const SRC = {
  // Tokyo
  bucketlistly: "https://www.bucketlistly.blog/posts/tokyo-backpacking-itinerary",
  turtle: "https://www.timetravelturtle.com/japan/3-days-in-tokyo-itinerary/",
  nomadicMatt: "https://www.nomadicmatt.com/travel-blogs/tokyo-itinerary/",
  roughGuides: "https://www.roughguides.com/articles/best-tokyo-itinerary-for-first-time-visitors/",
  mytour: "https://mytour.vn/vi/blog/bai-viet/ke-hoach-du-lich-tokyo-5-ngay-4-dem-tu-tuc.html",
  jntoTokyoVi: "https://www.japan.travel/vi/itineraries/traditional-and-contemporary-tokyo/",
  nomadesim: "https://www.nomadesim.com/vi/destination-guides/5-day-itinerary-tokyo",
  morgans: "https://wherearethosemorgans.com/tokyo-itinerary-5-days/",
  bonTraveler: "https://www.bontraveler.com/tokyo-itinerary/",
  matchaTokyo: "https://matcha-jp.com/en/21138",
  goTokyo: "https://www.gotokyo.org/en/story/walks-and-tours/tokyo-itinerary/index.html",
  // Kansai
  insideKyoto: "https://www.insidekyoto.com/kyoto-three-day-itinerary",
  insideKyoto10: "https://www.insidekyoto.com/7-to-10-day-japan-itinerary-kyoto-nara-osaka-hiroshima",
  jrpKansai: "https://www.jrailpass.com/blog/kansai-area-pass-itinerary",
  jrpWide: "https://www.jrailpass.com/blog/kansai-wide-area-pass-itinerary",
  liveJapanKansai: "https://livejapan.com/en/in-kansai/in-pref-osaka/in-umeda_osaka-station_kitashinchi/article-a2000309",
  jwKansai: "https://jw-webmagazine.com/tips/7-days-itinerary-in-kansai/",
  willFly: "https://www.willflyforfood.net/the-perfect-kyoto-itinerary/",
  jeepeKyoto: "https://www.jeepe.jp/vi/articles/kyoto-three-day-classic-course-1998",
  nomadoKyoto: "https://www.nomadotravel.app/vi/guides/kyoto-itinerary-3-days",
  portableWife: "https://theportablewife.com/travel/destinations/osaka-kyoto-nara-itinerary/",
  travelKitKansai: "https://www.japan-travel-kit.com/guides/attractions/kansai-5-day-itinerary",
  boutique: "https://boutiquejapan.com/three-days-in-kyoto/",
  jntoKansai: "https://www.japan.travel/en/itineraries/the-kansai-trio-kyoto-nara-and-osaka/",
  vietnambooking: "https://www.vietnambooking.com/du-lich/blog-du-lich/goi-y-lich-trinh-du-lich-nhat-ban.html",
  snowMonkeyKansai: "https://www.snowmonkeyresorts.com/itineraries/kansai-highlights-itinerary/",
  naraCity: "https://narashikanko.or.jp/en/course/detail_13.html",
  matchaTango: "https://matcha-jp.com/en/10029",
  kyotoBySea: "https://www.kyototourism.org/en/?p=34297",
  // Kanagawa
  jntoKamakura: "https://www.japan.travel/en/itineraries/culture-on-the-coast-in-kamakura/",
  tsunagu: "https://tsunagujapan.com/wow_01817",
  amateur: "https://amateurtraveler.com/kamakura-day-trip/",
  odakyu: "https://odakyu-global.com/destinations/enoshima-kamakura/",
  bucketlistlyHakone: "https://www.bucketlistly.blog/posts/one-day-trip-hakone-itinerary-from-tokyo",
  hakoneNavi: "https://www.hakonenavi.jp/international/en/course/244",
  magicalHakone: "https://www.magical-trip.com/media/hakone-the-ultimate-one-day-trip-itinerary-from-tokyo",
  // Hokkaido
  japanOdeHokkaido: "https://thejapanode.com/guides/7-day-hokkaido-itinerary",
  travelKitHokkaido: "https://www.japan-travel-kit.com/guides/attractions/hokkaido-7-day-itinerary",
  liveJapanFurano: "https://livejapan.com/en/in-hokkaido/in-pref-hokkaido/in-furano_biei_sounkyo/article-a1000668/",
  gltjpHokkaido: "https://www.gltjp.com/vi/article/item/20668/",
  activityHakodate: "https://en.activityjapan.com/feature/hakodate-tourist-spot-route",
  magicalHakodate:
    "https://www.magical-trip.com/media/2-day-trip-to-hakodate-from-sapporo-itinerary-for-best-food-night-views-must-see-spots/",
  // Okinawa
  jntoOkinawa: "https://www.japan.travel/en/my/westernjapan-promotion/okinawa-popular",
  nextLevel: "https://www.nextleveloftravel.com/japan/okinawa-Itinerary-3-days/",
  japanOdeOkinawa: "https://thejapanode.com/guides/5-day-okinawa-itinerary",
  visitOkinawa: "https://visitokinawajapan.com/travel-inspiration/three-day-main-island/",
  // Nagano, Kagoshima
  goNagano: "https://www.go-nagano.net/en/trip-idea/id17705",
  oneDayNagano: "https://onedayawaytravel.com/nagano-1-day-trip/",
  snowMonkeyZenko: "https://www.snowmonkeyresorts.com/tour/1-day-snow-monkey-zenkoji-temple-tour/",
  gltjpKagoshima: "https://www.gltjp.com/en/article/item/20692/",
  kokoro: "https://kokorocares.com/blogs/blog/travel-to-japan-1-day-itinerary-for-kagoshima",
} as const;

const group = (
  id: string,
  provinceSlug: string,
  destinationIds: string[],
  confidence: number,
  sources: string[],
): ItineraryPattern => ({
  id,
  provinceSlug,
  destinationIds,
  occurrenceCount: sources.length,
  confidence,
  sources,
  verifiedAt: READ_AT,
});

export const jpPatterns: ItineraryPattern[] = [
  // ── Tokyo ──────────────────────────────────────────────────────────────────
  // The east-side day. Sub-pairs: Sensō-ji + Akihabara 8, + Ueno 6. Three sources also add the
  // National Museum, but the four do not fit one day (the museum alone is a half day), and seeded as
  // four the engine kept Ueno + the museum and pushed Akihabara off Sensō-ji's day. So the museum
  // is its own pair with the park it stands in.
  group("tokyo-east-day", "tokyo", ["sensoji", "ueno-park", "akihabara"], 0.9, [
    SRC.bucketlistly,
    SRC.turtle,
    SRC.nomadicMatt,
    SRC.nomadesim,
    SRC.morgans,
  ]),
  group("tokyo-ueno-museum", "tokyo", ["ueno-park", "tokyo-national-museum"], 0.9, [
    SRC.matchaTokyo,
    SRC.bucketlistly,
    SRC.nomadicMatt,
    SRC.roughGuides,
    SRC.morgans,
  ]),
  // Harajuku and Shibuya, walked between.
  group("tokyo-west-day", "tokyo", ["meiji-jingu", "shibuya-crossing"], 0.9, [
    SRC.matchaTokyo,
    SRC.bucketlistly,
    SRC.turtle,
    SRC.nomadicMatt,
    SRC.nomadesim,
    SRC.morgans,
  ]),
  // Across the Sumida from each other.
  group("tokyo-asakusa-skytree", "tokyo", ["sensoji", "tokyo-skytree"], 0.9, [
    SRC.goTokyo,
    SRC.matchaTokyo,
    SRC.jntoTokyoVi,
    SRC.nomadesim,
  ]),
  group("tokyo-gardens-west", "tokyo", ["meiji-jingu", "shinjuku-gyoen"], 0.75, [SRC.nomadicMatt, SRC.mytour]),
  group("tokyo-bay-morning", "tokyo", ["tsukiji-outer-market", "teamlab-planets"], 0.75, [
    SRC.nomadicMatt,
    SRC.bonTraveler,
  ]),

  // ── Kyoto ──────────────────────────────────────────────────────────────────
  // The west/north-west day. Bamboo grove + Tenryū-ji alone: 8 of 8 Arashiyama days.
  group("kyoto-arashiyama-kinkaku", "kyoto", ["arashiyama-bamboo-grove", "tenryu-ji", "kinkaku-ji"], 0.9, [
    SRC.insideKyoto,
    SRC.jrpKansai,
    SRC.liveJapanKansai,
    SRC.jwKansai,
    SRC.willFly,
    SRC.portableWife,
  ]),
  group("kyoto-kinkaku-ryoan", "kyoto", ["kinkaku-ji", "ryoan-ji"], 0.9, [SRC.jrpKansai, SRC.willFly, SRC.boutique]),
  // Higashiyama, then downtown. Kiyomizu + Gion alone: 7; + Nishiki: 4.
  group("kyoto-higashiyama-day", "kyoto", ["kiyomizu-dera", "gion", "nishiki-market"], 0.9, [
    SRC.insideKyoto,
    SRC.willFly,
    SRC.boutique,
  ]),
  // South-east Kyoto, ending in Gion. Fushimi + Gion alone: 4; Fushimi + Kiyomizu: 3.
  group("kyoto-fushimi-gion", "kyoto", ["fushimi-inari", "kiyomizu-dera", "gion"], 0.8, [
    SRC.insideKyoto,
    SRC.travelKitKansai,
  ]),
  group("kyoto-philosophers-walk", "kyoto", ["ginkaku-ji", "philosophers-path"], 0.75, [
    SRC.insideKyoto,
    SRC.portableWife,
  ]),
  group("kyoto-nijo-kinkaku", "kyoto", ["nijo-castle", "kinkaku-ji"], 0.7, [SRC.jntoKansai, SRC.portableWife]),
  // Held low: the official Kyoto page names Kasamatsu Park (the Amanohashidate lookout), not the
  // sandbar itself.
  group("kyoto-tango-coast", "kyoto", ["amanohashidate", "ine-funaya"], 0.7, [SRC.matchaTango, SRC.kyotoBySea]),

  // ── Nara ───────────────────────────────────────────────────────────────────
  // Tōdai-ji + the park alone: 7 (incl. travelKitKansai, jwKansai, insideKyoto10).
  group("nara-park-day", "nara", ["todai-ji", "nara-park", "kasuga-taisha"], 0.9, [
    SRC.jntoKansai,
    SRC.jrpKansai,
    SRC.snowMonkeyKansai,
    SRC.naraCity,
  ]),

  // ── Osaka ──────────────────────────────────────────────────────────────────
  // Castle to Minami in one sweep. Dōtonbori + Shinsekai alone: 4; castle + Dōtonbori: 4.
  group("osaka-castle-minami", "osaka", ["osaka-castle", "dotonbori", "shinsekai"], 0.9, [
    SRC.jrpKansai,
    SRC.liveJapanKansai,
    SRC.jwKansai,
  ]),
  group("osaka-castle-umeda", "osaka", ["osaka-castle", "umeda-sky-building"], 0.9, [
    SRC.travelKitKansai,
    SRC.jrpKansai,
    SRC.jwKansai,
    SRC.portableWife,
  ]),

  // ── Kanagawa ───────────────────────────────────────────────────────────────
  // Stored as two pairs rather than the trio: all three together is only 2 sources (Odakyu's
  // Enoshima day skips Hachimangū), while each pair is 3.
  group("kamakura-core", "kanagawa", ["kamakura-daibutsu", "tsurugaoka-hachimangu"], 0.9, [
    SRC.jntoKamakura,
    SRC.tsunagu,
    SRC.amateur,
  ]),
  group("kamakura-enoshima", "kanagawa", ["kamakura-daibutsu", "enoshima"], 0.9, [
    SRC.tsunagu,
    SRC.odakyu,
    SRC.jntoKamakura,
  ]),
  // The Free Pass loop. A fourth source (JNTO vi) names Lake Ashi but not the shrine; not counted.
  group("hakone-loop", "kanagawa", ["hakone-owakudani", "hakone-shrine-lake-ashi"], 0.9, [
    SRC.bucketlistlyHakone,
    SRC.hakoneNavi,
    SRC.magicalHakone,
  ]),

  // ── Hokkaido ───────────────────────────────────────────────────────────────
  group("hokkaido-furano-biei", "hokkaido", ["farm-tomita", "biei-blue-pond"], 0.9, [
    SRC.japanOdeHokkaido,
    SRC.travelKitHokkaido,
    SRC.liveJapanFurano,
    SRC.gltjpHokkaido,
  ]),
  // Goryōkaku by day, the mountain at night.
  group("hokkaido-hakodate", "hokkaido", ["goryokaku", "mount-hakodate"], 0.9, [
    SRC.activityHakodate,
    SRC.magicalHakodate,
    SRC.gltjpHokkaido,
  ]),
  group("hokkaido-noboribetsu-toya", "hokkaido", ["noboribetsu-jigokudani", "lake-toya"], 0.75, [
    SRC.japanOdeHokkaido,
    SRC.gltjpHokkaido,
  ]),

  // ── Okinawa ────────────────────────────────────────────────────────────────
  group("okinawa-north-day", "okinawa", ["churaumi-aquarium", "cape-manzamo"], 0.9, [
    SRC.jntoOkinawa,
    SRC.nextLevel,
    SRC.japanOdeOkinawa,
  ]),
  group("okinawa-naha-day", "okinawa", ["shuri-castle", "kokusai-dori"], 0.75, [SRC.visitOkinawa, SRC.jntoOkinawa]),

  // ── Nagano, Kagoshima ──────────────────────────────────────────────────────
  // Held a notch below 0.9: one of the three is a tour operator selling this exact day.
  group("nagano-monkeys-zenkoji", "nagano", ["jigokudani-monkey-park", "zenko-ji"], 0.85, [
    SRC.goNagano,
    SRC.oneDayNagano,
    SRC.snowMonkeyZenko,
  ]),
  // Sengan-en in the morning, the ferry to Sakurajima after.
  group("kagoshima-sengan-sakurajima", "kagoshima", ["sengan-en", "sakurajima"], 0.75, [
    SRC.gltjpKagoshima,
    SRC.kokoro,
  ]),
];
