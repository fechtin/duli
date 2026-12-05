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
 * - The first pass named 24 strongly-paired places the atlas did not have (Sannenzaka, Yasaka,
 *   Harajuku, Tokyo Tower, Hasedera…); they were added (6ec761b) and the same pages re-read for
 *   them. Still single-source, so not stored: Hakodate morning market + Goryōkaku/Mt Hakodate (the
 *   one two-day plan puts the market on the other day), Churaumi + Kouri Island, Kuromon + Osaka
 *   castle (2, but across town).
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
  goTokyo4: "https://www.gotokyo.org/en/story/walks-and-tours/best-of-tokyo-in-four-days/index.html",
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
  jntoKobe: "https://www.japan.travel/en/itineraries/exploring-kobe-a-city-where-the-tradition-and-modernity-meet/",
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
  japanHighlights: "https://www.japanhighlights.com/japan/hokkaido/seven-days-itinerary",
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
  // Harajuku and Shibuya, walked between. Meiji + Takeshita alone: 9; Takeshita + crossing: 7.
  // With Yoyogi as a fourth stop: 3 — Yoyogi rides on its own pair below instead.
  group("tokyo-west-day", "tokyo", ["meiji-jingu", "harajuku-takeshita", "shibuya-crossing"], 0.9, [
    SRC.matchaTokyo,
    SRC.bucketlistly,
    SRC.turtle,
    SRC.nomadicMatt,
    SRC.nomadesim,
    SRC.morgans,
  ]),
  group("tokyo-harajuku-yoyogi", "tokyo", ["harajuku-takeshita", "yoyogi-park"], 0.9, [
    SRC.turtle,
    SRC.nomadicMatt,
    SRC.nomadesim,
    SRC.bonTraveler,
    SRC.mytour,
  ]),
  // The deck looks down on the crossing. (nomadesim names it only in brackets; not counted.)
  group("tokyo-shibuya-sky", "tokyo", ["shibuya-crossing", "shibuya-sky"], 0.9, [
    SRC.matchaTokyo,
    SRC.bucketlistly,
    SRC.morgans,
    SRC.roughGuides,
  ]),
  // Shinjuku: the free deck pairs with the garden by day and with Golden Gai at dusk.
  group("tokyo-tocho-gyoen", "tokyo", ["tocho-observatory", "shinjuku-gyoen"], 0.9, [
    SRC.roughGuides,
    SRC.morgans,
    SRC.goTokyo4,
  ]),
  group("tokyo-tocho-golden-gai", "tokyo", ["tocho-observatory", "golden-gai"], 0.9, [
    SRC.matchaTokyo,
    SRC.nomadesim,
    SRC.morgans,
  ]),
  // Tsukiji's morning walks into Ginza, and Ginza on to the tower. Stored as two edges, not the
  // trio: all three together is 2 sources, each pair 3–4.
  group("tokyo-tsukiji-ginza", "tokyo", ["tsukiji-outer-market", "ginza"], 0.9, [
    SRC.goTokyo,
    SRC.matchaTokyo,
    SRC.nomadesim,
    SRC.morgans,
  ]),
  group("tokyo-ginza-tower", "tokyo", ["ginza", "tokyo-tower"], 0.9, [SRC.bucketlistly, SRC.nomadesim, SRC.morgans]),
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
  // The west/north-west day. Bamboo grove + Tenryū-ji alone: 8 of 8 Arashiyama days. All four with
  // Togetsukyō is 4 sources, but four stops overrun a balanced day (3), and seeded as four the
  // bridge took Kinkaku-ji's place. So the trio seeds the day (it sorts before the bridge's edge
  // on a confidence tie) and the bridge joins on a packed day through its own edge (6).
  group("kyoto-arashiyama-kinkaku", "kyoto", ["arashiyama-bamboo-grove", "tenryu-ji", "kinkaku-ji"], 0.9, [
    SRC.insideKyoto,
    SRC.jrpKansai,
    SRC.liveJapanKansai,
    SRC.jwKansai,
    SRC.willFly,
    SRC.portableWife,
  ]),
  group("kyoto-arashiyama-togetsukyo", "kyoto", ["arashiyama-bamboo-grove", "togetsukyo"], 0.9, [
    SRC.jrpKansai,
    SRC.liveJapanKansai,
    SRC.willFly,
    SRC.portableWife,
    SRC.jeepeKyoto,
    SRC.nomadoKyoto,
  ]),
  group("kyoto-kinkaku-ryoan", "kyoto", ["kinkaku-ji", "ryoan-ji"], 0.9, [SRC.jrpKansai, SRC.willFly, SRC.boutique]),
  // The Higashiyama walk: up the slopes to Kiyomizu, down into Gion. Sannenzaka + Gion alone: 7.
  // With Yasaka as a fourth stop: 3 — Yasaka rides on its own edge to Gion (5) instead, so the
  // Kiyomizu–Gion edge is paid once, not by two overlapping groups.
  group("kyoto-higashiyama-walk", "kyoto", ["kiyomizu-dera", "sannenzaka", "gion"], 0.9, [
    SRC.insideKyoto,
    SRC.travelKitKansai,
    SRC.willFly,
    SRC.jeepeKyoto,
    SRC.nomadoKyoto,
    SRC.portableWife,
  ]),
  group("kyoto-gion-yasaka", "kyoto", ["gion", "yasaka-shrine"], 0.9, [
    SRC.willFly,
    SRC.jeepeKyoto,
    SRC.portableWife,
    SRC.jrpKansai,
    SRC.boutique,
  ]),
  // Higashiyama, then downtown: Nishiki by day, Pontochō in the evening.
  group("kyoto-kiyomizu-nishiki", "kyoto", ["kiyomizu-dera", "nishiki-market"], 0.9, [
    SRC.insideKyoto,
    SRC.jntoKansai,
    SRC.willFly,
    SRC.boutique,
  ]),
  group("kyoto-nishiki-pontocho", "kyoto", ["nishiki-market", "pontocho"], 0.75, [SRC.willFly, SRC.portableWife]),
  // South-east Kyoto: Fushimi in the morning, then Kiyomizu. (Fushimi + Gion: 4, carried by the
  // Higashiyama walk once Kiyomizu is on the day.)
  group("kyoto-fushimi-kiyomizu", "kyoto", ["fushimi-inari", "kiyomizu-dera"], 0.9, [
    SRC.insideKyoto,
    SRC.travelKitKansai,
    SRC.vietnambooking,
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
  group("nara-kofuku-todai", "nara", ["kofuku-ji", "todai-ji"], 0.75, [SRC.jntoKansai, SRC.liveJapanKansai]),
  group("nara-kofuku-naramachi", "nara", ["kofuku-ji", "naramachi"], 0.75, [SRC.liveJapanKansai, SRC.naraCity]),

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
  // Minami on foot: the arcade runs into Dōtonbori, Hōzenji is an alley off it. (All four with
  // Shinsekai: 2.)
  group("osaka-dotonbori-shinsaibashi", "osaka", ["dotonbori", "shinsaibashi-suji"], 0.9, [
    SRC.travelKitKansai,
    SRC.liveJapanKansai,
    SRC.portableWife,
    SRC.vietnambooking,
  ]),
  group("osaka-dotonbori-hozenji", "osaka", ["dotonbori", "hozenji-yokocho"], 0.9, [
    SRC.jrpKansai,
    SRC.liveJapanKansai,
    SRC.portableWife,
  ]),

  // ── Hyogo ──────────────────────────────────────────────────────────────────
  // The Kobe city day: Kitano's merchant houses, then down to the port.
  group("kobe-kitano-port", "hyogo", ["kitano-ijinkan", "meriken-park"], 0.9, [
    SRC.travelKitKansai,
    SRC.jntoKobe,
    SRC.jrpKansai,
    SRC.liveJapanKansai,
  ]),
  group("himeji-castle-garden", "hyogo", ["himeji-castle", "koko-en"], 0.9, [
    SRC.jwKansai,
    SRC.snowMonkeyKansai,
    SRC.jrpWide,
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
  // Kamakura's two ends: the shopping street up to the shrine, the Hase stop by the Buddha.
  group("kamakura-komachi", "kanagawa", ["tsurugaoka-hachimangu", "komachi-dori"], 0.75, [
    SRC.tsunagu,
    SRC.jntoKamakura,
  ]),
  group("kamakura-hase", "kanagawa", ["kamakura-daibutsu", "hasedera"], 0.75, [SRC.amateur, SRC.odakyu]),
  // The Free Pass loop, with a timed museum stop in all three. A fourth source (JNTO vi) names
  // Lake Ashi but not the shrine; not counted.
  group("hakone-loop", "kanagawa", ["hakone-open-air-museum", "hakone-owakudani", "hakone-shrine-lake-ashi"], 0.9, [
    SRC.bucketlistlyHakone,
    SRC.hakoneNavi,
    SRC.magicalHakone,
  ]),

  // ── Hokkaido ───────────────────────────────────────────────────────────────
  // The summer Furano–Biei day (Farm Tomita + Blue Pond alone: 4, incl. Japan Ode). Shirahige
  // rides on its own edge to the Blue Pond, 3 km up the same road.
  group("hokkaido-furano-biei", "hokkaido", ["farm-tomita", "shikisai-no-oka", "biei-blue-pond"], 0.9, [
    SRC.travelKitHokkaido,
    SRC.liveJapanFurano,
    SRC.gltjpHokkaido,
  ]),
  group("hokkaido-blue-pond-shirahige", "hokkaido", ["biei-blue-pond", "shirahige-falls"], 0.9, [
    SRC.liveJapanFurano,
    SRC.gltjpHokkaido,
    SRC.japanHighlights,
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
