import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "izumo-taisha": {
    name: "Izumo Taisha",
    summary: "One of Japan's oldest Shinto shrines, dedicated to Okuninushi, the god of good matches, with a giant straw rope hanging in front of the Kagura Hall.",
    story:
      "Izumo Taisha enshrines Okuninushi, the deity who in the myths handed the land over to the descendants of the Sun Goddess, and today Japanese come here to pray for a good match. The current main hall was built in 1744, stands 24 m tall and is a National Treasure; in 2000 the bases of pillars made from three bundled tree trunks were dug up, backing the legend that the ancient hall was twice as high. Under the old calendar, the tenth month is when the gods of the whole country gather in Izumo, so while elsewhere it is the “month without gods”, here it is the “month with gods”. What usually stops you longest is the shimenawa straw rope hanging in front of the Kagura Hall, as thick as a fallen tree trunk. People pray in their own way here: two bows, four claps, one bow — instead of the two claps used at most other shrines.",
    facts: [
      "The main hall was built in 1744, stands 24 m tall and is designated a National Treasure.",
      "In 2000 the bases of giant pillars made from three bundled trunks, dating from the Kamakura period, were excavated.",
      "The way to pray at Izumo Taisha is two bows, four claps and one bow.",
      "In Izumo the tenth lunar month is called Kamiari-zuki, the “month with gods”.",
    ],
    travelTips: [
      "The area behind the main hall closes at 16:30; if you want sand from the Soga-no-yashiro shrine, get there before then.",
      "Walk in from the wooden Seidamari gate down the slope — the approach goes downhill, not up, which is rare in Japan.",
      "Eat Izumo soba at the shops on Shinmon-dori in front of the gate, ordered warigo-style in three stacked tiers.",
    ],
    bestTime: "October–November",
    visitDuration: "1.5–2 hours",
    ticket: "",
    openingHours: "06:00–19:00; the area behind the main hall closes at 16:30",
  },
  "matsue-castle": {
    name: "Matsue Castle",
    summary: "One of Japan's twelve original surviving castle keeps, in dark timber, looking down on Lake Shinji and the moats around it.",
    story:
      "Matsue Castle was completed in 1611 under Horio Yoshiharu and is one of the twelve castle keeps still standing from the Edo period. In 2015 it was designated a National Treasure, after two prayer tablets recording the year of construction were rediscovered. Inside are steep wooden staircases, floors polished by centuries of feet, and a well right in the basement in case of siege. From the top floor you look out on all four sides over Lake Shinji, the city's tiled roofs and the ring of moats. Below the castle the Horikawa boats circle the moats; at the low bridges the boat roof drops down and everyone has to bend almost flat. That is my favourite way to see Matsue.",
    facts: [
      "The castle was completed in 1611 on the orders of Horio Yoshiharu.",
      "The keep was designated a National Treasure in 2015.",
      "Matsue Castle is one of the 12 original keeps surviving from the Edo period.",
      "Keep admission was revised on 1 July 2026 to help fund the Reiwa-era major repairs.",
    ],
    travelTips: [
      "Elementary and junior high pupils enter the keep free; the castle grounds (Honmaru) are open to all.",
      "Take the Horikawa boat round the moats first, then go up to the castle; the three-venue pass is sold online only.",
      "Stay until sunset and head to the shore of Lake Shinji — the sun going down behind Yomegashima island is worth the wait.",
    ],
    bestTime: "March–April and November",
    visitDuration: "2 hours",
    ticket: "1,200 JPY (elementary and junior high free)",
    openingHours: "08:30–18:00 (April–September), 08:30–17:00 (October–March); last entry to the keep 30 minutes before closing",
  },
  "adachi-museum": {
    name: "Adachi Museum of Art",
    summary: "A museum of modern Japanese painting whose garden an American garden journal has ranked the best in Japan for more than twenty years.",
    story:
      "Adachi Zenko, a businessman born in this area, opened the museum in 1970 around two passions: the paintings of Yokoyama Taikan and landscape gardens. The garden is tended like a living painting — you don't walk into it, you look at it through large glass windows, with the distant mountains “borrowed” as the backdrop. One wooden window frame is called the “living hanging scroll”, looking onto a small waterfall exactly like a scroll on a wall. The American journal Sukiya Living has ranked the Adachi garden first in Japan every year since 2003. Inside is a large Taikan collection, with paintings rotated by season. The ticket is expensive, but come on a morning of light rain, when the moss and stones turn dark, and you will understand why people travel so far.",
    facts: [
      "The museum opened in 1970, founded by businessman Adachi Zenko.",
      "The American journal Sukiya Living has ranked the Adachi garden first in Japan every year since 2003.",
      "Its best-known collection is the work of Yokoyama Taikan.",
      "Current admission prices took effect on 1 April 2025.",
    ],
    travelTips: [
      "There is a free shuttle bus from JR Yasugi station; check the timetable on the museum's site before you go.",
      "The garden is viewed only from indoors and the corridors, you cannot stroll in it; arrive early to stand at the windows while it is quiet.",
      "Elementary to high school students get in free on Saturdays when public schools are closed — bring a student ID.",
    ],
    bestTime: "May and November",
    visitDuration: "2 hours",
    ticket: "2,500 JPY (university 2,000 JPY, high school 1,000 JPY, elementary and junior high 500 JPY)",
    openingHours: "09:00–17:30 (April–September), 09:00–17:00 (October–March); open all year",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  shimane: {
    summary: "The land of the Izumo myths, Lake Shinji and one of the few original castles still standing.",
    story:
      "Shimane faces the Sea of Japan, far from the shinkansen lines, and keeps a slow pace few places in Japan still have. Much of the mythology in the ancient Kojiki chronicle is set in the Izumo region, and Izumo Taisha is still where Japanese come to pray for a good match. The capital, Matsue, sits between Lake Shinji and the sea, with its black timber castle, its moats and the lake sunsets that locals sit on the shore to watch every evening. To the east is the Adachi Museum of Art; further west is the Iwami Ginzan silver mine, a World Heritage Site. You need a car or plenty of patience waiting for trains, but in return you get places with almost no queues.",
    bestTime: "April–May and October–November",
    specialties: ["Izumo soba", "Lake Shinji clam soup (shijimi-jiru)", "Grilled blackthroat seaperch (nodoguro)"],
  },
};
