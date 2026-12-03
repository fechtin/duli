import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "sado-kinzan": {
    name: "Sado Gold Mine",
    summary: "A gold and silver mine worked for nearly four centuries on Sado Island, now a World Heritage Site with Edo-era tunnels you can walk through.",
    story:
      "From the early 17th century Sado's gold and silver flowed into the Tokugawa shogunate's coffers, and the mining town of Aikawa was at times bigger than many cities on the mainland. The mine only closed in 1989, so in a single visit you walk through two eras: the hand-dug Edo-period Sodayu tunnel, where moving figures re-enact miners pumping water and chiselling rock, and the Meiji-era Doyu tunnel with its rails and machinery still in place. Step out of the tunnel, look up, and there is Doyu no Warito — a mountain top that the miners dug clean in two, as if someone had split it with an axe. In 2024 the mines became a World Heritage Site, together with an exhibit on the working conditions of the miners, including Korean workers in wartime. It is cold underground all year; I went in midsummer and still wished I had brought a jacket.",
    facts: [
      "“Sado Island Gold Mines” were inscribed as a World Heritage Site in July 2024.",
      "The Aikawa mine was worked from the early 17th century until it closed in 1989.",
      "Doyu no Warito is a mountain top split in two by hand to follow a gold vein.",
      "The main visitor course takes in two tunnels: Sodayu (Edo period) and Doyu (Meiji period).",
    ],
    travelTips: [
      "From Niigata take the jetfoil or the ferry to Ryotsu port, then the bus or a hire car for about an hour across to Aikawa on the west coast.",
      "Bring a jacket: it is cold in the tunnels all year, even in August.",
      "In winter 2026–2027 the mine closes on Wednesdays (and on 3 December) for maintenance — check the calendar before booking the boat.",
    ],
    bestTime: "May–October",
    visitDuration: "1.5–2 hours",
    ticket: "1,500 JPY (elementary pupils 750 JPY); from 1 January 2027, 2,000 JPY (pupils 1,000 JPY); guided tour 5,000 JPY, booking required",
    openingHours:
      "08:00–17:30 (April–October, last entry 16:00), 08:30–17:00 (November–March, last entry 15:30); closed Wednesdays December 2026–February 2027",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  niigata: {
    summary: "A prefecture of rice and sake on the Sea of Japan, deep in snow in winter, with the gold island of Sado offshore.",
    story:
      "Niigata is the largest rice plain on the Sea of Japan coast: the Koshihikari rice of Uonuma is reckoned by the Japanese to be the best in the country, and the prefecture has more sake breweries than anywhere else. In winter, wind from Siberia dumps heavy snow on the mountains, feeding the ski areas and the brewers' water. From Niigata city a fast boat takes you to Sado Island — once home to the shogunate's gold mine, fishing villages with tub boats, and open-air Noh theatre. The shinkansen from Tokyo reaches Niigata in under two hours, and yet the prefecture still sees regrettably few foreign visitors.",
    bestTime: "May–October",
    specialties: ["Hegi soba noodles", "Sasa-dango in bamboo leaves", "Wappa-meshi rice in a wooden box"],
  },
};
