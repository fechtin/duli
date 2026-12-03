import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "dazaifu-tenmangu": {
    name: "Dazaifu Tenmangu",
    summary: "The shrine of Sugawara no Michizane, the god of learning whom students from all over Japan ask for exam luck, among some 6,000 plum trees.",
    story:
      "Sugawara no Michizane was a scholar and minister exiled from Kyoto to Dazaifu, where he died in 903. The shrine was built over his grave, and in time he came to be worshipped as the god of learning, so every exam season the grounds fill with wooden ema plaques bearing school names. The current main hall was built in 1591; from May 2023 it underwent its first major restoration in 124 years, and worship moved to a temporary hall with a small forest on its roof, designed by the architect Sou Fujimoto. Since 19 September 2026 visitors can once again pray directly in front of the main hall, and the temporary hall is being dismantled. The street from Dazaifu station up to the shrine sells umegae-mochi grilled to order; I always buy one to eat as I walk.",
    facts: [
      "Sugawara no Michizane died in Dazaifu in 903; the shrine stands over his burial place.",
      "The current main hall was built in 1591.",
      "The main hall's major restoration began in May 2023, the first in 124 years.",
      "Since 19 September 2026 visitors can again pray directly in front of the main hall, after about three and a half years.",
      "The shrine has about 6,000 plum trees, blooming from late January to March.",
    ],
    travelTips: [
      "From Fukuoka (Tenjin) take the Nishitetsu line to Dazaifu station, then walk about 5 minutes along the shopping street.",
      "Arrive before 09:00: from mid-morning the tour coaches arrive and the umegae-mochi street is packed.",
      "Exam season (January–February) and New Year are the busiest times; for quiet, pick a midweek day.",
    ],
    bestTime: "February–March and November",
    visitDuration: "1.5–2 hours",
    ticket: "",
    openingHours:
      "06:30–18:30 (December–March), 06:00–19:00 (April–May), 06:00–19:30 (June–August), 06:30–19:00 (October–November); opens 06:00 from the spring equinox, 06:30 from the autumn equinox",
  },
  "nakasu-yatai": {
    name: "Nakasu Yatai Stalls",
    summary: "A row of curtained food stalls set up every evening along the Naka River, where you sit shoulder to shoulder with strangers over tonkotsu ramen.",
    story:
      "Every afternoon the owners wheel their carts out to the bank of the Naka River at the edge of Nakasu island, put up a roof, hang the noren curtains and set out the stove — and by morning it has all vanished as if it had never been there. Fukuoka has more yatai than any other city in Japan, and since 2013 it has had its own ordinance setting where and when the stalls may stand. Each stall has only about ten seats around a counter, so you end up shoulder to shoulder with office workers and tourists. Order Hakata ramen in pork-bone broth, yakitori skewers and oden. The lights of the bars across the river ripple on the water, and that is when Fukuoka is at its most fun.",
    facts: [
      "Fukuoka has more yatai stalls than any other city in Japan.",
      "Fukuoka City's basic yatai ordinance has been in force since 2013.",
      "The city allows stalls to stand from 17:00 to 04:00 the next morning, including setting up and packing away.",
      "Besides Nakasu, yatai are clustered in Tenjin and Nagahama.",
    ],
    travelTips: [
      "Arrive around 18:00–19:00 when the stalls have just opened; after 20:00 many have queues.",
      "Bring cash; everyone orders at least one dish and one drink, and gives up the seat after eating.",
      "On days of heavy rain or strong wind many stalls close at short notice; check the stall's social media first.",
    ],
    bestTime: "October–April",
    visitDuration: "1.5 hours",
    ticket: "",
    openingHours: "Roughly 18:00–01:00, varies by stall; the city allows stalls from 17:00 to 04:00; often closed in rain",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  fukuoka: {
    summary: "The gateway to Kyushu, where a big city eats ramen at riverside stalls and an ancient shrine is half an hour away by train.",
    story:
      "Fukuoka faces the strait towards the Korean Peninsula, so since ancient times it has been Japan's gateway to the continent — Dazaifu was once the seat that governed all of Kyushu and handled foreign relations. Today Fukuoka city is so compact that the airport is only a few subway stops from the centre. By day you go to Dazaifu Tenmangu; in the evening you come back to Nakasu and sit at a yatai over tonkotsu ramen. It is also the natural starting point for a loop of Kyushu: the Shinkansen runs down to Kumamoto and Kagoshima, and limited express trains go to Nagasaki and Oita.",
    bestTime: "March–May and October–November",
    specialties: ["Hakata ramen (tonkotsu)", "Motsunabe offal hotpot", "Spicy cod roe (mentaiko)"],
  },
};
