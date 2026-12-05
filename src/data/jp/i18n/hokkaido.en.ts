import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "sapporo-odori-park": {
    name: "Odori Park",
    summary: "A 1.5 km strip of park cutting across central Sapporo, home to the Snow Festival every February.",
    story:
      "Odori runs straight from the Sapporo TV Tower at its eastern end to the rose garden on West 12, each block in a different style: lawns, fountains, flower beds, rows of lilac. The city was laid out on a grid, and this strip once divided the government quarter to the north from the residential streets to the south. In summer people in Sapporo eat lunch on the grass and drink at the open-air beer gardens; in November and December the trees are wrapped in lights for the White Illumination. The peak is early February, when the Sapporo Snow Festival raises snow and ice sculptures the size of buildings along the whole park. Go up the TV Tower's observation deck at dusk and you see the line of lights running straight towards the mountains.",
    facts: [
      "The park is about 1.5 km long and about 7.8 hectares, from West 1 to West 12.",
      "It holds about 4,700 trees of 92 species.",
      "The 2027 Sapporo Snow Festival runs from 4 to 11 February.",
      "The Sapporo TV Tower at the eastern end has an observation deck open 09:00–22:00.",
    ],
    travelTips: [
      "For Snow Festival week, book a room months ahead; Sapporo hotel prices jump that week.",
      "The pavements ice over in winter: wear shoes with grip or buy slip-on cleats at a convenience store.",
      "The TV Tower deck costs 1,200 JPY; in winter, going up after 16:00 catches the lights coming on.",
    ],
    bestTime: "February and June–August",
    visitDuration: "1 hour",
    ticket: "Park free; TV Tower observation deck 1,200 JPY (elementary and junior high 600 JPY)",
    openingHours: "Open all day; TV Tower observation deck 09:00–22:00 (last entry 21:50)",
  },
  "otaru-canal": {
    name: "Otaru Canal",
    summary: "An old harbour canal, 1,140 m long, with Taisho-era stone warehouses on one side and a gas-lit promenade on the other.",
    story:
      "In the early 20th century big ships anchored off Otaru and barges carried the cargo ashore; to give the barges more quay, the city reclaimed land from the sea and created this canal, finished in 1923. Because it was built out into the sea rather than dug inland, it curves gently instead of running straight. Once the port had modern piers the canal lost its job, and for more than ten years the city argued over whether to fill it in for a road. The result in 1986 was a compromise: half the width was filled, the other half became a stone promenade with 63 gas lamps. The stone warehouses along the water are now restaurants, beer halls and glass workshops. Go at dusk, when the gas lamps have just come on and the water still holds some light — that is when the canal looks its best.",
    facts: [
      "The canal was completed in 1923 by reclaiming land from the sea, not by digging.",
      "It is 1,140 m long; the roadside section is 20 m wide, while the North Canal keeps its original 40 m.",
      "In 1986 half its width was filled in for a road after more than a decade of debate.",
      "The promenade along the canal has 63 gas lamps.",
    ],
    travelTips: [
      "Start at Asakusa-bashi bridge, about a 10-minute walk from JR Otaru station; it is also the busiest photo spot.",
      "Carry on to the North Canal to see the section that keeps its old width — far quieter.",
      "In early February the Snow Light Path festival lines the canal with candles in snow; it pairs well with the Sapporo Snow Festival.",
    ],
    bestTime: "February and June–September",
    visitDuration: "2 hours",
    ticket: "",
    openingHours: "Open all day",
  },
  "mount-hakodate": {
    name: "Mount Hakodate",
    summary: "A 334 m peak at the tip of the peninsula, looking down on Hakodate pinched between two bays.",
    story:
      "Hakodate sits on a narrow neck of land linking the mountain to the mainland, with sea on both sides, so from the top you see the city pinched in like an hourglass. At night that band of lights lies between two sheets of black sea, which is why Japanese people rank this among the best night views in the country. The ropeway from the foot to the summit takes a few minutes and runs until 22:00 in summer. The summit is busiest in the half-hour around sunset; many people come early to watch the sky turn from blue to violet as the lights come on. I like to stay after the crowds go down: the wind is cold, but the railing is empty.",
    facts: [
      "Mount Hakodate is 334 m high.",
      "The ropeway runs 10:00–22:00 from 20 April to 30 September and 10:00–21:00 from 1 October to 19 April.",
      "The road up the mountain closes in winter; for 2026–2027 from 9 November to around 12 April.",
      "In summer and autumn, private and rental cars are banned from the mountain in the evening.",
    ],
    travelTips: [
      "Go up about 30 minutes before sunset to get a place at the railing; check that day's sunset time.",
      "Bring a jacket even in summer: the summit wind is noticeably colder than the streets below.",
      "Don't drive up in the evening, as private cars are banned; take the ropeway, whose base station is a few minutes' walk from the Motomachi old quarter.",
    ],
    bestTime: "Year-round; evenings",
    visitDuration: "1.5 hours",
    ticket: "Ropeway round trip 1,800 JPY (children 900 JPY), one way 1,200 JPY",
    openingHours:
      "10:00–22:00 (20 Apr–30 Sep, last car up 21:30), 10:00–21:00 (1 Oct–19 Apr, last car up 20:30); closes 19:00 on 31 Dec–3 Jan; shorter hours on some maintenance days",
  },
  goryokaku: {
    name: "Goryokaku",
    summary: "A Western-style five-pointed star fort, where the last battle of the Boshin civil war ended.",
    story:
      "The shogunate built Goryokaku in the mid-19th century to protect the Hakodate magistrate's office after the port opened to foreign ships, copying the star forts of Europe. Only a few years later, former shogunate forces led by Enomoto Takeaki seized the fort and held out here until they surrendered in 1869 — the Battle of Hakodate closed the Boshin War. From the ground Goryokaku is just moats and stone walls; you need to go up the Goryokaku Tower next door to see the star shape clearly. In the middle of the grounds, the magistrate's office (Hakodate Bugyosho) was rebuilt in 2010 using traditional carpentry. In late April and early May, the cherry trees along the moat bloom into a pink star seen from the tower.",
    facts: [
      "The fort has five star points, in the style of a European bastion fort.",
      "The Battle of Hakodate ended in 1869 when Enomoto's forces surrendered here.",
      "The Hakodate Bugyosho magistrate's office was rebuilt in the centre of the fort in 2010.",
      "The Goryokaku Tower observation deck currently costs 1,200 JPY; prices change from 1 April 2027.",
    ],
    travelTips: [
      "Go up the tower first to see the star shape, then come down and walk around the moat.",
      "You take your shoes off inside the Bugyosho and there is nowhere to leave large bags; keep suitcases at the hotel.",
      "In cherry season (usually late April–early May) the tower queue is long; arrive at 09:00.",
    ],
    bestTime: "April–May and October–November",
    visitDuration: "2 hours",
    ticket:
      "Park free; Goryokaku Tower 1,200 JPY (junior and senior high 900 JPY, elementary 600 JPY); Bugyosho 500 JPY (students 250 JPY)",
    openingHours:
      "Tower 09:00–18:00; Bugyosho 09:00–18:00 (April–October), 09:00–17:00 (November–March), closed 31 Dec–3 Jan; fort grounds open from 05:00",
  },
  "noboribetsu-jigokudani": {
    name: "Noboribetsu Jigokudani (Hell Valley)",
    summary: "An old volcanic crater seething with sulphur steam, the hot-water source for the whole Noboribetsu onsen town.",
    story:
      "Jigokudani is an explosion crater about 450 m across, its ground yellow-grey, steam shooting from dozens of vents. People of old looked at it and called it the home of demons, which is why red and blue oni statues stand all over town. Every day it pours out about 10,000 tonnes of hot water of many mineral types, piped down to the hotels and inns below. A boardwalk takes you into the middle of the valley, then a forest trail climbs to Oyunuma, a grey, steaming pond whose floor spouts sulphur water at about 130°C. Carry on down the Oyunuma stream and you can soak your feet in a natural hot river in the middle of the woods. The rotten-egg smell clings to your clothes for a while, but after the footbath you'll forget it.",
    facts: [
      "Jigokudani is an explosion crater about 450 m across, covering about 11 hectares.",
      "The area pours out about 10,000 tonnes of hot water a day, supplying the onsen town.",
      "The floor of Oyunuma spouts sulphur water at about 130°C; the surface is about 40–50°C.",
      "From June to September, on some evenings, the Oni-hanabi demon fireworks are held at the Jigokudani viewpoint (500 JPY).",
    ],
    travelTips: [
      "Stay a night in town: most hotels bathe in water piped straight from this valley.",
      "Wear walking shoes for the trail up to Oyunuma; in winter it gets slippery and the Oyunuma car park closes.",
      "On Oni-hanabi nights the viewpoint is ticket-only from about 18:30 — check the dates if you plan an evening walk.",
    ],
    bestTime: "October–November (autumn leaves)",
    visitDuration: "1.5 hours",
    ticket: "Free; car park 500 JPY per day (shared with the Oyunuma car park, except in winter)",
    openingHours: "Open all day",
  },
  "lake-toya": {
    name: "Lake Toya",
    summary: "A round caldera lake with an island in the middle, next to the still-active Mount Usu volcano.",
    story:
      "Lake Toya fills the basin of a huge eruption about 110,000 years ago; it is almost round, with the Nakajima islands floating in the middle. On the south shore, Mount Usu is still alive: it last erupted in 2000, and the walking trail around the old crater keeps houses and roads broken where the ground heaved up. Nearby is Showa-shinzan, a mountain that rose out of farmland in the years 1943–1945. The Toyako onsen town sits at the water's edge, and from late April to the end of October there are fireworks every night, launched from a boat on the lake. You can soak in an open-air bath and watch them from your room.",
    facts: [
      "The lake was formed by an eruption about 110,000 years ago.",
      "The lake and Mount Usu are part of the Toya-Usu UNESCO Global Geopark.",
      "In 2026 the fireworks run every night from 28 April to 31 October at 20:45, for about 20 minutes.",
      "Showa-shinzan rose from flat ground between 1943 and 1945.",
    ],
    travelTips: [
      "Stay overnight in Toyako to see the fireworks; watching from the lakeshore is free.",
      "Visit the 2000 eruption trail to see roads snapped where the ground rose.",
      "Rent a car if you want to circle the lake and go up Mount Usu; buses are sparse, especially in winter.",
    ],
    bestTime: "May–October",
    visitDuration: "Half a day",
    ticket: "",
    openingHours: "Open all day; fireworks at 20:45 every night from 28 April to 31 October 2026 (cancelled in strong wind)",
  },
  "hakodate-morning-market": {
    name: "Hakodate Morning Market",
    summary: "A seafood market right beside Hakodate station, where breakfast is a bowl of rice heaped with squid, crab, sea urchin and salmon roe.",
    story:
      "The Hakodate Morning Market began just after the war, in 1945, when farmers sold vegetables standing in front of the station; after a few moves it settled in 1956 on its present site next to Hakodate station. In its heyday in the early 1960s it had about 400 stalls and was called the city's kitchen. Today most customers are visitors, but the seafood is still worth seeking out: hairy crab, sea urchin, salmon roe and above all squid — Hakodate's emblematic fish. In the Ekini market there is a squid-fishing pool: you catch a live squid yourself and the stallholder slices it straight into translucent sashimi, the strips still moving on the plate. Donburi Yokochō gathers the seafood rice bowl restaurants, each with photos of every bowl outside. I go early, before 8, while the sellers are still calling out and the stock is full; towards noon many stalls start packing up.",
    facts: [
      "The market began in 1945, when farmers sold vegetables standing in front of Hakodate station.",
      "The market moved to its present site in 1956.",
      "In the early 1960s the market had about 400 stalls.",
      "Squid is the emblematic fish of Hakodate city; the Ekini market has a live squid-fishing pool.",
    ],
    travelTips: [
      "It is only a few minutes' walk from JR Hakodate station, handy for breakfast before catching a train.",
      "Crab is priced by weight: ask the price clearly before letting the seller weigh or boil one.",
      "Many stalls close on Wednesdays; some restaurants stay open later than the market stalls.",
    ],
    bestTime: "Year-round; early morning",
    visitDuration: "1.5 hours",
    ticket: "",
    openingHours: "05:00 to about 14:00 (May–December), 06:00 to about 14:00 (January–April); hours and closing days vary by stall",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  hokkaido: {
    summary: "Japan's northernmost island, where winter means real snow and summer means flower fields and volcanic lakes.",
    story:
      "Hokkaido is more than twice the size of Kyushu yet has less than half Tokyo's population, and it was only settled on a large scale from the late 19th century, after centuries as the land of the Ainu. So cities here are laid out in grids with wide streets, farms stretch far, and distances between places are measured in hours of driving. Winter brings deep snow: Sapporo builds its Snow Festival and the island's north-east coast welcomes drift ice; summer is cool, and Furano and Biei turn purple with lavender. The food is simple and hard to forget: crab, sea urchin, grilled mutton, miso ramen. If you only have a few days, pick one area — Sapporo and Otaru, Hakodate, or the volcanic lakes of the east — because covering the whole island takes a week.",
    bestTime: "February and June–September",
    specialties: ["Jingisukan grilled mutton", "Sapporo miso ramen", "Seafood rice bowl (kaisen-don)"],
  },
};
