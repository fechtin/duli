import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "shirakawa-go": {
    name: "Shirakawa-go (Ogimachi)",
    summary: "A village of steep thatched gassho-zukuri houses in a snowy mountain valley, where people still live in houses a few hundred years old.",
    story:
      "Gassho-zukuri means “praying hands”: the thatched roofs rise as steeply as two palms pressed together, steep enough for the heavy Hida snow to slide off. Ogimachi is the largest village in Shirakawa-go, with more than a hundred such houses among rice fields beside the Sho River. The wide attics were once used for raising silkworms, while the ground floor keeps an open hearth burning through the winter. This is not a museum: most houses are still lived in, and a few open to visitors or work as inns. In winter, when the roofs carry thick snow, the village is lit up on a handful of January evenings — and that is when you need to book months ahead.",
    facts: [
      "The Historic Villages of Shirakawa-go and Gokayama became a World Heritage Site in 1995.",
      "From 1 October 2025 the village car parks raised the fee for cars from 1,000 to 2,000 JPY, and for large buses to 10,000 JPY.",
      "The 2027 light-up runs on only 4 evenings (11, 17, 24 and 31 January), 17:30–19:30, entirely by advance reservation.",
      "The Shiroyama viewpoint above the village gives the familiar panorama of thatched roofs.",
    ],
    travelTips: [
      "Take the bus from Takayama or Kanazawa; if driving, leave the car at Seseragi car park (08:00–17:00) — between 09:00 and 16:00 visitor cars may not enter the heritage area.",
      "For the winter light-up you need a pre-booked entry pass (via a bus tour, a reserved parking space or an inn in the village); nothing is sold on the day, and the viewpoint needs its own ticket.",
      "From December to February winter tyres are mandatory; bring non-slip boots and a torch, as evenings drop to −10°C.",
    ],
    bestTime: "January–February and October–November",
    visitDuration: "2–3 hours",
    ticket: "Village free; some houses charge their own admission; village car park 2,000 JPY per car",
    openingHours: "Open all day; Seseragi car park 08:00–17:00 (last entry 16:30)",
  },
  "takayama-old-town": {
    name: "Takayama Old Town (Sanmachi Suji)",
    summary: "Three streets of Edo-period wooden houses in the Hida mountain town, with sake breweries, a riverside morning market and the old governor's office.",
    story:
      "Takayama was the domain of the Kanamori clan until 1692, when the shogunate took direct control because of the Hida region's valuable timber. The Sanmachi streets keep their rows of dark wooden houses with low eaves and water channels running along the walls. Sake breweries hang a ball of cedar leaves, the sugitama, over the door; when it turns from green to brown, the new brew is ready. In the morning the Miyagawa market sets out vegetables, pickles and crafts along the river. A few minutes' walk away is Takayama Jinya, the shogunate's local office, still almost intact. By ten the streets are crowded, so I like to wander at seven, when the only sound is water in the channels.",
    facts: [
      "Takayama Jinya is the only Edo-period district governor's office whose main building survives.",
      "The Takayama Festival is held twice a year: 14–15 April and 9–10 October.",
      "Takayama's float procession is part of the UNESCO listing “Yama, Hoko, Yatai” (2016).",
      "From 1 April 2026 admission to Takayama Jinya rose to 500 JPY.",
    ],
    travelTips: [
      "Visit the Miyagawa morning market first, then reach Sanmachi before 09:30, ahead of the tour coaches.",
      "Takayama Jinya is open 08:45–17:00 (April–October) and 08:45–16:30 (November–March), closed over New Year.",
      "Try a skewer of grilled Hida beef from a street stall, and buy sake by the small cup at the breweries still open.",
    ],
    bestTime: "April and October",
    visitDuration: "Half a day",
    ticket: "Old town free; Takayama Jinya 500 JPY (from 1 April 2026; high-school students and under free)",
    openingHours: "Open all day; Takayama Jinya 08:45–17:00 (April–October), 08:45–16:30 (November–March)",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  gifu: {
    summary: "A mountain prefecture in the heart of Japan, from the wooden streets of Takayama and the thatched village of Shirakawa-go to the Nagara River, where cormorant fishing still goes on.",
    story:
      "Gifu splits into two clear halves. The north is Hida, high snowy mountains famous for their carpenters and home to Takayama, Shirakawa-go and the Okuhida hot springs. The south is Mino, river plains around Gifu city, with washi paper making, Seki knives and cormorant fishing on the Nagara River in summer. Takayama is only about two hours by train from Nagoya, yet it feels much further away. Winter is hard going but most beautiful; autumn colour in the Hida mountains is worth a trip of its own.",
    bestTime: "April, October–November and January–February",
    specialties: ["Hida beef", "Takayama ramen", "Gohei-mochi"],
  },
};
