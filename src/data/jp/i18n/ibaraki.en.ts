import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "hitachi-seaside-park": {
    name: "Hitachi Seaside Park",
    summary: "A national park on the Pacific shore where an entire hill turns sky-blue with nemophila every May.",
    story:
      "Twice a year, Miharashi Hill in Hitachi Seaside Park changes colour from top to bottom. From late April to mid-May, about 5.3 million nemophila flowers cover the slope in pale blue — so blue that from the summit you can't tell where the flowers end and the sky and sea behind begin. In October, the round, fluffy kochia bushes turn from green to crimson. Outside those two seasons the park is still lovely — tulips, daffodils, summer zinnias — but far fewer people come. The park is big and tiring on foot; rent a bike or ride the little train that runs a loop to save your legs.",
    facts: [
      "Miharashi Hill covers about 4.2ha and holds about 5.3 million nemophila in spring.",
      "Nemophila usually peak from late April to mid-May; kochia turn red from late September to early October.",
      "During the spring and autumn flower seasons a 350-yen seasonal fee is added to admission.",
      "The park closes on Tuesdays, except during the continuous-opening flower periods.",
    ],
    travelTips: [
      "From Ueno take the JR Jōban line to Katsuta station, then a bus of about 15–20 minutes; extra services run in nemophila season.",
      "In nemophila season arrive at opening time; at weekends and in Golden Week the bus queue at Katsuta station gets very long.",
      "Rent a bike at the gate to cover the hill and the coast in one visit.",
    ],
    bestTime: "April–May and October",
    visitDuration: "Half a day",
    ticket: "450 JPY (65 and over 210 JPY, junior high and under free); in the flower seasons 3 April–6 May and 9 October–3 November 2026 a 350 JPY seasonal fee applies (adults 800 JPY, 65 and over 560 JPY)",
    openingHours: "09:30–17:00 (1 March–17 July and September–October), 09:30–18:00 (18 July–31 August), 09:30–16:30 (November–February); closed Tuesdays (except during continuous-opening flower periods), 31 December, 1 January and a few days in early February",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  ibaraki: {
    summary: "An agricultural Pacific-coast prefecture northeast of Tokyo, known for natto and the flower hills of Hitachi.",
    story:
      "Ibaraki often comes last in rankings of Japan's most attractive prefectures, and locals are used to hearing it. Yet it has the nemophila hill at Hitachi, Kairakuen garden in Mito with three thousand plum trees blooming in early spring, and a long coast full of fish. Mito is the home of natto, the sticky fermented soybeans that outsiders often fear. In winter, seaside restaurants cook monkfish (anko) hotpot, and farmers dry sweet potatoes into chewy hoshi-imo.",
    bestTime: "February–May and October",
    specialties: ["Mito natto", "Anko (monkfish) hotpot", "Hoshi-imo dried sweet potato"],
  },
};
