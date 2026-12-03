import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "kenroku-en": {
    name: "Kenroku-en Garden",
    summary: "The Maeda family's strolling garden beside Kanazawa Castle, one of the three most celebrated gardens in Japan.",
    story:
      "Kenroku-en was built up by generations of Maeda lords of the Kaga domain over nearly two centuries, right outside the gate of Kanazawa Castle. The name means “garden of the six attributes”, taken from a Song-dynasty book on gardens: spacious yet secluded, artful yet venerable, rich in water yet with broad views. The garden's emblem is the two-legged Kotoji stone lantern, one leg on the bank and one in the water of Kasumigaike pond. From early November, gardeners tie hundreds of ropes from the top of a pole down to each pine branch — the yukitsuri technique that keeps heavy snow from snapping the boughs. A rope umbrella standing in the snow is the image of Kanazawa I remember most.",
    facts: [
      "Kenroku-en is ranked with Kairaku-en (Mito) and Koraku-en (Okayama) as one of Japan's three most celebrated gardens.",
      "The garden is a national Special Place of Scenic Beauty.",
      "The yukitsuri ropes that protect the pines from snow go up in early November and come down in spring.",
      "The garden opens free of charge early in the morning, before ticket hours, through the Hasuike and Zuishinzaka gates.",
    ],
    travelTips: [
      "Come for the free early-morning opening (from 06:00 in November–February) to have the garden almost to yourself.",
      "Combine it with Kanazawa Castle just across the Ishikawa-mon bridge; the two are a single walk.",
      "In cherry-blossom season the garden usually opens free for about a week, but it is packed — go early.",
    ],
    bestTime: "April, November and January–February",
    visitDuration: "1.5 hours",
    ticket: "320 JPY (ages 6–17 100 JPY); free for over-65s with ID",
    openingHours:
      "07:00–18:00 (1 March–15 October), 08:00–17:00 (16 October–end of February); last entry 30 minutes before closing; open all year",
  },
  "higashi-chaya": {
    name: "Higashi Chaya District",
    summary: "A geisha teahouse quarter from 1820, with fine kimusuko lattice fronts, now home to tea rooms and gold-leaf shops.",
    story:
      "In 1820 the Kaga domain gathered the teahouses scattered around the city into one district across the Asano River, and Higashi Chaya was born. Two rows of two-storey wooden houses run side by side, their fronts covered in slender kimusuko lattices that let those inside look out while nobody outside can look in. The Shima teahouse, built in that same year of 1820, keeps its upstairs reception rooms where geisha danced and played the shamisen; it is now an Important Cultural Property open to visitors. Kanazawa makes almost all of Japan's gold leaf, so the street is lined with shops selling gilded goods, even ice cream wrapped in a whole sheet of gold. Come at dusk, as the lights inside the teahouses come on, and the street is far lovelier than at midday.",
    facts: [
      "The teahouse district was established in 1820.",
      "Since 2001 it has been a national Important Preservation District for Groups of Traditional Buildings.",
      "The Shima teahouse (1820) is an Important Cultural Property of Japan.",
      "Kanazawa produces most of the country's gold leaf.",
    ],
    travelTips: [
      "Come before 10:00 or after 17:00 for photos of an empty street; at midday tour groups fill it.",
      "People still live in many of the houses — don't photograph into them or sit on the doorsteps.",
      "At the Shima teahouse bags go into free lockers; matcha in the tea room is charged separately.",
    ],
    bestTime: "All year",
    visitDuration: "1.5 hours",
    ticket: "Street free; Shima teahouse 600 JPY (elementary and junior-high pupils 300 JPY)",
    openingHours: "Open all day; Shima teahouse 09:30–17:30 (December–February until 17:00), open every day",
  },
  "kanazawa-21st-century-museum": {
    name: "21st Century Museum of Contemporary Art, Kanazawa",
    summary: "SANAA's round, glass-walled museum, famous for Leandro Erlich's “pool” where people stand beneath the water.",
    story:
      "The museum opened in 2004, designed by the architects Kazuyo Sejima and Ryue Nishizawa (SANAA): a round glass disc with no front and no back, which you can enter from any side. The idea was to make the museum like a public square, so the outer ring of public space is free and open into the evening. The work everyone knows is Leandro Erlich's Swimming Pool: looking down from above, you see people standing on the bottom of the pool, seen through rippling water. There is also James Turrell's Blue Planet Sky, a room whose ceiling opens in a square onto the real sky. From 6 May 2027 the museum closes for major renovation until March 2028, so if you mean to go, go before then.",
    facts: [
      "The museum opened in 2004.",
      "It was designed by SANAA (Kazuyo Sejima and Ryue Nishizawa), who won the Pritzker Prize in 2010.",
      "The outer public zone is free to enter.",
      "The museum closes for renovation from 6 May 2027 until March 2028.",
    ],
    travelTips: [
      "Going down into the lower level of the Swimming Pool requires a timed booking on the museum's site; on busy days the slots go early.",
      "The exhibition zone is closed on Mondays (the next weekday if Monday is a holiday); the whole museum closes 29 December–1 January.",
      "Kenroku-en is a five-minute walk away — pair the two in one outing.",
    ],
    bestTime: "All year",
    visitDuration: "2 hours",
    ticket: "Public zone free; special exhibition until 18 April 2027: 1,200 JPY (university students 800 JPY, school pupils 400 JPY)",
    openingHours: "Exhibition zone 10:00–18:00 (Fridays and Saturdays until 20:00), closed Mondays; public zone 09:00–22:00",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  ishikawa: {
    summary: "Land of the Maeda, the richest domain of the Edo period, with Kanazawa's old streets, gardens and crafts still intact.",
    story:
      "In the Edo period the Maeda family's Kaga domain was the richest in the land after the shogunate itself, and they poured their money into the tea ceremony, Noh theatre, Kutani porcelain, Wajima lacquer and gold leaf rather than into armies. Kanazawa was not bombed in the Second World War, so its samurai quarter, teahouse districts and Omicho market stand much as they were. Since the Hokuriku Shinkansen arrived in 2015 the city has been about two and a half hours from Tokyo. The Noto Peninsula in the north of the prefecture is still rebuilding after the earthquake of 1 January 2024; Kanazawa itself is welcoming visitors as normal. Come in winter for snow crab and the yukitsuri rope umbrellas under the snow.",
    bestTime: "April, November and January–February",
    specialties: ["Jibuni duck stew", "Kanazawa oden", "Kanazawa curry"],
  },
};
