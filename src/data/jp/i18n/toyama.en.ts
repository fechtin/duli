import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "tateyama-kurobe-alpine-route": {
    name: "Tateyama Kurobe Alpine Route",
    summary: "A chain of cable cars, buses and ropeways across the Northern Alps from Toyama to Nagano, by way of the Murodo plateau and Kurobe Dam.",
    story:
      "The Alpine Route links Tateyama station in Toyama with Ogizawa in Nagano by six different vehicles: a funicular, a highland bus, an electric bus running through a tunnel under the mountains, a ropeway and an underground cable car. The highest point is Murodo, at about 2,450 metres, with the volcanic Mikurigaike pond and stone paths across the alpine meadows. In spring, bulldozers cut through the snowpack to open the road, leaving the twin snow walls of Yuki no Otani, close to 20 metres high in some years. At the far end is Kurobe Dam, the tallest dam in Japan, which releases its water in a plume of white spray from late June to mid-October. Doing the whole route takes most of a day, and for me the most memorable leg is the Tateyama Ropeway — one long span with no support tower in the middle.",
    facts: [
      "Murodo, the highest point on the route, sits at about 2,450 metres.",
      "Kurobe Dam is 186 metres high, the tallest in Japan.",
      "The route runs only from mid-April to 30 November; it closes completely in winter.",
      "The Tateyama Ropeway crosses its whole span with no support tower in the middle.",
    ],
    travelTips: [
      "The 2026 season closed on 30 November; the 2027 season is due to open on 15 April — the snow walls are best in the first few weeks.",
      "Buy web tickets in advance for April–May and the autumn colours; the legs often have queues, the ropeway above all.",
      "Send big luggage ahead to the other end, and bring warm clothes: Murodo is a good ten degrees colder than the foot of the mountain.",
    ],
    bestTime: "April–May and October",
    visitDuration: "Full day",
    ticket: "One way Tateyama station–Ogizawa 10,940 JPY (children 5,480 JPY); return 19,680 JPY (children 9,840 JPY)",
    openingHours: "Runs 15 April–30 November (2027 season planned for 15 April–30 November); first and last departures change with the season",
  },
  "kurobe-gorge-railway": {
    name: "Kurobe Gorge Railway",
    summary: "A little train once built for dam workers, now carrying visitors deep into the deepest V-shaped gorge in Japan.",
    story:
      "This narrow-gauge line was built by the power company to carry workers and materials up to the hydroelectric dams on the Kurobe River, and only opened to visitors in 1953. From Unazuki Onsen station to the terminus at Keyakidaira is about 20 km, and the train creeps through more than forty tunnels and over more than twenty bridges, so close to the cliffs that you hear the water below your feet. The open cars have no windows; the cold air and the clatter of the wheels come straight at you. The Noto earthquake at the start of 2024 brought down rock around Kanetsuri, so for two and a half years the trains went only as far as Nekomata; on 1 October 2026 the line reopened all the way to Keyakidaira. In the late-October colours the whole gorge changes from one day to the next.",
    facts: [
      "The Unazuki–Keyakidaira line is about 20 km long.",
      "The railway began carrying tourists officially in 1953.",
      "After the 2024 Noto earthquake the trains ran only as far as Nekomata until the end of September 2026.",
      "The full line reopened on 1 October 2026.",
    ],
    travelTips: [
      "The railway shuts for winter: the 2026 season ended on 6 December (1–6 December only Unazuki–Sasadaira); the next season usually opens around late April.",
      "Reserve seats ahead; Keyakidaira tickets have at times been bookable by phone only, so check the operator's site when planning.",
      "In the open cars bring a windbreaker and a scarf; the walking area around Keyakidaira is still restricted while earthquake repairs go on.",
    ],
    bestTime: "May and October–November",
    visitDuration: "Half a day",
    ticket: "One way Unazuki–Keyakidaira 2,480 JPY (children 1,240 JPY); window cars 600 JPY extra per ride",
    openingHours:
      "Runs roughly late April to 30 November (in 2026 extended to 6 December, to Sasadaira only); closed in winter",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  toyama: {
    summary: "A deep bay sitting right below 3,000-metre peaks, where one day takes you from the fish market to the snow.",
    story:
      "Few places in Japan have mountains rising straight out of the sea the way Toyama does: on clear days, from the shore of Toyama Bay you can see the whole snow-covered Tateyama range towering behind the city. The bay drops to more than 1,000 metres right off the coast, so white shrimp, firefly squid and winter yellowtail are all caught close in and reach the market still fresh. Snowmelt from the mountains runs down in steep rivers, and that force of water is what gave rise to Kurobe Dam and the gorge railway. The Hokuriku Shinkansen takes about two hours from Tokyo to Toyama, and crossing the Alpine Route from here to Nagano is one of the best days of travel in Japan.",
    bestTime: "April–May and October",
    specialties: ["Trout sushi in bamboo leaves (masu-zushi)", "Toyama white shrimp (shiro-ebi)", "Toyama Black ramen"],
  },
};
