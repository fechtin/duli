import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  korakuen: {
    name: "Okayama Korakuen Garden",
    summary: "One of Japan's three most celebrated gardens: broad lawns by the Asahi River with black Okayama Castle as the backdrop.",
    story:
      "Lord Ikeda Tsunamasa had Korakuen laid out at the end of the 17th century, and it was completed in 1700 as a place for the family to rest and receive guests. Unlike the cramped rock gardens of Kyoto, this is a strolling garden: wide lawns, ponds, small hills, rice paddies and tea fields side by side, linked by a circuit path. From Yuishinzan hill in the middle of the garden you see dark Okayama Castle across the Asahi River, as if deliberately set into the view. The garden also keeps red-crowned cranes, and at the start of the year they are let out to walk on the lawns. Today it is one of Japan's “three great gardens”, together with Kenroku-en and Kairaku-en. Early in the morning, with dew still on the grass and no tour groups yet, the garden is as quiet as your own backyard.",
    facts: [
      "The garden was completed in 1700 under Lord Ikeda Tsunamasa.",
      "Korakuen is one of Japan's three great gardens, with Kenroku-en (Kanazawa) and Kairaku-en (Mito).",
      "The garden is designated a Special Place of Scenic Beauty of Japan.",
      "The garden has rice paddies and tea fields that are still worked.",
    ],
    travelTips: [
      "Buy the combined ticket with Okayama Castle (800 JPY) and walk over the Tsukimi bridge to the castle.",
      "High school students and younger get in free until 31 March 2027.",
      "From Okayama station take the tram to Shiroshita stop, then walk about 10 minutes.",
    ],
    bestTime: "March–April and November",
    visitDuration: "1.5 hours",
    ticket: "500 JPY (65 and over 200 JPY, high school and younger free until 31 March 2027); combined ticket with Okayama Castle 800 JPY",
    openingHours: "07:30–18:00 (20 Mar–30 Sep), 08:00–17:00 (1 Oct–19 Mar); last entry 15 minutes before closing",
  },
  "kurashiki-bikan": {
    name: "Kurashiki Bikan Historical Quarter",
    summary: "A willow-lined canal between white-walled, black-latticed warehouses — once a shogunate rice port, now home to Japan's first museum of Western art.",
    story:
      "In the Edo period Kurashiki was land ruled directly by the shogunate, and this canal was where boats brought rice and cotton into the warehouses on both banks. The warehouses are still here: white walls faced with black namako-pattern tiles, grey tiled roofs, willows trailing into the water. In the Meiji era the Ohara family opened the Kurabo spinning mill, and in 1930 Ohara Magosaburo opened the Ohara Museum of Art — Japan's first private museum of Western art, with El Greco and Monet among its holdings. The old red-brick mill is now Ivy Square, covered in ivy. By day the streets are busy, but after 17:00, when the shops close and the canal lights come on, you have the canal to yourself.",
    facts: [
      "In the Edo period Kurashiki was a shogunate domain (tenryo) and a rice transit port.",
      "The Ohara Museum of Art opened in 1930, Japan's first private museum showing Western art.",
      "Kurashiki Ivy Square is the old red-brick Kurabo spinning mill.",
      "The Ohara Museum of Art will close entirely for renovation from 9 January 2029 to 31 March 2030.",
    ],
    travelTips: [
      "From JR Kurashiki station it is about a 10-minute walk south to the canal.",
      "The Ohara Museum is closed on Mondays and shuts at 15:00 from December to February, so go in the morning.",
      "Stay past 17:00 to walk the canal when the lights come on and the tour groups have gone.",
    ],
    bestTime: "March–May and October–November",
    visitDuration: "Half a day",
    ticket: "Quarter free; Ohara Museum of Art 2,000 JPY (under 18 500 JPY)",
    openingHours: "Open all day; Ohara Museum of Art 09:00–17:00 (March–November), 09:00–15:00 (December–February), closed Mondays",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  okayama: {
    summary: "The “Land of Sunshine” on the Seto Inland Sea, with Korakuen garden, Kurashiki's canal quarter and famous peaches and grapes.",
    story:
      "Okayama calls itself the “land of sunshine” for its few rainy days, and that climate grows the white peaches and Muscat grapes the Japanese buy as gifts. It is also the home of Momotaro, the boy who came out of a peach in the folk tale, so his statues and kibi dango sweets turn up at every station. Okayama city has Korakuen garden and the black castle people call “Crow Castle”. A little over ten minutes by train brings you to Kurashiki with its canal and white-walled warehouses. From Uno port the ferry to the art island of Naoshima takes only about 20 minutes, so many people use Okayama as a stopover before heading out onto the Seto Inland Sea.",
    bestTime: "March–May and October–November",
    specialties: ["Scattered seafood sushi (bara-zushi)", "Pork cutlet rice with demi-glace (demi-katsudon)", "Kibi dango"],
  },
};
