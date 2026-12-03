import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  yamadera: {
    name: "Yamadera (Risshaku-ji)",
    summary: "A temple clinging to volcanic cliffs, reached by about a thousand stone steps through cedar forest to the Godaido lookout.",
    story:
      "Risshaku-ji was founded by the monk Ennin in 860, but everyone just calls it Yamadera — “mountain temple”. From the Sanmon gate you climb about a thousand stone steps under the cedars, past rocks carved with the names of the dead and little Buddha statues in red knitted caps, to the Okunoin hall at the top. Just below it is the Godaido, a wooden hall jutting out over the cliff edge, looking down on the valley, the river and the tiny station far below. In 1689 Basho climbed up here and wrote his famous haiku about the cicadas' cry seeping into the rocks amid the stillness. Come early on a weekday morning, when there is only your own breathing and the birds, and you will understand why.",
    facts: [
      "The temple was founded by the monk Ennin (Jikaku Daishi) in 860.",
      "There are about a thousand stone steps from the Sanmon gate to the Okunoin.",
      "Basho wrote his cicada haiku at Yamadera in 1689.",
      "The Konponchudo hall keeps an “undying” flame lit from Enryaku-ji.",
    ],
    travelTips: [
      "From JR Yamadera station (Senzan line, about an hour from Sendai) it is a 5-minute walk to the foot of the mountain.",
      "Admission is cash only; bring water and proper shoes, as the steps are slippery in rain.",
      "In December–March entry is 08:30–15:00 and may close earlier in heavy snow — go early in the day.",
    ],
    bestTime: "May–June and late October–early November",
    visitDuration: "2 hours",
    ticket: "500 JPY (children from age 4: 200 JPY); cash only",
    openingHours: "08:00–16:00 (April–September), 08:00–15:30 (October–November), 08:30–15:00 (December–March, gates close 16:00)",
  },
  "ginzan-onsen": {
    name: "Ginzan Onsen",
    summary: "A hot-spring street on both banks of a narrow stream, with three- and four-storey wooden Taisho-era inns and gas lamps glowing in the snow.",
    story:
      "Ginzan means “silver mountain”: the place grew up around an old silver mine and became a hot-spring village when the mine ran dry. What you see today is mostly from the Taisho and early Showa eras — three- and four-storey wooden ryokan with carved balconies and glass doors, packed tight along both sides of the Ginzan stream and linked by little bridges. When darkness falls the gas lamps along the stream come on, and in winter, with deep snow on the roofs, the scene looks exactly like the photos you have seen. It is precisely because of those photos that this small street got overwhelmed, so since winter 2024 day-trippers have had to park outside and take a reserved shuttle bus. If you can, stay the night: once the day visitors have gone, the street is truly yours.",
    facts: [
      "The village grew around the Nobezawa silver mine, one of the large silver mines of the early Edo period.",
      "Most of the current ryokan have the wooden architecture of the Taisho to early Showa eras.",
      "In winter 2026–2027 (19 December 2026–7 March 2027) private cars may not enter; day-trippers take the bus from Taisho Romankan.",
      "Shuttle tickets carry a priority return time, 90 minutes after your outbound departure.",
    ],
    travelTips: [
      "In winter, book the shuttle on the official site by 17:00 the day before; same-day tickets cost 300 JPY more and are sold only if seats remain.",
      "Departures 11:00–14:00 are cheapest, but to see the lamps lit go after 14:00 — winter afternoons get dark from about 16:30.",
      "To stay overnight, book a ryokan months ahead; guests with a booking follow their ryokan's travel instructions.",
    ],
    bestTime: "December–February (snow) and October",
    visitDuration: "2 hours",
    ticket: "Street free; in winter (19 Dec 2026–7 Mar 2027) a round-trip shuttle is required: 700–1,200 JPY booked ahead depending on time, 300 JPY more on the day",
    openingHours: "Open all day; in winter shuttles leave Taisho Romankan 09:00–18:00, last return 19:30",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  yamagata: {
    summary: "A mountain prefecture of cherries and Yonezawa beef, with the cliff temple of Yamadera and the hot-spring street of Ginzan.",
    story:
      "Yamagata is a chain of basins between mountains, with hot summers and deep winter snow, which is why its fruit is famously sweet — nearly three-quarters of Japan's cherries come from here. Closest to Sendai is Yamadera, the cliff temple Basho climbed. Further north is Ginzan Onsen with its wooden inns along the stream, while on Mount Zao the winter wind and snow freeze onto the fir trees to make “snow monsters”. In the west, the three mountains of Dewa Sanzan have been a training ground for yamabushi ascetics for over a thousand years. In autumn the whole prefecture gathers on the riverbanks to cook imoni taro hotpot — an open-air eating festival.",
    bestTime: "June–July, October and January–February",
    specialties: ["Imoni taro hotpot", "Yonezawa beef", "Yamagata soba (ita-soba)"],
  },
};
