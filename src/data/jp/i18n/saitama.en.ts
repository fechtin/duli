import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  kawagoe: {
    name: "Kawagoe Old Town",
    summary: "A street of black-roofed, clay-walled storehouses rebuilt after the fire of 1893, less than an hour by train from Tokyo.",
    story:
      "In 1893 a fire burned down almost the whole centre of Kawagoe, a trading town that supplied Edo by river. The merchants rebuilt in kura style: thick plastered clay walls, heavy black tile roofs and windows with iron shutters to close against fire. The result is Ichibangai street, which looks as if it stepped out of an old photograph, and people call Kawagoe 'Little Edo'. In the middle stands the wooden Toki no Kane bell tower, still marking the hours four times a day. Turn into the lane beside it and you reach Kashiya Yokochō, an old-fashioned sweets alley selling brown-sugar candy, sweet potato cakes and candy sticks a metre long. Kawagoe is famous for sweet potatoes, so nearly everything here comes with sweet potato.",
    facts: [
      "The storehouse street was rebuilt after the great Kawagoe fire of 1893.",
      "In 1999 the district was selected as an Important Preservation District for Groups of Traditional Buildings.",
      "The Toki no Kane bell rings automatically four times a day: at 6:00, 12:00, 15:00 and 18:00.",
      "The Kashiya Yokochō sweets alley branches off the storehouse street.",
    ],
    travelTips: [
      "From Ikebukuro take the Tōbu Tōjō line to Kawagoe station, then the 'Koedo' bus or walk about 25 minutes to the old town.",
      "Come on a weekday morning; at weekends Ichibangai is crowded and many shops have queues.",
      "Most shops close around 17:00–18:00, so don't arrive too late.",
    ],
    bestTime: "March–May and October–November",
    visitDuration: "Half a day",
    ticket: "",
    openingHours: "The streets are open all day; most shops open only during the day",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  saitama: {
    summary: "Tokyo's northern neighbour, mostly suburb, yet it has kept a Kawagoe that looks like the Edo era.",
    story:
      "To many Tokyoites, Saitama is a place to sleep rather than play, and Saitama people joke about it themselves. But forty minutes by train brings you to Kawagoe, with its black-roofed storehouses, wooden bell tower and sweets alley. To the west are the Chichibu mountains, with mountain temples, a winter night festival and rocky riverbanks. The Saitama plain grows a lot of wheat, so udon is everyday food here.",
    bestTime: "March–May and October–December",
    specialties: ["Kawagoe sweet potato", "Musashino udon", "Sōka senbei rice crackers"],
  },
};
