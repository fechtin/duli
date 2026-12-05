import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "osaka-castle": {
    name: "Osaka Castle",
    summary: "Toyotomi Hideyoshi's castle, now an eight-floor museum tower inside a park ringed by moats.",
    story:
      "Hideyoshi started Osaka Castle in 1583 as the seat of power for a newly unified Japan, and barely thirty years later the Tokugawa levelled it in the Siege of Osaka. The main tower you see today was rebuilt in 1931 in reinforced concrete, paid for by donations from the people of Osaka. Inside is an eight-floor museum about Hideyoshi and his battles, with a balcony on the top floor looking out in all four directions. Just as worth your time are the enormous stone walls and the two rings of moats — walk the full loop to feel how big the castle really was. My favourite spot is Nishinomaru Garden in the late afternoon, watching the sun catch the green roof tiles and the pair of gilded shachi on the ridge.",
    facts: [
      "Toyotomi Hideyoshi began building the castle in 1583.",
      "The current main tower was rebuilt in 1931 with money donated by Osaka residents.",
      "The tower shows five roofs outside and has eight floors inside; the 8th is an observation deck.",
      "In 2025 the main tower was designated a Tangible Cultural Property of Osaka City.",
    ],
    travelTips: [
      "Buy an e-ticket on the official site to skip the ticket queue in peak season.",
      "Arrive at 09:00: the lift to the 8th floor queues badly from late morning, and the stairs work fine.",
      "The ticket desk takes credit cards and IC cards; there are no lockers, bags are kept at the desk for 100 JPY each.",
    ],
    bestTime: "March–April and November",
    visitDuration: "2 hours",
    ticket: "1,200 JPY (university and high-school students 600 JPY; junior high and under free)",
    openingHours:
      "09:00–18:00 (last entry 17:30); may close later during cherry-blossom season, Golden Week and the summer holidays; closed 28 Dec–1 Jan",
  },
  dotonbori: {
    name: "Dotonbori",
    summary: "The canal in Namba with the Glico sign, the giant crab and food stalls open late into the night.",
    story:
      "Dotonbori is a canal finished in 1615 and named after Yasui Doton, who paid to have it dug. Its banks were once a theatre district, then a food street, and now it is where people say “kuidaore” — eat until you drop. The billboards are stacked on top of each other: the Glico runner with his arms raised, a crab waving its legs, an octopus above a takoyaki stand. Stand on Ebisu Bridge after dark and the whole strip of lights is reflected in the water. By day it is just a busy street; it only really becomes Dotonbori once the signs light up.",
    facts: [
      "The canal was completed in 1615 and named after Yasui Doton.",
      "The first Glico sign went up here in 1935; the current one uses LEDs.",
      "Ebisu Bridge is the classic spot for photographing the Glico sign.",
      "Canal cruises leave from beside Ebisu Bridge.",
    ],
    travelTips: [
      "Come after 18:00 to see the signs lit; exit 14 of Namba station is closest to Ebisu Bridge.",
      "Busy takoyaki stands move fast and you eat standing — watch out, the filling is very hot.",
      "For a quieter sit-down meal, turn into Hozenji Yokocho alley, a few steps from the canal.",
    ],
    bestTime: "All year",
    visitDuration: "2 hours",
    ticket: "",
    openingHours: "Open all day",
  },
  shinsekai: {
    name: "Shinsekai & Tsutenkaku Tower",
    summary: "An old neighbourhood around Tsutenkaku Tower, known for kushikatsu and a 1960s Osaka feel.",
    story:
      "Shinsekai, the “New World”, opened in 1912 together with an amusement district inspired by Paris and New York: the northern half modelled on a Paris boulevard, the southern half an amusement park. The amusement park is long gone, but Tsutenkaku Tower still stands in the middle of the streets — the current one was rebuilt in 1956. Around its base are kushikatsu shops, deep-fried skewers dipped in a shared pot of sauce, under signs every bit as loud as Dotonbori's but with far lower prices. Janjan Yokocho alley still has shogi parlours and standing bars. This is where ordinary Osaka people still eat and drink, not a stage set built for visitors.",
    facts: [
      "The district opened in 1912 together with Luna Park, which closed in 1923.",
      "The current Tsutenkaku Tower was rebuilt in 1956.",
      "Visitors rub the soles of the Billiken statue inside the tower for luck.",
      "Kushikatsu shops here have a rule: no double-dipping in the shared sauce.",
    ],
    travelTips: [
      "From Ebisucho station (Sakaisuji line) exit 3 it is a few minutes' walk to the tower.",
      "Eating kushikatsu: dip once only; if you want more sauce, scoop it with a cabbage leaf.",
      "Go in the late afternoon or evening; the area south of Shin-Imamiya station gets quite empty late at night.",
    ],
    bestTime: "All year",
    visitDuration: "1.5 hours",
    ticket: "",
    openingHours: "Open all day",
  },
  "umeda-sky-building": {
    name: "Umeda Sky Building (Floating Garden)",
    summary: "Two towers joined at the top by a ring-shaped observatory, with an open-air rooftop on the 40th floor.",
    story:
      "Architect Hiroshi Hara designed the Umeda Sky Building as a gate to the sky: two 40-storey towers completed in 1993, linked at the very top by an observatory block. To get there you ride an escalator that runs diagonally inside a glass tube across the void between the towers — a stretch many people find scarier than the top itself. The 39th floor is a glass corridor; the 40th is an open-air rooftop you can walk all the way round, looking out over the Yodo River, the port and the Ikoma mountains. Sunset is the busiest time, and rightly so. In the basement, the Takimi Koji food alley recreates an early-Showa Osaka street.",
    facts: [
      "The building is 173 m tall and was completed in 1993.",
      "It was designed by architect Hiroshi Hara.",
      "The Kuchu Teien Observatory runs from the 39th floor up to the open-air rooftop on the 40th.",
      "The escalator to the observatory runs in a glass tube across the gap between the two towers.",
    ],
    travelTips: [
      "From JR Osaka station it is about a 10-minute walk north-west, through the tunnel under the tracks.",
      "Go up 30 minutes before sunset to see both the daytime view and the city lights.",
      "Some special days (such as the Yodogawa fireworks night) need a separate ticket — check the official calendar.",
    ],
    bestTime: "All year",
    visitDuration: "1.5 hours",
    ticket: "2,000 JPY (ages 4–12 500 JPY; under 4 free)",
    openingHours: "09:30–22:30 (last entry 22:00); special days may need a separate ticket",
  },
  "sumiyoshi-taisha": {
    name: "Sumiyoshi Taisha",
    summary: "Osaka's oldest shrine to the sea gods, with a steep red arched bridge and an architectural style found only here.",
    story:
      "Sumiyoshi Taisha enshrines the guardian gods of seafaring, and by the shrine's own tradition it dates back to 211 — before Osaka was a city, when the coastline ran close to its gates. Its four main halls, with straight roofs, red pillars and white walls, are built in the Sumiyoshi-zukuri style, one of the oldest forms of Shinto architecture from before Buddhist influence arrived. All four are National Treasures. Just inside the entrance is the Sorihashi bridge, arched so steeply you have to hold the handrail to climb it. The shrine sits in the south of the city with far fewer foreign visitors, so in the morning it is as quiet as a country village.",
    facts: [
      "It is the head shrine of about 2,300 Sumiyoshi shrines across Japan.",
      "The four main halls are National Treasures, built in the Sumiyoshi-zukuri style.",
      "The Sorihashi (Taiko-bashi) bridge arches almost into a half circle.",
      "At New Year (hatsumode) it is one of the busiest shrines in the Kansai region.",
    ],
    travelTips: [
      "Take the Nankai line to Sumiyoshitaisha station, or the Hankai tram, which stops right at the gate.",
      "Come early in the morning; avoid New Year's Day unless you want to queue for hours.",
      "Look for small stones marked “five, great, power” in the Gozen area — people pick them for luck.",
    ],
    bestTime: "January and June",
    visitDuration: "1 hour",
    ticket: "",
    openingHours: "06:00–17:00 (opens at 06:30 October–March)",
  },
  "shinsaibashi-suji": {
    name: "Shinsaibashi-suji Shopping Street",
    summary: "A covered arcade about 580 m long running from Shinsaibashi station down to Dotonbori, with some 180 shops from drugstores to department stores.",
    story:
      "Shinsaibashi is named after a bridge over the Nagahori canal that the merchant Okada Shinsai had built in the early 17th century; the canal has been filled in, but the name stayed. In the Edo period this was where Osaka people came to buy books and kimono cloth; the Meiji era added watchmakers and imported goods, and the big drapers slowly turned into department stores. Today it is a glass-roofed tunnel running straight from Nagahori-dori down to the Dotonbori canal, lined with drugstores, fashion shops, bakeries and the Daimaru Shinsaibashi building with its old facade kept intact. Walking the whole length without stopping takes about ten minutes, but nobody here walks it without stopping. I like to come on a weekday evening, when the roof makes the voices echo and the lights of Dotonbori are waiting at the far end.",
    facts: [
      "The street is about 580 m long with roughly 180 shops, according to the Osaka Convention & Tourism Bureau.",
      "About 60,000 people pass through on a weekday, and about 120,000 on weekends and holidays.",
      "The Nagahori canal was filled in long ago, so standing in Shinsaibashi today you won't see a bridge at all.",
      "Daimaru Shinsaibashi was rebuilt in 2019 but kept the facade designed by the architect William Merrell Vories.",
    ],
    travelTips: [
      "Come up from Shinsaibashi station (Midosuji line) at the north end, then just keep walking south to Ebisu Bridge and Dotonbori.",
      "Many drugstores and big shops sell tax-free to foreign visitors — bring your passport.",
      "The whole street is roofed, which makes it the best walk in Osaka on a rainy day.",
    ],
    bestTime: "All year",
    visitDuration: "1.5–2 hours",
    ticket: "",
    openingHours: "The street is open all day; shop hours vary, typically around 10:00–21:00",
  },
  "kuromon-market": {
    name: "Kuromon Market",
    summary: "A covered market about 580 m long in Nipponbashi with some 150 shops, where people come to eat seafood right at the stall.",
    story:
      "Osaka people call Kuromon the city's kitchen. The market began in the late Edo period, when fishmongers gathered in front of the gate of Enmyo-ji temple, and that black-painted gate — kuromon — gave the market its name, even though the temple and its gate burned down in the fire of 1912. Bombed in World War II, the market was rebuilt and now runs about 580 m south from Sennichimae. Its customers used to be chefs from the restaurants of the Minami district buying stock; today most are tourists, and many stalls have put out seats so you can eat on the spot: grilled oysters, crab, sea urchin, sliced tuna, strawberries on skewers. It isn't cheap, but just walking the length past the fish on ice and the Osaka-style patter of the vendors is worth the trip.",
    facts: [
      "The market took shape in the Bunsei era (1818–1831) in front of the gate of Enmyo-ji temple.",
      "The name Kuromon, “black gate”, comes from the temple gate, though the temple burned in 1912 and moved elsewhere.",
      "There are about 150 wholesale and retail shops along a stretch of roughly 580 m.",
      "Osaka people call it “Naniwa's kitchen” — Naniwa is the old name for Osaka.",
    ],
    travelTips: [
      "From Nipponbashi station (Sennichimae and Sakaisuji lines), exit 10 brings you to the end of the market.",
      "Come before noon: many stalls pack up in the afternoon and the best seafood sells out early.",
      "Ask the price first for anything sold by weight or by the piece; eat in the stall's seating, not while walking.",
    ],
    bestTime: "All year",
    visitDuration: "1.5 hours",
    ticket: "",
    openingHours: "Varies by stall; most open roughly 09:00–18:00, and each stall has its own closing days",
  },
  "hozenji-yokocho": {
    name: "Hozenji Yokocho & Mizukake Fudo",
    summary: "Two stone-paved alleys behind Dotonbori, where people splash water over a statue of Fudo Myoo covered in green moss.",
    story:
      "Only a few dozen steps from the neon of Dotonbori, Hozenji Yokocho is a pair of parallel stone-paved alleys, each about 80 m long and around 3 m wide. They grew out of small shops serving visitors to Hozen-ji, a Pure Land temple that moved here in 1637. The bombing of 1945 burned the temple down, but its stone statue of Fudo Myoo survived; people splash water on it each time they pray, moss has slowly covered it, and it is now known as Mizukake Fudo — the water-splashed Fudo. Around it are okonomiyaki and kushikatsu places, tiny bars and long-established restaurants with noren curtains and paper lanterns. In the early 2000s two fires burned part of the alley, and both times the owners rebuilt it to the same narrow width as before. I like to drop by at dusk, when the lanterns have just come on and water is still dripping from the moss.",
    facts: [
      "Hozen-ji temple moved to its current site in 1637.",
      "The Mizukake Fudo statue survived the March 1945 air raid that destroyed the rest of the temple.",
      "The name signs at the two gates were written by the comic actor Fujiyama Kanbi and the rakugo performer Katsura Harudanji III.",
      "The alley is the setting of Oda Sakunosuke's 1940 novel “Meoto Zenzai”.",
    ],
    travelTips: [
      "Scoop a little water, splash it gently on the statue and put your hands together to pray — that is how Osaka people do it.",
      "About a 5-minute walk from Namba station; from Dotonbori, turn south through a small passage and you're there.",
      "The restaurants are small with few seats and mostly open from early evening; when taking photos, don't block the alley or point the camera into the shops.",
    ],
    bestTime: "All year",
    visitDuration: "1 hour",
    ticket: "",
    openingHours: "The alley and the Mizukake Fudo statue are open all day; restaurant hours vary, most from early evening",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  osaka: {
    summary: "Japan's merchant city, where people come to eat, talk loudly and laugh a lot.",
    story:
      "If Kyoto was the court, Osaka was the market: from the Edo period it was “the nation's kitchen”, where rice and goods from all over the country flowed in. That character is intact — Osaka people talk loudly, haggle, crack jokes and eat out more than anywhere else. Osaka Castle recalls the age of Hideyoshi, Dotonbori and Shinsekai are the city's two night-time faces, and Umeda is the Osaka of towers and train stations. Kyoto, Nara and Kobe are all half an hour away by train, so many people use Osaka as their base for the whole Kansai trip.",
    bestTime: "March–May and October–November",
    specialties: ["Takoyaki", "Okonomiyaki", "Kushikatsu"],
  },
};
