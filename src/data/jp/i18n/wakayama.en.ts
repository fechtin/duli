import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "koyasan-okunoin": {
    name: "Okunoin, Mount Koya",
    summary: "A stone path of about two kilometres through cedar forest and hundreds of thousands of graves, leading to the resting place of the monk Kūkai.",
    story:
      "In 816 the monk Kūkai, known in Japan as Kōbō Daishi, was granted leave by the court to found a monastery on Mount Kōya, and a whole town of temples grew up in the mountains around it. Okunoin is its innermost part: from the Ichi-no-hashi bridge a stone-paved path runs about two kilometres under cedars hundreds of years old, lined with moss-covered graves and stone towers of warlords and monks, and even memorials put up by modern companies. At the end is the Tōrō-dō, the Hall of Lamps, with thousands of lanterns, and behind it the mausoleum where believers hold that Kūkai did not die but remains seated in meditation. Beyond the Gobyō-bashi bridge photography is forbidden, and nobody wants to take pictures anyway: there is only chanting and incense. I'd go early in the morning, when mist still hangs between the trunks and the path is almost empty.",
    facts: [
      "Kūkai founded the monastery on Mount Kōya in 816; believers hold that he entered eternal meditation at Okunoin in 835.",
      "Mount Kōya is part of the World Heritage Site 'Sacred Sites and Pilgrimage Routes in the Kii Mountain Range' (2004).",
      "The Tōrō-dō holds lamps kept burning since the Heian period, among them the 'poor woman's lamp'.",
      "The Tōrō-dō reopens at night on special occasions: the night of 1 January, the lantern ceremony on 13 August, and 1–3 October.",
    ],
    travelTips: [
      "Walk from the Ichi-no-hashi bridge to get the whole path, then take the bus back from the Okunoin-mae stop.",
      "Spend a night in a shukubō (temple lodging) to join the morning service and eat shōjin vegetarian food.",
      "The mountain is noticeably colder than Osaka and gets snow in winter; bring a warm coat and non-slip shoes.",
    ],
    bestTime: "May–June and October–November",
    visitDuration: "2 hours",
    ticket: "",
    openingHours: "The cemetery path is open all day; Tōrō-dō 06:00–17:00 (underground hall until 16:45)",
  },
  "kumano-nachi-taisha": {
    name: "Kumano Nachi Taisha & Nachi Falls",
    summary: "A vermilion shrine on the mountainside, a temple and three-storey pagoda beside it, facing a 133-metre waterfall that is itself the deity.",
    story:
      "Nachi is where you see most clearly that the Japanese once worshipped gods and buddhas in the same place. The red Kumano Nachi Taisha shrine stands on the mountainside, right next to Seiganto-ji temple, and from the temple grounds you look out at the vermilion three-storey pagoda with Nachi Falls pouring white behind it — a frame nearly everyone photographs. The waterfall is itself the god: Hirō shrine at its foot has no hall, and people pray directly to the falling water. The best way up is to leave the car at Daimonzaka and climb the stone steps between two rows of ancient cedars, the old Kumano Kodō pilgrim route. Every year on 14 July, the Nachi Fire Festival carries twelve great torches down the steps in front of the falls.",
    facts: [
      "Nachi Falls drops 133 m, the tallest single-drop waterfall in Japan.",
      "Hirō shrine worships the falls themselves and so has no hall; the viewing platform at the foot of the falls costs 500 JPY.",
      "Neighbouring Seiganto-ji is temple number one of the Saigoku 33-temple pilgrimage; its three-storey pagoda was rebuilt in 1972.",
      "The shrine is part of the World Heritage Site 'Sacred Sites and Pilgrimage Routes in the Kii Mountain Range' (2004).",
    ],
    travelTips: [
      "Get off the bus at Daimonzaka and climb the stone steps to the shrine; wet stone is very slippery, so wear shoes with good grip.",
      "The shrine asks visitors not to come after dark; the shrine office is open roughly 08:00–16:30.",
      "The treasure hall closes on Wednesdays; entering the three-storey pagoda requires a separate ticket.",
    ],
    bestTime: "April–May and October–November",
    visitDuration: "Half a day",
    ticket: "Shrine free; waterfall viewing platform 500 JPY (elementary and junior-high pupils 200 JPY); treasure hall 300 JPY (children 200 JPY)",
    openingHours: "Visit by day; the shrine asks people not to come after dark; shrine office roughly 08:00–16:30; waterfall platform admission 08:00–16:00",
  },
  "kumano-hongu-taisha": {
    name: "Kumano Hongu Taisha",
    summary: "The central shrine of the three Kumano grand shrines, end point of the Kumano Kodō, and the riverbank where it stood until the flood of 1889.",
    story:
      "Every branch of the Kumano Kodō pilgrimage — from Kyoto, from Ise, from Mount Kōya — ends up here. Hongū Taisha sits on a rise in a cedar forest, reached by 158 stone steps, its hall roofed in dark-brown cypress bark rather than painted vermilion like Nachi. But the shrine has not always been here: until 1889 it stood on Ōyunohara, a sandbank where two rivers meet, until a great flood swept most of the halls away and what remained was moved up to higher ground. The old site now holds just two small stone shrines and a gigantic torii gate standing among the fields, which from a distance looks like a doorway opening onto empty air. The shrine's emblem is Yatagarasu, the three-legged crow, which you will meet again on the shirts of Japan's national football team.",
    facts: [
      "It is one of the three grand shrines of Kumano Sanzan, with Kumano Hayatama and Kumano Nachi.",
      "The flood of 1889 swept away most of the halls at Ōyunohara; the surviving ones were rebuilt on the present site.",
      "The shrine calls the great torii at Ōyunohara the largest torii in Japan.",
      "Yatagarasu, the three-legged crow and messenger of the Kumano deities, is the emblem of the Japan Football Association.",
    ],
    travelTips: [
      "Walk the last stretch of the Kumano Kodō from Hosshinmon-ōji or Fushiogami-ōji to arrive as pilgrims do.",
      "Ōyunohara is about a 10-minute walk from the shrine across the main road; visit the shrine first, then the riverbank.",
      "The treasure hall opens only on Saturdays, Sundays and public holidays, with a lunch break 12:00–13:30.",
    ],
    bestTime: "March–May and October–November",
    visitDuration: "1.5 hours",
    ticket: "Shrine free; treasure hall 300 JPY (children 100 JPY)",
    openingHours: "The shrine publishes no closing time; treasure hall 09:00–16:00 (closed 12:00–13:30), Saturdays, Sundays and public holidays only",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  wakayama: {
    summary: "The densely forested Kii Peninsula, where Mount Kōya and the three Kumano grand shrines are linked by pilgrim roads a thousand years old.",
    story:
      "Wakayama takes up most of the Kii Peninsula, and most of the Kii Peninsula is mountain and forest. From the Heian period the imperial family and nobles of Kyoto walked for weeks across these ranges to reach Kumano, and those roads, the Kumano Kodō, can still be walked today. In the north is Mount Kōya, the Shingon temple town with more than a hundred temples, many of which take overnight guests. In the south is a warm coast with the Shirahama hot springs and the tuna port of Katsuura. This is a place to slow down: a night in a temple, a day on a stone path, an evening soaking in a riverside hot spring.",
    bestTime: "April–May and October–November",
    specialties: ["Wakayama ramen", "Kishū umeboshi", "Katsuura tuna"],
  },
};
