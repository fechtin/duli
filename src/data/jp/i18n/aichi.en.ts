import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "nagoya-castle": {
    name: "Nagoya Castle",
    summary: "The Tokugawa castle with a pair of golden carp on its roof; the main keep is closed, but the wooden reconstruction of the Honmaru Palace is open.",
    story:
      "Tokugawa Ieyasu had Nagoya Castle built from 1610 to guard the road between Edo and Kyoto, and handed it to his son Yoshinao. The keep and the Honmaru Palace burned to the ground in the air raid of May 1945; the keep was rebuilt in concrete in 1959, with its gilded shachihoko on the roof. Since May 2018 the keep has been closed because it is not safe enough in an earthquake, pending a project to rebuild it in wood, and there is still no date for reopening. What is worth coming for now is the Honmaru Palace: rebuilt in Japanese cypress from pre-war drawings and photographs, and fully opened in 2018. Inside are tatami rooms opening one into the next, sliding doors painted with tigers and leopards on gold, carved wooden ceilings, still smelling of new timber. You can still stand at the foot of the keep for photos — you just can't go up.",
    facts: [
      "Construction of the castle began in 1610 on the orders of Tokugawa Ieyasu.",
      "The keep and the Honmaru Palace were destroyed in the air raid of May 1945.",
      "The concrete keep rebuilt in 1959 has been closed since May 2018.",
      "The Honmaru Palace was rebuilt in wood and fully opened in 2018.",
      "From 1 October 2026 admission rose from 500 to 1,000 JPY.",
    ],
    travelTips: [
      "The ticket includes the Honmaru Palace; enter the palace by 16:00, and allow about 10 minutes to walk there from the main or east gate.",
      "Arrive at 09:00 when it opens: entry to the Honmaru Palace may be limited when it is busy.",
      "Take the Meijo subway line to Nagoyajo station and walk a few minutes to the east gate.",
    ],
    bestTime: "March–April and November",
    visitDuration: "2 hours",
    ticket: "1,000 JPY (from 1 October 2026; junior-high students and under free); main keep closed",
    openingHours:
      "09:00–16:30; Honmaru Palace and Nishinomaru treasure house last entry 16:00; closed 29 December–1 January; extended hours during the spring and autumn festivals",
  },
  "atsuta-jingu": {
    name: "Atsuta Jingu",
    summary: "A major Shinto shrine in a camphor forest in south Nagoya, said to keep the Kusanagi sword, one of the three Imperial Regalia.",
    story:
      "Atsuta is one of the most revered shrines in Japan, because it is said to keep the Kusanagi sword — one of the three Imperial Regalia, which no one but the priests has ever seen. By tradition the shrine was founded in 113, when Princess Miyasu brought Prince Yamato Takeru's sword here to enshrine it. The approach is a gravel path under ancient camphor trees, some said to be over a thousand years old. Along the way is a stretch of tiled earthen wall called the Nobunaga-bei, donated by Oda Nobunaga after his victory at Okehazama in 1560. The shrine is large and quiet right in the middle of the city; in the morning you hear only gravel underfoot and birds in the trees.",
    facts: [
      "The shrine's sacred object is the Kusanagi sword, which is never put on display.",
      "By tradition the shrine was founded in 113.",
      "The Nobunaga-bei wall was donated by Oda Nobunaga after the Battle of Okehazama in 1560.",
      "The Kusanagi-kan sword museum in the grounds shows swords offered by worshippers over the centuries.",
    ],
    travelTips: [
      "Take the Meitetsu line to Jingu-mae station (3 minutes to the east gate) or the Meijo subway line to Jingu-nishi (7 minutes to the west gate).",
      "The grounds are free; the Treasure Hall and Kusanagi-kan are 500 JPY each, 800 JPY combined, open 09:00–16:30.",
      "Have hitsumabushi eel rice for lunch near the shrine, but arrive before opening as the queues get long.",
    ],
    bestTime: "All year",
    visitDuration: "1.5 hours",
    ticket: "Grounds free; Treasure Hall 500 JPY, Kusanagi-kan 500 JPY (students 200 JPY), combined ticket 800 JPY",
    openingHours:
      "Open all day; Treasure Hall and Kusanagi-kan 09:00–16:30 (last entry 16:00), closed a few days around the last Thursday of each month and 25–31 December",
  },
  "inuyama-castle": {
    name: "Inuyama Castle",
    summary: "One of five castles whose keeps are National Treasures — an original wooden keep on a cliff above the Kiso River.",
    story:
      "Unlike Nagoya, Inuyama's keep is the real thing: one of twelve castle keeps surviving from before the Meiji era, and one of five designated National Treasures. The castle stands on a rocky hill right above the Kiso River, which earned it the name Hakutei-jo, borrowed from Li Bai's poem about the White Emperor City. From the Edo period until 2004 it was privately owned by the Naruse family, before passing to a foundation. Inside are steep wooden staircases, floorboards polished by feet, and on the top floor a narrow balcony running around the outside. Standing up there, watching the Kiso River bend across the plain with mountains to the north, you see why they built the castle here. Below it is an old town of wooden houses and snack stalls, enough for an afternoon.",
    facts: [
      "Inuyama's keep is one of five castle keeps designated National Treasures.",
      "The Naruse family privately owned the castle until 2004.",
      "The name Hakutei-jo (White Emperor Castle) comes from a poem by Li Bai.",
      "From 4 January to 28 February 2027 part of the 4th floor and the outer balcony are closed for railing repairs; the keep stays open.",
    ],
    travelTips: [
      "Take the Meitetsu line from Nagoya to Inuyama-yuen or Inuyama station, then walk about 15–20 minutes.",
      "The stairs inside the keep are very steep and you must take off your shoes: wear clothes you can climb in and keep your bag small.",
      "Arrive at 09:00; weekends are busy, and the castle may limit entry and make you queue.",
    ],
    bestTime: "March–April and November",
    visitDuration: "1.5–2 hours",
    ticket: "1,000 JPY (elementary and junior-high students 200 JPY)",
    openingHours: "09:00–17:00 (last entry 16:30); closed 29–31 December",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  aichi: {
    summary: "Home of the three warlords who unified Japan, now an industrial heartland around Nagoya with a cuisine all its own.",
    story:
      "Oda Nobunaga, Toyotomi Hideyoshi and Tokugawa Ieyasu were all born in what is now Aichi. Nagoya, Japan's fourth-largest city, grew up around the Tokugawa castle; today it is surrounded by car factories, Seto pottery and a busy port. Nagoya food is bold: red miso in udon and on pork cutlets, hitsumabushi eel rice eaten three ways, peppery tebasaki chicken wings. Many people only pass through Nagoya on the Shinkansen, but a day or two here is enough for Nagoya Castle, Atsuta Jingu and the real wooden keep at Inuyama. Spring and autumn are the most pleasant; Nagoya summers are hot and humid.",
    bestTime: "March–May and October–November",
    specialties: ["Hitsumabushi eel rice", "Tebasaki chicken wings", "Miso nikomi udon"],
  },
};
