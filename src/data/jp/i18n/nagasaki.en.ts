import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "glover-garden": {
    name: "Glover Garden",
    summary: "The Western-style wooden houses of foreign merchants from the treaty-port era, on a hillside looking down on Nagasaki harbour.",
    story:
      "When Nagasaki opened to Western merchants in 1859, they built their houses on the Minami-yamate hill, looking straight down on the harbour. The house of the Scottish merchant Thomas Glover, built in 1863, is the oldest surviving Western-style wooden building in Japan, with a wide veranda, a Japanese tiled roof and European window frames. Glover traded in ships, guns and coal and had a hand in the Takashima coal mine and Nagasaki's shipyard, which is why his house is part of the World Heritage site of the Meiji Industrial Revolution. The garden also gathers several other Western houses moved here from around the city. Taking the escalators to the top and strolling down the slope is the easiest on your legs, and late afternoon is when the harbour looks best.",
    facts: [
      "The Former Glover House, built in 1863, is the oldest surviving Western-style wooden building in Japan.",
      "The Former Glover House is part of the World Heritage Site “Sites of Japan's Meiji Industrial Revolution” (2015).",
      "A new admission price list (adults 1,300 JPY) took effect on 1 April 2026.",
      "From 1 November to 31 December the garden stays open until 20:00 for the harbour at night.",
    ],
    travelTips: [
      "Take the tram to Oura Tenshudo stop and walk up the slope past Oura Church.",
      "Ride the escalators up to the upper Gate 2 and work your way down; last entry is 20 minutes before closing.",
      "In November–December stay until dusk to see the lights of the harbour and the shipyard across the bay.",
    ],
    bestTime: "March–May and October–December",
    visitDuration: "1.5 hours",
    ticket: "1,300 JPY (elementary to high school students 650 JPY), prices since 1 April 2026",
    openingHours: "08:00–18:00; 1 November–31 December open until 20:00; last entry 20 minutes before closing",
  },
  "nagasaki-peace-park": {
    name: "Nagasaki Peace Park",
    summary: "The park commemorating the atomic bombing of 9 August 1945, beside the hypocentre and the Atomic Bomb Museum.",
    story:
      "At 11:02 on 9 August 1945, the United States dropped a plutonium atomic bomb on the Urakami valley in northern Nagasaki. According to the city, by the end of 1945 about 74,000 people had died and about 75,000 had been injured; among the victims were Koreans brought to work in the factories and Allied prisoners of war. On the hill north of the hypocentre is the Peace Park with its 9.7-metre Peace Statue: the right hand points to the sky, towards the threat of the bomb, and the left hand stretches out level, praying for peace. Walk south and you reach the black pillar marking the hypocentre, then the Atomic Bomb Museum with its clock stopped at 11:02, bottles melted together and the testimony of survivors. Give the museum time: the park gives you the image, the museum gives you the people.",
    facts: [
      "The bomb exploded at 11:02 on 9 August 1945 over the Urakami valley.",
      "The city estimates about 74,000 dead and 75,000 injured by the end of 1945.",
      "The 9.7-metre Peace Statue is by the sculptor Kitamura Seibo and was completed in 1955.",
      "A peace memorial ceremony is held in the park every year on the morning of 9 August.",
      "The Atomic Bomb Museum's exhibition rooms are free on 9 August.",
    ],
    travelTips: [
      "Take the tram to Heiwa-koen or Matsuyama-machi; the park and the museum are a 10-minute walk apart.",
      "The museum is only 200 JPY; some galleries are under renovation until about March 2027, so check the notices first.",
      "This is a place of mourning: speak quietly, don't climb on the monuments, and ask before photographing people at prayer.",
    ],
    bestTime: "All year",
    visitDuration: "2–3 hours",
    ticket: "Park free; Atomic Bomb Museum 200 JPY (students 100 JPY)",
    openingHours:
      "Park open all day; museum 08:30–17:30 (September–April), 08:30–18:30 (May–August), 08:30–20:00 (7–9 August); last entry 30 minutes before closing; closed 29–31 December",
  },
  gunkanjima: {
    name: "Gunkanjima (Hashima Island)",
    summary: "An abandoned coal-mining island off Nagasaki, packed with concrete apartment blocks, reachable only on licensed tours.",
    story:
      "Hashima was once a small reef; Mitsubishi bought it in 1890 and gradually reclaimed land around it to mine coal beneath the seabed. By the late 1950s about 5,300 people lived on an island only about 480 metres long, in tightly packed concrete apartment blocks — from a distance it looked like a battleship, hence the name Gunkanjima. In the 1940s, labourers from the Korean Peninsula and Chinese people were brought to work in the mine under harsh conditions. When the island was inscribed as World Heritage in 2015, the Japanese government acknowledged before UNESCO that many Koreans and others had been brought against their will and forced to work; in 2021 the World Heritage Committee “strongly regretted” that the interpretation did not yet fully convey this. The mine closed in 1974, and today you may only walk the visitor route at the southern tip, watching the walls crumble towards the sea.",
    facts: [
      "Mitsubishi bought the island in 1890; the coal mine closed in 1974.",
      "The island's population reached about 5,300 in the late 1950s.",
      "In the 1940s Korean labourers and Chinese people were forced to work in the mine.",
      "The island is part of the World Heritage Site “Sites of Japan's Meiji Industrial Revolution” (2015).",
      "Only five boat operators are licensed by the city to take visitors ashore.",
    ],
    travelTips: [
      "Book a tour in advance with one of the licensed operators; there is no way to land on your own.",
      "Swell can mean the boat only circles the island without docking, even on days that look calm.",
      "Wear flat shoes, leave the umbrella behind (it is banned), and bring water and seasickness tablets; there are no toilets on the island.",
    ],
    bestTime: "April–June and October–November",
    visitDuration: "2–3 hours",
    ticket:
      "Boat tour varies by operator (e.g. Gunkanjima Concierge from 5,500 JPY weekdays, 6,000 JPY weekends), plus a 650 JPY landing fee (students 320 JPY) since 1 April 2026",
    openingHours: "09:00–17:20 depending on the operator, each running a morning and an afternoon sailing; about 45 minutes ashore; depends on sea conditions",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  nagasaki: {
    summary: "The port city that was Japan's only window on the West, and the second place in the world hit by an atomic bomb.",
    story:
      "For more than two hundred years of national seclusion, Nagasaki was the only place where Dutch and Chinese ships could dock, through the artificial island of Dejima. That is why the city has churches, a Chinatown, Western houses on the hills and hybrid dishes like champon and castella cake. On 9 August 1945 the second atomic bomb fell on the Urakami valley, and the Peace Park and the museum there are a stop not to skip. Offshore lies Gunkanjima, the ruin of a coal mine with a history of forced labour that needs to be told plainly. The city sits in a bowl of hills, so in the evening go up Mount Inasa to watch the lights cover the slopes.",
    bestTime: "March–May and October–December",
    specialties: ["Nagasaki champon noodles", "Crispy sara udon noodles", "Castella sponge cake"],
  },
};
