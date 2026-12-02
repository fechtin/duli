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
};

export const provinces: Record<string, ProvinceTranslation> = {};
