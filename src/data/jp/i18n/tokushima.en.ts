import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "naruto-whirlpools": {
    name: "Naruto Whirlpools (Uzu-no-michi)",
    summary: "A strait where the tide pours through and spins into whirlpools, seen straight down through glass floors under the Onaruto Bridge.",
    story:
      "The Naruto Strait lies between Tokushima and Awaji Island, where the Seto Inland Sea and the Pacific sit at different levels every time the tide turns. Water forces its way through the narrow gap so fast that it curls into spinning eddies, and at spring tide some are well over ten metres across. Uzu-no-michi is a 450 m walkway slung beneath the deck of the Onaruto Bridge, 45 m above the sea, with a few glass panels for looking straight down at the current. The most important thing: the whirlpools are not always there. They are strongest around the turn of the tide, and that time shifts every day with the tide table. Get the timing right and you stand on the glass with the wind howling, watching the sea turn in circles; get it wrong and you see a fast-flowing strait.",
    facts: [
      "Uzu-no-michi is 450 m long to the observation room and 45 m above the sea.",
      "The walkway runs inside the girders of the Onaruto Bridge, which links Tokushima with Awaji Island.",
      "The whirlpools are strongest on spring-tide days (oshio), around the moment the current changes direction.",
      "The Uzu-no-michi website posts each day's high and low tides and a half-hourly “chance of whirlpools” rating.",
    ],
    travelTips: [
      "Check the tide table (潮見表) on the Uzu-no-michi website before you go and time your visit to it; don't trust any fixed hour.",
      "Closed on the second Monday of March, June, September and December; in December 2026 it is also closed 14–16 December.",
      "To see the whirlpools at water level, add a whirlpool cruise from nearby Kameura port, also timed to the tide.",
    ],
    bestTime: "March–April and September–October",
    visitDuration: "1.5 hours",
    ticket: "510 JPY (junior/senior high 410 JPY, elementary 260 JPY)",
    openingHours:
      "09:00–18:00 (March–September), 09:00–17:00 (October–February), 08:00–19:00 during Golden Week and the summer holidays; last entry 30 minutes before closing; whirlpools only show well around the turn of the tide",
  },
  "iya-kazurabashi": {
    name: "Iya Kazurabashi Vine Bridge",
    summary: "A bridge woven from vines across the Iya Valley, rebuilt once every three years.",
    story:
      "The Iya Valley lies deep in the mountains of western Tokushima, reached by roads that hairpin along cliffs above a jade-green river. People here have long built bridges from sarunashi vines — supposedly so they could be cut at once if pursuers came, for the valley is tied to the legend of defeated Heike warriors hiding in the hills. Today's bridge is 45 m long, 2 m wide and 14 m above the water; there is steel cable inside, but the deck is still widely spaced wooden slats. Only once you step on do you see how wide the gaps are, and the bridge sways with every footstep. Crossing those 45 metres takes a few minutes, and everyone remembers it for much longer.",
    facts: [
      "The bridge is 45 m long, 2 m wide and 14 m above the water.",
      "It is taken down and rebuilt once every three years.",
      "It is lit up every evening from 19:00 to 21:30, but you cannot cross during that time.",
      "It is made of sarunashi vines woven around a steel-cable core.",
    ],
    travelTips: [
      "Wear shoes with grip, not sandals: the gaps between the slats are wide enough for a small child's foot.",
      "Park at the Kazurabashi Yume-butai car park (500 JPY) and walk about 5 minutes; buses from JR Oboke station are infrequent, so check times first.",
      "Arrive at opening to beat the tour coaches; under a heavy-rain warning the bridge may close temporarily.",
    ],
    bestTime: "May and November",
    visitDuration: "1 hour",
    ticket: "550 JPY (elementary 350 JPY, preschoolers free)",
    openingHours: "08:00–17:00 (September–March), 08:00–18:00 (April–June), 07:30–18:30 (July–August); open all year",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  tokushima: {
    summary: "Eastern Shikoku's prefecture of the Naruto whirlpools, the mountain valley of Iya and the Awa Odori dance.",
    story:
      "Tokushima is the gateway to Shikoku if you come from Kobe across Awaji Island: just over the Onaruto Bridge is the strait with the whirlpools. It is also where the 88-temple pilgrimage around Shikoku begins, so you often pass people in white robes and sedge hats walking by the road. Every mid-August the whole city of Tokushima takes to the streets to dance the Awa Odori for several nights running. Head west and you reach the mountains of Iya, with the Oboke gorge, the vine bridge and villages clinging to slopes that buses take forever to reach. The two ends of the prefecture feel like two countries, and each deserves at least a night.",
    bestTime: "April–May, August and October–November",
    specialties: ["Tokushima ramen", "Handa somen noodles", "Grilled Awa-odori chicken"],
  },
};
