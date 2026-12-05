import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "todai-ji": {
    name: "Todai-ji",
    summary: "The temple of the bronze Great Buddha, housed in one of the largest wooden buildings in the world.",
    story:
      "Emperor Shomu had Todai-ji built in the 8th century as the head temple of the whole country, and the eye-opening ceremony for the Great Buddha took place in 752. The seated Vairocana is about 15 metres tall and has burned and been recast several times through the wars. The Great Buddha Hall you see today was rebuilt in 1709; it is only about two-thirds the width of the original and is still one of the largest wooden buildings in the world. Before going in, stop at the Nandaimon gate to see the two guardian statues, over eight metres tall, carved by Unkei and Kaikei in 1203. Step through the hall's doors and the first thing you feel is how small you have become.",
    facts: [
      "The eye-opening ceremony for the Great Buddha was held in 752.",
      "The current Great Buddha Hall was rebuilt in 1709.",
      "The two Kongo Rikishi statues at the Nandaimon gate were carved by Unkei and Kaikei in 1203.",
      "Todai-ji is part of the World Heritage Site “Historic Monuments of Ancient Nara” (1998).",
      "Behind the Buddha is a pillar with a hole said to be exactly the size of the Buddha's nostril.",
    ],
    travelTips: [
      "Arrive at opening: from 09:30 tour coaches and school groups pour in.",
      "Each hall sells its own ticket and takes cash only; to see the museum too, buy the 1,200 JPY combined ticket.",
      "Climb to Nigatsu-do on the hill behind the main hall in the late afternoon for a view over the whole city; it is free to enter.",
    ],
    bestTime: "April and November",
    visitDuration: "1.5 hours",
    ticket: "800 JPY (elementary pupils 400 JPY); Great Buddha Hall + Todai-ji Museum combined ticket 1,200 JPY",
    openingHours:
      "07:30–17:30 (April–October), 08:00–17:00 (November–March); Hokke-do 08:30–16:00; cash only",
  },
  "nara-park": {
    name: "Nara Park",
    summary: "A park of over 500 hectares linking Nara's ancient temples and shrines, where more than 1,600 deer roam free.",
    story:
      "Nara Park has no fences and no ticket gates: it spreads from Kintetsu Nara station up to Mount Wakakusa, taking in Todai-ji, Kofuku-ji, Kasuga Taisha and the National Museum. The deer here are wild animals, regarded as messengers of the Kasuga deity and protected as a national natural monument. They are so used to people that they bow when they see deer crackers — and they also know how to butt you or nip your coat if you hold a cracker out and then pull it back. Early in the morning, before the coaches arrive, the deer lie in herds on the grass under the pines and the park is strangely quiet. That is when I find Nara at its best.",
    facts: [
      "The park was established in 1880 and covers about 511 hectares including the wooded hills.",
      "The July 2026 count recorded 1,687 deer.",
      "Nara's deer are protected as a national natural monument.",
      "Deer crackers (shika senbei) are made of rice bran and wheat flour, with no sugar or salt.",
    ],
    travelTips: [
      "Feed the deer only shika senbei; other food and plastic bags make them ill.",
      "Hand the crackers over quickly and don't tease; in autumn the stags get short-tempered, so keep your distance.",
      "Arrive before 09:00 to see the deer on the lawns while the park is still empty.",
    ],
    bestTime: "April and November",
    visitDuration: "2–3 hours",
    ticket: "",
    openingHours: "Open all day",
  },
  "kasuga-taisha": {
    name: "Kasuga Taisha",
    summary: "A red-pillared Shinto shrine in primeval forest, with about 3,000 stone and bronze lanterns.",
    story:
      "Kasuga Taisha was founded in 768 for the Fujiwara clan, then the most powerful family at court. The approach is a stone path through the forest lined on both sides with thousands of moss-covered stone lanterns, each one donated by someone over the centuries. Inside, the red-pillared corridors are hung with bronze lanterns. Twice a year — at Setsubun in early February and on the nights of 14–15 August — every lantern is lit and the forest glows like an old dream. On ordinary days, if you want to see the lanterns lit, there is a dark room in the inner sanctuary area where they burn all year.",
    facts: [
      "The shrine was founded in 768.",
      "It has about 3,000 stone and bronze lanterns, all donated by worshippers.",
      "The festival of lighting every lantern (Mantoro) takes place at Setsubun and on the nights of 14–15 August.",
      "The shrine and the Kasugayama Primeval Forest are part of the Ancient Nara World Heritage Site.",
    ],
    travelTips: [
      "From Todai-ji it is about a 20-minute walk through the park, along the stone-lantern path.",
      "The grounds are free; only the special inner sanctuary area (700 JPY) has the room of lit lanterns.",
      "The inner sanctuary area closes on some festival days, notably 20 Dec–7 Jan — check the calendar first.",
    ],
    bestTime: "February, May and August",
    visitDuration: "1.5 hours",
    ticket: "Grounds free; special inner sanctuary area 700 JPY (09:00–16:00); National Treasure Museum 700 JPY",
    openingHours: "06:30–17:30 (March–October), 07:00–17:00 (November–February)",
  },
  "horyu-ji": {
    name: "Horyu-ji",
    summary: "The temple with the oldest wooden buildings still standing in the world, tied to Prince Shotoku.",
    story:
      "By tradition, Horyu-ji was founded by Prince Shotoku in 607, when Buddhism had just reached Japan by way of Korea. The temple burned in 670 and was rebuilt soon after, so the Golden Hall and the five-storey pagoda in the Western Precinct are the oldest wooden buildings still standing in the world — more than 1,300 years old. Walk the corridors slowly and you will notice the wooden pillars swell slightly in the middle, a technique from that era. The Eastern Precinct holds the octagonal Hall of Dreams (Yumedono), home to a hidden Kannon statue shown for only a few weeks each spring and autumn. The temple is far from central Nara and much quieter, and that quiet is exactly why it is worth the trip.",
    facts: [
      "In 1993 Horyu-ji became one of Japan's first World Heritage Sites.",
      "The Golden Hall and five-storey pagoda are the oldest surviving wooden buildings in the world.",
      "By tradition the temple was founded by Prince Shotoku in 607.",
      "The hidden Kannon in the Yumedono is shown only from 11 April–18 May and 22 October–22 November.",
    ],
    travelTips: [
      "From JR Horyuji station it is about a 20-minute walk, or take a bus from Oji station to the Horyuji-mae stop.",
      "Bring cash: the combined ticket for the Western Precinct, Great Treasure Hall and Eastern Precinct is cash only.",
      "Go during a Yumedono opening if you can; outside those periods the hall's doors stay shut.",
    ],
    bestTime: "April–May and October–November",
    visitDuration: "2–3 hours",
    ticket: "2,000 JPY (junior high 1,700 JPY, elementary 1,000 JPY), prices in effect since 1 March 2025",
    openingHours: "08:00–17:00 (22 Feb–3 Nov), 08:00–16:30 (4 Nov–21 Feb); last admission 30 minutes before closing",
  },
  yoshinoyama: {
    name: "Mount Yoshino",
    summary: "A mountainside of about 30,000 cherry trees blooming in turn from bottom to top, among the temples of Shugendo mountain worship.",
    story:
      "For more than a thousand years the Japanese have planted cherry trees on Yoshino as offerings to Zao Gongen, the deity of Shugendo mountain asceticism. Today the slopes hold about 30,000 trees, mostly white wild cherries, divided into four zones — Shimo, Naka, Kami and Oku Senbon — that bloom one after another from the bottom up. In the middle of the mountain stands the Zao-do hall of Kinpusen-ji, one of the largest wooden buildings in Japan, home to three blue Zao Gongen statues shown only during special openings. The main street runs along the ridge, lined with inns, kuzu sweet shops and persimmon-leaf sushi shops. In blossom season it is packed; come in autumn colour or summer and you will have nearly the whole mountain to yourself.",
    facts: [
      "The mountain has about 30,000 cherry trees, mostly wild mountain cherries (yamazakura).",
      "The blossom moves up through four zones: Shimo, Naka, Kami and Oku Senbon.",
      "Yoshino and Omine are part of the World Heritage Site “Sacred Sites and Pilgrimage Routes in the Kii Mountain Range” (2004).",
      "In autumn 2026 Kinpusen-ji shows its hidden Zao Gongen statues from 24 October to 30 November.",
    ],
    travelTips: [
      "Take the Kintetsu line to Yoshino station; in blossom season set off early, as the road up jams.",
      "Wear walking shoes: from Shimo Senbon to Oku Senbon is several kilometres of steady climbing.",
      "Zao-do is open 08:30–16:00; admission 800 JPY, 1,600 JPY during the hidden-statue openings.",
    ],
    bestTime: "April and November",
    visitDuration: "Half a day",
    ticket: "Mountain free; Zao-do hall 800 JPY (1,600 JPY during the hidden-statue openings)",
    openingHours: "Open all day; Zao-do hall 08:30–16:00",
  },
  "kofuku-ji": {
    name: "Kofuku-ji",
    summary: "The Fujiwara clan temple right by Nara station, home to the most famous Ashura statue in Japan.",
    story:
      "Kofuku-ji was the family temple of the Fujiwara clan; it followed the court to Nara in 710 and at times even governed the whole Yamato province. The grounds have no wall or ticket gate, so you can walk straight through on the way from Kintetsu station to Nara Park. What is most worth paying for is the National Treasure Museum: it holds the dry-lacquer Ashura statue of 734, with three faces and six arms and the face of a frowning teenage boy — people in Japan queue for hours whenever it travels to an exhibition. The red Central Golden Hall was rebuilt in 2018, three hundred years after a fire in 1717 destroyed the old one. As for the five-storey pagoda, about 50 m tall and the symbol of Nara, it is undergoing its first major restoration in about 120 years and is hidden inside a protective shed until around 2033 — if you are coming to photograph the pagoda, know that before you go.",
    facts: [
      "The temple was founded in 669 in Yamashina and moved to Nara in 710; it was the clan temple of the Fujiwara.",
      "The five-storey pagoda was rebuilt in 1426 and is about 50 m tall; the current restoration is due to finish in fiscal year 2033.",
      "The Ashura statue (734) is a National Treasure, displayed in the temple's National Treasure Museum.",
      "The Central Golden Hall was rebuilt and dedicated in 2018.",
      "The temple is part of the \"Historic Monuments of Ancient Nara\" World Heritage Site (1998).",
    ],
    travelTips: [
      "It is about a 5-minute walk from Kintetsu Nara station; the grounds lie right on the way into Nara Park.",
      "If you buy only one ticket, make it the National Treasure Museum; to see both Golden Halls as well, the combined ticket is cheaper.",
      "There are no toilets in the temple buildings; use the public toilets near the site of the South Gate before going in.",
    ],
    bestTime: "Year-round",
    visitDuration: "1.5 hours",
    ticket: "Grounds free; National Treasure Museum 900 JPY (800 JPY junior and senior high; 500 JPY elementary); Central and Eastern Golden Halls 500 JPY each; combined ticket for all three 1,600 JPY",
    openingHours: "Grounds open all day; National Treasure Museum and Golden Halls 09:00–17:00 (last entry 16:45)",
  },
  naramachi: {
    name: "Naramachi",
    summary: "The old merchant quarter south of Sarusawa Pond, rows of lattice-fronted wooden houses built on the grounds of an ancient temple.",
    story:
      "Naramachi stands on land that was once the vast precinct of Gango-ji temple. As the temple declined from the Middle Ages, people built houses right on its old grounds, and by the Edo period it had become a quarter of craftsmen, ink makers and sake brewers. What remains is a web of small lanes with narrow-fronted machiya townhouses, heavy wooden lattices and interiors that run deep into the block. Under many eaves hangs a string of red cloth monkeys called migawari-zaru, charms that \"take misfortune in your place\" from the Koshin faith, tied to the little Koshin-do hall in the quarter. Stop at Koshi-no-ie, a machiya recreated in late-Edo style, to see what the inside of such a house looks like — entry is free. It is only ten minutes' walk from Nara Park, yet there are no deer, and most tour groups never come.",
    facts: [
      "The quarter grew up on the former precinct of Gango-ji, one of the oldest temples in Japan.",
      "Gango-ji (Gokuraku-bo) is part of the \"Historic Monuments of Ancient Nara\" World Heritage Site.",
      "The strings of red monkeys under the eaves are migawari-zaru charms, believed to take misfortune in place of the household.",
      "Koshi-no-ie recreates a Naramachi townhouse of the late Edo to Meiji periods, inside and out.",
    ],
    travelTips: [
      "From Kintetsu Nara station it is about a 15–20 minute walk south, past Sarusawa Pond.",
      "Koshi-no-ie is open 09:00–17:00, free, closed Mondays (the following day if Monday is a holiday), the day after a holiday, and over New Year.",
      "This is a residential area: walk quietly and do not photograph into people's homes through their doorways.",
    ],
    bestTime: "Year-round",
    visitDuration: "1.5–2 hours",
    ticket: "",
    openingHours: "Open all day; shops set their own hours; Koshi-no-ie 09:00–17:00, closed Mondays",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  nara: {
    summary: "Japan's first long-lasting capital, where 8th-century temples and shrines sit on lawns full of deer.",
    story:
      "In 710 the court moved to Heijo-kyo, and for most of a century Nara was the centre of Japan — the place where Buddhism, Chinese writing and Tang-dynasty architecture were learned and then made Japan's own. Most of what survives from that time is gathered in a single park you can walk: Todai-ji, Kofuku-ji, Kasuga Taisha, and deer everywhere. A little further out is Horyu-ji with the oldest wooden buildings in the world, and further south still is Mount Yoshino, covered in cherry trees. Many people visit Nara for half a day from Osaka or Kyoto; stay a night and you get the park in the early morning, before anyone else is there.",
    bestTime: "April–May and October–November",
    specialties: ["Persimmon-leaf sushi (kakinoha-zushi)", "Miwa somen noodles", "Tea rice porridge (chagayu)"],
  },
};
