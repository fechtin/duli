import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "naritasan-shinshoji": {
    name: "Naritasan Shinshō-ji Temple",
    summary: "A temple to Fudō Myōō more than a thousand years old, just ten minutes by train from Narita Airport.",
    story:
      "Plenty of people land at Narita without knowing that one stop down the line is one of the busiest temples in the Kantō region. Shinshō-ji is dedicated to Fudō Myōō, the fierce-faced wisdom king who wields a sword to cut through delusion, and several times a day the monks perform the goma fire ritual in the Great Main Hall: flames leap, drums pound, and anyone may go in and sit to watch. The Omotesandō street from the station up to the temple winds for about a kilometre, lined with old wooden houses grilling eel — because the rivers and ponds around Narita were once full of them. Behind the halls lies Naritasan Park, with ponds, a small waterfall and paths under the maples. If you have a long layover, this is a far better way to spend five or six hours than sitting in the terminal.",
    facts: [
      "The temple was founded in 940 and is dedicated to Fudō Myōō.",
      "The goma fire ritual is held several times a day in the Great Main Hall, and anyone may attend.",
      "The morning goma begins at 05:30 from April to September and at 06:00 from October to March.",
      "The Omotesandō street from the station to the temple is famous for its grilled eel restaurants.",
      "The Naritasan Calligraphy Museum stands in the park behind the temple.",
    ],
    travelTips: [
      "From Narita Airport take the JR or Keisei line one stop to Narita / Keisei-Narita station, then walk about 15 minutes.",
      "Check your flight times and leave luggage in an airport locker before you set out.",
      "Have eel on Omotesandō at an early lunch; the famous restaurants have queues from around 11.",
    ],
    bestTime: "November and January",
    visitDuration: "2 hours",
    ticket: "The temple is free; calligraphy museum 800 JPY (free for under-18s)",
    openingHours: "The grounds are open freely and the temple publishes no gate-closing time; the morning goma starts at 05:30 (April–September) or 06:00 (October–March); calligraphy museum 09:00–16:00, closed Mondays",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  chiba: {
    summary: "The peninsula east of Tokyo and the gateway of Narita Airport, with a thousand-year-old temple, fishing villages and the Bōsō coast.",
    story:
      "Most foreign visitors set foot in Japan in Chiba without realising it, because Narita Airport is here. Right beside the airport are Shinshō-ji temple and its street of eel grills. Further east is the canal town of Sawara with storehouses along the water, while the Bōsō peninsula to the south has rocky coastline, fishing villages and the earliest flower fields in the Kantō region. The sea is rich, so the food here revolves around sardines, horse mackerel and roasted peanuts.",
    bestTime: "January–April and October–November",
    specialties: ["Narita grilled eel", "Chiba roasted peanuts", "Namerō minced fish"],
  },
};
