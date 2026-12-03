import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  tojinbo: {
    name: "Tojinbo Cliffs",
    summary: "About a kilometre of hexagonal-column cliffs dropping straight into the Sea of Japan, with the best sunsets on the Hokuriku coast.",
    story:
      "Tojinbo is a band of andesite that has cracked into five- and six-sided columns packed together like a bundle of giant pencils, running for about a kilometre along the Mikuni coast. The sight is rare enough that the whole area is designated a national Natural Monument. The name comes from a violent monk called Tojinbo who, legend says, was pushed off this very ledge; the sea, people say, raged for forty-nine days afterwards. Most of the rock has no railings, so you can stand right at the edge and watch the waves break — and for the same reason you need to be careful. Come late in the afternoon and the sun sets straight into the sea in front of you.",
    facts: [
      "The andesite columnar joints run for about 1 km along the coast.",
      "Tojinbo is a national Natural Monument and Place of Scenic Beauty.",
      "Sightseeing boats make a roughly 30-minute loop from Tojinbo out to Oshima island and back.",
      "Tojinbo Tower is 55 metres tall, its top about 100 metres above sea level.",
    ],
    travelTips: [
      "From Mikuni station (Echizen Railway) the Keifuku bus takes about 15 minutes to the Tojinbo terminus.",
      "Wear shoes with grip: the rock is wet and slippery and much of it has no barriers.",
      "The boats often stop when the sea is rough, especially in winter — call ahead if you want to go out.",
    ],
    bestTime: "April–October",
    visitDuration: "1.5 hours",
    ticket: "Walking the cliffs is free; sightseeing boat 2,000 JPY (elementary pupils 1,000 JPY); Tojinbo Tower 500 JPY",
    openingHours: "Open all day; boats 09:00–16:00 (winter until 15:30); tower 09:00–17:00 (winter until 16:30)",
  },
  "eihei-ji": {
    name: "Eihei-ji",
    summary: "The head temple of Soto Zen, founded by the master Dogen in 1244, where trainee monks still practise daily among ancient cedars.",
    story:
      "Dogen, who brought Soto Zen from Song China to Japan, left Kyoto for the mountains of Fukui and founded Eihei-ji in 1244 to get away from the city. Nearly eight centuries later it is still a working monastery: young monks rise before dawn, sit zazen and wipe the corridors by hand, and you will pass them moving silently as you look around. The main halls climb a hillside, linked by roofed wooden corridors and stairways, so a circuit takes you through a forest of old cedars. Look up in the Sanshokaku hall: the ceiling is covered with 230 paintings of flowers and birds, made by artists in 1930. On a winter morning, with snow on the roofs and the sound of the wooden gong in the corridors, I understood why Dogen chose this place.",
    facts: [
      "The temple was founded by the Zen master Dogen in 1244.",
      "Eihei-ji and Soji-ji (Yokohama) are the two head temples of Soto Zen.",
      "The ceiling of the Sanshokaku hall holds 230 paintings made in 1930.",
      "The main halls are linked by roofed corridors, and the visit inside follows a single loop.",
    ],
    travelTips: [
      "From Fukui station the direct Eiheiji Liner bus takes about 30 minutes.",
      "This is a working monastery: keep quiet, don't photograph the monks, and wear socks, as shoes come off.",
      "In winter the wooden corridors are very cold — bring thick socks.",
    ],
    bestTime: "May–June, November and January–February",
    visitDuration: "1.5 hours",
    ticket: "700 JPY (elementary and junior-high pupils 300 JPY)",
    openingHours: "08:30–16:30 (last entry 16:00), open all year; hours may change with the monastery's schedule",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  fukui: {
    summary: "A small prefecture on the Sea of Japan with the Tojinbo cliffs, the Zen temple of Eihei-ji, Echizen crab and dinosaur fossils.",
    story:
      "Fukui gets less attention than its neighbours, but it holds a few rare things: the columnar cliffs of Tojinbo, Eihei-ji, the head temple of Soto Zen, and Japan's richest dinosaur fossil beds at Katsuyama, home to a large dinosaur museum. In winter, Echizen snow crab caught offshore is sold with its own yellow tag. Since 2024 the Hokuriku Shinkansen has run to Fukui and Tsuruga, so from Kanazawa it is only about twenty minutes. A night at the Awara hot springs, Tojinbo in the morning and Eihei-ji in the afternoon makes a very full day.",
    bestTime: "April–May and November–February",
    specialties: ["Echizen oroshi soba with grated radish", "Sauce katsudon", "Echizen crab"],
  },
};
