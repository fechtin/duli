import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  katsurahama: {
    name: "Katsurahama Beach",
    summary: "A curved sand beach between two rocky capes facing the Pacific, where the statue of Sakamoto Ryoma gazes out to sea.",
    story:
      "Katsurahama is the arc of sand between the Ryuzu and Ryuo capes at the tip of the Urado peninsula, south of Kochi city, backed by pine woods. It has long been Tosa's famous spot for moon viewing, so much so that the folk song Yosakoi-bushi names it. On Cape Ryuzu, the bronze Sakamoto Ryoma — the Tosa man who helped bring down the shogunate at the end of the Edo period — stands with folded arms looking straight out to the Pacific. The waves here hit hard and change direction without warning, so swimming is banned; people come to stroll and sit on the sand listening to the surf. Follow the small path up Cape Ryuo to Watatsumi shrine on its rock, and when you turn around the whole curve of the beach is below you.",
    facts: [
      "The Sakamoto Ryoma statue is 5.3 m tall, 13.5 m including the pedestal.",
      "Katsurahama has long been called Tosa's “famous place for the moon”.",
      "The beach lies between the Ryuzu and Ryuo capes, at the tip of the Urado peninsula.",
      "Swimming is banned here because the waves are strong and unpredictable.",
    ],
    travelTips: [
      "Tosaden buses from Minami-Harimayabashi to the Katsurahama terminus take about 30 minutes, then it is a 5-minute walk to the shore.",
      "On Saturdays, Sundays and holidays free volunteer guides set off at 10:30 and 13:30 from the Katsurahama tourist information centre.",
      "The Sakamoto Ryoma Memorial Museum on the hill behind the beach charges separately; check what exhibition is on before you go up.",
    ],
    bestTime: "March–May and September–November",
    visitDuration: "1.5 hours",
    ticket: "",
    openingHours: "Open all day; car park 08:30–18:00 (500 JPY, gates open 06:00–22:30)",
  },
  "shimanto-river": {
    name: "Shimanto River (Sada Chinkabashi)",
    summary: "Shikoku's longest river, known for its clear water and its low, railless “sinking bridges” that let floods pass over them.",
    story:
      "The Shimanto runs 196 km, winding through the forested mountains of western Kochi before reaching the sea at Shimanto city, and no large dam blocks its main stream. The Japanese call it “the last clear stream”. What gives the river its look are the sinking bridges (chinkabashi): low concrete bridges just above the water, with no railings, so that in flood season the water simply pours over them instead of sweeping them away. The Sada bridge is the longest and the closest to the river mouth, 291.6 m long on blue-painted piers. Stand in the middle watching the green water slide beneath your feet while the odd car creeps across, and you understand why people travel so far just to stand here.",
    facts: [
      "The Shimanto River is 196 km long, the longest in Shikoku.",
      "According to Japan's Ministry of Land, Infrastructure, Transport and Tourism, the river has 47 sinking bridges counting the main stream and tributaries.",
      "The Sada sinking bridge is 291.6 m long, the longest and the furthest downstream.",
      "Sinking bridges have no railings so that floodwater can pass over without bringing them down.",
    ],
    travelTips: [
      "The bridge has no railings and cars still use it: keep small children close, give way to traffic and don't stand in the lane to take photos.",
      "It is about 20 minutes by car from Nakamura station; the Sada tunnel on the access road is under repair, with alternating one-lane traffic until 10 December 2026.",
      "Roofed boats run about 50-minute trips under the Sada bridge and must be booked by phone; during Golden Week and Obon vehicles on the bridge are restricted.",
    ],
    bestTime: "April–June and October–November",
    visitDuration: "2 hours",
    ticket: "",
    openingHours: "Open all day",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  kochi: {
    summary: "Southern Shikoku's prefecture facing the Pacific, home of Sakamoto Ryoma, straw-seared bonito and the Shimanto River.",
    story:
      "Kochi faces the Pacific with a wall of mountains across Shikoku at its back, and the people of Tosa have long been known as blunt, hard-drinking and happy to go against the grain. Sakamoto Ryoma was a son of this land, and his name is everywhere, from the airport to the bronze statue on Katsurahama beach. In Kochi city a Sunday market runs along Otesuji avenue below the castle, and the Hirome Ichiba food hall is packed from noon to late night with straw-seared bonito. In August the whole city dances Yosakoi in the streets. And far to the west is the Shimanto River, where time slows right down.",
    bestTime: "March–May and August–November",
    specialties: ["Straw-seared bonito (warayaki tataki)", "Mountain-vegetable sushi (inaka-zushi)", "Sawachi banquet platter"],
  },
};
