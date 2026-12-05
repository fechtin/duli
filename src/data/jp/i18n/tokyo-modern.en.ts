import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "shibuya-crossing": {
    name: "Shibuya Scramble Crossing",
    summary: "The crossing outside Shibuya Station where every light turns green at once and a sea of people pours into the road.",
    story:
      "Wait at the Hachikō exit and you will see the traffic stop in every direction, then people step off the kerb from five sides at once, weaving past each other with hardly a bump. Less than a minute later the road is empty again. The \"scramble\" layout — everyone crossing at the same time — has been here since the 1970s, but it was the giant screens around it and the films shot here that made it a symbol of Tokyo. Right by the station exit is the statue of Hachikō, the dog who kept waiting at the station for nine years after his owner died. Walking across once is nothing special; the thing to see is the crossing from above at rush hour.",
    facts: [
      "The crossing sits right at the Hachikō exit of Shibuya Station.",
      "The pedestrian lights turn green for every direction at once, diagonals included.",
      "The Hachikō statue outside the station is a classic Tokyo meeting point.",
      "The Shibuya Sky deck on Shibuya Scramble Square looks straight down on the crossing (separate ticket).",
    ],
    travelTips: [
      "Watch from above: the upper floors of buildings around the station or the walkway linking the station to Shibuya Mark City.",
      "Best after 18:00 on weekdays, when the screens are lit and the after-work crowd is at its peak.",
      "Don't stop mid-road to film; the pedestrian lights change quickly.",
    ],
    bestTime: "Year-round",
    visitDuration: "1 hour",
    ticket: "",
    openingHours: "Open all day",
  },
  "golden-gai": {
    name: "Shinjuku Golden Gai",
    summary: "Six alleys packed with around two hundred tiny bars, each with room for only a few stools.",
    story:
      "Golden Gai is a few hundred metres from Shinjuku Station yet feels like another world: rows of low two-storey wooden buildings, alleys barely wide enough for two people to pass, and a different bar behind every door. The area grew out of a post-war black market and became the drinking haunt of writers, film directors and musicians. Each bar has its own theme — punk, horror films, literature — and usually seats five or six, so you end up talking to your neighbour whether you meant to or not. Many bars charge a seating fee, and some only serve regulars; read the sign by the door before you go in. I find it most fun after 21:00, when the bars are full and the chatter spills into the alleys.",
    facts: [
      "Golden Gai lies in the Kabukichō district of Shinjuku ward.",
      "The area grew out of a black market after the Second World War.",
      "Most bars have only a few seats, and many charge a cover (seating) fee.",
      "The alleys are private roads; filming or photographing the district as the subject requires permission.",
    ],
    travelTips: [
      "On a first visit, look for bars with a \"No charge\" sign or prices posted in English.",
      "Don't photograph people in the bars or alleys without asking.",
      "Bring cash; many bars don't take cards.",
    ],
    bestTime: "Year-round",
    visitDuration: "2 hours",
    ticket: "No entry fee for the area; many bars charge their own seating fee, varying by bar",
    openingHours: "Most bars open from evening until late; hours and days off vary by bar",
  },
  akihabara: {
    name: "Akihabara Electric Town",
    summary: "A district of electronics, anime and games, with multi-storey buildings that sell just one thing.",
    story:
      "After the war, a market for radio parts sprang up under the railway tracks at Akihabara, and the district has followed each wave of technology since: fridges, computers, then games and anime. Today the main axis is Chūō-dōri, lined with buildings stacked with figures, trading cards, old consoles and gacha machines. The lanes behind the main road still hold tiny parts shops selling resistors one by one, traces of the old market. On Sunday afternoons a stretch of Chūō-dōri closes to cars and becomes a pedestrian street. Even if you aren't into anime, a few floors of retro game shops show you a slice of Japanese pop culture.",
    facts: [
      "Akihabara began as a radio-parts market after the Second World War.",
      "On Sundays, about 570 m of Chūō-dōri becomes a pedestrian street.",
      "The pedestrian street is cancelled in rain, strong wind or bad weather.",
      "The district lies in Chiyoda ward, next to JR Akihabara Station.",
    ],
    travelTips: [
      "The Electric Town exit of the JR station leads straight onto Chūō-dōri.",
      "Bring your passport for tax-free shopping on electronics at the big stores.",
      "Most shops open around 10:00–11:00 — don't come too early.",
    ],
    bestTime: "Year-round",
    visitDuration: "2–3 hours",
    ticket: "",
    openingHours:
      "District open all day; the Chūō-dōri pedestrian street is Sundays only, 13:00–18:00 (April–September), 13:00–17:00 (October–March)",
  },
  "tokyo-skytree": {
    name: "Tokyo Skytree",
    summary: "A 634 m broadcasting tower with two observation decks at 350 m and 450 m.",
    story:
      "Skytree opened in 2012 to take over digital TV broadcasting from the old Tokyo Tower, and became the tallest tower in the world. Its height of 634 m was chosen because, read the old way, the digits say \"mu-sa-shi\", the name of the ancient Musashi province around Tokyo. The lift to the Tembo Deck at 350 m takes under a minute; from there you can continue to the Tembo Galleria, a spiralling glass corridor that climbs to 451 m. On clear winter days you can see Mount Fuji to the southwest. At the foot of the tower are the Solamachi shopping complex and an aquarium, so there is still somewhere to go if it is hazy.",
    facts: [
      "The tower is 634 m tall and opened in May 2012.",
      "Two observation decks: the Tembo Deck at 350 m and the Tembo Galleria at 450 m.",
      "The number 634 reads \"mu-sa-shi\", the name of old Musashi province.",
      "Tembo Galleria tickets are sold only to holders of a Tembo Deck ticket.",
    ],
    travelTips: [
      "Buy online in advance: tickets bought at the 4th-floor counter cost 500 JPY more each.",
      "In winter, go in the morning for the clear skies that show Mount Fuji.",
      "It is about a 20-minute walk from Asakusa across the Sumida River, easy to pair with Sensō-ji.",
    ],
    bestTime: "November–February",
    visitDuration: "1.5–2 hours",
    ticket:
      "Tembo Deck (350 m) from 1,800 JPY; combined with Tembo Galleria (450 m) from 3,000 JPY. Prices vary by date; counter purchases add 500 JPY per ticket",
    openingHours: "10:00–22:00, last entry 1 hour before closing; hours may change by date",
  },
  "tsukiji-outer-market": {
    name: "Tsukiji Outer Market",
    summary: "The street market of seafood and kitchenware that stayed in Tsukiji after the wholesale fish market moved to Toyosu.",
    story:
      "In 2018 the Tsukiji wholesale fish market moved to Toyosu, but the outer market — where chefs buy knives, seaweed, dried fish and roe — stayed put. Early in the morning the shops still put trade buyers first: carts loaded with foam boxes squeeze through the lanes, shopkeepers call out to regulars by name. After 09:00 is when individual visitors come to eat: hot tamagoyaki omelette, grilled scallops, seafood rice bowls, sushi at counters with a handful of seats. The lanes are narrow and crowded, so the market asks you to eat at the stall or in designated spots rather than while walking. I like dropping into the knife shops: many will engrave your name on the blade while you wait.",
    facts: [
      "Tsukiji's inner wholesale market moved to Toyosu in 2018; the outer market still operates.",
      "Before 09:00 is priority time for trade buyers.",
      "Many shops follow the Tokyo central wholesale market's closing days: Sundays, holidays and most Wednesdays.",
      "The market asks visitors to eat inside shops or at the stall, not while walking.",
    ],
    travelTips: [
      "Arrive around 09:00–11:00: shops are fully open and it is not yet as crowded as lunchtime.",
      "Leave luggage in a coin locker; the lanes are too narrow to drag a suitcase.",
      "Check the calendar on the market's website before going on a Wednesday.",
    ],
    bestTime: "Year-round",
    visitDuration: "1.5 hours",
    ticket: "",
    openingHours:
      "06:00–14:00 are the main trading hours (trade buyers have priority before 09:00); many shops close Sundays, holidays and most Wednesdays",
  },
  "teamlab-planets": {
    name: "teamLab Planets TOKYO (Toyosu)",
    summary: "A barefoot digital art museum with knee-deep water rooms and a garden of floating orchids.",
    story:
      "At teamLab Planets you take off your shoes at the entrance and walk barefoot through every work. There is a room of knee-deep water where light koi swim around your legs and burst into flowers when you touch them; a mirrored room hung with thousands of LEDs that pulse like a universe; a room whose soft floor sinks under each step. Outside is a garden of thousands of orchids hanging in mid-air that rise and fall as people move. The Toyosu site was meant to be temporary, has been extended, and is currently scheduled to run until the end of 2027. Wear trousers you can roll up to the knee — short skirts reflect in the mirrored floors.",
    facts: [
      "Open in Toyosu since 7 July 2018, scheduled to run until the end of 2027.",
      "Every work is experienced barefoot; some water areas reach an adult's knees.",
      "Tickets carry a set entry time, and adult prices vary by date.",
      "Re-entry is not allowed once you leave the exhibition.",
    ],
    travelTips: [
      "Buy tickets on the official site a few days ahead; weekend slots sell out early.",
      "Wear trousers that roll up to the knee and avoid short skirts because of the mirrored floors.",
      "Shin-Toyosu Station (Yurikamome line) is about a minute's walk from the entrance.",
    ],
    bestTime: "Year-round",
    visitDuration: "2 hours",
    ticket:
      "Adults from 3,800 JPY (price varies by date), junior high and high school students 2,800 JPY, children 4–12 1,500 JPY, under 4 free",
    openingHours: "08:00–22:00, last entry 1 hour before closing; closes at 20:30 from 31 December to 2 January",
  },
  "harajuku-takeshita": {
    name: "Takeshita Street, Harajuku",
    summary: "A narrow pedestrian street opposite Harajuku Station, packed with clothing shops, kawaii accessories and crepe stands.",
    story:
      "Leave JR Harajuku Station by the Takeshita exit, cross the road, and there is the Takeshita Street gate with a solid stream of people flowing down the slope. The street is only about 350 m long but squeezes in hundreds of small shops: streetwear, candy-coloured accessories, idol merchandise, giant cotton candy and crepe stands rolling cream and strawberries. This is where young Tokyo comes to try out new looks, so watching the passers-by is as much fun as shopping. Turn left a little past the end and you reach Omotesandō, the avenue opened in 1920 as the approach to Meiji Jingu — today its zelkova trees shade big fashion houses in buildings by famous architects, such as Andō Tadao's Omotesando Hills. I like doing Takeshita first and then stepping out onto Omotesandō to breathe, because the two streets feel like two worlds a few hundred steps apart.",
    facts: [
      "Takeshita Street is about 350 m long and starts right opposite the Takeshita exit of JR Harajuku Station.",
      "From 11:00 to 18:00 bollards rise and the street is for pedestrians only.",
      "Omotesandō avenue opened in 1920 as the approach to Meiji Jingu.",
      "Andō Tadao's Omotesando Hills stands on the site of the old Dōjunkai apartments.",
    ],
    travelTips: [
      "The street is very crowded; the shopping association asks you to keep left and walk in one direction.",
      "Come before noon on a weekday for an easy stroll; Sunday afternoons are the busiest.",
      "If someone tries to recruit or sell to you on the street, decline politely and keep walking; street touting is banned here.",
    ],
    bestTime: "Year-round",
    visitDuration: "2 hours",
    ticket: "",
    openingHours: "Street open all day; pedestrian-only 11:00–18:00, shop hours vary by shop",
  },
  "tokyo-tower": {
    name: "Tokyo Tower",
    summary: "A 333 m orange-and-white steel tower built in 1958, with observation decks at 150 m and 250 m.",
    story:
      "Tokyo Tower was completed in 1958, while the city was still rebuilding after the war, and for half a century it was the capital's main broadcasting antenna. Its shape recalls the Eiffel Tower but it is taller, and the international orange and white paint follows aviation safety rules rather than taste. The Main Deck at 150 m has glass floor panels looking straight down to the foot of the tower; to reach the Top Deck at 250 m you need a separate tour ticket. Skytree is almost twice as tall, but here you are in the middle of the city, closer to the Roppongi towers and Tokyo Bay. I like looking at the tower from outside just as much: in the evening, with the lights on, the view from the gate of Zōjō-ji temple right below is one of the most familiar frames in Tokyo.",
    facts: [
      "The tower is 333 m tall and was completed in 1958.",
      "Two observation decks: the Main Deck at 150 m and the Top Deck at 250 m.",
      "The international orange and white colours follow aviation safety rules.",
      "Main digital TV broadcasting moved to Tokyo Skytree in 2013.",
    ],
    travelTips: [
      "Buy the Top Deck Tour online: it is 200 JPY cheaper than at the counter.",
      "Pair it with Zōjō-ji temple at the foot of the tower; photograph the tower from the temple grounds at dusk.",
      "Akabanebashi Station (Ōedo line) is about a 5-minute walk away.",
    ],
    bestTime: "Year-round",
    visitDuration: "1.5 hours",
    ticket:
      "Main Deck: adults 1,500 JPY, high school students 1,200 JPY, elementary and junior high 900 JPY; Top Deck Tour adults 3,300 JPY online, 3,500 JPY at the counter",
    openingHours: "Main Deck 09:00–23:00 (last entry 22:30); Top Deck Tour 09:00–22:45 (last entry 22:15)",
  },
  "tocho-observatory": {
    name: "Tokyo Metropolitan Government Building Observation Decks",
    summary: "Two free observation decks on the 45th floor of the city hall in Shinjuku, 202 m up.",
    story:
      "Tokyo's city hall in Shinjuku was designed by Tange Kenzō and completed in 1990, its twin towers looking like a Gothic cathedral in glass and stone. On the 45th floor of each tower is an observation deck 202 m up, and what draws people here is simple: entry is free. You pass a security check on the ground floor and ride a lift straight up in under a minute. From the top you look out over the Shinjuku skyscrapers and, further off, Skytree and Tokyo Tower; on a clear winter morning you can see Mount Fuji to the west. The South deck has a piano decorated with Kusama Yayoi's polka dots that anyone may sit down and play. In the evening the building's facade becomes a giant light projection, worth watching from the plaza below.",
    facts: [
      "The building was designed by Tange Kenzō and completed in 1990.",
      "The North and South decks are both on the 45th floor, 202 m up, and free to enter.",
      "The South deck has a \"memories piano\" decorated by Kusama Yayoi that visitors may play.",
      "Each deck closes two days a month on its own schedule, so one is almost always open.",
    ],
    travelTips: [
      "Go to the South deck in the evening; the North deck only admits visitors until 17:00.",
      "Clear winter mornings give the best chance of seeing Mount Fuji.",
      "Bags are checked at the entrance; Tochōmae Station (Ōedo line) is right under the building.",
    ],
    bestTime: "November–February",
    visitDuration: "1 hour",
    ticket: "",
    openingHours:
      "South deck entry 09:30–21:30, closed 1st and 3rd Tuesdays; North deck entry 09:30–17:00, closed 2nd and 4th Mondays (if a holiday, closed the next weekday); both closed 29–31 December, 2–3 January and on building inspection days",
  },
  ginza: {
    name: "Ginza",
    summary: "Tokyo's most upmarket shopping district, where Chūō-dōri closes to cars at weekends and becomes a pedestrian street.",
    story:
      "The name Ginza means \"silver mint\": in 1612 the shogunate moved its silver coin mint here, and the district has kept the name ever since. After a great fire in 1872 Ginza was rebuilt in Western-style brick and became the place where Tokyo came to see what was new. Its heart is still the Ginza 4-chome crossing with the Wakō clock tower, surrounded by long-established department stores, luxury boutiques and Ginza Six. A few minutes' walk east is the Kabuki-za theatre, where you can buy a ticket for a single act. I like it best on Saturday and Sunday afternoons: when the Wakō clock strikes noon, Chūō-dōri closes to traffic and the whole avenue becomes a promenade between the two rows of buildings.",
    facts: [
      "The name Ginza comes from the silver mint moved here in 1612.",
      "The Wakō clock tower at the Ginza 4-chome crossing is the symbol of the district.",
      "The pedestrian street runs about 1,100 m along Chūō-dōri, from Ginza-dōri-guchi to Ginza 8-chome.",
      "The pedestrian street may be cancelled in bad weather or at the police's discretion.",
    ],
    travelTips: [
      "Come on a Saturday, Sunday or holiday after 12:00 to stroll the pedestrian street.",
      "Bring your passport for tax-free shopping at department stores and big shops.",
      "Pair it with a morning at the Tsukiji Outer Market, about a 15-minute walk away.",
    ],
    bestTime: "Year-round",
    visitDuration: "2–3 hours",
    ticket: "",
    openingHours:
      "District open all day; Chūō-dōri pedestrian street on Saturdays, Sundays and holidays, 12:00–18:00 (April–September), 12:00–17:00 (October–March)",
  },
  "shibuya-sky": {
    name: "SHIBUYA SKY",
    summary: "An open-air rooftop on top of Shibuya Scramble Square, looking straight down on the Shibuya crossing.",
    story:
      "Shibuya Sky opened at the end of 2019 on top of Shibuya Scramble Square, the tallest building in Shibuya. You buy your ticket on the 14th floor, ride a darkened lift with light effects to the 45th, then take an escalator out onto an open-air roof about 229 m up. There is no window in front of you as at other observatories: just a low glass railing, the wind, and the whole city spread out on every side. The \"Sky Edge\" corner is where everyone queues for photos, and from the edge you look down on the Shibuya crossing, its criss-crossing crowds as small as ants. Sunset slots sell out first; I think they are worth booking a few weeks ahead, then staying until the city lights come on.",
    facts: [
      "Opened in November 2019 on Shibuya Scramble Square.",
      "The Sky Stage rooftop is about 229 m up and completely open to the air.",
      "Bags, hats and anything that could blow away are not allowed on the roof; they go in lockers.",
      "The rooftop may close in rain, strong wind or bad weather.",
    ],
    travelTips: [
      "Book online a few weeks ahead if you want a sunset slot.",
      "Counter tickets cost more and are not sold if online tickets have sold out.",
      "Bring a jacket: the roof is much windier and colder than the street.",
    ],
    bestTime: "Year-round",
    visitDuration: "1.5 hours",
    ticket:
      "Adults online 2,700 JPY (entry before 15:00), 3,400 JPY (from 15:00); at the counter 3,000/3,700 JPY. Children under 5 free",
    openingHours: "10:00–22:30, last entry 21:20; closed 1 January, occasionally closed or shortened at short notice",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {};
