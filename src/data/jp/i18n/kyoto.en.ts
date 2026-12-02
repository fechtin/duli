import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "fushimi-inari": {
    name: "Fushimi Inari Taisha",
    summary: "The shrine of the god Inari at the foot of Mount Inari, famous for tunnels of red torii gates running to the summit.",
    story:
      "Fushimi Inari is the head shrine of the tens of thousands of Inari shrines across Japan, dedicated to the god of harvests and business. The torii here are offerings: people donate a gate to pray for business to \"go through\", or to give thanks once a wish has come true, and the posts still carry the company's name and the date. The whole mountain behind the shrine is sacred ground, and the paths to the top are almost never without gates. The first stretch, Senbon Torii, is always packed with photographers, but climb past the Yotsutsuji crossroads halfway up and the path empties. Fox statues holding keys or ears of rice stand guard everywhere — the fox is the god's messenger. My favourite hour is dusk, when the stone lanterns come on and the red gates turn a deep orange.",
    facts: [
      "According to the shrine, Inari has been worshipped on this mountain since 711.",
      "Around 10,000 torii of all sizes line the paths on the mountain.",
      "Mount Inari is 233 m high, the southernmost peak of the Higashiyama range.",
      "The custom of donating torii as thanks spread from the Edo period.",
      "The fox is Inari's messenger, which is why fox statues appear all over the grounds.",
    ],
    travelTips: [
      "Arrive before 8 a.m. or after 5 p.m. to avoid the tour groups.",
      "JR Inari station is right in front of the main gate; Keihan's Fushimi-Inari station is a few minutes' walk.",
      "Wear shoes with grip and carry water: up and down the summit takes about 2–3 hours, all stone steps.",
    ],
    bestTime: "Year-round",
    visitDuration: "2–3 hours",
    ticket: "",
    openingHours: "Open all day",
  },
  "kiyomizu-dera": {
    name: "Kiyomizu-dera",
    summary: "A temple on the slopes of Mount Otowa whose wooden stage juts out from the hillside over the whole of Kyoto.",
    story:
      "Kiyomizu means \"pure water\", after the Otowa waterfall below the main hall — people still queue to catch its three streams with long-handled ladles. What made the temple famous is the wooden stage of the main hall, projecting from the hillside on a forest of jointed timber pillars. From there you look down on a sea of cherry blossom in spring, a valley of red leaves in autumn, and the whole of Kyoto beyond. The Japanese say \"jump from the stage of Kiyomizu\" for a reckless decision. The way up runs along Sannenzaka and Ninenzaka, two stone-paved slopes lined with wooden houses selling pottery and sweets.",
    facts: [
      "The temple was founded in 778; the present main hall was rebuilt in 1633.",
      "The main hall's stage is built with interlocking timber joints, without nails.",
      "The Otowa waterfall splits into three streams, each tied to a different wish.",
      "The temple is part of the \"Historic Monuments of Ancient Kyoto\" World Heritage Site (1994).",
    ],
    travelTips: [
      "The gate opens at 6:00 — coming early is the only way to have the stage almost to yourself.",
      "View the stage from the Okunoin side, then loop down to the Otowa waterfall.",
      "Night openings in late March, mid-August and late November are very busy; buy your ticket as soon as you arrive.",
    ],
    bestTime: "March–April and November",
    visitDuration: "1.5–2 hours",
    ticket: "500 JPY (200 JPY for elementary and junior high pupils)",
    openingHours: "06:00–18:00 (to 18:30 in July–August); spring, summer and autumn night openings admit visitors until 21:00",
  },
  gion: {
    name: "Gion",
    summary: "Kyoto's old teahouse quarter, where geiko and maiko still go to work every evening between rows of wooden houses.",
    story:
      "Gion grew up around the gate of Yasaka Shrine, first to serve pilgrims, then as Kyoto's most famous teahouse district. It is still a working place: the lattice-fronted wooden houses on Hanamikoji are ochaya, where geiko (as Kyoto calls geisha) and apprentice maiko entertain guests behind closed doors. At dusk you may see a maiko hurrying past to an appointment — she is going to work, not performing. The prettiest part is Shirakawa to the north: a small canal, weeping willows, the stone Tatsumi bridge. The Southern Gion district council has put up signs everywhere because visitors blocked, touched and photographed the women without asking; treat it as a residential neighbourhood.",
    facts: [
      "Yasaka Shrine's Gion Matsuri runs through July and dates back to 869.",
      "In Kyoto geisha are called geiko; maiko are apprentices.",
      "The Southern Gion council asks visitors not to stop, touch, follow or photograph geiko and maiko without permission.",
      "Hanamikoji is not a pedestrian street: cars still use it, and crowding the road for photos is an offence.",
      "Private alleys off Hanamikoji carry no-entry signs warning of a 10,000 JPY fine.",
    ],
    travelTips: [
      "Walk Shirakawa early in the morning, while the streets are quiet and the canal still.",
      "Stay on Hanamikoji and the main streets; do not turn into alleys signed \"private road\".",
      "To see maiko dance, buy a ticket for a spring dance season such as Miyako Odori (April) rather than waiting outside an alley.",
    ],
    bestTime: "March–April and October–November",
    visitDuration: "1.5–2 hours",
    ticket: "",
    openingHours: "Open all day",
  },
  sanjusangendo: {
    name: "Sanjusangendo",
    summary: "One long, dim hall holding 1,001 statues of Kannon standing in ranks like a golden forest.",
    story:
      "The name means \"hall of thirty-three bays\", counted by the spaces between the pillars along the front of this long timber hall. Inside you walk down a dark corridor beside ten tiers of thousand-armed Kannon, with one large seated figure in the middle — 1,001 statues in all. No two are exactly alike; the Japanese say that if you look carefully you will find a face resembling someone you love. In front of them stand guardian deities in violent poses, a sharp contrast with the calm ranks behind. Photography is not allowed in the hall, so all that is left is to walk slowly and look.",
    facts: [
      "The hall was built in 1164 in the palace of the retired emperor Go-Shirakawa, burned 80 years later and was rebuilt by the retired emperor Go-Saga.",
      "It holds 1,001 statues of Kannon: one large seated figure and 1,000 standing ones.",
      "The main hall is a National Treasure of Japan.",
      "The South Gate and the Taiko-bei wall built by Toyotomi Hideyoshi are Important Cultural Properties.",
    ],
    travelTips: [
      "No photos in the hall — put your camera away before you go in.",
      "Shoes come off; wear socks, as the wooden floor is very cold in winter.",
      "Exit 2 of Shichijo station (Keihan line) is about a 7-minute walk.",
    ],
    bestTime: "Year-round",
    visitDuration: "1 hour",
    ticket: "600 JPY (400 JPY junior and senior high; 300 JPY elementary)",
    openingHours: "08:30–17:00 (1 April–15 November); 09:00–16:00 (16 November–31 March); admission ends 30 minutes before closing",
  },
  "ginkaku-ji": {
    name: "Ginkaku-ji (Silver Pavilion)",
    summary: "A shogun's villa turned Zen temple, with a Kannon pavilion that was never covered in silver and a garden of white sand.",
    story:
      "Its official name is Jisho-ji, but everyone calls it the Silver Pavilion, even though the two-storey Kannon hall was never clad in silver. The shogun Ashikaga Yoshimasa built it as a retreat in the late 15th century, while the capital was sunk in war, and around him a whole Higashiyama culture flowered: tea ceremony, flower arranging, the study-room style of architecture. In front of the pavilion lies a sea of white sand raked into waves, and a flat-topped sand cone called Kogetsudai. Behind it a path climbs a mossy hillside, with a view over the temple roofs and the city. Compared with the Golden Pavilion this place is quieter and far more restrained — I think it suits a rainy morning.",
    facts: [
      "The Kannon pavilion (Ginkaku) was never covered in silver; its interior is not open to visitors.",
      "The Togudo hall and the abbot's quarters open only for special viewings in spring and autumn.",
      "From 1 April 2026 the adult fee rose from 500 to 1,000 JPY, the first increase since 1994.",
      "The temple is part of the \"Historic Monuments of Ancient Kyoto\" World Heritage Site.",
    ],
    travelTips: [
      "Arrive at opening time to have the sand garden before the tour groups.",
      "Walk south along the Philosopher's Path afterwards.",
      "The hillside path has stone steps that get slippery in rain — wear shoes with grip.",
    ],
    bestTime: "April–May and November",
    visitDuration: "1 hour",
    ticket: "1,000 JPY (500 JPY elementary and junior high)",
    openingHours: "08:30–17:00 (March–November); 09:00–16:30 (December–February)",
  },
  "philosophers-path": {
    name: "Philosopher's Path",
    summary: "A footpath along a canal branch under cherry trees, linking the Silver Pavilion with the Nanzen-ji area.",
    story:
      "The path follows a branch of the canal that brings water from Lake Biwa to Kyoto, completed at the end of the 19th century. It is named for Nishida Kitaro, a philosopher at Kyoto Imperial University, who walked here every day to think. Along it are cherry trees, houses, a few small cafés and turnings up to temples at the foot of the Higashiyama hills such as Honen-in and Eikando. In April petals cover the water, in November the leaves turn red; between the two it is mostly locals walking their dogs. North to south makes most sense: see the Silver Pavilion first, then stroll down to Nanzen-ji.",
    facts: [
      "The canal is a branch of the Lake Biwa Canal, completed in 1890.",
      "Named after the philosopher Nishida Kitaro, who walked here in contemplation.",
      "The path runs about 2 km, from near the Silver Pavilion to the Nyakuoji area.",
      "In 1987 it was chosen as one of the \"100 Roads of Japan\".",
    ],
    travelTips: [
      "In cherry season go before 8 a.m.; after that it is very crowded.",
      "Walk north to south to finish near Keage station and Nanzen-ji.",
      "Toilets are scarce along the way; use the ones at the Silver Pavilion first.",
    ],
    bestTime: "April and November",
    visitDuration: "1 hour",
    ticket: "",
    openingHours: "Open all day",
  },
  "nishiki-market": {
    name: "Nishiki Market",
    summary: "A narrow covered market street almost four hundred metres long, known as \"Kyoto's kitchen\".",
    story:
      "Nishiki is a narrow street running parallel to Shijo, lined with stalls of fish, pickles, tofu, yuba, sweets and kitchen knives. The market has some 400 years of history, starting with a few fish merchants granted wholesale rights by the shogunate in the early 17th century. A story few people know: the painter Ito Jakuchu was a ward elder here and put his painting aside to campaign for the market not to be shut down. Today a red, yellow and green glass arcade covers the street, so you can walk it in the rain. Tasting food is sold on skewers and in cups, but the market asks you to eat standing in front of the stall rather than while walking.",
    facts: [
      "The market street is about 390 m long and only 3.3–5 m wide.",
      "In 1615 the shogunate granted the fish merchants here the right to run a wholesale fish market.",
      "The painter Ito Jakuchu, as ward elder, campaigned until the market was officially recognised in 1774.",
      "The market association asks visitors not to eat while walking; eat in front of or inside the shop where you bought it.",
    ],
    travelTips: [
      "Arrive around 10 a.m., as the stalls are setting out and before the crowds.",
      "Each shop sets its own hours and days off; the one you want may be closed that day.",
      "The east end opens straight onto the Teramachi shopping arcade and Nishiki Tenmangu shrine.",
    ],
    bestTime: "Year-round",
    visitDuration: "1.5 hours",
    ticket: "",
    openingHours: "Each shop sets its own hours and closing days; most open only in the daytime",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  kyoto: {
    summary: "Japan's capital for over a thousand years, where temples, shrines and wooden streets are still part of everyday life.",
    story:
      "Kyoto was the capital from 794 until the emperor moved to Tokyo in 1868, and almost everything people picture as traditional Japan has its original here: Zen gardens, the tea ceremony, geiko, temple vegetarian cooking. More than a dozen sites in the city belong to a single World Heritage listing, but what stays with you is often the stone-paved lanes between them. The east side has Kiyomizu, Gion and the Philosopher's Path; the northwest has the Golden Pavilion and the rock garden of Ryoan-ji; Arashiyama on the western edge has the bamboo grove and the Katsura river. Kyoto prefecture also stretches up to the Sea of Japan, home to the pine-covered sandbar of Amanohashidate and the boathouse village of Ine — a very different Kyoto that few people seek out.",
    bestTime: "March–April and November",
    specialties: ["Yudofu simmered tofu", "Kyoto pickles", "Yatsuhashi sweets"],
  },
};
