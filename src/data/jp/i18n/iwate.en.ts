import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "chuson-ji": {
    name: "Chuson-ji",
    summary: "A temple on a cedar-wooded hill in Hiraizumi, keeper of the gold-leafed Konjikido hall of 1124.",
    story:
      "In the early 12th century Fujiwara no Kiyohira expanded Chuson-ji into the heart of Hiraizumi, the northern capital his family ruled for four generations. The best-preserved survivor is the Konjikido, the Golden Hall finished in 1124: a small hall covered in gold leaf inside and out, inlaid with mother-of-pearl and ivory, now set inside a concrete shelter behind glass. Beneath its altars lie the remains of four generations of the Fujiwara. To get there you walk up the Tsukimizaka slope under centuries-old cedars, past dozens of small halls. In 1689 Basho came here and wrote his haiku about the “hall of light” that the early-summer rains had spared.",
    facts: [
      "The Konjikido (Golden Hall) was completed in 1124.",
      "Hiraizumi was inscribed as a UNESCO World Heritage Site in 2011, with Chuson-ji as one of its components.",
      "The Konjikido holds the remains of four generations of the Northern Fujiwara.",
      "The admission ticket covers the Konjikido, the Sankozo museum, the Sutra Hall and the old Konjikido shelter.",
    ],
    travelTips: [
      "The Tsukimizaka slope is fairly steep and takes about 20–30 minutes; wear comfortable shoes and take it slowly.",
      "One ticket from the desk gets you into all four paid sites; see the Sankozo first to understand what you'll find in the Konjikido.",
      "Arrive at the 08:30 opening to see the Konjikido before the groups arrive; photography is not allowed inside.",
    ],
    bestTime: "May and October–November",
    visitDuration: "2 hours",
    ticket: "1,000 JPY (high school 700 JPY, junior high 500 JPY, elementary 300 JPY), covering the Konjikido, Sankozo, Sutra Hall and old shelter",
    openingHours: "08:30–17:00 (1 March–3 November), 08:30–16:30 (4 November–end of February); open every day of the year",
  },
  jodogahama: {
    name: "Jodogahama Beach",
    summary: "A small cove in Miyako of sharp white rocks, green pines and clear water; the name means “Pure Land beach”.",
    story:
      "Jodogahama is a small cove on Iwate's ragged Sanriku coast, where white rhyolite crags rise out of the water topped with green pines. Legend says that in the late 17th century the monk Reikyo of Joan-ji stood here and exclaimed that it looked like the Pure Land, and the name stuck. The beach is white pebbles, the water clear jade down to the bottom, and in summer people swim. Take a small sappa boat into the Blue Cave (Ao no Dokutsu), where sunlight through the water lights the whole cave blue. The 2011 tsunami swept through here; the beach area has been rebuilt and now looks as calm as if nothing had ever happened.",
    facts: [
      "Jodogahama is a national Place of Scenic Beauty.",
      "The white rock is rhyolite, white because of its high silica content.",
      "The beach lies within Sanriku Fukko (Sanriku Reconstruction) National Park.",
      "The name is linked to the monk Reikyo's praise of the place in 1681–1684.",
    ],
    travelTips: [
      "Sappa boats to the Blue Cave run when the sea is calm, mostly from spring to autumn; ask at the Marine House on the beach.",
      "Come on a sunny morning for the clearest water; on a cloudy day the white rock looks much greyer.",
      "Buses run from JR Miyako station to the beach; if driving, park in the car park on the hill and walk down.",
    ],
    bestTime: "May–September",
    visitDuration: "1.5 hours",
    ticket: "",
    openingHours: "Open all day",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  iwate: {
    summary: "Japan's second-largest prefecture, with the golden capital of Hiraizumi inland and the ragged Sanriku coast in the east.",
    story:
      "Iwate is large and thinly populated: mountains and forest cover most of it, and the sights are far apart. In the south is Hiraizumi, where the Northern Fujiwara built a gold-leafed Buddhist capital in the 12th century — now a World Heritage Site. The capital Morioka is small and walkable and famous for three noodle dishes: wanko soba, cold noodles and jajamen. Out east is the Sanriku coast of cliffs, fishing villages and the white rocks of Jodogahama; the region was hit by the 2011 tsunami and has rebuilt town by town. For a stay of a few days you want a car, or pick one end rather than trying to do both.",
    bestTime: "May–June and October",
    specialties: ["Wanko soba", "Morioka cold noodles (reimen)", "Morioka jajamen"],
  },
};
