import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "ise-jingu": {
    name: "Ise Grand Shrine",
    summary: "Shinto's holiest shrine, dedicated to the sun goddess Amaterasu and rebuilt from fresh timber every twenty years.",
    story:
      "Ise Jingū is not one shrine but a complex of more than a hundred, with two centres: the Outer Shrine (Gekū) near Iseshi station, dedicated to the food deity Toyouke, and the Inner Shrine (Naikū) a few kilometres away, dedicated to Amaterasu, ancestral deity of the imperial house. Once every twenty years the main sanctuary is rebuilt exactly as before in new cypress on the plot next door, so the architecture here is both ancient and always brand new. You enter the Inner Shrine over the wooden Uji-bashi bridge, walk a white-gravel path through cedar forest, wash your hands at the edge of the Isuzu river and climb the stone steps before the main sanctuary, where you may only look past a white curtain and may not take photographs. The odd thing is that you see almost nothing, and that is exactly why it stays with you. Outside the gate are the Oharai-machi street and Okage Yokochō lane, where Akafuku rice cakes and a bowl of very soft Ise udon round off the visit.",
    facts: [
      "The Shikinen Sengū ceremony rebuilds the sanctuaries every 20 years; the 62nd took place in 2013 and the next is planned for 2033.",
      "The Inner Shrine honours Amaterasu; the Outer Shrine honours Toyouke, the deity who provides Amaterasu's food offerings.",
      "Ise Jingū comprises 125 shrines of various sizes spread across Mie prefecture.",
      "Visiting hours change by month: latest until 19:00 in May–August, earliest closing at 17:00 in October–December.",
    ],
    travelTips: [
      "By old custom you visit the Outer Shrine first, then the Inner Shrine; a bus links the two in about 15 minutes.",
      "Reach the Inner Shrine before 08:00 to walk the gravel path while it is quiet, then head down Oharai-machi as the shops open.",
      "No photos from the stone steps before the main sanctuary onwards; wear comfortable shoes, as the gravel is deep.",
    ],
    bestTime: "Year-round",
    visitDuration: "Half a day",
    ticket: "",
    openingHours: "05:00–17:00 in October–December; 05:00–18:00 in January–April and September; 05:00–19:00 in May–August; hours change over New Year",
  },
  "meoto-iwa": {
    name: "Meoto Iwa (Wedded Rocks)",
    summary: "Two rocks in the sea at Futami tied together with a sacred straw rope, where the sun rises between them around the summer solstice.",
    story:
      "On the shore at Futami, about twenty minutes by bus from Ise, two rocks — one large, one small — rise from the water, joined by a sacred straw shimenawa rope. People call them the wedded rocks, but for Futami Okitama shrine behind them they are a torii gate facing the sacred Okitama stone sunk beneath the sea. Pilgrims once bathed here to purify themselves before going on to Ise, so the custom of stopping at Futami first survives. Frog statues fill the shrine grounds, because 'kaeru' in Japanese means both frog and 'to return'. From about May to July the sun rises right between the two rocks, and on very clear mornings you can even make out the silhouette of Mount Fuji far away.",
    facts: [
      "The larger rock is about 9 m high and the smaller about 4 m; the shimenawa rope is replaced several times a year.",
      "For Futami Okitama shrine, the pair of rocks is a torii facing the sacred Okitama stone under the sea.",
      "From May to July the sun rises roughly between the two rocks.",
      "The frog statues around the shrine play on the word 'kaeru': frog, and to return.",
    ],
    travelTips: [
      "Come at dawn in May–July; on clear days Mount Fuji can appear behind the rocks.",
      "Check the shrine's website for the rope-changing schedule if you want to see the ceremony.",
      "Walk about 15 minutes from JR Futaminoura station, or take a bus from Iseshi to the Meoto-iwa Higashiguchi stop.",
    ],
    bestTime: "May–July",
    visitDuration: "1 hour",
    ticket: "",
    openingHours: "Open all day; shrine amulet counter 07:00–16:45 (until 16:15 in November–February)",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  mie: {
    summary: "The prefecture of the Ise Grand Shrine, the jagged Ise-Shima coastline and the free-diving ama women.",
    story:
      "Throughout the Edo period, ordinary Japanese saved for a lifetime for one 'Oise-mairi', a walk to Ise to pay respects to the sun goddess, and Mie still lives off that pilgrim road today. Around the shrine are old streets selling mochi, udon and craft beer. To the south is the Shima peninsula with its sawtooth coast, pearl rafts in Ago Bay and the ama women who still dive for abalone on a single breath. Inland is Matsusaka, home of one of Japan's most expensive wagyu beefs. Most visitors come on a day trip from Nagoya or Osaka, but staying a night is the only way to catch sunrise at Futami.",
    bestTime: "Year-round",
    specialties: ["Ise udon", "Ise spiny lobster", "Matsusaka beef"],
  },
};
