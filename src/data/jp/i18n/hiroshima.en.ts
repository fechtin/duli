import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "hiroshima-peace-memorial": {
    name: "Hiroshima Peace Memorial Park",
    summary: "Where the atomic bomb exploded on 6 August 1945: the Atomic Bomb Dome, the memorial to the dead, and the museum that records what happened.",
    story:
      "At 8:15 a.m. on 6 August 1945, the United States dropped an atomic bomb on Hiroshima, and it exploded in the air almost directly above this crowded neighbourhood. By the end of 1945 an estimated 140,000 people had died; many others lived the rest of their lives with injuries and radiation illness. The Prefectural Industrial Promotion Hall, about 160 m from the hypocentre, was one of the few buildings left standing, and its bare dome frame has been kept as it was as the Atomic Bomb Dome. The park was built on the ground of the neighbourhood that was lost, with a saddle-shaped cenotaph holding the register of the names of the dead. The museum shows specific objects — a child's tricycle, a school uniform, a watch stopped at 8:15 — alongside the testimony of survivors. Take your time, walk slowly, and let what you see speak for itself.",
    facts: [
      "The bomb exploded at 8:15 a.m. on 6 August 1945.",
      "The City of Hiroshima estimates that about 140,000 people had died by the end of 1945.",
      "The Atomic Bomb Dome was inscribed as a World Heritage Site in 1996.",
      "A memorial ceremony is held in the park every year on the morning of 6 August.",
    ],
    travelTips: [
      "Buy tickets online in advance: the 07:30–08:30 slot and the last hour of the day are for advance bookings only, capped at 300 people per slot.",
      "In the middle of the day you can still buy at the counter, but there is usually a queue; enter by the west entrance, which has a separate lane for online tickets.",
      "Walk the park first, then go into the museum; allow at least two hours for the museum, and keep your voice low.",
    ],
    bestTime: "Year-round",
    visitDuration: "Half a day",
    ticket: "Park free; Peace Memorial Museum 200 JPY (high school 100 JPY, junior high and younger free)",
    openingHours:
      "Open all day; museum 07:30–19:00 (March–July and September–November), 07:30–20:00 (August), 07:30–18:00 (December–February), closed 30–31 December",
  },
  "itsukushima-shrine": {
    name: "Itsukushima Shrine (Miyajima)",
    summary: "A Shinto shrine built over the water on Miyajima island, with a red torii gate standing in the sea at high tide.",
    story:
      "The whole island of Miyajima has long been regarded as a god, so Itsukushima Shrine was built on the tidal flats rather than on the land. Its present form dates from around 1168, when Taira no Kiyomori, then the most powerful man at court, had it rebuilt in the style of an aristocratic palace. At high tide the red corridors seem to float on the sea; at low tide you can walk across the sand right to the foot of the great torii, about 16 m tall. The gate is not sunk into the ground but stands by its own weight. Deer wander the streets in front of the shrine, and they will snatch the map out of your hand if you are not paying attention. To see both sides of it, stay a night on the island: the tide comes in towards evening and goes out in the early morning.",
    facts: [
      "The shrine has been a World Heritage Site since 1996.",
      "Its present form dates from around 1168, built on the orders of Taira no Kiyomori.",
      "The great torii stands by its own weight, with no foundations sunk into the seabed.",
      "Restoration of the great torii ran from June 2019 to December 2022.",
      "Since 1 October 2023, visitors to the island pay a 100 JPY Miyajima visitor tax, collected with the ferry fare.",
    ],
    travelTips: [
      "Check the tide table on the shrine's website before you go: high tide to see the shrine floating, low tide to walk out to the torii.",
      "The JR or Matsudai ferry from Miyajimaguchi takes about 10 minutes; the 100 JPY tax is added to the ticket or deducted when you tap an IC card.",
      "Keep food and paper maps in your bag: the island's deer are very quick to snatch things.",
    ],
    bestTime: "April and November",
    visitDuration: "2–3 hours",
    ticket: "Shrine 300 JPY (high school 200 JPY, elementary and junior high 100 JPY); combined ticket with the Treasure Hall 500 JPY; island visitor tax 100 JPY",
    openingHours:
      "06:30–18:00 (1 Mar–14 Oct), 06:30–17:30 (15 Oct–30 Nov and 4 Jan–end of Feb), 06:30–17:00 (December)",
  },
  onomichi: {
    name: "Onomichi",
    summary: "A port town backed against a hill, its stepped lanes winding between old temples, wooden houses and cats, looking down on the Seto Inland Sea strait.",
    story:
      "Onomichi is a small port town squeezed between Mount Senkoji and a narrow strait, where wealthy merchants of the past built temples all over the hillside. So among the steep stone steps there are more than twenty temples, old wooden houses, small cafes and cats sunning themselves that can't be bothered to move out of your way. The easiest way to do it is to ride the ropeway to the top, take in the view over the strait and the Onomichi bridge, then walk down along the Path of Literature with its verses carved in stone. Senko-ji temple clings to a cliff halfway down, next to the well-known “cat alley”. This is also the starting point of the Shimanami Kaido, the cycling route that crosses the islands to Shikoku. In the afternoon, sitting on the steps watching ferries cross the strait below is one of the most pleasant ways of doing nothing I know.",
    facts: [
      "The Mount Senkoji ropeway takes about 3 minutes to the top and runs every 15 minutes.",
      "Onomichi is the Honshu end of the Shimanami Kaido, the route that links to Imabari on Shikoku.",
      "The Path of Literature (Bungaku no Komichi) has stones carved with writing by authors connected to Onomichi.",
      "The town is recognised as a Japan Heritage site.",
    ],
    travelTips: [
      "Ride the ropeway up (500 JPY one way) and walk down — much easier than climbing the other way.",
      "Wear shoes with good grip: the stone steps are steep and slippery when it rains.",
      "If you want to cycle the Shimanami Kaido, rent a bike at the terminal near the station and set off in the morning.",
    ],
    bestTime: "March–May and October–November",
    visitDuration: "Half a day",
    ticket: "Town free; ropeway 500 JPY one way, 700 JPY return (children 250/350 JPY)",
    openingHours: "Open all day; ropeway about 09:00–17:15, every 15 minutes",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  hiroshima: {
    summary: "A city carrying the memory of the atomic bomb, together with the sacred island of Miyajima and the port towns of the Seto Inland Sea.",
    story:
      "Most people come to Hiroshima because of one day in 1945, and the Peace Memorial Park is the place to go first. But the city today is a lively place, with trams running all over town and okonomiyaki counters grilling layers of cabbage and noodles right in front of you. Less than an hour from the centre is Miyajima island, with Itsukushima Shrine standing over the water. Heading east, Onomichi is the hillside town of temples and cats where the Shimanami Kaido cycling route begins. Winter is oyster season in Hiroshima Bay, grilled on the spot on the island or eaten raw at small places near the port.",
    bestTime: "March–May and October–November",
    specialties: ["Hiroshima-style okonomiyaki", "Grilled Hiroshima Bay oysters", "Maple-leaf cakes (momiji manju)"],
  },
};
