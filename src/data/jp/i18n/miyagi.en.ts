import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "matsushima-bay": {
    name: "Matsushima Bay",
    summary: "A shallow bay scattered with about 260 small pine-topped islands, one of Japan's three great views in the Edo-period ranking.",
    story:
      "Matsushima means “pine islands”, and that is exactly what it is: about 260 white-rock islets crowned with twisted pines, scattered across a shallow bay some 40 minutes by train from Sendai. Since the Edo period it has been counted among the Nihon Sankei — the three finest views in the country — with Amanohashidate and Miyajima. In 1689 Basho came here on his “Narrow Road to the Deep North” and, so the story goes, was too moved to write a haiku at all. Right by the pier is the Godaido hall on a tiny island reached by a bridge with gaps you can look through to the water, and a few minutes' walk away is Zuigan-ji, the Date family temple. The easiest way to see the bay is a 50-minute island cruise, then grilled oysters at the stalls along the shore.",
    facts: [
      "The bay has about 260 islands, large and small.",
      "Matsushima is one of the Nihon Sankei, with Amanohashidate and Miyajima.",
      "Basho visited Matsushima in 1689 on the journey of Oku no Hosomichi.",
      "The Niomaru island cruise takes 50 minutes and leaves every hour from 09:00.",
    ],
    travelTips: [
      "In winter the 16:00 sailing is dropped because it gets dark early; the last boat is 15:00.",
      "Go up to the boat's second deck (600 JPY extra, paid on board) for a wider view without fogged windows.",
      "Zuigan-ji is close to the pier: admission 1,000 JPY, and it closes at 15:30 in December–January — see the temple first, then take the boat.",
    ],
    bestTime: "April–May and October–November; January–February for oysters",
    visitDuration: "Half a day",
    ticket: "Bay free; island cruise 1,500 JPY (elementary 750 JPY), second deck 600 JPY extra",
    openingHours: "Open all day; island cruise 09:00–16:00, one sailing an hour (16:00 sailing dropped in winter)",
  },
  zuihoden: {
    name: "Zuihoden Mausoleum",
    summary: "The lacquered, gilded mausoleum of Date Masamune, founder of Sendai, in a cedar forest on Kyogamine hill.",
    story:
      "Date Masamune — the one-eyed lord who built the city of Sendai — died in 1636, and the following year his son built Zuihoden on the hill he had chosen as his resting place. It is in the Momoyama style: black roofs, lacquered pillars, beam ends carved with dragons, phoenixes, lions and peonies in colours as bright as a lacquer box. In 1931 it was designated a National Treasure, then burned to the ground in the 1945 air raid on Sendai. What you see today was rebuilt in 1979 from old photographs and drawings; when the foundations were dug, Masamune's remains and grave goods were found, and they are now shown in the exhibition hall beside it. The way up is steep stone steps under tall cedars, cool even at noon in summer.",
    facts: [
      "Date Masamune died in 1636; Zuihoden was built in 1637.",
      "The original mausoleum was designated a National Treasure in 1931 and burned in the 1945 air raid.",
      "The present mausoleum is a reconstruction completed in 1979.",
      "The same hill also holds the mausoleums of the second and third Date lords.",
    ],
    travelTips: [
      "Take the Loople Sendai loop bus to the Zuihoden Iriguchi stop; its day pass gets you a discount on admission.",
      "The stone steps up are steep and slippery in rain — wear shoes with grip.",
      "In December–January the gates close at 16:20 with last entry at 16:00; closed on 31 December.",
    ],
    bestTime: "May–June and November",
    visitDuration: "1 hour",
    ticket: "570 JPY (high school 410 JPY, elementary and junior high 210 JPY)",
    openingHours: "09:00–16:50 (1 February–30 November), 09:00–16:20 (1 December–31 January); last entry 20 minutes before closing; closed 31 December",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  miyagi: {
    summary: "The gateway to Tohoku: Date Masamune's city of Sendai and the pine islands of Matsushima Bay.",
    story:
      "Miyagi is where most trips to Tohoku begin, since the Shinkansen from Tokyo reaches Sendai in about an hour and a half. Sendai is the region's biggest city, spacious and leafy enough to be called the “City of Trees”; Date Masamune's mark is everywhere, from the Zuihoden mausoleum to his equestrian statue on the old castle site. About 40 minutes by train takes you to Matsushima Bay and its hundreds of islets, and to the west is Mount Zao with its jade-green Okama crater lake. Miyagi's coast suffered the worst of the 2011 tsunami; the coastal towns have memorial museums worth a stop. Eating here means grilled beef tongue, sweet green-soybean mochi and Matsushima oysters.",
    bestTime: "April–May and October–November",
    specialties: ["Sendai grilled beef tongue (gyutan)", "Green soybean mochi (zunda mochi)", "Grilled Matsushima oysters"],
  },
};
