import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "himeji-castle": {
    name: "Himeji Castle",
    summary: "A white-plastered wooden castle whose keep survives intact from the early 1600s — Japan's first World Heritage Site, alongside Hōryū-ji.",
    story:
      "The Japanese call Himeji Shirasagi-jō, the White Heron Castle, for its white plaster walls and tiered roofs spread like wings. The keep you climb today was finished by Ikeda Terumasa in 1609, and it came through civil war, the Meiji order to pull castles down and the bombing of World War II without losing a single pillar. Inside it is bare timber: six floors of stairs as steep as ladders, gun ports, weapon racks, and two great pillars running from the foundations to the roof. The path from the gate to the keep deliberately twists through narrow gates to confuse an attacker, and you will find yourself led round exactly the same way. I like the castle best from a distance: stand at the top of the avenue outside Himeji station and the white keep appears at the end of the street like a painting.",
    facts: [
      "The keep was completed in 1609 and is one of the twelve original castle keeps left in Japan.",
      "In 1993 Himeji and Hōryū-ji became Japan's first two World Heritage Sites.",
      "The Heisei restoration (2009–2015) replastered the entire keep in white.",
      "Since 1 March 2026 adults who do not live in Himeji pay 2,500 JPY; Himeji residents still pay 1,000 JPY and under-18s enter free.",
      "From July 2026 until around July 2027, scaffolding surrounds the Ni-no-yagura turret and the Mizu-no-mon gates for roof and wall repairs.",
    ],
    travelTips: [
      "Arrive at 09:00 or buy an e-ticket on the official site; during cherry-blossom season and Golden Week the queue for the keep can be very long.",
      "Shoes come off inside the keep and you carry them in a bag; wear thick socks, as the floors are cold and the stairs very steep.",
      "From Himeji station walk straight up Ōtemae avenue for about 20 minutes; a combined ticket with the neighbouring Kōko-en garden costs 2,600 JPY.",
    ],
    bestTime: "March–April and November",
    visitDuration: "2–3 hours",
    ticket: "2,500 JPY (Himeji city residents 1,000 JPY; under 18 free; combined ticket with Kōko-en garden 2,600 JPY)",
    openingHours: "09:00–17:00 (last entry 16:00); closed 29–30 December",
  },
  "kitano-ijinkan": {
    name: "Kitano Ijinkan",
    summary: "The slope above Sannomiya where Western merchants built their homes when Kobe opened as a port — now a quarter of small house museums.",
    story:
      "When Kobe opened to foreign ships in the late 19th century, European and American merchants and consuls chose the Kitano slope behind the port for their houses: airy, and with a view of the sea. Dozens survive, known together as ijinkan, foreigners' houses — green-painted wooden verandas, shutters, fireplaces — with Japanese temples and shrines tucked in between. The best known is Kazamidori-no-Yakata, the red-brick house of a German merchant with a weathercock on its spire, owned by the city and designated an Important Cultural Property. Most of the others are privately run and sell their own tickets, so seeing them all adds up. The best way is simply to climb the hill, pick two or three houses that appeal, and then sit in a café inside an old house looking down over the city.",
    facts: [
      "Kazamidori-no-Yakata was built around 1909 for the German merchant Gottfried Thomas, designed by the architect Georg de Lalande.",
      "It is the only brick-walled house in the Kitano–Yamamoto-dōri district and was designated an Important Cultural Property in 1978.",
      "From 1 April 2026 the joint ticket for Kazamidori-no-Yakata and Moegi-no-Yakata rose from 650 to 800 JPY.",
      "Most of the other ijinkan are privately run, each with its own ticket and opening hours.",
    ],
    travelTips: [
      "Walk up from Sannomiya station in about 15 minutes; flat shoes help on the steep paved lanes.",
      "Don't buy a pass for every house if you only have a morning or afternoon; two or three are plenty.",
      "Kazamidori-no-Yakata closes on the third Tuesday of each month; under-18s enter free.",
    ],
    bestTime: "Year-round",
    visitDuration: "2 hours",
    ticket: "Walking the streets is free; Kazamidori-no-Yakata 500 JPY (free for high-school age and under), joint ticket with Moegi-no-Yakata 800 JPY",
    openingHours: "The streets are open all day; Kazamidori-no-Yakata 09:00–17:00 (last entry 16:45), closed the third Tuesday of each month",
  },
  "arima-onsen": {
    name: "Arima Onsen",
    summary: "One of Japan's oldest hot springs, just behind Mount Rokkō, with rust-coloured 'gold' water and clear 'silver' water.",
    story:
      "Arima sits in a narrow valley on the north side of Mount Rokkō, less than an hour by bus from central Kobe, yet you step off into steep lanes, wooden houses and steam rising from wellheads. The chronicles record Emperor Jomei bathing here in 631, and Toyotomi Hideyoshi loved the place so much he had the whole town rebuilt. What sets Arima apart is its two waters: kinsen, 'gold' water rich in iron and salt that flows out clear and turns reddish-brown in the air, and ginsen, 'silver' water that is clear and carbonated. The two public bathhouses, Kin-no-yu and Gin-no-yu, let you try both in one afternoon. The first time I sank into a brick-coloured pool I felt like I'd jumped into a pot of soup.",
    facts: [
      "The Nihon Shoki records Emperor Jomei bathing at Arima in 631.",
      "Kinsen is rich in iron and salt, so it turns reddish-brown in the air; ginsen is clear and carbonated.",
      "The Kin-no-yu bathhouse closed for renovation and reopened on 17 March 2026.",
      "The Taikō-no-ashiyu foot bath outside Kin-no-yu is free to use.",
    ],
    travelTips: [
      "Go on a weekday: Kin-no-yu drops to 650 JPY and Gin-no-yu to 550 JPY; weekends are busier and dearer.",
      "Bring a small towel or buy one at the desk; kinsen can stain a white towel yellow, so don't bring a good one.",
      "Direct buses run from Sannomiya to Arima, or take the Kobe Dentetsu railway to Arima-onsen station.",
    ],
    bestTime: "November to April",
    visitDuration: "Half a day",
    ticket: "Kin-no-yu 800 JPY (650 JPY on weekdays); Gin-no-yu 700 JPY (550 JPY on weekdays); two-bathhouse ticket 1,200 JPY",
    openingHours: "08:00–22:00 at Kin-no-yu (last entry 21:30; closed the 2nd and 4th Tuesday); Gin-no-yu 09:00–21:00 (closed the 1st and 3rd Tuesday)",
  },
  "kinosaki-onsen": {
    name: "Kinosaki Onsen",
    summary: "A willow-lined canal town where visitors in yukata and wooden sandals make the rounds of six public bathhouses.",
    story:
      "Kinosaki is a small town near the Sea of Japan, strung along the Ōtani canal with its willows and stone bridges, and the whole place is organised around one habit: bathing out. Instead of soaking at the ryokan, guests change into yukata, slip on wooden geta and clatter from one public bathhouse to the next, each with its own architecture and legend. Tradition says the monk Dōchi opened the springs here in 717 after a thousand days of chanting, and the Mandara-yu bathhouse takes its name from that story. The writer Shiga Naoya came here to recover from an injury in 1913 and wrote the short story 'At Kinosaki', so the town also calls itself a literary town. Winter is the busiest season: Matsuba snow crab arrives, snow covers the tiled roofs, and the clack of geta echoes in the street until nearly midnight.",
    facts: [
      "By tradition the monk Dōchi opened Kinosaki's springs in 717; the town marked 1,300 years in 2020.",
      "Six public bathhouses are open now; the seventh, Sato-no-yu, has been closed since the end of March 2024 because of its age.",
      "Each bathhouse closes on a different day of the week, so at least four are open on any day.",
      "Shiga Naoya's short story 'At Kinosaki' (1917) recounts his recovery here.",
    ],
    travelTips: [
      "Stay a night: ryokan in town usually give guests passes to the public baths; day visitors should buy the 1,500 JPY Yumepa pass.",
      "The baths are busiest in the evening after ryokan check-in; at 07:00 in the morning they are far quieter.",
      "Mandara-yu and Yanagi-yu open only from 15:00, so don't plan them for the morning.",
    ],
    bestTime: "November to April",
    visitDuration: "Half a day",
    ticket: "800 JPY per bathhouse (children 400 JPY); Yumepa day pass 1,500 JPY (children 750 JPY) for unlimited entry",
    openingHours: "07:00–23:00 (last entry 30 minutes before; Mandara-yu and Yanagi-yu open from 15:00); each bathhouse closes one day a week",
  },
  "meriken-park": {
    name: "Meriken Park & Harborland",
    summary: "Kobe's waterfront, with the red drum-shaped Port Tower, a stretch of wharf left in ruins from the 1995 earthquake, and Harborland across the bay.",
    story:
      "Meriken is how people in Meiji-era Kobe pronounced “American”, because the pier here once stood next to the US consulate. Today's park is reclaimed land finished in 1987, and the first thing you see is Kobe Port Tower: a red steel lattice 108 m tall, pinched at the waist like a tsuzumi drum, standing here since 1963. The tower reopened in 2024 after seismic strengthening, with a new open-air rooftop deck. In a corner of the park, a section of wharf that sank in the 1995 Hanshin earthquake has been left as it was, as a memorial — the lamp posts still tilt and the paving is still cracked. A ten-minute walk around the edge of the bay brings you to Harborland, a waterfront shopping area with a Ferris wheel and restaurants looking across at the tower. I like sitting on the quay just after dark, when the red tower and the white, sail-like Maritime Museum light up together.",
    facts: [
      "Kobe Port Tower is 108 m tall and opened in 1963.",
      "The tower closed in September 2021 for seismic strengthening and reopened on 26 April 2024 with a new open-air rooftop deck.",
      "The Port of Kobe Earthquake Memorial Park preserves a section of Meriken wharf that collapsed in the earthquake of 17 January 1995.",
      "The “BE KOBE” letters in the park were put up for the 150th anniversary of the opening of the Port of Kobe.",
      "Harborland opened in 1992 on the site of a former freight station.",
    ],
    travelTips: [
      "Tower tickets are timed: buy them on the official site or at the counter, and once inside you can stay as long as you like.",
      "From Motomachi station (JR, Hanshin) it is about a 10–15 minute walk south.",
      "To get the tower and the Maritime Museum in one frame, stand on the Harborland side and shoot across just as the lights come on.",
    ],
    bestTime: "All year",
    visitDuration: "2 hours",
    ticket: "Park free; Kobe Port Tower 1,000 JPY for the observation floors, 1,200 JPY with the rooftop deck (elementary and junior high 400/500 JPY; preschoolers free)",
    openingHours: "Park open all day; Port Tower 09:00–23:00 (last entry 22:30), open all year except maintenance or private-hire days",
  },
  "koko-en": {
    name: "Koko-en Garden",
    summary: "Nine Edo-style gardens laid out on the site of Himeji Castle's west residence, looking up at the white keep right next door.",
    story:
      "Koko-en sits at the south-west foot of Himeji Castle, on the very site of the Nishi-oyashiki, the west residence built in 1618. Excavations turned up traces of the old buildings and paths, and the garden that opened in 1992 was laid out following an Edo-period map of the samurai quarter. The result is nine gardens divided by earthen walls and wooden gates, each with its own theme: the large garden of the lord's residence with its koi pond and waterfall, a tea garden, a bamboo garden, a pine garden, a garden of summer trees. In the tea garden is the Soju-an teahouse, where you can sit with a bowl of matcha looking out over the grounds. Period dramas are often filmed here because the gates and corridors look as if they had survived from the Edo era. My favourite corner is beside the pond in the large garden, where the roof of Himeji Castle peeks out above the trees.",
    facts: [
      "The garden opened in 1992 and covers about 3.5 hectares.",
      "It is made up of nine Edo-style strolling gardens, separated by earthen walls along the boundaries of the old plots.",
      "From 1 March 2026, adult admission is 400 JPY and the combined ticket with Himeji Castle is 2,600 JPY.",
      "Kassui-ken, the restaurant inside the garden, serves Japanese lunches overlooking the pond.",
    ],
    travelTips: [
      "Buy the combined ticket when you visit Himeji Castle: it is only 100 JPY more than the 2,500 JPY castle ticket.",
      "See the castle first and the garden after; in the afternoon the garden is far quieter while the castle is still crowded.",
      "In autumn-leaf season the garden usually holds evening illuminations; check the dates on the official site before you go.",
    ],
    bestTime: "April and November",
    visitDuration: "1 hour",
    ticket: "400 JPY (under 18 free; combined ticket with Himeji Castle 2,600 JPY)",
    openingHours: "09:00–17:00 (last entry 16:30); hours may change during events; closed 29–30 Dec",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  hyogo: {
    summary: "A prefecture that runs from the Seto Inland Sea to the Sea of Japan: Himeji Castle, the port of Kobe and two hot-spring towns.",
    story:
      "Hyōgo is one of the few prefectures that touches two seas. On the south coast is Kobe, a port opened to Westerners in the late 19th century, with Western houses on the Kitano slope, the Nankinmachi Chinatown and Mount Rokkō right behind. Half an hour west by train is Himeji, the white castle surviving intact from the early Edo period. Behind Mount Rokkō lies Arima, one of Japan's three oldest hot springs, and up on the north coast is Kinosaki with its six public bathhouses and winter snow crab. Plenty of people only stop in Kobe for beef and head back to Osaka, but Hyōgo deserves a longer trip than that.",
    bestTime: "March–April and October–December",
    specialties: ["Kobe beef", "Akashiyaki", "Matsuba snow crab"],
  },
};
