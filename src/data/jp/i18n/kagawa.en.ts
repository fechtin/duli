import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "ritsurin-garden": {
    name: "Ritsurin Garden",
    summary: "The strolling garden of the Takamatsu lords, backed by Mount Shiun, with ponds, artificial hills and pines trained for centuries.",
    story:
      "Successive lords of Takamatsu spent more than a century completing Ritsurin, and on 16 March 1875 it opened to the public as a prefectural park. It is a Japanese strolling garden: you follow paths around the ponds, and every bend opens a new view, planned in advance. The pines are pruned branch by branch; some, like the Neagari five-needle pine planted in 1833, have roots raised clear of the ground. Climb Hiraiho hill to look down on Nanko pond and the arched Engetsu-kyo bridge — the photo almost everyone takes. Then sit in the Kikugetsu-tei teahouse with a bowl of matcha looking out over the water; I think that is the right way to see the garden.",
    facts: [
      "Ritsurin is designated a Special Place of Scenic Beauty by the national government.",
      "The garden opened to the public as a prefectural park on 16 March 1875.",
      "The Kikugetsu-tei teahouse is said to date from the late 17th century.",
      "The Neagari five-needle pine was planted in 1833.",
      "Entry is free on 1 January, 16 March (opening anniversary) and 3 December (Kagawa Prefecture Day).",
    ],
    travelTips: [
      "Arrive at opening (05:30 in summer, 07:00 in winter) to have the garden almost to yourself.",
      "Rowed wooden boats tour Nanko pond, with limited places; check times and prices on the garden's website before you go.",
      "From JR Ritsurin-koen-kitaguchi station it is about 3 minutes' walk to the North Gate; the East Gate is about 10 minutes from Kotoden Ritsurin-koen station.",
    ],
    bestTime: "April, June and November",
    visitDuration: "1.5–2 hours",
    ticket: "500 JPY (children 170 JPY)",
    openingHours:
      "Open all year, hours change monthly: from 05:30–19:00 (June–August) to 07:00–17:00 (December–January); closes temporarily under storm warnings",
  },
  naoshima: {
    name: "Naoshima Art Island",
    summary: "A small island in the Seto Inland Sea where Tadao Ando's museums and Yayoi Kusama's pumpkins sit among fishing villages.",
    story:
      "Naoshima was an island of a copper smelter and a few fishing villages until the Benesse group began bringing contemporary art here in the late 1980s. Today you step off the ferry at Miyanoura port, meet Yayoi Kusama's red polka-dot pumpkin straight away, then cycle or take the bus over the hills to the Benesse area. The place you must not miss is the Chichu Art Museum, which Tadao Ando built almost entirely inside a hill so as not to break the sea view. There are only three artists inside: five of Monet's Water Lilies under natural light, James Turrell's light rooms and Walter De Maria's 2.2-metre stone sphere. Don't rush it: stay a night and you get the late afternoon on the shore, after the day-trippers have gone.",
    facts: [
      "The Chichu Art Museum opened in 2004; designed by Tadao Ando, it lies mostly underground.",
      "Chichu shows five late Water Lilies paintings by Claude Monet, lit only by daylight.",
      "The ferry from Uno (Okayama) to Miyanoura takes about 20 minutes and costs 370 JPY.",
      "From Takamatsu there is a regular ferry (about 50 minutes, 680 JPY) and a high-speed boat (about 30 minutes, 1,590 JPY).",
    ],
    travelTips: [
      "Chichu tickets are sold by time slot and must be booked ahead on the Benesse Art Site website; if they sell out online, there are no counter sales.",
      "Most of the island's museums close on Mondays (Tuesday when Monday is a holiday); Chichu is closed for maintenance from 12 January to 19 March 2027.",
      "The ferries take no reservations, first come first served: get to the port early, especially for the last boats back.",
    ],
    bestTime: "April–May and October–November",
    visitDuration: "A full day",
    ticket:
      "The island is free; Chichu Art Museum 2,500 JPY weekdays, 2,700 JPY weekends and holidays (online; 300 JPY more at the counter), under-15s free but must still book",
    openingHours: "Chichu Art Museum 10:00–17:00 (last entry 16:00), closed Mondays; maintenance closure 12 January–19 March 2027",
  },
  kotohiragu: {
    name: "Kotohira-gu (Konpira-san)",
    summary: "The seafarers' shrine on the slopes of Mount Zozu, reached by 785 stone steps to the main hall.",
    story:
      "The Japanese call it Konpira-san, and since the Edo period it has been the shrine that sailors and fishermen across the country hoped to visit once in their lives. The climb starts in the middle of town, lined with udon shops, sweet shops and stalls renting walking sticks, and grows steeper as it goes. The main hall is 785 steps up, about half an hour's climb; if you still have the legs, carry on to the Okusha at step 1,368. On the way don't miss the Asahi-sha hall, which took about 40 years to finish in 1845 and is carved right up to the eaves. In the old days people who could not make the trip sent a dog with their offering, passed from traveller to traveller up the mountain — the custom known as “Konpira dogs”. At the main hall, turn around and the whole Sanuki plain spreads out to the sea.",
    facts: [
      "There are 785 stone steps from the foot of the approach to the main hall, and 1,368 to the Okusha.",
      "The deities enshrined are Omononushi and Emperor Sutoku.",
      "The Asahi-sha hall was completed in 1845 after about 40 years of work.",
      "The shrine's Shoin holds sliding-door paintings by Maruyama Okyo.",
    ],
    travelTips: [
      "The climb to the main hall takes about 30 minutes one way; bring water and comfortable shoes — the stretch just before the Omon gate is the steepest.",
      "The path to the Okusha may close without notice in typhoons, heavy rain or after fallen trees.",
      "The Shoin is closed on Tuesdays; the Treasure House closes on Tuesdays from 1 October to 30 November. From 30 December 2026 to 17 January 2027 private cars are barred from the shrine area.",
    ],
    bestTime: "April and November",
    visitDuration: "2–3 hours",
    ticket: "The shrine is free; the Treasure House, Shoin and Takahashi Yuichi Museum charge separately",
    openingHours: "Omon gate 06:00–18:00; main hall doors 07:00–17:00; Okusha 09:00–16:30",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  kagawa: {
    summary: "Japan's smallest prefecture, home of Sanuki udon and the gateway to the art islands of the Seto Inland Sea.",
    story:
      "Kagawa is so small that a train crosses it in little more than an hour, but Japanese people think of it first for one dish: Sanuki udon. Self-service udon shops open early in the morning, the bowls are cheap and the noodles chewy, and many people drive round to “hunt” several shops in a single morning. The capital, Takamatsu, has Ritsurin Garden and the ferry piers for the islands of the Seto Inland Sea: Naoshima with its museums, Shodoshima with its olive groves. Inland is Kotohira, where you climb stone steps to the seafarers' shrine. Three days in Kagawa are enough for the garden, the islands and the shrine — with a few bowls of udon a day.",
    bestTime: "April–May and October–November",
    specialties: ["Sanuki udon", "Roast chicken on the bone (honetsuki-dori)", "White-miso soup with bean-paste mochi (an-mochi zoni)"],
  },
};
