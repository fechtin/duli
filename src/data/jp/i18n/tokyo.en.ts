import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  sensoji: {
    name: "Sensō-ji Temple (Asakusa)",
    summary: "Tokyo's oldest temple, entered through the Kaminarimon gate and its giant red lantern.",
    story:
      "According to the temple's own legend, in 628 two fishermen hauled a small statue of Kannon out of the Sumida River in their net, and Sensō-ji was built to house it. Today you walk in through the Kaminarimon gate, along Nakamise, a lane selling ningyō-yaki cakes, paper fans and souvenirs, then through the Hōzōmon gate to the main hall. In front of the hall stands a large incense burner, and people waft the smoke over their heads for a clear mind. Most of the temple was destroyed by bombing in 1945 and rebuilt in concrete, but the rhythm of the place is old: drawing an omikuji fortune, rinsing your hands, a quick bow and a prayer. My favourite moment is after the main hall closes, when the lanterns are still lit and the crowds have thinned.",
    facts: [
      "The temple dates its founding to 628, making it the oldest in Tokyo.",
      "The Kaminarimon gate hangs a large red lantern, flanked by statues of the gods of wind and thunder.",
      "Nakamise street links the Kaminarimon with the Hōzōmon gate.",
      "Sanja Matsuri, the festival of Asakusa Shrine next door, is held every May.",
    ],
    travelTips: [
      "Arrive before 08:00 to photograph the Kaminarimon without crowds; the Nakamise stalls open later.",
      "Asakusa Station (Ginza or Asakusa line) is a few minutes' walk from the gate.",
      "If you draw a bad omikuji, tie it to the rack in the temple grounds instead of taking it home.",
    ],
    bestTime: "March–April and November",
    visitDuration: "1.5 hours",
    ticket: "",
    openingHours: "Grounds open all day; main hall 06:00–17:00, from 06:30 October–March",
  },
  "meiji-jingu": {
    name: "Meiji Jingu Shrine",
    summary: "The Shinto shrine to Emperor Meiji, tucked inside a planted forest between Harajuku and Yoyogi.",
    story:
      "Step through the wooden torii at the Harajuku entrance and within minutes the traffic noise is gone; you are on a broad gravel path through woodland. The forest is not natural: when the shrine was built in 1920 to enshrine Emperor Meiji and Empress Shōken, trees were sent from all over Japan and planted here. Along the approach is a wall of sake barrels donated by breweries, and opposite it a row of French wine barrels, a nod to the Meiji era's opening to the West. On weekends you will often see a Shinto wedding procession cross the courtyard, the bride in white kimono under a red parasol. Inside the forest is also the Gyoen garden, with the Kiyomasa well and an iris field that blooms in June.",
    facts: [
      "Founded in 1920, the shrine enshrines Emperor Meiji and Empress Shōken.",
      "The shrine forest was planted with trees donated from across the country.",
      "Gate times change by month, following sunrise and sunset.",
      "The Gyoen garden inside charges a separate 500 JPY maintenance fee.",
    ],
    travelTips: [
      "Enter from Harajuku or Meiji-jingumae station and leave by the Yoyogi side to continue to Shinjuku.",
      "Early weekend mornings are the likeliest time to see a wedding; keep your distance when taking photos.",
      "Go in June if you want to see the iris field in the Gyoen garden.",
    ],
    bestTime: "June and November",
    visitDuration: "1.5 hours",
    ticket: "Free; the Gyoen garden inside is 500 JPY",
    openingHours:
      "Gates follow the sun: around 06:40–16:00 in December, around 05:00–18:30 in June; Gyoen garden 09:00–16:30 (until 16:00 November–February), open every day",
  },
  "imperial-palace-east-gardens": {
    name: "East Gardens of the Imperial Palace",
    summary: "The core of old Edo Castle, now a free garden just behind Tokyo Station.",
    story:
      "Where the Emperor lives today was once Edo Castle, seat of the Tokugawa shoguns for more than two hundred years. Most of the grounds are closed to the public, but the eastern Honmaru and Ninomaru enclosures are open as a garden. You enter through the Ōtemon gate, pass tightly fitted mortarless stone walls and the surviving wooden guardhouses, and climb to the wide lawn where the main palace once stood. In the north corner is the base of the castle keep: the tower burned in 1657 and was never rebuilt, leaving only the stone platform to climb for the view. The Ninomaru Japanese garden, with its carp pond, is at its best when the azaleas bloom.",
    facts: [
      "The garden covers the Honmaru, Ninomaru and Sannomaru enclosures of Edo Castle.",
      "The castle keep burned in 1657; only its stone base remains.",
      "Managed by the Imperial Household Agency, the garden is free and needs no reservation.",
      "The three entrances are the Ōtemon, Hirakawamon and Kitahanebashimon gates.",
    ],
    travelTips: [
      "The garden is closed on Mondays and Fridays — check the calendar before you go.",
      "From Tokyo Station it is about a 10-minute walk to the Ōtemon gate.",
      "In winter, enter before 15:30, as the garden closes at 16:00.",
    ],
    bestTime: "March–April and November",
    visitDuration: "1.5 hours",
    ticket: "",
    openingHours:
      "09:00–16:00 (November–February), longest 09:00–18:00 (15 April–31 August); last entry 30 minutes before closing. Closed Mondays, Fridays, 28 December–3 January and on event days",
  },
  "ueno-park": {
    name: "Ueno Park",
    summary: "One of Japan's first public parks, gathering museums, a zoo, shrines and a lotus pond.",
    story:
      "Ueno is where Tokyo goes to see the cherry blossoms in the largest numbers: in March and April the main avenue is lined with blue tarps, and office groups stake out spots from the morning. Outside blossom season the park is a museum cluster: the Tokyo National Museum, the National Museum of Nature and Science, the National Museum of Western Art designed by Le Corbusier, plus Ueno Zoo. To the south lies Shinobazu Pond, where in summer lotus leaves cover almost the whole surface, with the Benten hall on an island in the middle. The land once belonged to Kan'ei-ji temple, which burned in a battle in 1868 before the grounds became a park. The statue of Saigō Takamori walking his dog at the southern entrance is a classic Tokyo meeting point.",
    facts: [
      "Opened in 1873, it is one of Japan's first public parks.",
      "Ueno Zoo, inside the park, opened in 1882 and is the oldest zoo in Japan.",
      "The National Museum of Western Art (Le Corbusier) is part of the World Heritage listing of his works.",
      "Shinobazu Pond has a Benten hall on a small island.",
    ],
    travelTips: [
      "In cherry blossom season, arrive before 09:00 if you want room to move.",
      "The Park Exit of JR Ueno Station leads straight into the park.",
      "Do a museum in the morning and Shinobazu Pond in the afternoon.",
    ],
    bestTime: "March–April and July–August",
    visitDuration: "2 hours",
    ticket: "",
    openingHours: "Open all day; the museums and zoo in the park keep their own hours",
  },
  "tokyo-national-museum": {
    name: "Tokyo National Museum",
    summary: "Japan's oldest museum, holding national treasures from samurai swords to painted scrolls.",
    story:
      "If you visit only one museum in Tokyo, make it this one. The Honkan, with its Japanese tiled roof, walks you through Japanese art from Jōmon pottery to the Edo period: swords, samurai armour, kimono, folding screens and ukiyo-e woodblock prints. Fragile works on silk and paper rotate every few weeks, so a return visit shows you something different. Behind it is the Gallery of Hōryū-ji Treasures, a dark, quiet modern building displaying small gilt-bronze Buddhas offered to Hōryū-ji in Nara from the 7th century. Seeing the whole complex easily takes an afternoon.",
    facts: [
      "Founded in 1872, it is the oldest museum in Japan.",
      "The main Honkan building was completed in 1938.",
      "The Gallery of Hōryū-ji Treasures shows objects once owned by Hōryū-ji in Nara.",
      "Visitors under 18 and aged 70 or over enter the collection galleries for free.",
    ],
    travelTips: [
      "It stays open until 20:00 on Fridays and Saturdays — evenings are much quieter.",
      "Special exhibitions are ticketed separately and often need a timed booking when busy.",
      "Bring your passport if you are under 18 or over 70 to get free entry.",
    ],
    bestTime: "Year-round",
    visitDuration: "2–3 hours",
    ticket: "1,000 JPY (university students 500 JPY; free under 18 and 70 or over); special exhibitions extra",
    openingHours:
      "09:30–17:00, until 20:00 on Fridays and Saturdays; last entry 30 minutes before closing. Closed Mondays (or the next weekday when Monday is a holiday) and over the year end",
  },
  yanaka: {
    name: "Yanaka Old Town",
    summary: "A corner of old Tokyo the bombs and earthquake mostly spared: small temples, a cherry-lined cemetery, a shopping street with cats.",
    story:
      "Yanaka is one of the few parts of Tokyo that came through both the 1923 earthquake and the 1945 bombing without burning down, so its low wooden houses, narrow lanes and dozens of small temples are still standing. From Nippori Station you walk through Yanaka Cemetery — in April the road through it becomes a tunnel of cherry blossom — and down the Yūyake Dandan steps. At the bottom is Yanaka Ginza, a street of about 170 m selling croquettes, candied sweet potato and grilled rice crackers. The area is known for cats: seven wooden cat figures sit on roofs and shop signs, and finding them all is said to bring luck. Wander on into Nezu and Sendagi and you have a whole afternoon with no plan needed.",
    facts: [
      "Yanaka was largely spared by the 1923 Great Kantō Earthquake and the 1945 bombing.",
      "Yanaka Ginza is about 170 m long with around 60 shops.",
      "The Yūyake Dandan steps link the shopping street with Nippori Station and are famous at sunset.",
      "Yanaka Cemetery holds the graves of many notable figures of the Edo and Meiji eras.",
    ],
    travelTips: [
      "Get off at Nippori (West Exit), walk through the cemetery, then on to Yūyake Dandan.",
      "Go from midday into the afternoon; each shop keeps its own hours and days off, so don't arrive too late.",
      "Don't eat while walking along the shopping street; eat standing at the stall where you bought it.",
    ],
    bestTime: "March–April and October–November",
    visitDuration: "2–3 hours",
    ticket: "",
    openingHours: "Open all day; shops on Yanaka Ginza keep their own hours",
  },
  "shinjuku-gyoen": {
    name: "Shinjuku Gyoen National Garden",
    summary: "A large garden in Shinjuku blending Japanese, English and French styles — central Tokyo's most relaxed cherry blossom spot.",
    story:
      "Shinjuku Gyoen was the Edo-period residence of the Naitō lords, later an imperial garden, and opened to the public only in 1949. It combines three styles: a Japanese garden with ponds and teahouses, broad English landscape lawns, and French-style rows of clipped plane trees. There is also a large greenhouse of tropical plants and orchids. What sets it apart from Ueno is that it charges admission and bans alcohol, so blossom season is busy but not rowdy — people spread out mats and read, children run on the grass. Many cherry varieties are planted side by side, so the blossom season here lasts longer than elsewhere.",
    facts: [
      "The garden combines three styles: Japanese, English landscape and formal French.",
      "The grounds were the residence of the Naitō family in the Edo period.",
      "Open to the public since 1949, it is managed by the Ministry of the Environment.",
      "Alcohol is not allowed in the garden.",
    ],
    travelTips: [
      "Closed on Mondays except during cherry blossom season (25 March–24 April) and the chrysanthemum display (1–15 November).",
      "On blossom-season weekends you may need to book ahead; transit IC cards work at the gates.",
      "Shinjuku Gate is nearest Shinjuku-gyoemmae Station; Sendagaya Gate is nearest JR Sendagaya.",
    ],
    bestTime: "March–April and November",
    visitDuration: "2 hours",
    ticket: "500 JPY (250 JPY for 65 and over and for high school students and above; free for junior high and younger)",
    openingHours:
      "09:00–16:30 (1 October–14 March), 09:00–18:00 (15 March–30 September), 09:00–19:00 (11 June–31 July); last entry 30 minutes before closing. Closed Mondays (except blossom and chrysanthemum seasons) and 29 December–3 January",
  },
  "mount-takao": {
    name: "Mount Takao",
    summary: "A 599 m mountain under an hour by train from Shinjuku, with Yakuō-in temple and trails for every fitness level.",
    story:
      "Takao is where Tokyo goes hiking at the weekend: the Keiō line runs from Shinjuku straight to the foot of the mountain, and from there several numbered trails lead to the summit. Trail 1 is paved and paired with a cable car and chairlift, so older people and children can make it up too. Halfway up is Yakuō-in temple, home to the long-nosed mountain spirit Tengu, whose statues stand all over the grounds. On a clear day you can see Mount Fuji from the top, most sharply in winter. In late November the whole slope turns red with maples, which is also the busiest time of the year.",
    facts: [
      "The mountain is 599 m high and lies in Meiji no Mori Takao Quasi-National Park.",
      "Yakuō-in temple on the mountain venerates the Tengu mountain spirit.",
      "The cable car ride takes about 6 minutes, the chairlift about 12.",
      "On clear days Mount Fuji is visible from the summit.",
    ],
    travelTips: [
      "Take the Keiō line from Shinjuku to Takaosanguchi Station, about an hour.",
      "Go up by cable car and come down Trail 6 along the stream to avoid the crowds.",
      "On autumn-leaf weekends arrive before 08:00; bring food, as the summit stalls have long queues.",
    ],
    bestTime: "November and April–May",
    visitDuration: "Half a day",
    ticket: "Hiking is free; cable car or chairlift 490 JPY one way, 980 JPY return (children 250/500 JPY)",
    openingHours:
      "Trails open all day; cable car from 08:00 with the last run varying by season (around 17:15 in winter, 18:00 in April–May), chairlift from 09:00",
  },
  "yoyogi-park": {
    name: "Yoyogi Park",
    summary: "A large park next to Meiji Jingu where Tokyo spreads out picnic mats, goes jogging and watches weekend performers.",
    story:
      "Yoyogi was once an army drill ground, then after the war a US military housing estate called Washington Heights, then the athletes' village for the 1964 Olympics, and only became a park in 1967. Today it is one of the biggest lawns in central Tokyo: at weekends people spread out mats for lunch, rehearse dances, play drums and walk their dogs. Near the Harajuku gate on Sunday mornings there is often a group of rockabilly dancers with slicked-back hair and leather jackets, dancing to a cassette player. Spring brings cherry blossoms, and in late November the ginkgo avenue turns bright yellow. Across the road is the event plaza, which often hosts food festivals from different countries at weekends. I like pairing Yoyogi with Meiji Jingu next door: on one side a quiet sacred forest, on the other the place where Tokyo lets its hair down.",
    facts: [
      "The site was an army drill ground, the US Washington Heights housing estate and the 1964 Olympic athletes' village.",
      "The park holds a monument to the first powered flight in Japan, in 1910.",
      "The park is open all day and free to enter; some facilities inside charge separately.",
      "The event plaza across the road often hosts festivals at weekends.",
    ],
    travelTips: [
      "Enter by the Harajuku gate, a few minutes' walk from JR Harajuku Station.",
      "From late November to early December, walk the ginkgo avenue near the Harajuku gate.",
      "Bring a mat and food if you want to picnic; take your rubbish home.",
    ],
    bestTime: "March–April and November",
    visitDuration: "1.5–2 hours",
    ticket: "",
    openingHours: "Open all day; the service centre and facilities close over the New Year holidays",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  tokyo: {
    summary: "A capital where Edo-era temples sit a few train stops from one of the busiest crossings in the world.",
    story:
      "Tokyo has no single centre but dozens of districts, each with its own character: Asakusa and Yanaka keep the old-town pace, Shibuya and Shinjuku stay lit late into the night, Akihabara sells electronics and anime, and Ueno gathers its museums into one park. The city was once called Edo, seat of the Tokugawa shoguns, and was renamed Tokyo when the Emperor moved here in 1868. It was flattened twice — by the 1923 earthquake and the 1945 bombing — so most of what you see is new, but the narrow lanes, street-corner shrines and eight-seat eateries are still there. Trains take you everywhere to the minute; one IC card is all you need. For a change of air, Mount Takao is an hour by train from Shinjuku.",
    bestTime: "March–May and October–November",
    specialties: ["Edomae sushi", "Edomae soba", "Monjayaki"],
  },
};
