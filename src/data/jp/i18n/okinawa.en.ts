import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "shuri-castle": {
    name: "Shuri Castle",
    summary: "The red-lacquered palace of the Ryukyu Kingdom on a hill above Naha; its main hall has just reopened after the 2019 fire.",
    story:
      "For about 450 years Shuri was where the Ryukyu kings lived and held court, back when Okinawa was a kingdom of its own trading with Ming China, Japan and Southeast Asia. Japan annexed the kingdom as Okinawa Prefecture in 1879, and in 1945 the castle was flattened in the Battle of Okinawa because the Japanese army had dug its headquarters into the hill below. The main hall was rebuilt in 1992, then burned to the ground on the night of 31 October 2019, leaving only its foundations. This rebuild uses timber, red tiles and lacquer the old way, and since 23 November 2026 you can go inside the main hall again. I like to walk slowly through the curving limestone gates: those walls are original, and have outlasted both the war and two fires.",
    facts: [
      "The Shuri Castle site is part of the World Heritage listing “Gusuku Sites and Related Properties of the Kingdom of Ryukyu” (2000).",
      "The main hall and several buildings around the central court burned on the night of 31 October 2019.",
      "The rebuilt main hall opened its interior to visitors on 23 November 2026.",
      "The castle was completely destroyed in the 1945 Battle of Okinawa; the first reconstruction was finished in 1992.",
    ],
    travelTips: [
      "To go inside the main hall you need a timed ticket bought online; sales open on the 1st of the month two months ahead. An untimed ticket covers the paid area and a view of the hall from outside.",
      "Take the Yui Rail monorail to Shuri Station, then walk about 15 minutes uphill; wear flat shoes, as the stone steps get slippery in rain.",
      "Arrive at 08:30 for the morning gate-opening ceremony, before the tour buses.",
    ],
    bestTime: "October–April",
    visitDuration: "2 hours",
    ticket:
      "1,000 JPY (high school 760 JPY, elementary–junior high 370 JPY, under 6 free); entry to the main hall interior needs a timed reservation, at no extra cost",
    openingHours:
      "08:00–19:30 (Apr–Nov), 08:00–18:30 (Dec–Mar); paid area 08:30–19:00 (Apr–Nov), 08:30–18:00 (Dec–Mar), last entry 30 minutes before closing",
  },
  "churaumi-aquarium": {
    name: "Okinawa Churaumi Aquarium",
    summary: "An aquarium on the Motobu Peninsula, known for the Kuroshio Sea tank where whale sharks and manta rays swim behind a vast acrylic window.",
    story:
      "Churaumi opened in 2002 inside Ocean Expo Park, the site of the 1975 International Ocean Exposition. The route starts with tide pools and a living coral reef lit by real sunlight, then descends as if you were diving. Everyone stops at the Kuroshio Sea tank: an acrylic window more than 22 metres wide, and behind it whale sharks the length of a bus gliding among mantas. At feeding time the sharks hang vertically and gulp water, and the whole room goes quiet. Don't skip the deep-sea zone at the end, with strange fish hauled up from the waters around Okinawa.",
    facts: [
      "The aquarium opened in 2002 in Ocean Expo Park.",
      "The Kuroshio Sea tank holds about 7,500 m³ of water.",
      "The main Kuroshio window is 8.2 m high and 22.5 m wide.",
      "The aquarium has no scheduled closures until 31 March 2027; it shuts only for typhoons.",
    ],
    travelTips: [
      "It is about 2 hours by car from Naha; rent a car or take an express bus to Ocean Expo Park.",
      "Check the Kuroshio feeding times when you enter and arrive a few minutes early to get a spot by the glass.",
      "Buy tickets online to skip the queue; late afternoon is much quieter than the morning.",
    ],
    bestTime: "Year-round",
    visitDuration: "2–3 hours",
    ticket: "2,180 JPY (high school 1,440 JPY, elementary–junior high 710 JPY, under 6 free)",
    openingHours:
      "08:30–18:30 (last entry 17:30); open until 20:00 during Golden Week and late July, until 21:00 in August",
  },
  "kokusai-dori": {
    name: "Kokusai-dori",
    summary: "Naha's main street, about 1.6 km of restaurants and souvenir shops, with side arcades leading to Makishi Market.",
    story:
      "After the Battle of Okinawa, Naha was little more than rubble, and this street rose so fast that people called it the “Miracle Mile”. Today Kokusai-dori is where both visitors and locals stroll in the evening: soba shops, awamori bars, shops selling shisa lion-dogs and kariyushi shirts. The interesting part lies in the covered arcades branching off halfway along. Follow them into Makishi Public Market No. 1, pick fish, lobster or meat on the ground floor and take it upstairs for a restaurant to cook. I find the main street a bit generic; the alleys behind it are the real Naha.",
    facts: [
      "The street runs about 1.6 km, from the Kencho Kitaguchi intersection to the Asato junction.",
      "The nickname “Miracle Mile” dates from the rebuilding after 1945.",
      "Makishi Public Market No. 1 is open 09:00–20:00.",
      "Fish bought on the market's ground floor can be cooked by the restaurants upstairs (mochiage).",
    ],
    travelTips: [
      "Start from Kenchomae monorail station at the west end or Makishi station at the east end, so you don't have to double back.",
      "On many Sundays the main stretch is closed to traffic from noon to 18:00 (unless it rains) — check ahead if you want to walk down the middle.",
      "Eat at Makishi Market or in the Sakaemachi alleys near Asato station rather than at the places facing the street.",
    ],
    bestTime: "Year-round",
    visitDuration: "2 hours",
    ticket: "",
    openingHours: "Open all day; shops usually open around 10:00–22:00",
  },
  "cape-manzamo": {
    name: "Cape Manzamo",
    summary: "A coral-limestone headland on Okinawa's west coast, with an elephant-trunk cliff standing in turquoise water.",
    story:
      "Manzamo means “a meadow for ten thousand to sit” — legend says the Ryukyu king Sho Kei passed by in the 18th century and praised it that way. The cape is a flat, grassy slab of coral limestone; a loop takes about 20 minutes. The shot everyone takes is the northern cliff, carved by waves into the shape of an elephant dipping its trunk into the sea. Since 2020 the entrance has run through a new visitor centre with a ticket window, so there are now fences and a clear path. At sunset the sun drops into the East China Sea straight ahead, and that is the hour worth coming for.",
    facts: [
      "The name Manzamo is tied to King Sho Kei's 18th-century praise.",
      "The cape lies within Okinawa Kaigan Quasi-National Park.",
      "The 100 JPY entry fee has been charged since 2 October 2020, when the visitor centre opened.",
      "The “elephant trunk” is coral limestone undercut by waves.",
    ],
    travelTips: [
      "Arrive about 30 minutes before sunset; the cape itself is open only until the sun goes down.",
      "Pair it with the trip to Churaumi: Manzamo sits on Route 58 between Naha and the Motobu Peninsula.",
      "Don't step past the fence to the cliff edge: coral rock is sharp and the surf is strong under the northeast winter wind.",
    ],
    bestTime: "April–June and October–November",
    visitDuration: "1 hour",
    ticket: "100 JPY (free under elementary school age)",
    openingHours: "08:00–20:00 (Mar–Oct), 08:00–19:00 (Nov–Feb); the cape is open until sunset",
  },
  "kerama-islands": {
    name: "Kerama Islands (Zamami)",
    summary: "A cluster of small islands an hour from Naha by fast boat, with water so clear it has a colour named after it, “Kerama blue”; the landing point here is Zamami port.",
    story:
      "Kerama is some twenty islands west of Naha, but visitors usually go only to Tokashiki, Zamami and Aka; this entry uses Zamami port as its landing point. A 20-minute walk or bus ride from the port brings you to Furuzamami Beach, where you only need a mask in chest-deep water to see coral and fish. In winter humpback whales come to breed around the islands, and from the lookouts on the hills you can watch them blow. Kerama is also where the Battle of Okinawa began: on 26 March 1945 US forces landed here before the main island, and on Zamami and Tokashiki hundreds of civilians died in coerced mass suicides. Stay a night, after the day boats have left, and the island is quiet enough to hear every wave.",
    facts: [
      "The Kerama islands and their waters became Keramashoto National Park in 2014.",
      "On 26 March 1945 US forces landed on the Kerama Islands, opening the Battle of Okinawa.",
      "The fast boat from Tomari port (Naha) to Zamami takes about 1 hour; the regular ferry about 2 hours.",
      "Humpback whales come to Kerama's waters to breed, mostly from January to March.",
    ],
    travelTips: [
      "Book boats early: Zamami village takes reservations from 2 months ahead, and the fast boat fills up in summer.",
      "Watch typhoon forecasts from July to October; if the boat is cancelled you're stuck on the island.",
      "Don't touch or stand on the coral; bring reef-safe sunscreen.",
    ],
    bestTime: "May–October and January–March",
    visitDuration: "A full day",
    ticket:
      "No admission on the island; Naha–Zamami boat 2,900 JPY one way (fast boat 3,950 JPY), plus a 100 JPY island entry tax",
    openingHours: "Open all day; boats run to a timetable and are often cancelled in typhoons",
  },
  "kabira-bay": {
    name: "Kabira Bay",
    summary: "A bay of layered blues on Ishigaki's northwest coast, seen from the hill of Kabira Park or from a glass-bottom boat.",
    story:
      "Kabira lies in the northwest of Ishigaki Island, about 40 minutes' drive from the town centre. From the hill in the park you look down on white sand, small forested islets and water shifting from turquoise to deep blue with the depth. Black pearls are farmed in the bay, which is one reason swimming is banned. The way to get onto the water is a glass-bottom boat: about half an hour over the reef, sometimes with sea turtles. The colours are best in strong sun near midday at high tide; on a cloudy day the bay turns noticeably grey.",
    facts: [
      "Kabira Bay, together with Mount Omoto, is a national Place of Scenic Beauty.",
      "Black pearls are farmed in the bay.",
      "Swimming in the bay is banned.",
      "Glass-bottom boats leave every 15–30 minutes, no reservation needed.",
    ],
    travelTips: [
      "Buy glass-bottom boat tickets at the counters by the car park; boats stop when the sea is rough.",
      "Come around 11:00–14:00 on a sunny day to see the bands of colour clearly.",
      "Don't swim even if the water looks calm: it is a no-swimming zone and boats come and go constantly.",
    ],
    bestTime: "April–October",
    visitDuration: "1.5 hours",
    ticket: "",
    openingHours: "Open all day",
  },
  "taketomi-island": {
    name: "Taketomi Island",
    summary: "A small island about 15 minutes by boat from Ishigaki, keeping its village of red-tiled houses, coral-stone walls and white-sand lanes.",
    story:
      "Taketomi is so small that cycling around it takes under an hour. In the middle is the old village: red-tiled houses with shisa lion-dogs on the roofs, dry-stacked coral-stone walls, and white-sand lanes the villagers still sweep every morning. Residents drew up their own charter to protect the village in the 1980s, so there are no tall buildings or loud signs. The slowest way to see it is by water-buffalo cart: the buffalo pulls you through the lanes while the driver plays the sanshin and sings Yaeyama folk songs. At Kaiji Beach you can crouch down and pick up “star sand” — in fact the tiny shells of foraminifera.",
    facts: [
      "Taketomi village has been a national Important Preservation District for Groups of Traditional Buildings since 1987.",
      "Since 2019 the island has asked each visitor for a voluntary 300 JPY entry fee to protect the landscape.",
      "The 1,000 JPY visitor tax Taketomi town passed in 2025 is not in force: in June 2026 the national government had not consented.",
      "The “star sand” on Kaiji Beach is the shells of foraminifera.",
    ],
    travelTips: [
      "Take the boat from Ishigaki's island terminal; pay the 300 JPY entry fee at the ticket machines at the Ishigaki or Taketomi terminal.",
      "The buffalo cart ride takes about 30 minutes; prices on tour sites vary, so ask at the counter before boarding.",
      "Rent a bicycle near the port and ride early in the morning or after 16:00, before the day-trippers arrive or after they leave.",
    ],
    bestTime: "April–June and October–November",
    visitDuration: "Half a day",
    ticket: "Voluntary 300 JPY island entry fee; boat and buffalo cart extra",
    openingHours: "Open all day",
  },
  "yonaha-maehama-beach": {
    name: "Yonaha Maehama Beach (Miyakojima)",
    summary: "About 7 km of white sand in southwest Miyakojima, looking across to Kurima Island and the bridge that joins them.",
    story:
      "Yonaha Maehama sits in the southwest corner of Miyakojima, about 15 minutes' drive from Miyako Airport. The sand is fine and dazzlingly white and runs for kilometres, and the water stays shallow far out, so you can wade a long way before it reaches your chest. Straight ahead is Kurima Island, linked to Miyako by a 1,690-metre bridge you can drive across to look back at the beach from the lookout on the other side. Every year Miyako's sea-opening ceremony is held here on the first Sunday of April. Late afternoon is my favourite time: the crowds thin out and the sun goes down behind the bridge.",
    facts: [
      "The beach is about 7 km long.",
      "Kurima Bridge, 1,690 m long, links Miyakojima with Kurima Island.",
      "Miyako's annual sea-opening ceremony is held on this beach on the first Sunday of April.",
      "The Miyakojima tourism association warns of Portuguese man o' war washing ashore; their venom stays active even after they die.",
    ],
    travelTips: [
      "Rent a car at the airport; island buses are sparse and impractical for visiting several beaches.",
      "Wear a long-sleeved rash guard or jellyfish-proof suit in summer, and don't touch jellyfish stranded on the sand.",
      "There are coin showers near the beach; bring small change and sandals, as the sand gets very hot at midday.",
    ],
    bestTime: "April–October",
    visitDuration: "2–3 hours",
    ticket: "",
    openingHours: "Open all day",
  },
  "kouri-island": {
    name: "Kouri Island",
    summary: "A small round island in northern Okinawa, linked to the mainland by a bridge of almost 2 km over turquoise water.",
    story:
      "Kouri is a round island less than 8 km around, lying off the Motobu Peninsula and belonging to Nakijin village. Before 2005 you needed a boat to get here; now the 1,960 m Kouri Bridge links it to Yagaji Island, and the drive across, with water so clear on both sides that you can see the sand on the bottom, is the reason most visitors come. Okinawans tell that the people of the islands descend from a young man and woman who lived in a sea cave on this island, so Kouri is also called “Love Island”. At Tinu Beach on the north side, two heart-shaped rocks rise from the water, made famous by a TV commercial. Driving all the way round the island takes just fifteen minutes, so take it slowly: swim at the beach by the bridge, have lunch somewhere with a sea view, and drive back across the bridge at sunset.",
    facts: [
      "Kouri Bridge is 1,960 m long, opened in February 2005 and is free to cross.",
      "The island covers about 3.2 km² and is about 7.9 km around.",
      "The two heart-shaped rocks are at Tinu Beach on the north side of the island.",
      "Tokei, Peace and Tinu beaches have no lifeguards or facilities.",
    ],
    travelTips: [
      "Rent a car in Naha; via the Okinawa Expressway it takes about 1.5–2 hours.",
      "Stop at the car park at the Yagaji end of the bridge and walk out onto the bridge for photos.",
      "The water is bluest in strong sun around midday; the northern beaches have no lifeguards, so don't swim far out.",
    ],
    bestTime: "April–October",
    visitDuration: "2–3 hours",
    ticket: "",
    openingHours: "Open all day",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  okinawa: {
    summary: "A subtropical island chain that was once the Ryukyu Kingdom, with a culture, cuisine and history quite unlike the rest of Japan.",
    story:
      "From the 15th century until 1879 Okinawa was the Ryukyu Kingdom, ruled from Shuri and living on trade between Ming China, Japan and Southeast Asia. In 1609 the Satsuma domain invaded the kingdom, and in 1879 Japan abolished the throne altogether and created Okinawa Prefecture. In the spring of 1945 the Battle of Okinawa killed more than 200,000 people, nearly half of them island civilians. The United States governed Okinawa until 1972, and most of the US military bases in Japan are still here. For a traveller, Okinawa is three quite different regions: the main island with Naha, Shuri and the Churaumi aquarium; Kerama just off Naha; and Miyako and Yaeyama far to the south, closer to Taiwan than to Tokyo.",
    bestTime: "April–June and October–November",
    specialties: ["Okinawa soba", "Goya champuru (bitter-melon stir-fry)", "Rafute (braised pork belly)"],
  },
};
