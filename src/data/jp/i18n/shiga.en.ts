import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "hikone-castle": {
    name: "Hikone Castle",
    summary: "An original early-1600s keep on a hill above Lake Biwa, one of only five castle keeps designated National Treasures.",
    story:
      "Hikone was the castle of the Ii family, the Tokugawa shoguns' most trusted retainers, and they held it for about 260 years until the Meiji era. The keep is small, three storeys, but it is the real thing: raised in the early 17th century, with much of its timber taken from Ōtsu Castle, and still intact today. Climb its almost vertical stairs and Lake Biwa spreads out to the west, the old town to the south. At the foot of the hill is Genkyū-en garden, with a pond, wooden bridges and a teahouse, from where you can photograph the keep sitting above the treetops. The most famous head of the Ii family was Ii Naosuke, the chief minister who signed the 1858 treaty opening Japan to America and was assassinated two years later.",
    facts: [
      "The keep is one of five National Treasure castle keeps, with Himeji, Matsumoto, Inuyama and Matsue.",
      "The Ii family held Hikone Castle from the early Edo period until the Meiji Restoration.",
      "Admission rose from 800 to 1,000 JPY on 1 October 2024.",
      "Ii Naosuke signed the trade treaty with the United States in 1858 and was assassinated at the Sakurada gate in 1860.",
    ],
    travelTips: [
      "Walk straight from Hikone station in about 15 minutes; arrive at the 08:30 opening to climb the keep ahead of tour groups.",
      "Shoes come off inside the keep and the stairs are very steep; bring a bag for your shoes and keep your hands free.",
      "The castle ticket already includes Genkyū-en garden; for the castle museum as well, buy the 1,500 JPY combined ticket.",
    ],
    bestTime: "April and November",
    visitDuration: "2 hours",
    ticket: "1,000 JPY including Genkyū-en garden (elementary and junior-high pupils 300 JPY); combined ticket with the Hikone Castle Museum 1,500 JPY",
    openingHours: "08:30–17:00 (last entry 16:30); open every day of the year",
  },
  "enryaku-ji": {
    name: "Enryaku-ji, Mount Hiei",
    summary: "The head temple of Tendai Buddhism spread across the summit of Mount Hiei, where the founders of nearly every Japanese Buddhist school once trained.",
    story:
      "In 788 the monk Saichō built a small hermitage on Mount Hiei, northeast of Kyoto, and from it grew Enryaku-ji, the centre of Japanese Tendai Buddhism. The temple is not a compound but a whole mountain, divided into three areas — Tōdō, Saitō and Yokawa — linked by forest paths and buses. Hōnen, Shinran, Dōgen and Nichiren, who went on to found the Pure Land, Sōtō Zen and Nichiren schools, all trained here before coming down the mountain. The temple grew so powerful that in 1571 Oda Nobunaga had the entire mountain burned; the Konpon-chūdō you see now was rebuilt in 1642. From January 2026 this main hall is closed for about two years of major restoration, and its 'never-extinguished' lamp has been moved to the nearby Manpai-dō hall, where you can stand closer to the flame than before.",
    facts: [
      "Saichō founded the temple in 788; Enryaku-ji is the head temple of the Tendai school in Japan.",
      "The temple is part of the World Heritage Site 'Historic Monuments of Ancient Kyoto' (1994).",
      "Konpon-chūdō, a National Treasure, was rebuilt in 1642 and has been under major restoration since 2016; its interior has been closed since January 2026 for about two years.",
      "The 'unextinguished' Dharma lamp and the stand-in statue of Yakushi are temporarily enshrined in the Manpai-dō hall.",
      "In 1571 Oda Nobunaga had his troops burn every temple on the mountain.",
    ],
    travelTips: [
      "From the Shiga side take the Sakamoto cable car; on the Kyoto side the Eizan cable car usually stops in winter, so check before you go.",
      "The mountain is noticeably colder than Kyoto and snowy in winter; in December–February the Saitō and Yokawa areas open later, at 09:30.",
      "One ticket covers all three areas; with only half a day, do Tōdō and Saitō, as Yokawa is much farther away.",
    ],
    bestTime: "May–June and October–November",
    visitDuration: "Half a day",
    ticket: "1,000 JPY combined ticket for Tōdō, Saitō and Yokawa (junior-high and high-school students 600 JPY; elementary 300 JPY); Kokuhō-den museum an extra 500 JPY",
    openingHours: "09:00–16:00 (admission until 15:45); the Saitō and Yokawa areas open from 09:30 in December–February",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  shiga: {
    summary: "The prefecture wrapped around Lake Biwa, Japan's largest freshwater lake, just one mountain away from Kyoto.",
    story:
      "Lake Biwa covers about a sixth of Shiga's area, and almost everything here turns around it: Hikone Castle looking over the water, fishing villages with torii standing in the lake, cycling routes circling the shore. West of the lake is Mount Hiei with Enryaku-ji, right behind Kyoto. Because it sits on the road between Kyoto and the east, Shiga was the home of the Ōmi merchants, who traded across the country by the principle of 'good for the seller, good for the buyer, good for society'. Most visitors only pass through by train on their way to Kyoto, so step out of the station and you find a quiet Kyoto no longer has.",
    bestTime: "April–May and October–November",
    specialties: ["Ōmi beef", "Funazushi fermented crucian carp", "Ōmi champon noodles"],
  },
};
