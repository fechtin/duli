import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "nijo-castle": {
    name: "Nijo Castle",
    summary: "The Tokugawa shogunate's residence in the heart of Kyoto, where the shoguns' power both began and ended.",
    story:
      "Tokugawa Ieyasu built Nijo in 1603 as his lodging whenever he came to the capital, a reminder that real power lay with the shogun, not the court. More than two centuries later, in this same Ninomaru palace, the last shogun announced the return of power to the emperor in 1867. Inside, the rooms are linked by wooden corridors that chirp like birds with every step — the \"nightingale floors\" — and sliding panels painted by the Kano school with tigers, leopards and pines on gold, growing more restrained the deeper you go. Outside lies the Ninomaru garden of stones and ponds, and the Honmaru palace, recently reopened after years of restoration. Leave time for the gardens: in spring the castle's cherry trees alone are reason enough to come back.",
    facts: [
      "Built in 1603 on the orders of Tokugawa Ieyasu.",
      "In 1867 the return of political power to the emperor was announced in the Ninomaru palace.",
      "The Ninomaru palace is a National Treasure; photography is banned inside both the Ninomaru and Honmaru palaces.",
      "Part of the \"Historic Monuments of Ancient Kyoto\" World Heritage Site.",
    ],
    travelTips: [
      "The Honmaru palace can only be visited with a timed e-ticket booked in advance (on sale 30 days ahead).",
      "The Ninomaru palace closes on Tuesdays in January, July, August and December — check the calendar before you go.",
      "Nijojo-mae station (Tozai subway line) brings you out at the East Gate.",
    ],
    bestTime: "March–April and November",
    visitDuration: "1.5–2 hours",
    ticket: "1,300 JPY including the Ninomaru palace (castle grounds only 800 JPY; junior and senior high 400 JPY; elementary 300 JPY); Honmaru palace an extra 1,000 JPY, booking required",
    openingHours: "08:45–17:00 (last entry 16:00); closed 29–31 December",
  },
  "kinkaku-ji": {
    name: "Kinkaku-ji (Golden Pavilion)",
    summary: "A three-storey gold-leafed pavilion reflected in the Kyoko pond, Kyoto's most familiar image.",
    story:
      "Its official name is Rokuon-ji. The shogun Ashikaga Yoshimitsu built it as a villa at the end of the 14th century, and after his death the villa became a Zen temple. Each storey of the Shariden pavilion has its own style: the lowest an aristocratic palace, the middle a samurai house, the top a Zen hall, with the upper two covered in gold leaf. The pavilion you see today is not the original: in 1950 a young acolyte burned it to the ground, a story Mishima Yukio turned into a novel. It was rebuilt in 1955. The route runs one way around the pond, so the best moment comes right at the start — standing at the water's edge watching the pavilion's reflection.",
    facts: [
      "Its official name is Rokuon-ji, a Rinzai temple belonging to Shokoku-ji.",
      "The Shariden pavilion was burned by arson in 1950 and rebuilt in 1955.",
      "The entry ticket is a hand-lettered paper talisman, not an ordinary printed ticket.",
      "Part of the \"Historic Monuments of Ancient Kyoto\" World Heritage Site.",
    ],
    travelTips: [
      "Arrive at 9:00 sharp for opening; from 10 a.m. tour groups arrive non-stop.",
      "On sunny mornings the light falls straight on the front of the pavilion.",
      "Since September 2026 the ticket desk accepts cashless payment through the Omairi Pay service.",
    ],
    bestTime: "Year-round",
    visitDuration: "1 hour",
    ticket: "500 JPY (300 JPY elementary and junior high)",
    openingHours: "09:00–17:00",
  },
  "ryoan-ji": {
    name: "Ryoan-ji",
    summary: "A Zen temple with Japan's most famous dry rock garden: fifteen stones on white gravel.",
    story:
      "The garden holds only raked white gravel, fifteen stones in five groups, moss around their bases and an earthen wall behind. Nobody knows for sure who made it or what it means — a tigress carrying her cubs across a river, islands in the sea, or nothing at all. Sitting on the veranda of the abbot's quarters, from any spot you can see only fourteen stones; one is always hidden. When a tour group passes it is as loud as a station platform; once they leave it grows so quiet you can hear the gravel. Behind the abbot's quarters is a stone water basin carved with characters read as \"I know only contentment\", and around the temple lies the broad Kyoyochi pond, loveliest in lotus season and in autumn colour.",
    facts: [
      "Founded by Hosokawa Katsumoto in 1450, the temple belongs to the Myoshin-ji branch of Rinzai Zen.",
      "The rock garden has 15 stones; no point on the veranda shows all 15 at once.",
      "The stone basin behind the abbot's quarters bears an inscription usually read as \"I know only contentment\".",
      "Part of the \"Historic Monuments of Ancient Kyoto\" World Heritage Site.",
    ],
    travelTips: [
      "Come at 8:00, right at opening, to sit before the rock garden while it is quiet.",
      "From the Golden Pavilion it is about a 20-minute walk along the Kinukake-no-michi road.",
      "In 2026–2027 the temple is showing Hosokawa Morihiro's dragon door paintings; booking is required via the temple's site.",
    ],
    bestTime: "April–May and November",
    visitDuration: "1 hour",
    ticket: "600 JPY (500 JPY senior high; 300 JPY elementary and junior high)",
    openingHours: "08:00–17:00 (March–November); 08:30–16:30 (December–February)",
  },
  "arashiyama-bamboo-grove": {
    name: "Arashiyama Bamboo Grove",
    summary: "A narrow path of about four hundred metres between two towering walls of bamboo in Sagano.",
    story:
      "From Nonomiya Shrine, the path that Kyoto people call Chikurin no Komichi runs past the north gate of Tenryu-ji and up to the Okochi Sanso villa. On both sides straight bamboo stems rise many times your height, separated from the path by fences of dried bamboo. On sunny days light filters through in pale green strips; on overcast days it is as dark as evening even at noon. In the Heian period this Sagano area was where court nobles built their country villas. To be honest, after 9 a.m. it is as crowded as a station corridor — if you can go only once, go at first light.",
    facts: [
      "The path runs about 400 m, linking Nonomiya Shrine, the north gate of Tenryu-ji and Okochi Sanso.",
      "In the Heian period Sagano was a villa district for the capital's nobility.",
      "The north gate of Tenryu-ji opens directly onto the bamboo path.",
      "The bamboo is fenced and tended; carving or breaking it is vandalism.",
    ],
    travelTips: [
      "Arrive before 8 a.m. — after that the stream of people barely stops.",
      "Continue into Tenryu-ji through its north gate in the grove so you do not have to double back.",
      "Arashiyama station (Randen line) is about a 10-minute walk, JR Saga-Arashiyama about 13 minutes.",
    ],
    bestTime: "Year-round",
    visitDuration: "1 hour",
    ticket: "",
    openingHours: "Open all day",
  },
  "tenryu-ji": {
    name: "Tenryu-ji",
    summary: "A head Zen temple in Arashiyama, whose Sogenchi pond garden uses the hills behind as its backdrop.",
    story:
      "Ashikaga Takauji founded Tenryu-ji in 1339 to pray for the soul of Emperor Go-Daigo, whom he had served and then betrayed. The temple burned many times and most of today's halls date from the Meiji era, but the Sogenchi pond garden designed by the Zen master Muso Soseki keeps its original layout. Sitting on the veranda of the great abbot's hall you see the pond, a dry waterfall of standing stones, then the Arashiyama hills behind as if part of the garden — the technique of \"borrowed scenery\". At weekends the Dharma Hall shows a ceiling painting of a dragon in clouds whose eyes seem to follow you wherever you stand. Leave by the north gate and you step straight into the bamboo grove.",
    facts: [
      "Founded in 1339 at Ashikaga Takauji's wish, with Muso Soseki as founding abbot.",
      "The Sogenchi garden was designed by Muso Soseki and borrows the Arashiyama hills as scenery.",
      "It is the head temple of the Tenryu-ji branch of Rinzai Zen.",
      "Part of the \"Historic Monuments of Ancient Kyoto\" World Heritage Site.",
    ],
    travelTips: [
      "Garden and hall tickets are sold separately; the dragon painting in the Dharma Hall is a third ticket.",
      "The dragon painting is shown only on Saturdays, Sundays, holidays and some daily-opening periods in spring and autumn.",
      "For temple vegetarian cuisine, the Shigetsu restaurant in the grounds is run by the temple itself.",
    ],
    bestTime: "April and November",
    visitDuration: "1.5 hours",
    ticket: "Garden 500 JPY (300 JPY elementary and junior high); halls an extra 300 JPY; dragon painting in the Dharma Hall a separate 500 JPY",
    openingHours: "08:30–17:00 (last entry 16:50); halls until 16:45",
  },
  amanohashidate: {
    name: "Amanohashidate",
    summary: "A 3.6 km pine-covered sandbar across Miyazu Bay, one of the three most celebrated views in Japan.",
    story:
      "Amanohashidate means \"bridge to heaven\": a narrow sandbar thick with black pines that almost cuts Miyazu Bay in two, on Kyoto prefecture's Sea of Japan coast. Since the 17th century it has been ranked with Matsushima and Miyajima as one of the \"Three Views of Japan\". You can walk or cycle along it under the pines, hearing waves on both sides. But to understand the name you have to go up: at Viewland on the south side, people turn their backs to the view, bend over and look through their legs — upside down, the sandbar looks like a bridge floating in the sky. It sounds silly, but everyone does it, and it really works.",
    facts: [
      "The sandbar is about 3.6 km long and roughly 20 to 170 m wide.",
      "About 5,000 pine trees grow on the sandbar.",
      "It is one of the \"Three Views of Japan\" (Nihon Sankei), with Matsushima and Miyajima.",
      "At the south end the Kaisenkyo swing bridge turns sideways whenever a boat passes.",
    ],
    travelTips: [
      "Ride the chairlift or monorail up to Viewland (1,000 JPY, 500 JPY elementary, return) to try looking through your legs.",
      "Rent a bicycle near Amanohashidate station, ride across to the far side and come back by boat.",
      "By limited express from Kyoto to Amanohashidate station takes about 2 hours; pair it with Ine in one day.",
    ],
    bestTime: "April–May and October–November",
    visitDuration: "Half a day",
    ticket: "",
    openingHours: "Open all day; Viewland 09:00–17:00 in winter (16 November–15 February), until 18:30 in summer",
  },
  "ine-funaya": {
    name: "Funaya Boathouses of Ine",
    summary: "Some 230 boathouses lined up at the water's edge around Ine Bay, where fishermen still live and work.",
    story:
      "A funaya is a two-storey house built right at the water's edge: the ground floor is a slip for hauling boats in, the upper floor once used for drying nets and storing gear. Around Ine Bay there are about 230 of them, joined in an arc, and because the bay has almost no waves they can stand this close to the water. Most families live in the main house across the road, but many boathouses are still used every day for cleaning fish and drying laundry. The Ine tourism association says it plainly: this is not a sightseeing spot but a place where people live, and they ask you to visit as you would someone else's home. The best way to see it is from the water on the bay cruise, or by staying the night once the day-trippers have gone.",
    facts: [
      "There are about 230 boathouses along the shore of Ine Bay.",
      "Ine has about 1,800 residents, living mainly from fishing and farming.",
      "The boathouse district is a nationally designated Important Preservation District for Groups of Traditional Buildings.",
      "The boathouses and their land are private property; entering uninvited can be prosecuted as trespass.",
    ],
    travelTips: [
      "The bay cruise (1,200 JPY, 600 JPY elementary) leaves Hide pier on the hour and half hour, about 25 minutes per loop.",
      "Do not enter boathouses or yards; ask before photographing residents.",
      "Keep quiet in the evening and early morning, as fishermen go to bed early; park only in car parks.",
    ],
    bestTime: "April–June and September–November",
    visitDuration: "2–3 hours",
    ticket: "",
    openingHours: "The village never closes; bay cruise 09:00–16:00, year-round",
  },
  togetsukyo: {
    name: "Togetsukyo Bridge",
    summary: "A long bridge across the Katsura river in Arashiyama, with forested mountains behind — the area's most familiar view.",
    story:
      "A few steps out of Arashiyama station you see the bridge stretched across the wide river, with Mount Arashiyama behind it, dotted with cherry blossom in spring, red and gold in autumn. The name means \"moon-crossing bridge\": legend says the retired emperor Kameyama watched the moon drift across the sky above it and thought it looked as if it were crossing the river. The first bridge here was built in the 9th century; the one you walk on today was finished in 1934, with concrete piers and beams but wooden railings to keep the old look. In the middle of the bridge all you see is people; the best view is from the riverbank, especially the south bank, or from a rowing boat hired upstream. If you have a thirteen-year-old with you, there is an old custom: on the way back from praying at Horin-ji temple, do not look back on the bridge, or the wisdom you just received will fall away.",
    facts: [
      "By tradition the first bridge was built by the monk Dosho around 834–848.",
      "The present bridge was completed in June 1934; it is about 155 m long.",
      "The name \"moon-crossing bridge\" comes from the words of the retired emperor Kameyama as he watched the moon pass over it.",
      "The bridge links the Sagano area on the north bank with the foot of Mount Arashiyama on the south bank.",
    ],
    travelTips: [
      "Arashiyama station (Randen line) is a 2-minute walk; Hankyu's Arashiyama station about 8 minutes.",
      "Go early in the morning or at dusk: in the daytime in autumn the pavements at both ends of the bridge are jammed.",
      "Combine it with the bamboo grove and Tenryu-ji: all three are within about a 10-minute walk.",
    ],
    bestTime: "April and November",
    visitDuration: "1 hour",
    ticket: "",
    openingHours: "Open all day",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {};
