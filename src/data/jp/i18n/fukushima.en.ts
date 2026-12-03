import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "ouchi-juku": {
    name: "Ouchi-juku",
    summary: "An Edo-period post town on the Aizu mountain road, with two rows of thick thatched houses along an earth street.",
    story:
      "In the Edo period Ouchi-juku was a post station on the road linking Aizu with Nikko and Edo, where travellers and pack trains stopped for the night. In the Meiji era the new road went another way and the village was forgotten, which is exactly why its thick-thatched houses still stand along both sides of a straight street with a clear water channel running down it. Today nearly every house is a shop: grilled rice cakes, crafts and, above all, negi soba — soba eaten with one long leek instead of chopsticks. Climb the stone steps at the end of the street to look down on both rows of thatch; it is the photo everyone takes. In winter snow covers the roofs, and at the February snow festival snow lanterns are lit along the street.",
    facts: [
      "Ouchi-juku is an Important Preservation District for Groups of Traditional Buildings (since 1981).",
      "The village was a post station on the Aizu-Nishi Kaido road in the Edo period.",
      "The Ouchi-juku Snow Festival is held every February, with snow lanterns and fireworks.",
      "Negi soba is eaten with a single long leek instead of chopsticks.",
    ],
    travelTips: [
      "Most shops open about 09:00–16:00 and hours vary with the weather — come mid-morning.",
      "From Yunokami-Onsen station (Aizu line) a taxi or seasonal bus takes about 15–20 minutes; if driving, parking is paid in cash.",
      "In winter the roads are cleared but you need snow tyres; during the snow festival the car parks fill early, so take the train.",
    ],
    bestTime: "October and February",
    visitDuration: "2 hours",
    ticket: "",
    openingHours: "Open all day; most shops open about 09:00–16:00",
  },
  "tsuruga-castle": {
    name: "Tsuruga Castle",
    summary: "Japan's only red-tiled castle keep, where the Aizu domain held out for a month in the Boshin War of 1868.",
    story:
      "Tsuruga-jo, which locals call Aizu-Wakamatsu Castle, is where the shogunate-loyal Aizu domain made its last stand. In 1868, in the Boshin War, imperial troops besieged the castle for about a month, shelling it until the keep was riddled with holes, and Aizu surrendered. During the siege, 19 boys of the Byakkotai (White Tiger Force) on Iimori Hill thought the castle had fallen in flames and took their own lives — a story Aizu people still tell today. The keep was pulled down in 1874, rebuilt in concrete in 1965, and in 2011 re-roofed in red glazed tiles as in the Edo period — it is now the only keep in Japan with a red-tiled roof. Inside is a museum of Aizu history; the top floor looks out over the whole basin and Mount Bandai.",
    facts: [
      "In 1868 the castle was besieged for about a month in the Boshin War.",
      "The keep was demolished in 1874 and rebuilt in 1965.",
      "Since 2011 the keep has had red tiles, making it the only keep in Japan with a red-tiled roof.",
      "The boys of the Byakkotai took their own lives on Iimori Hill during the Battle of Aizu.",
    ],
    travelTips: [
      "Buy the 520 JPY combined ticket to also see the Rinkaku tea house in the castle grounds.",
      "Take the Haikara-san or Akabe loop bus from Aizu-Wakamatsu station and get off at Tsurugajo Iriguchi.",
      "Combine it with Iimori Hill (the Byakkotai) and Ouchi-juku on a two-day trip around Aizu.",
    ],
    bestTime: "April and October–November",
    visitDuration: "1.5 hours",
    ticket: "410 JPY (children 150 JPY); combined ticket with the Rinkaku tea house 520 JPY, three-site ticket 730 JPY",
    openingHours: "08:30–17:00 (last entry 16:30); open every day",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  fukushima: {
    summary: "Japan's third-largest prefecture: the samurai city of Aizu, the thatched post town of Ouchi-juku and the lakes around Mount Bandai.",
    story:
      "Fukushima divides into three distinct regions: Hamadori on the Pacific coast, Nakadori in the middle with the big cities, and Aizu in the western mountains. For travellers, Aizu is the heart: the red-tiled Tsuruga Castle, the story of the Byakkotai, the post town of Ouchi-juku and old sake breweries. To the north is Mount Bandai, the volcano whose 1888 eruption created the Urabandai lake district, including the colour-changing Goshikinuma ponds. The coast is still recovering from the 2011 nuclear accident, while most of the prefecture has long been back to normal. Eating here means flat, curly Kitakata ramen, negi soba and Aizu's kozuyu soup.",
    bestTime: "April–May and October",
    specialties: ["Kitakata ramen", "Ouchi-juku negi soba", "Aizu kozuyu soup"],
  },
};
