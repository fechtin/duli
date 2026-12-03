import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "miho-no-matsubara": {
    name: "Miho no Matsubara",
    summary: "A black-pebble shore lined with a long pine grove, looking across Suruga Bay to Mount Fuji, and tied to the legend of a celestial maiden's feather robe.",
    story:
      "Miho no Matsubara is the shoreline of the Miho peninsula in Shimizu, covered in black pines and facing straight across Suruga Bay to Fuji. The legend tells of a fisherman who found a feather robe hanging on a pine branch and gave it back only after the celestial maiden danced for him — a story that became the Noh play “Hagoromo”. Today's Hagoromo pine is the third generation, standing beside a small shrine just behind the beach. The Kami no Michi, a wooden boardwalk shaded by pines, links it with Miho Shrine. The beach is black pebbles rather than fine sand, with strong waves: no good for swimming, very good for sitting and looking at the mountain. On clear winter mornings snow-capped Fuji rises above the sea, and you understand why people painted this view again and again.",
    facts: [
      "Miho no Matsubara is a component of the World Heritage Site “Fujisan, sacred place and source of artistic inspiration” (2013).",
      "In 2013 ICOMOS recommended leaving Miho out because it lies about 45 km from the mountain, but the World Heritage Committee included it.",
      "The legend of the feather robe (hagoromo) is the source of the Noh play “Hagoromo”.",
      "The Miho-shirube centre opened in 2019 to explain the history of the pine grove and how it is protected.",
    ],
    travelTips: [
      "From JR Shimizu station take the bus for about 25 minutes and get off at Miho-no-Matsubara-iriguchi.",
      "Come early on a November–February morning to see Fuji most clearly; at midday in summer it is often hazy.",
      "Stop at the Miho-shirube centre (09:00–16:30, open all year) for the history and a map of the paths through the pines.",
    ],
    bestTime: "November–February",
    visitDuration: "1.5 hours",
    ticket: "",
    openingHours: "Open all day; Miho-shirube centre 09:00–16:30, open all year",
  },
  "jogasaki-coast": {
    name: "Jogasaki Coast",
    summary: "Black lava cliffs on the Izu Peninsula, with the Kadowaki suspension bridge strung across a wave-battered rock cleft.",
    story:
      "About 4,000 years ago Mount Omuro erupted and its lava flowed out and filled part of the sea, creating the long line of cliffs south of Ito. The waves have gradually worn the edge of the lava into sheer rock faces, sea caves and hexagonal columns. The spot everyone goes to is the Kadowaki suspension bridge, 48 metres long and 23 metres above the water, swaying gently whenever someone walks across. Right beside it is the Kadowaki lighthouse, with a viewing deck looking along the cliffs and back toward Mount Omuro. From here a footpath follows the rock edge through the pines, and a short way along you have left the crowd at the bridge behind.",
    facts: [
      "The coast formed from lava erupted by Mount Omuro about 4,000 years ago.",
      "The Kadowaki suspension bridge is 48 m long and 23 m above the sea.",
      "From the bridge you can see hexagonal columnar joints formed as the lava cooled and contracted.",
      "Jogasaki is a site of the Izu Peninsula UNESCO Global Geopark.",
    ],
    travelTips: [
      "From the Kadowaki car park it is about a 3-minute walk to the bridge; by train, get off at Jogasaki-Kaigan station and walk about 20–30 minutes.",
      "Don't go near the cliff edge: the lava rock crumbles, and the waves run high in typhoons.",
      "Wear shoes with grip; the cliff path is full of roots and jagged rock and very slippery in the rain.",
    ],
    bestTime: "March–May and October–November",
    visitDuration: "1.5–2 hours",
    ticket: "",
    openingHours: "Open all day",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  shizuoka: {
    summary: "A long Pacific-coast prefecture at Mount Fuji's southern foot, with tea hills, the hot-spring peninsula of Izu and shores that look out to the mountain.",
    story:
      "Shizuoka stretches along the coast between Tokyo and Nagoya, so the Shinkansen runs through almost the whole prefecture. To the north is Fuji's southern slope; seen from here, the mountain often stands behind rows of green tea or across Suruga Bay. To the east is the Izu Peninsula, with lava shores, hot springs and fishing villages selling golden-eyed kinmedai. In the middle is Shizuoka city, where Tokugawa Ieyasu chose to spend his last years. Dry, clear winter is when Fuji shows most clearly from the coast.",
    bestTime: "November–February and April–May",
    specialties: ["Shizuoka oden", "Fujinomiya yakisoba", "Whitebait rice bowl (shirasu-don)"],
  },
};
