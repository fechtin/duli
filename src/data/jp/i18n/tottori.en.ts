import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "tottori-sand-dunes": {
    name: "Tottori Sand Dunes",
    summary: "A belt of coastal dunes about 16 km long on the Sea of Japan, where you climb the “Horse's Back” ridge to look straight out to sea.",
    story:
      "The sand here washed down from the Chugoku mountains along the Sendai River, out to sea, and was pushed back onshore by waves and the north-west winter wind over tens of thousands of years. The result is a belt of dunes about 16 km long east to west and roughly 2.4 km wide; what everyone calls “the Tottori Sand Dunes” is just one corner of it. From the car park you walk down into a sandy hollow and then climb the Umanose — the “Horse's Back” — about 47 m high. Climbing sand is far more tiring than climbing stairs, but at the top the Sea of Japan stretches right across in front of you. The wind draws small ripples on the surface, at their best early in the morning before any footprints. In the late afternoon, people on the ridge cast long black shadows that photograph beautifully.",
    facts: [
      "The dunes stretch about 16 km east to west and 2.4 km north to south, according to Tottori Prefecture.",
      "The top of the “Horse's Back” (Umanose) is over 47 m high.",
      "The dunes lie within San'in Kaigan National Park.",
      "Writing or drawing on the sand is banned under a prefectural ordinance, with fines of up to 50,000 JPY.",
    ],
    travelTips: [
      "Come early in the morning or before sunset: at midday the sand is hot, the light is harsh and the ripples have been trampled flat.",
      "Wear shoes you don't mind filling with sand, or rent boots at the stalls near the entrance; flip-flops are hard work on the slope.",
      "Stop at the Visitor Center (09:00–17:00, free) to check wind and sand conditions and pick up a map before heading down.",
    ],
    bestTime: "April–May and October–November",
    visitDuration: "2 hours",
    ticket: "",
    openingHours: "Open all day; Visitor Center 09:00–17:00",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  tottori: {
    summary: "Japan's least populous prefecture, known for its huge coastal sand dunes and its snow-crab season.",
    story:
      "Tottori has fewer people than any other prefecture in Japan, and you feel it as soon as you leave the city: rice fields, low hills, coastline with almost no one on it. What draws people is the dune field on the northern edge of Tottori city — an expanse of sand you would not expect to find in Japan. Winter is when Matsuba snow crab lands at Sakaiminato and Iwami ports, and the restaurants around the station start putting up crab price boards. To the west is Mount Daisen, the highest peak in the Chugoku region, and Sakaiminato, home town of manga artist Shigeru Mizuki. Tottori suits a slow trip carried on into Shimane, rather than a rushed single day.",
    bestTime: "April–May and October–November",
    specialties: ["Matsuba snow crab", "Tottori beef-bone ramen", "Tofu chikuwa (tofu fish-cake roll)"],
  },
};
