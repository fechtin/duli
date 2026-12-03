import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  sakurajima: {
    name: "Sakurajima",
    summary: "A volcano that puffs out ash almost daily right across the bay from Kagoshima city, 15 minutes away by ferry.",
    story:
      "From the Kagoshima waterfront, Sakurajima fills the whole horizon, and now and then a grey column of ash rises from the Minamidake summit. It used to be an island; the 1914 eruption poured out so much lava that it filled the strait and joined Sakurajima to the Osumi Peninsula. People still live around the foot of the mountain, growing giant radishes and tiny mandarins, and are used to collecting fallen ash in the yellow bags the city hands out. The ferry takes 15 minutes from Kagoshima port; once across, you can take the island bus up to the Yunohira Observatory at 373 metres, the closest visitors may go to the crater. Soaking your feet in the long seaside footbath near the port while the volcano smokes overhead is a feeling hard to find anywhere else.",
    facts: [
      "The 1914 eruption joined Sakurajima to the Osumi Peninsula with lava.",
      "In November 2026 the volcano was at alert level 3, with no entry within about 2 km of the craters.",
      "The Sakurajima ferry takes about 15 minutes and runs from 04:00 to 23:30 (24-hour service ended on 1 October 2025).",
      "The Yunohira Observatory stands at 373 metres.",
    ],
    travelTips: [
      "Pay the ferry fare at Sakurajima port when you get off, not when you board in Kagoshima.",
      "Stop at the Visitor Center by the port first (free, 09:00–17:00) to see how active the volcano is.",
      "Bring a mask and glasses if the wind is blowing your way; volcanic ash in the eyes is very unpleasant.",
    ],
    bestTime: "October–May",
    visitDuration: "Half a day including the ferry",
    ticket: "Ferry 250 JPY (children 130 JPY) each way; Visitor Center free",
    openingHours: "Ferry 04:00–23:30; Visitor Center 09:00–17:00, open all year",
  },
  "sengan-en": {
    name: "Sengan-en",
    summary: "The villa garden of the Shimadzu clan, with the Sakurajima volcano and Kinko Bay as its backdrop.",
    story:
      "In 1658 Shimadzu Mitsuhisa, lord of the Satsuma domain, built this villa on the shore of Kagoshima Bay, and centuries later the garden still borrows the whole of Sakurajima as its backdrop. In the mid-19th century lord Shimadzu Nariakira turned the land next door into the Shuseikan industrial complex: a reverberatory furnace, a glassworks and Western-style machine shops. The stone machine factory of 1865 is now the Shoko Shuseikan museum, and the whole area is part of the World Heritage site of the Meiji Industrial Revolution. The admission ticket covers both the villa and the museum, so take your time through the rooms. Before leaving, have a plate of jambo-mochi on twin skewers with sweet soy sauce at the teahouse in the garden.",
    facts: [
      "The villa was built in 1658.",
      "The Shuseikan area, including Sengan-en, is part of the World Heritage Site “Sites of Japan's Meiji Industrial Revolution” (2015).",
      "The Shoko Shuseikan museum is housed in the stone machine factory built in 1865.",
      "The garden's only closing day is the first Sunday of March, for the Kagoshima Marathon.",
    ],
    travelTips: [
      "From central Kagoshima take the City View loop bus to the Sengan-en stop.",
      "Buy tickets online to skip the queue; the ticket already includes the villa and the Shoko Shuseikan museum.",
      "Come in the morning before the wind shifts; Sakurajima is usually clearer and less veiled by ash.",
    ],
    bestTime: "March–May and October–November",
    visitDuration: "2 hours",
    ticket: "1,600 JPY (elementary to high school students 800 JPY), including the villa and the Shoko Shuseikan museum",
    openingHours: "09:00–17:00 (last entry 16:30); closed the first Sunday of March",
  },
  yakushima: {
    name: "Yakushima",
    summary: "A round mountain island off Kagoshima, rainy all year, covered in thousand-year-old cedars and green moss.",
    story:
      "Yakushima is a granite massif rising out of the sea, with Mount Miyanoura at 1,936 metres — the highest peak in Kyushu — only a few dozen kilometres from the shore. Clouds off the sea hit the mountains, so the island is so rainy that locals joke it rains 35 days a month. Thanks to the rain, the yakusugi cedar forest here lives for thousands of years, its roots creeping over moss-covered rock, and in 1993 the island became one of Japan's first two natural World Heritage sites. The most famous trail climbs to the Jomon Sugi cedar, about ten hours round trip; if you only have one day, the Shiratani Unsuikyo ravine with its “moss forest” gives you a similar feeling in a four-hour walk. On Yakushima, a raincoat matters more than sunscreen.",
    facts: [
      "Mount Miyanoura, at 1,936 metres, is the highest peak in Kyushu.",
      "Yakushima has been a natural World Heritage Site since 1993.",
      "Since 1 April 2026 entry to Shiratani Unsuikyo and Yakusugi Land costs 800 JPY each.",
      "Shiratani Unsuikyo reopened on 18 October 2026 after a typhoon; some sections, such as the Hiryu bridge, are still closed.",
    ],
    travelTips: [
      "Take the high-speed ferry or a flight from Kagoshima; stay at least two nights so you have a spare day for rain.",
      "For Jomon Sugi set off before dawn with a torch, a raincoat and a portable toilet bag.",
      "Shiratani: the trail to Taiko-iwa rock takes about 4 hours round trip; paths are slippery after rain, so wear hiking boots.",
    ],
    bestTime: "April–May and October–November",
    visitDuration: "2–3 days",
    ticket: "Shiratani Unsuikyo and Yakusugi Land 800 JPY each (high school age and up), since 1 April 2026",
    openingHours: "Open all day; Shiratani Unsuikyo management office 08:30–16:30",
  },
  "ibusuki-sand-bath": {
    name: "Ibusuki Sand Bath (Saraku)",
    summary: "Lie down in a yukata while staff shovel sand heated by seaside hot springs over you, leaving only your face uncovered.",
    story:
      "On Surigahama beach in Ibusuki, hot-spring water flows underground into the sea and heats the sand above it. People have made use of this for a long time: you put on a yukata, lie down on the sand, and staff with shovels cover you in hot sand up to the neck. The sand is heavy and warm, and you start sweating within minutes; most people lie there for about 10 minutes, then get up, shake off the sand and rinse in the indoor hot-spring bath. The Saraku sand bath hall has a roofed area on the beach, so you can bathe even in the rain, with a view of the sea as you lie there. It is a strange feeling — half buried, half hugged.",
    facts: [
      "The sand is heated by hot-spring water flowing underground to the shore.",
      "The admission price includes yukata rental and the indoor hot-spring bath.",
      "The sand-bath area has a roof, so it operates in the rain.",
      "On weekdays there is no admission between 12:00 and 13:00.",
    ],
    travelTips: [
      "From JR Ibusuki station take the bus about 5 minutes to the Sunamushi Kaikan-mae stop.",
      "About 10 minutes in the sand is enough; if you feel dizzy or too hot, tell the staff and get up at once.",
      "You can't book ahead; there are maintenance closing days in July and December, so check the calendar first.",
    ],
    bestTime: "October–April",
    visitDuration: "1.5 hours",
    ticket: "1,500 JPY (elementary age and under 800 JPY), including yukata and bath; higher during special periods",
    openingHours: "08:30–21:00 (last entry 20:00; no admission 12:00–13:00 on weekdays); a few maintenance days in July and December",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  kagoshima: {
    summary: "The southern tip of Kyushu, with a smoking volcano facing the city, hot sand baths and the forest island of Yakushima.",
    story:
      "Kagoshima is the land of the Satsuma domain, among the first to learn Western technology and a force in bringing down the shogunate in the 19th century. The city lives with Sakurajima just across the bay: the weather forecast here also tells you which way the wind will carry the ash. Head south and you reach Ibusuki with its hot sand baths and the cone of Mount Kaimon; take a boat out to sea and you reach Yakushima with its thousand-year-old cedar forest. For food there is Kagoshima black pork, satsuma-age fried fish cakes and sweet-potato shochu, which Kagoshima people drink instead of sake.",
    bestTime: "October–May",
    specialties: ["Kagoshima black pork (kurobuta)", "Satsuma-age fried fish cakes", "Shirokuma shaved ice"],
  },
};
