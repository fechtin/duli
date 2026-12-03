import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  kakunodate: {
    name: "Kakunodate Samurai District",
    summary: "A samurai street of black wooden fences that has kept nearly its 1620 layout, hung with weeping cherry blossom every April.",
    story:
      "In 1620 the Ashina family rebuilt Kakunodate at the foot of Mount Furushiro, split in two by an open firebreak: samurai to the north, merchants to the south. Four hundred years later the samurai quarter still has its wide road, black board fences, wooden gates and old firs and pines in the gardens. In late April the weeping cherries bloom over the black fences, and along the nearby Hinokinai River runs a cherry tunnel about 2 km long. A few houses are open to visitors: the Aoyagi and Kawarada houses charge admission, while the Iwahashi, Odano and Matsumoto houses are free. In autumn the street turns red, and in winter snow piles on the roofs and gates and it is so quiet you can hear your own footsteps.",
    facts: [
      "The town layout was laid out by the Ashina family in 1620.",
      "The Kakunodate samurai district was selected as an Important Preservation District for Groups of Traditional Buildings in 1976.",
      "The weeping cherries of the samurai district are designated a national Natural Monument.",
      "The Ishiguro house stopped admitting visitors on 30 November 2026.",
    ],
    travelTips: [
      "From JR Kakunodate station (Akita Shinkansen) it is about a 20-minute walk to the samurai district.",
      "Blossom season in late April is very crowded: come before 08:00 to have the street almost to yourself.",
      "Drop into a shop selling cherry-bark woodwork (kabazaiku) — Kakunodate's own craft.",
    ],
    bestTime: "Late April and late October–early November",
    visitDuration: "2–3 hours",
    ticket: "Street free; the Aoyagi and Kawarada houses charge separately (Aoyagi about 500 JPY), the Iwahashi, Odano and Matsumoto houses are free",
    openingHours: "Street open all day; the samurai houses open in daytime only, each with its own hours",
  },
  "lake-tazawa": {
    name: "Lake Tazawa",
    summary: "Japan's deepest lake at 423.4 m, deep blue, with a golden statue of the maiden Tatsuko on its western shore.",
    story:
      "Tazawa is an almost circular caldera lake 423.4 m deep — the deepest in Japan — which gives the water a dark blue few lakes have. Legend says the maiden Tatsuko prayed for a hundred days and nights to keep her beauty forever, drank from a spring as a god told her in a dream, turned into a dragon and sank to the bottom of the lake. The gilded bronze statue of Tatsuko by the sculptor Funakoshi Yasutake has stood on the western shore since 1968 and looks best when the late sun strikes it sideways. The lake also carries a sad story: the black kokanee, or kunimasu, found only here, died out after acidic spring water was channelled into the lake in 1940, then was unexpectedly rediscovered in Lake Saiko at the foot of Mount Fuji in 2010. The road around the lake is about 20 km, best done by car or bicycle.",
    facts: [
      "Lake Tazawa is 423.4 m deep, the deepest lake in Japan.",
      "The Tatsuko statue was made by Funakoshi Yasutake and completed in 1968.",
      "The kunimasu died out in Tazawa after 1940 and was found again in Lake Saiko in 2010.",
      "The moonrise over Lake Tazawa was selected as one of Japan's “100 Famous Moons” in 2022.",
    ],
    travelTips: [
      "The lake-loop bus from JR Tazawako station runs only a few times a day — check times ahead or rent a car at the station.",
      "Visit the Tatsuko statue and the red torii of Gozanoishi Shrine in the late afternoon for the best light.",
      "Combine it with Kakunodate on the same day: the two stations are only about 15 minutes apart by Shinkansen.",
    ],
    bestTime: "May–October",
    visitDuration: "2 hours",
    ticket: "",
    openingHours: "Open all day",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  akita: {
    summary: "Tohoku's snowy northwest: the samurai street of Kakunodate, the country's deepest lake and hot springs in the mountains.",
    story:
      "Akita lies on the Sea of Japan side, with deep winter snow and a pace of life much slower than the Pacific coast. The Akita Shinkansen runs through the mountains from Morioka, stopping at Lake Tazawa and Kakunodate — two places easy to pair in one day. Deep in the mountains is the Nyuto onsen cluster, with thatched bathhouses, milky water and snow all around in January. On the Oga Peninsula, on New Year's Eve, men in namahage demon masks go from house to house scaring lazy children. Winter food here is kiritanpo hotpot — pounded rice wrapped around cedar sticks and toasted — with local sake.",
    bestTime: "Late April, October and January–February",
    specialties: ["Kiritanpo hotpot", "Inaniwa udon", "Smoked pickled daikon (iburigakko)"],
  },
};
