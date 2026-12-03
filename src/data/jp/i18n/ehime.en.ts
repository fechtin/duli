import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "dogo-onsen": {
    name: "Dogo Onsen Honkan",
    summary: "A wooden public bathhouse built in 1894 in Matsuyama, fully reopened in 2024 after five and a half years of restoration.",
    story:
      "Dogo is counted among the oldest hot springs in Japan, and the three-storey wooden Honkan, completed in 1894, is the heart of the town. From 2019 the building was seismically restored while staying partly open, and only on 11 July 2024 did it reopen in full. You choose one of several bathing “courses”: the cheapest takes you straight down to the Kami-no-yu bath on the ground floor; pricier ones add the smaller Tama-no-yu bath and an upstairs rest room where you sit in a yukata with tea and a sweet. Natsume Soseki taught in Matsuyama and had his hero Botchan soak here, so the name Botchan is everywhere in town. In the evening, when the lights come on behind the wooden windows and bathers in yukata clack along the street in wooden sandals, the building is at its best.",
    facts: [
      "The Kami-no-yu building of Dogo Onsen Honkan was completed in 1894 and has been an Important Cultural Property since 1994.",
      "After restoration work that began in 2019, the Honkan fully reopened on 11 July 2024.",
      "The Honkan has two baths, Kami-no-yu and Tama-no-yu, combined with rest rooms into four main bathing courses.",
      "Yushinden, a private bath built for the imperial family, can now only be seen on a guided tour (500 JPY).",
    ],
    travelTips: [
      "The regular courses take no reservations, you queue for tickets; go early (opens 06:00) or after 20:00 to avoid long lines.",
      "The two private rooms on the third floor must be booked ahead on the reservation site, with only 5 slots a day per room.",
      "The ground-floor course is just the bath with no rest area: bring your own towel.",
    ],
    bestTime: "October–March",
    visitDuration: "1.5 hours",
    ticket:
      "Kami-no-yu ground floor 700 JPY; Kami-no-yu + 2nd-floor rest room 1,300 JPY; Tama-no-yu + 2nd floor 2,000 JPY; Tama-no-yu + 3rd-floor private room 2,500 JPY (ages 2–11 half price)",
    openingHours:
      "06:00–23:00 (last entry 22:30) for the ground-floor course; courses with rest rooms 06:00–22:00, last entry 20:30–21:00; closed one day in December",
  },
  "matsuyama-castle": {
    name: "Matsuyama Castle",
    summary: "A castle on Mount Katsuyama in the middle of the city, one of the twelve keeps surviving from the Edo period.",
    story:
      "Kato Yoshiaki began building Matsuyama Castle in 1602 on top of 132-metre Mount Katsuyama, right in the middle of today's city. The keep you see today was rebuilt late in the Edo period and is one of the twelve original keeps left in Japan — not a concrete reconstruction like so many others. You can walk up in twenty minutes, take the ropeway, or ride the single-seat chairlift floating over the treetops, which I find far more fun. At the top, layers of gates and stone walls form a maze meant to slow attackers down. Climb the steep wooden stairs to the top floor of the keep and you look out over all of Matsuyama and the Seto Inland Sea in the distance.",
    facts: [
      "Construction began in 1602 under the lord Kato Yoshiaki.",
      "Mount Katsuyama, where the castle stands, is 132 m high.",
      "Matsuyama's keep is one of the twelve original castle keeps surviving in Japan.",
      "A ropeway (about 3 minutes) and a chairlift (about 6 minutes) run side by side up the hill.",
    ],
    travelTips: [
      "The chairlift stops when it rains; on wet days take the ropeway or walk.",
      "Keep tickets are sold until 30 minutes before closing; in December–January the keep closes early, at 16:30.",
      "Stop at the Ninomaru garden below the castle on the way down, then take the tram to Dogo.",
    ],
    bestTime: "March–April and November",
    visitDuration: "2 hours",
    ticket: "Keep 520 JPY (elementary 160 JPY); ropeway or chairlift 520 JPY return, 270 JPY one way",
    openingHours:
      "Keep 09:00–17:00 (to 17:30 in August, to 16:30 in December–January), closed the third Wednesday of December; ropeway 08:30–17:30",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  ehime: {
    summary: "North-western Shikoku's prefecture of mandarins, Dogo hot spring and the Shimanami cycling route across the sea.",
    story:
      "Say Ehime and Japanese people think of mandarins: every hillside facing the sea has an orchard, and some places sell mandarin juice as casually as water. The capital, Matsuyama, is unusually easy-going: a tram runs from the hilltop castle to Dogo hot spring in under twenty minutes. To the north, the Shimanami Kaido links Imabari with Onomichi in Hiroshima across a chain of islands and bridges, with its own lane for bicycles. To the south are Uwajima and bayside towns that see far fewer visitors. In Ehime you soak in hot water in the evening and cycle across the sea in the morning.",
    bestTime: "March–May and October–November",
    specialties: ["Sea bream rice (taimeshi)", "Fried fish cake (jakoten)", "Ichiroku roll cake (Ichiroku-taruto)"],
  },
};
