import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "kumamoto-castle": {
    name: "Kumamoto Castle",
    summary: "Kato Kiyomasa's castle of sweeping curved stone walls, still under repair after the earthquakes of 2016 and 2026.",
    story:
      "Kato Kiyomasa built Kumamoto Castle in the early 17th century, and it is famous for stone walls that curve upward like a bow, gentle at the base and sheer at the top so that no one could climb them. In 1877 the castle was besieged in the Satsuma Rebellion; the keep burned before the fighting and was rebuilt in concrete in 1960. The April 2016 earthquake brought down long stretches of wall and damaged almost every structure; the keep reopened in 2021, while the walls and turrets are still being repaired stone by stone. On 28 July 2026 a magnitude 7.1 earthquake brought walls down again in about 40 places; the castle closed for over two weeks and reopened on 13 August. From the elevated visitor walkway you can see numbered stones lined up waiting to go back where they came from — a sight as worth seeing as the keep itself.",
    facts: [
      "Kato Kiyomasa completed the castle in the early 17th century.",
      "The keep burned in 1877 and was rebuilt in concrete in 1960.",
      "Repairs to the keep after the 2016 earthquake were completed in 2021.",
      "The earthquake of 28 July 2026 brought stone walls down in about 40 places; the castle reopened on 13 August 2026.",
      "The Uto Turret is one of the few original structures left, and its stone walls are still being repaired.",
    ],
    travelTips: [
      "Take the tram to Kumamotojo/Shiyakusho-mae and walk up; buy tickets online beforehand to skip the queue.",
      "Buy the combined ticket with Wakuwakuza (850 JPY) for films and models about the castle's history.",
      "Some areas are still fenced off; follow the special viewing route and check the notices for closed sections.",
    ],
    bestTime: "March–April and October–November",
    visitDuration: "2 hours",
    ticket: "800 JPY (elementary and junior high students 300 JPY); combined ticket with Wakuwakuza 850 JPY",
    openingHours: "09:00–17:00 (September–June), 09:00–19:00 (July–August); last entry 1 hour before closing; closed 29 December",
  },
  "mount-aso": {
    name: "Mount Aso",
    summary: "An active volcano inside one of the world's largest calderas, with green grassland and villages on the caldera floor.",
    story:
      "Aso is not one mountain but a whole basin: a caldera about 25 km long and 18 km wide, holding fields, a railway and towns with tens of thousands of people. In its middle rise the central peaks, and Nakadake among them is still steaming. When the mountain is quiet you can drive up to the crater rim and look down on a turquoise lake bubbling away; but as soon as the sulphur gas rises or the alert level goes up, the area closes. In 2026 the alert level went up to 3 in August, then came down to 2 from 1 September with an exclusion zone of about 1 km around the crater, and in early December Aso City was still keeping the road to the crater closed. Even without the crater, the Kusasenri grassland with its grazing horses and the Daikanbo lookout on the caldera rim show you the full scale of Aso.",
    facts: [
      "The Aso caldera is about 25 km from north to south and about 18 km wide.",
      "Nakadake is the active crater; whether you can visit depends on the alert level and volcanic gas.",
      "In August 2026 the alert level rose to 3; from 1 September 2026 it came down to 2 (no entry within about 1 km of the crater).",
      "Viewing the crater is free; only the Aso Park Road charges a vehicle toll.",
    ],
    travelTips: [
      "Before you go, check the Aso volcanic gas information page for the day; the crater can close at any time.",
      "People with asthma or heart or lung conditions should not go near the crater even when it is open.",
      "Renting a car from Kumamoto is the easiest way to cover Kusasenri, Daikanbo and Aso Shrine in one day.",
    ],
    bestTime: "April–June and October–November",
    visitDuration: "Half a day",
    ticket: "Crater viewing free; Aso Park Road 1,000 JPY per car, 400 JPY per motorcycle",
    openingHours:
      "09:00–17:00 (1 December–19 March), 08:30–17:30 (November), 08:30–18:00 (20 March–31 October) for the road to the crater; closed as of early December 2026",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  kumamoto: {
    summary: "The prefecture of Kumamoto Castle and Mount Aso, where crystal-clear groundwater flows out of volcanic ground.",
    story:
      "Kumamoto sits in the middle of Kyushu, and two things shape it: Mount Aso and earthquakes. Rain soaks through Aso's volcanic soil into the groundwater the whole of Kumamoto city drinks, so the tap water here comes entirely from underground. Kumamoto Castle is still being repaired after the 2016 earthquake, and the July 2026 earthquake brought down more of its stone walls — visiting now also means watching a restoration site at work. From the city, an hour's drive puts you inside the Aso caldera, among grasslands grazed by horses and red cattle.",
    bestTime: "March–May and October–November",
    specialties: ["Raw horse meat (basashi)", "Kumamoto ramen", "Mustard-stuffed lotus root (karashi renkon)"],
  },
};
