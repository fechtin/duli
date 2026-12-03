import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  yoshinogari: {
    name: "Yoshinogari Historical Park",
    summary: "A moated Yayoi-period village rebuilt on the site itself: raised storehouses, watchtowers and timber palisades.",
    story:
      "In 1986, while surveying land for an industrial estate, archaeologists struck a large settlement from the Yayoi period, when wet-rice farming and metal tools first reached Japan. The village was ringed by a double moat, with watchtowers, sharpened wooden palisades and thousands of jar burials. Instead of an industrial estate, the site became a special national historic site and then a park, with thatched houses, raised storehouses and a two-storey main hall rebuilt from the post holes found in the ground. Climb a watchtower and look out over the flat fields of the Saga Plain and you will see why people chose this spot. The park is large and has little shade, so it is far more pleasant on a cool day.",
    facts: [
      "The site was discovered in 1986 during a survey for an industrial estate.",
      "It is one of the largest moated settlements of the Yayoi period in Japan.",
      "The outer moat encloses about 40 hectares.",
      "Children under 15 enter free.",
    ],
    travelTips: [
      "From JR Yoshinogari-koen station it is about a 15-minute walk to the East Gate.",
      "Bring a hat and water: the park is big and most paths between areas have no shade.",
      "The Yayoi-life workshops take their last participants at 15:30; arrive before noon if you want to try one.",
    ],
    bestTime: "March–May and October–November",
    visitDuration: "2–3 hours",
    ticket: "460 JPY (65 and over 200 JPY, under 15 free)",
    openingHours: "09:00–17:00 (June–August until 18:00); closed 31 December and the third Monday of January and the day after",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  saga: {
    summary: "A prefecture of plains between Fukuoka and Nagasaki, home to Arita porcelain, hot springs and a rebuilt Yayoi village.",
    story:
      "Saga is often just the view from the train window between Fukuoka and Nagasaki, and that is exactly why it is so much quieter than its two neighbours. In the east lie rice plains and the Yoshinogari site, where you can read how people in Japan lived nearly two thousand years ago. In the west are Arita and Imari, porcelain towns since the 17th century whose wares once sailed to Europe on Dutch ships. Add the hot-spring towns of Ureshino and Takeo, and the fishing port of Yobuko, famous for squid eaten raw.",
    bestTime: "March–May and October–November",
    specialties: ["Saga beef", "Raw squid from Yobuko", "Ureshino hot-spring tofu"],
  },
};
