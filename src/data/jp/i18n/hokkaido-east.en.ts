import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "farm-tomita": {
    name: "Farm Tomita",
    summary: "A flower farm in Nakafurano whose lavender rows kept the whole Furano area from losing the plant.",
    story:
      "Tomita Tadao began growing lavender in 1958, when Furano still grew it for oil sold to fragrance companies. In 1973 the companies stopped buying, nearly every farmer in the area ploughed their fields under, and he was one of the few who kept his. In 1976 a photo of his field appeared on the national railway's calendar, visitors began to come, and the farm lived on through tourism. Today the hillside holds seven-coloured striped flower beds, the oldest lavender rows, greenhouses and a lavender ice-cream stand. July is packed; I like to come just as the farm opens, when the scent still hangs in the cool morning air.",
    facts: [
      "The Tomita family began clearing this land in 1903.",
      "The first lavender field, 10 ares, was planted in 1958 and is now the Traditional Lavender field.",
      "In 1976 the field appeared on a Japanese National Railways calendar.",
      "The open-air lavender is at its best from roughly early to late July.",
    ],
    travelTips: [
      "In flower season, take the Furano Norokko train to the seasonal Lavender Batake station, about a 7-minute walk away.",
      "Don't step into the flower beds and don't fly drones — the farm bans both.",
      "Outside July the greenhouses still grow lavender, but for the hillside fields you have to wait for summer.",
    ],
    bestTime: "July",
    visitDuration: "1.5 hours",
    ticket: "",
    openingHours: "Hours change with the season: 10:00–16:00 in winter, earlier opening and later closing in flower season; no entry outside opening hours",
  },
  "biei-blue-pond": {
    name: "Shirogane Blue Pond",
    summary: "A man-made pond the colour of blue milk, with dead trees standing in the water, below the Tokachi volcano.",
    story:
      "The Blue Pond is not nature's work: it is water held behind a debris dam built to guard against eruptions of Mount Tokachi. The Biei River mixes with a stream carrying aluminium and sulphur, forming tiny colloidal particles that scatter blue light, so the surface looks milky blue. Dead larches standing in the pond make the scene both strange and a little sad. The colour shifts with the weather and season: deepest blue on a sunny afternoon, cloudy after heavy rain. In winter the pond freezes over under snow, so the town lights it from sunset to 21:00 to give people something to look at.",
    facts: [
      "The pond is water held behind a debris dam built against the Tokachi volcano.",
      "The blue comes from aluminium-bearing colloids in the water scattering blue light.",
      "From 1 July 2026 the car park fee rose from 500 to 1,000 JPY.",
      "In winter the pond is lit every evening from sunset until 21:00.",
    ],
    travelTips: [
      "Come in the morning: 13:00 to 15:00 on sunny days is when the car park jams worst.",
      "Without a car, take the Dohoku bus from JR Biei station, about 20 minutes.",
      "Drive a few minutes on to Shirahige Falls to see the same blue water pour into the river.",
    ],
    bestTime: "May–October",
    visitDuration: "1 hour",
    ticket: "Free; car park 1,000 JPY for cars, 300 JPY for motorbikes",
    openingHours:
      "Open all day; car park 07:00–19:00 (May–22 Oct), 08:00–21:30 (23 Oct–April); winter illumination from sunset to 21:00",
  },
  "asahiyama-zoo": {
    name: "Asahiyama Zoo",
    summary: "Asahikawa's city zoo, famous for showing what the animals do rather than just what they look like.",
    story:
      "By the 1990s Asahiyama had so few visitors that it nearly closed. The keepers decided to rebuild the enclosures so visitors could watch animals swim, climb and hunt as they would in the wild: a clear tube lets you stand inside the tank as penguins shoot past overhead, a glass dome lets you watch polar bears from below the waterline, a column lets seals swim straight up. The approach drew such crowds that in some months this small zoo in the far north had more visitors than Ueno Zoo in Tokyo. In winter there is a penguin walk on the snow, once the snow is deep enough. Going round means climbing all the way, since the zoo sits on a hillside.",
    facts: [
      "Adult admission is currently 1,000 JPY; from 29 April 2027 it rises to 1,400 JPY.",
      "Junior high school students and younger enter free.",
      "The zoo closes twice a year, around April and early November, between the summer and winter seasons.",
      "The penguin walk takes place only in winter, when there is enough snow.",
    ],
    travelTips: [
      "In winter the zoo is open only 10:30–15:30, so arrive at opening to catch the penguins.",
      "Take the Asahikawa Denkikido bus from Asahikawa station, about 40 minutes.",
      "Wear non-slip shoes in winter: the paths are steep and icy.",
    ],
    bestTime: "January–March and July–August",
    visitDuration: "Half a day",
    ticket: "1,000 JPY (junior high and younger free); 1,400 JPY from 29 April 2027",
    openingHours:
      "09:30–17:15 (summer, late April to 15 Oct), 09:30–16:30 (16 Oct–3 Nov), 10:30–15:30 (winter, 11 Nov–7 Apr); closed around 8–28 Apr, 4–10 Nov and 30 Dec–1 Jan",
  },
  "shiretoko-five-lakes": {
    name: "Shiretoko Five Lakes",
    summary: "Five small lakes in the primeval forest of the World Heritage Shiretoko Peninsula, where brown bears are the hosts.",
    story:
      "Shiretoko Goko is five small lakes in forest on a plateau, with the Shiretoko mountains behind and the Sea of Okhotsk in front. This is brown bear country, so there are two ways to go. The elevated boardwalk is 800 m long and 2–5 m high, with a 7,000-volt electric fence on both sides; it is free and open all season, but it only reaches the first lake. To see all five, you have to take the ground path: in spring and autumn you attend a 10-minute bear lecture and then walk on your own, while from 10 May to 31 July, the bears' most active season, you can only go on a tour with a registered guide. The ground path closes as soon as a bear appears, even mid-walk. In winter snow blocks the access road and the lakes area closes.",
    facts: [
      "Shiretoko was inscribed as a World Natural Heritage Site in 2005.",
      "The elevated boardwalk is about 800 m long with an electric fence of about 7,000 volts; the round trip takes about 40 minutes.",
      "The large loop of the ground path, past all five lakes, is about 3 km.",
      "From 10 May to 31 July the ground path is open only to guided tours.",
      "The lakes open with the access road: the 2026 season opened on 20 April and closed on 8 November.",
    ],
    travelTips: [
      "In bear season, book a tour ahead: the large loop from 6,000 JPY (booked ahead) or 7,000 JPY (same day), the small loop 4,000 JPY.",
      "Outside bear season, buy a 450 JPY ticket at the Field House and attend the 10-minute lecture; no booking needed for groups under 15.",
      "Don't eat or drink on the path or the boardwalk, and never feed animals; in spring you need boots because of lingering snow.",
    ],
    bestTime: "May–June and October",
    visitDuration: "2–3 hours",
    ticket:
      "Elevated boardwalk free; ground path 450 JPY (children 200 JPY); guided tour required 10 May–31 July, 4,000–7,000 JPY",
    openingHours:
      "08:00–18:30 (21 Apr–31 Aug), shortening to 08:30–16:30 in early November; closed in winter when snow blocks the access road (roughly mid-November to April)",
  },
  "kushiro-marsh": {
    name: "Kushiro Marsh",
    summary: "Japan's largest wetland, home of the red-crowned crane, seen from an observatory on its western edge.",
    story:
      "Kushiro Marsh is a flat sea of reeds and sedge, with the Kushiro River winding slowly through the middle, stretching to the horizon. In 1980 it became the first wetland in Japan listed under the Ramsar Convention, and it is also where the red-crowned crane, once thought extinct in Japan, survived and recovered. From the Kushiro Marsh Observatory on the western edge, a boardwalk loops through the woods to a satellite viewpoint looking straight out over the marsh. No mountains, no focal point, just space and birdsong; many people find it dull, I find it calm. In winter the cranes gather at the feeding grounds in nearby Tsurui, a short drive from the marsh.",
    facts: [
      "In 1980 Kushiro Marsh became the first wetland in Japan listed under the Ramsar Convention.",
      "It is the largest wetland in Japan.",
      "A boardwalk of about 2.5 km runs from the Kushiro Marsh Observatory to the satellite viewpoint.",
      "Red-crowned cranes live in the Kushiro area all year round.",
    ],
    travelTips: [
      "Take the Akan bus on the Tsurui line from JR Kushiro station to the Shitsugen Tenbodai stop, about 30 minutes.",
      "To see cranes, go in January–February and visit the feeding grounds in Tsurui village in the morning.",
      "On the boardwalk, bring insect repellent in summer and non-slip shoes in winter.",
    ],
    bestTime: "January–February and June–September",
    visitDuration: "2 hours",
    ticket: "Observatory 480 JPY (senior high 250 JPY, elementary and junior high 120 JPY); marsh and boardwalk free",
    openingHours: "08:30–18:00 (April–September), 09:00–17:00 (October–March); last entry 30 minutes before closing; closed 31 Dec–3 Jan",
  },
  "lake-mashu": {
    name: "Lake Mashu",
    summary: "A sheer-walled caldera lake with no river flowing in or out, famous for its clear water and its fog.",
    story:
      "Mashu lies deep below caldera walls several hundred metres high, with no river flowing in or out, and nobody is allowed down to the water's edge. In 1931 its transparency was measured at 41.6 m, a world record at the time. The Ainu called it the lake of the gods, and Japanese people joke that whoever sees it perfectly clear, without a wisp of fog, will marry late. Sea fog from the Pacific often fills the basin, especially in summer, so you may stand at the viewpoint and see only a white wall. On a clear day the water is a deep blue known as Mashu blue, with the small island of Kamuishu rising in the middle.",
    facts: [
      "In 1931 the lake's transparency was measured at 41.6 m, a world record at the time.",
      "No river flows into or out of the lake.",
      "The first observatory has the Mashuko Kamuy Terrace rest house, opened in 2022.",
      "The road from the first to the third observatory is closed from early November to late April.",
    ],
    travelTips: [
      "Check the webcam or fog forecast before driving up; early autumn mornings are usually clearest.",
      "The 500 JPY parking ticket also covers the Mount Io (Iozan) car park on the same day.",
      "In winter only the first observatory is reachable; dress very warmly, as the wind on the rim is fierce.",
    ],
    bestTime: "June–October",
    visitDuration: "1 hour",
    ticket: "Free; car parking 500 JPY (shared with the Mount Io car park for the day), free in winter",
    openingHours: "Open all day; Kamuy Terrace 08:30–17:00",
  },
  "shikisai-no-oka": {
    name: "Shikisai-no-Oka",
    summary: "A 7-hectare flower hill on Biei's Panorama Road, planted in bands of colour from late spring to early autumn.",
    story:
      "If Farm Tomita is the place for lavender, Shikisai-no-Oka is the place for colour. On a gently rolling hillside near Bibaushi station, around thirty kinds of flowers — lavender, lupins, sunflowers, cosmos — are planted in parallel bands, so that from the top of the hill they look like a striped carpet. On a clear day the Tokachi range rises behind. The hill is bigger than most people want to walk, so there is a tractor-drawn wagon that does a loop, four-seat carts you can hire for 15 minutes, and buggies too. I like to stay until late afternoon, when the slanting light makes the bands of colour stand out most. In winter the hill turns white and switches to snow rafts towed by snowmobile, while the alpaca farm stays open all year.",
    facts: [
      "The flower hill covers about 7 hectares and is planted with around 30 kinds of flowers each year.",
      "From July to September the hill charges an entry fee of 800 JPY for high-schoolers and above.",
      "In winter, roughly early December to late March, there is snow rafting and snowmobiling.",
      "The alpaca farm in the grounds is open all year, with its own entry fee.",
    ],
    travelTips: [
      "Take the Furano line to Bibaushi station (unstaffed) and walk about 25 minutes, or drive from Biei.",
      "From June to September parking costs 500 JPY per visit, taxis included.",
      "The restaurant in the grounds is closed on Wednesdays and takes last orders at 15:00.",
    ],
    bestTime: "July–September",
    visitDuration: "1.5 hours",
    ticket: "July–September: 800 JPY (elementary and junior high 500 JPY; preschoolers free); tractor wagon, carts, buggies and alpaca farm charged separately; parking 500 JPY June–September",
    openingHours: "January: 08:40–16:30; February–April: 09:10–17:00; May and October: 08:40–17:00; June–September: 08:40–17:30; November–December: 09:10–16:30; closed 31 December and 1 January",
  },
  "shirahige-falls": {
    name: "Shirahige Falls",
    summary: "A spring-fed waterfall seeping out of a rock face into the milky-blue Biei River, right in the middle of Shirogane hot spring village.",
    story:
      "No river flows over the top of Shirahige Falls. Groundwater soaks through the volcanic rock of the Tokachi range and seeps out from between the rock layers, becoming white threads of water that hang down like a white beard — which is exactly what 'Shirahige' means. Below, the Biei River has the same cloudy blue as the Blue Pond downstream, and the white strands against the blue water make the scene look unreal. You watch from the bridge across the gorge, right among the Shirogane hot spring hotels, so you can walk out after a soak. I find it more beautiful in winter: snow on both cliffs, steam rising off the river, and the falls lit up in the evening.",
    facts: [
      "The falls drop about 30 m, at an altitude of about 600 m.",
      "It is a rare type of groundwater fall in Japan: the water seeps from cracks in the rock rather than flowing from a river above.",
      "The falls pour into the Biei River, which flows on towards the Shirogane Blue Pond.",
      "The falls have been lit up as a permanent display since 1 November 2018.",
    ],
    travelTips: [
      "Dōhoku buses run from JR Biei station to Shirogane Onsen; the timetable changed on 1 October 2026, so check before you go.",
      "In winter the bridge deck freezes and gets slippery; wear shoes with grip.",
      "Volcanic monitoring of Mount Tokachi has been stepped up; check Biei town's notices before you go.",
    ],
    bestTime: "December–March (snow and lights)",
    visitDuration: "1 hour",
    ticket: "",
    openingHours: "Open to view all day; lit until 21:00 — from about late October to late April on the same schedule as the Blue Pond (from 16:30–18:30 depending on the month), the rest of the year 18:00–21:00",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {};
