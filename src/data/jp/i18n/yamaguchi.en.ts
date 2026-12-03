import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  kintaikyo: {
    name: "Kintaikyo Bridge",
    summary: "A five-arched wooden bridge vaulting across the Nishiki River in Iwakuni, with Iwakuni Castle on the hilltop behind.",
    story:
      "In 1673 Lord Kikkawa Hiroyoshi wanted a bridge the Nishiki River floods could not sweep away, and his builders made five wooden arches linked on stone piers. The bridge stood for nearly three centuries, its planks regularly replaced, until a typhoon flood in 1950 brought it down; local people rebuilt it in 1953 using the same old techniques. The three middle arches rise steeply, so crossing the bridge means climbing up and down three times on wooden steps. At the far end is Kikko Park with its cherry trees, and a ropeway up to Iwakuni Castle on the hill, from where the bridge looks like a sash laid across the river. In summer there is cormorant fishing in the evenings below the bridge.",
    facts: [
      "The bridge was built in 1673 under Lord Kikkawa Hiroyoshi.",
      "The bridge was swept away by floods in 1950 and rebuilt in 1953.",
      "It has five wooden arches, the three middle ones rising high on stone piers.",
      "You can cross the bridge 24 hours a day; the lights go off at 22:00.",
    ],
    travelTips: [
      "Buy the bridge + return ropeway + Iwakuni Castle set ticket (1,550 JPY) if you plan to go up to the castle.",
      "Outside staffed hours, put your fare in the night fee box at the end of the bridge.",
      "From JR Iwakuni or Shin-Iwakuni station it is about 20 minutes by bus to the Kintaikyo stop.",
    ],
    bestTime: "April and November",
    visitDuration: "2 hours",
    ticket: "Bridge return crossing 500 JPY (elementary 250 JPY); set ticket for bridge, return ropeway and Iwakuni Castle 1,550 JPY (children 700 JPY)",
    openingHours: "Open all day; ticket booth 08:00–17:00 (to 18:00 in tourist season, to 19:00 in summer)",
  },
  "motonosumi-shrine": {
    name: "Motonosumi Shrine",
    summary: "A line of 123 red torii gates running down green cliffs to the Sea of Japan, on a remote headland in Nagato city.",
    story:
      "Motonosumi is a small and recent shrine, founded in 1955 after a local fisherman said a white fox god had appeared to him in a dream. The red torii were donated by local people over about ten years and now number 123, curving from the cliff top down to the edge of the waves. The red against green grass and deep blue sea is what made the place take off on social media after CNN put it on a list of the most beautiful places in Japan. On top of the large gate, about 6 m up, is an offering box, and anyone who lands a coin in it is believed to have good luck. Right beside it is Ryugu no Shiofuki, a rock hollow where big waves blast spray into the air. The road here is long and winding, but that is also why evenings here are still quiet.",
    facts: [
      "The shrine was founded in 1955.",
      "There are 123 red torii gates running from the cliff down to the sea.",
      "The offering box sits on top of the large torii, about 6 m high (currently suspended).",
      "In 2026 the shrine closed to visitors on weekends, holidays, Golden Week and Obon from March to November.",
    ],
    travelTips: [
      "It is really only reachable by car; parking is 300 JPY for the first hour, up to 500 JPY per day.",
      "Call the Nagato tourist information centre (0837-26-0708) to check opening days before you go, as the closures change year to year.",
      "Entry and photography are banned at night; when visits are suspended, you can still photograph the torii from the Ryugu no Shiofuki side.",
    ],
    bestTime: "April–June and September–November",
    visitDuration: "1 hour",
    ticket: "",
    openingHours: "09:30–16:30; no entry at night",
  },
  akiyoshido: {
    name: "Akiyoshido Cave",
    summary: "One of Japan's largest limestone caves, beneath the Akiyoshidai karst plateau, with the Hyakumaizara rimstone terraces.",
    story:
      "Beneath the Akiyoshidai limestone plateau, groundwater has carved out a cave more than ten kilometres long, and the stretch open to visitors on foot is about one kilometre. You go in at the main entrance beside a clear blue stream where the groundwater flows out, and the cool air hits your face at once: the cave stays at about 17 °C all year. The path follows the underground river past Hyakumaizara, hundreds of small water-filled limestone terraces, to Koganebashira, a golden flowstone pillar more than ten metres tall like a frozen waterfall. The cave was named by Crown Prince Hirohito in 1926 and is a Special Natural Monument of Japan. At the end of the cave you can take the lift up to the Akiyoshidai plateau, where grassy hills dotted with white limestone stretch to the horizon.",
    facts: [
      "The cave was named in 1926 by Crown Prince Hirohito (later Emperor Showa).",
      "The temperature inside the cave is about 17 °C all year.",
      "Akiyoshido is a Special Natural Monument of Japan.",
      "Since 1 April 2026 adult tickets vary by season: 1,600 JPY normally, 1,900 JPY at peak times, 1,350 JPY in the off-season.",
    ],
    travelTips: [
      "Enter at the main (Akiyoshido) entrance and come out at the Akiyoshidai lift exit to carry on up to the plateau.",
      "Bring a light jacket even in summer; the path is damp and slippery, so wear shoes with grip.",
      "December–February has the cheapest tickets (1,350 JPY) and the emptiest cave; Golden Week and July–August are the most expensive and crowded.",
    ],
    bestTime: "Year-round",
    visitDuration: "2 hours",
    ticket: "1,600 JPY (junior high 1,300 JPY, elementary 850 JPY); peak 1,900 JPY, December–February 1,350 JPY",
    openingHours: "09:00–16:30 (cave entry), 09:00–17:30 (1 Jul–30 Sep), 08:30–17:30 (Golden Week and Obon)",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  yamaguchi: {
    summary: "The western tip of Honshu, with the Kintaikyo wooden bridge, a line of seaside torii and Japan's largest limestone plateau.",
    story:
      "Yamaguchi sits at the far western end of Honshu, with sea on three sides, and is usually skipped on the way from Hiroshima down to Kyushu. That is a loss: Iwakuni has the Kintaikyo wooden bridge, the north coast has the red torii of Motonosumi, and in between is the Akiyoshidai plateau with a huge limestone cave beneath it. At the end of the Edo period the Choshu domain here was one of the two powers that overthrew the shogunate, and the town of Hagi still keeps its rows of old samurai houses. Shimonoseki, at the westernmost tip, is Japan's pufferfish capital. You need a car here more than anywhere else in the region, but in return you get empty roads and very blue sea.",
    bestTime: "April–May and October–November",
    specialties: ["Shimonoseki pufferfish (fugu)", "Tea noodles grilled on a roof tile (kawara soba)", "Iwakuni pressed sushi (iwakuni-zushi)"],
  },
};
