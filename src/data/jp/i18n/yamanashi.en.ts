import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "chureito-pagoda": {
    name: "Chureito Pagoda (Arakurayama Sengen Park)",
    summary: "A vermilion five-storey pagoda on the slope of Mount Arakura — the pagoda, cherry blossoms and Mount Fuji framed on countless postcards.",
    story:
      "Chureito looks like a temple pagoda, but it is actually a concrete war memorial built in the early 1960s for the people of Fujiyoshida who died in war. From the foot of the hill you climb 398 steps, or take the gentle slope for about 15–20 minutes, up to the viewing deck behind the pagoda. From there the red pagoda stands in front, the town lies below, and Fuji fills the whole sky. In spring about 650 Somei-Yoshino cherry trees bloom around the pagoda; in autumn it is red leaves. Visitor numbers grew so fast that in February 2026 the city decided not to hold its cherry blossom festival, to ease the pressure on the neighbourhood below. The view is still there — just come as a considerate guest.",
    facts: [
      "Chureito is a memorial to Fujiyoshida's war dead, not a Buddhist temple.",
      "The Sakuya-hime staircase up to the viewing deck has 398 steps.",
      "About 650 Somei-Yoshino cherry trees grow around the pagoda.",
      "Fujiyoshida did not hold its cherry blossom festival in 2026 because of overcrowding.",
    ],
    travelTips: [
      "Come at sunrise: the sky is clearest, early light falls straight on Fuji, and there is no queue at the deck.",
      "From Shimoyoshida station it is a 10–15 minute walk through a residential area; stay out of gardens, don't park along the street, and use the public toilets.",
      "Wear walking shoes and bring water; on blossom-season weekends the free car park fills up in the morning.",
    ],
    bestTime: "April and November",
    visitDuration: "1.5 hours",
    ticket: "",
    openingHours: "Open all day",
  },
  "lake-kawaguchi": {
    name: "Lake Kawaguchi (Kawaguchiko)",
    summary: "The easiest to reach of the Fuji Five Lakes, where the north shore looks straight across to Mount Fuji reflected on the water.",
    story:
      "Kawaguchiko is the busiest of the five lakes at Fuji's northern foot, because it has a railway station, buses from Tokyo and hot-spring inns right on the shore. Hokusai painted the mountain's reflection on this lake in his Thirty-six Views of Mount Fuji. The south shore has the town and a ropeway up Mount Tenjo; the north shore, around Oishi Park, is where you see Fuji across the water, with lavender in early summer and red kochia in autumn. Renting a bicycle and riding the north shore early in the morning is my favourite way to do it: the lake is still, the reflection sharp, and the coaches haven't arrived. In winter the air is clear and cold, and snow-capped Fuji shows almost all day.",
    facts: [
      "Lake Kawaguchi is a component of the World Heritage Site “Fujisan, sacred place and source of artistic inspiration” (2013).",
      "Hokusai's print “Koshu Misaka suimen” shows Fuji reflected on Lake Kawaguchi.",
      "Kawaguchiko is one of the Fuji Five Lakes, with Yamanaka, Sai, Shoji and Motosu.",
      "In 2024 the town put up a screen in front of a convenience store near the station because people stood in the road to photograph Fuji.",
    ],
    travelTips: [
      "To photograph Fuji, stay on the pavement: don't step into the road, don't enter private land, and take your rubbish with you.",
      "Oishi Park gets badly congested in peak season; use the lake loop bus or a bicycle, and don't park along the road.",
      "Fuji is clearest on winter mornings; at midday in summer clouds usually hide the summit.",
    ],
    bestTime: "November–February and April",
    visitDuration: "Half a day",
    ticket: "",
    openingHours: "Open all day",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  yamanashi: {
    summary: "The prefecture at Mount Fuji's northern foot, with five lakes, vineyards and the most familiar views of Fuji.",
    story:
      "Most of the Fuji photos you have ever seen were taken in Yamanashi: Chureito Pagoda, the surface of Lake Kawaguchi, the village of Oshino. The prefecture lies entirely among mountains, about two hours by bus from Tokyo, so many people only come for the day. Further in is the Kofu basin, land of the Takeda clan in the Warring States period, now planted with grapes and peaches and making wine from the Koshu grape. Stay a night by a lake and you get Fuji at dawn, before the coaches arrive. Winter is cold and dry, but that is when the mountain shows most clearly.",
    bestTime: "November–February and April",
    specialties: ["Hoto noodles", "Yoshida udon", "Shingen-mochi"],
  },
};
