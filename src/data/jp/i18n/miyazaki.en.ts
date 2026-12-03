import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "takachiho-gorge": {
    name: "Takachiho Gorge",
    summary: "A gorge of rock cliffs split into columns, where Manai Falls drops into green water and you can row right beneath it.",
    story:
      "Long ago, flows of molten rock and hot ash erupted from the Aso volcano and swept this far, cooling into a layer of rock that cracked into many-sided columns; the Gokase River slowly cut through it into a narrow gorge with sheer walls. The view everyone photographs is Manai Falls pouring from the cliff into jade-green water. A walking path runs along the rim of the gorge, but the way to get closest to the falls is to rent a rowing boat for 30 minutes and row yourself to its foot. Takachiho is also a land of Japanese myth: it is said the gods descended from heaven to these very mountains. Book the boat in advance: on a weekday morning in early December the boat counter was already posting a two-and-a-half-hour wait.",
    facts: [
      "The gorge walls are volcanic rock split into columns, formed from pyroclastic flows erupted from Aso.",
      "Rowing boats are rented for 30 minutes, with up to 3 people per boat.",
      "Boats can be booked online only, from 09:00 two weeks before the date until 09:00 two days before.",
      "The boat fee varies by day; in December 2026 it is 4,100 or 5,100 JPY per boat.",
    ],
    travelTips: [
      "Book the boat online at exactly 09:00 two weeks ahead; there are no phone bookings and no waiting list.",
      "Same-day tickets are sold from the morning at the boat counter, with no choice of time; on peak days they can sell out.",
      "The walking path along the gorge is free and open all day, so arrive early to park at the lot near the falls.",
    ],
    bestTime: "May–June and October–November",
    visitDuration: "1.5–2 hours",
    ticket: "Walking path free; 30-minute boat 4,100–5,100 JPY per boat depending on the day, 1,000 JPY per extra 10 minutes",
    openingHours: "Open all day; boats 08:30–17:00 (last reception 16:30)",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  miyazaki: {
    summary: "The sunny east coast of Kyushu and the mythic mountains of Takachiho.",
    story:
      "Miyazaki is warm and sunny, with palm trees along the Nichinan coast and surf breaks that draw surfers from across the country. But its biggest draw lies deep in the northern mountains: Takachiho, where myth says the gods came down from heaven, with its gorge of columnar cliffs and kagura sacred dances. From Takachiho to Aso in Kumamoto is only about an hour and a half by car, so many people combine the two in one trip. For food, order chicken nanban topped with tartar sauce, a dish born in Miyazaki itself.",
    bestTime: "March–May and October–November",
    specialties: ["Chicken nanban", "Miyazaki beef", "Chilled miso soup (hiyajiru)"],
  },
};
