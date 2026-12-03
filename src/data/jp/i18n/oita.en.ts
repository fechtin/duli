import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "beppu-jigoku": {
    name: "Beppu Hells (Jigoku Meguri)",
    summary: "Seven pools and springs too hot to bathe in — sea-blue, blood-red, a spouting geyser — in the hot-spring town of Beppu.",
    story:
      "In Beppu, a “hell” (jigoku) is a patch of ground that spits out steam, boiling mud and hot water no one would dare bathe in. The seven hells on the combined ticket are mostly in the Kannawa district, each a different colour: Umi Jigoku is as blue as the sea and about 98°C, Chinoike Jigoku is blood-red from iron-rich clay, and Tatsumaki Jigoku is a geyser that goes off regularly about every half hour. At one you lower eggs in a basket to cook in the earth's steam, at another crocodiles are raised on hot-spring water — a Showa-era tourist attraction, a little dated but fun. Four of the seven are designated national Places of Scenic Beauty. Afterwards, stop at a jigoku-mushi kitchen nearby to steam vegetables and seafood in Kannawa's own hot vapour.",
    facts: [
      "The combined ticket covers seven hells: Umi, Chinoike, Tatsumaki, Shiraike, Oniishibozu, Oniyama and Kamado.",
      "The water of Umi Jigoku is about 98°C.",
      "Umi, Chinoike, Tatsumaki and Shiraike Jigoku were designated national Places of Scenic Beauty in 2009.",
      "The current combined-ticket price has applied since 1 February 2025, valid on the day of purchase and the next day.",
    ],
    travelTips: [
      "The five hells in Kannawa are walkable; Chinoike and Tatsumaki are about 3 km away, so take a bus or taxi.",
      "The combined ticket is valid for two days, so split it over two visits if you stay a night in Beppu.",
      "At Tatsumaki Jigoku ask when the next eruption is due, so you don't stand waiting for half an hour.",
    ],
    bestTime: "October–April",
    visitDuration: "2–3 hours",
    ticket: "Combined ticket for the 7 hells 2,400 JPY (elementary and junior high 1,200 JPY), valid 2 days",
    openingHours: "08:00–17:00, open all year",
  },
  yufuin: {
    name: "Yufuin",
    summary: "A hot-spring town at the foot of twin-peaked Mount Yufu, with Lake Kinrin steaming on winter mornings.",
    story:
      "If Beppu is the noisy hot-spring city, Yufuin is its opposite: a basin valley below Mount Yufu, rice fields scattered between low-roofed ryokan inns. From the station, Yunotsubo street runs towards Lake Kinrin, lined with bakeries, pottery shops and cafés — crowded at midday. Lake Kinrin is small and hot springs rise from its bed, so on cold mornings from autumn into winter the surface steams with a faint mist. To see it you have to stay the night in Yufuin and go down to the lake just after dawn, before the first groups arrive. In the evening, soaking in your ryokan's bath with Mount Yufu in view is the main reason to stay.",
    facts: [
      "Both cold spring water and hot spring water rise from the bed of Lake Kinrin.",
      "On cold mornings from autumn into winter, Lake Kinrin steams with mist.",
      "From Yufuin station to Lake Kinrin is about a 20–30-minute walk along Yunotsubo street.",
      "Yunotsubo is an ordinary road with traffic, not a pedestrian street, and people live along it.",
    ],
    travelTips: [
      "Stay one night so you can be at Lake Kinrin early in the morning, before the tour coaches.",
      "From Beppu it is about an hour by bus; from Fukuoka there are limited express trains and highway buses straight to Yufuin.",
      "Walk Yunotsubo street in the morning or after 16:00; at midday it is packed.",
    ],
    bestTime: "October–February",
    visitDuration: "Half a day",
    ticket: "",
    openingHours: "Open all day; shops on Yunotsubo street usually open in the daytime",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  oita: {
    summary: "The prefecture with the most hot springs in Japan, from steaming Beppu to quiet Yufuin beneath its mountain.",
    story:
      "Stand on a hill above Beppu and you will see hundreds of white plumes of steam rising between the roofs — that is how Oita introduces itself. The prefecture leads Japan in both the number of hot-spring sources and the volume of water, and people use that heat to bathe, to cook and to keep warm. Beppu is the busy hot-spring city with its “hells” and cheap public bathhouses; an hour away by bus is Yufuin, a ryokan town at the foot of Mount Yufu. For food there is battered chicken toriten and karaage fried chicken, which Oita people claim as their own.",
    bestTime: "October–April",
    specialties: ["Battered fried chicken (toriten)", "Nakatsu karaage fried chicken", "Seki mackerel (seki-saba)"],
  },
};
