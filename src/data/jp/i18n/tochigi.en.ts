import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "nikko-toshogu": {
    name: "Nikkō Tōshō-gū Shrine",
    summary: "The mausoleum shrine of Tokugawa Ieyasu, covered in painted carvings and gold leaf amid a cedar forest.",
    story:
      "If most Japanese shrines and temples win you over with restraint, Tōshō-gū goes the other way. Tokugawa Iemitsu, grandson of the man who founded the Edo shogunate, rebuilt his grandfather's mausoleum as a complex clad in gold leaf, lacquer and thousands of coloured carvings. The Yōmeimon gate is so thick with figures, dragons and flowers that people say you could stare at it all day. Yet the two most famous carvings are tiny: three monkeys covering their eyes, ears and mouth on the sacred stable, and a sleeping cat over the passage leading up to the tomb. Past the cat, more than two hundred stone steps climb through the cedars to Ieyasu's grave — the quietest stretch of the whole visit.",
    facts: [
      "Tōshō-gū enshrines Tokugawa Ieyasu, founder of the Edo shogunate.",
      "Most of today's buildings were rebuilt under shogun Tokugawa Iemitsu in the 17th century.",
      "The shrine is part of the 'Shrines and Temples of Nikkō' World Heritage Site, inscribed by UNESCO in 1999.",
      "The three monkeys are carved on the sacred stable; the sleeping cat sits over the passage to the Okumiya.",
    ],
    travelTips: [
      "From Tōbu-Nikkō or JR Nikkō station, take a bus for about 10 minutes, or walk about 30 minutes past the Shinkyō bridge.",
      "Arrive at 09:00 when it opens; school groups usually turn up from around 10.",
      "In winter the shrine closes at 16:00 and stops selling tickets at 15:30, so go in the morning.",
    ],
    bestTime: "May–June and October–November",
    visitDuration: "2–3 hours",
    ticket: "1,600 JPY (elementary and junior high 550 JPY); combined ticket with the Treasure Museum 2,400 JPY (870 JPY)",
    openingHours: "09:00–17:00 (1 April–31 October), 09:00–16:00 (1 November–31 March); ticket sales stop 30 minutes before closing",
  },
  "kegon-falls": {
    name: "Kegon Falls",
    summary: "The only outflow of Lake Chūzenji, dropping straight down nearly a hundred metres into a rock gorge.",
    story:
      "Lake Chūzenji has just one way out, and that is Kegon Falls: the water spills over the lip of an old lava flow and falls in a single drop of nearly a hundred metres into the gorge. From the free viewpoint above you only see it from a distance. To see the drop itself, take the lift bored through the cliff down to the observation deck near the base, where the spray hits your face. In autumn the walls on both sides turn red with maple; in some winters the small streams around the falls freeze into columns. The road up is the Iroha switchback pass, which jams for an hour or more in foliage season.",
    facts: [
      "The falls are about 97m high and are the outlet of Lake Chūzenji.",
      "A lift carries visitors about 100m down to an observation deck near the base in about one minute.",
      "The road up from Nikkō town is the Iroha pass, with its zigzag hairpins.",
      "The falls lie within Nikkō National Park.",
    ],
    travelTips: [
      "The bus from Nikkō station to the Chūzenji Onsen stop takes about 50 minutes, then it is a few minutes on foot.",
      "In foliage season (mid-October) take the earliest bus to avoid getting stuck on the Iroha pass.",
      "Bring a jacket: the lower deck is cold and wet with spray even in summer.",
    ],
    bestTime: "May–June and October",
    visitDuration: "1 hour",
    ticket: "The upper viewpoint is free; the lift to the lower deck is 600 JPY return (elementary 400 JPY)",
    openingHours: "08:00–17:00 (1 March–30 November), 09:00–16:30 (1 December–28 February), following the lift's hours",
  },
  "lake-chuzenji": {
    name: "Lake Chūzenji",
    summary: "A lake more than 1,200 metres up at the foot of Mount Nantai, where Meiji-era diplomats came to escape the heat.",
    story:
      "Lake Chūzenji formed when Mount Nantai erupted and its lava dammed a river, leaving a deep, cold body of water more than 1,200 metres up. In the late 19th century, Western embassies in Tokyo chose this shore for their summer retreats, and a few of their old villas are now open to visitors, who can sit on wooden verandas looking over the water. There is nothing to do here but walk the shore, take a boat and watch the morning mist drift across the lake. Yet after the crowds of Tōshō-gū below, that very lack of things to do is a relief.",
    facts: [
      "The lake surface lies about 1,269m above sea level.",
      "The shoreline is about 25km around and the deepest point about 163m.",
      "The lake formed when lava from Mount Nantai blocked the river.",
      "Kegon Falls is the lake's outlet.",
    ],
    travelTips: [
      "The bus from Nikkō station to the Chūzenji Onsen stop takes about 50 minutes, and the lake is 5 minutes' walk away.",
      "It is much colder up here than in Nikkō town; bring a jacket even in summer.",
      "Sightseeing boats stop for winter; check the schedule if you want a cruise.",
    ],
    bestTime: "June–August and October",
    visitDuration: "2 hours",
    ticket: "",
    openingHours: "All day",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  tochigi: {
    summary: "Home of Nikkō: the gilded Tokugawa mausoleum, waterfalls and a mountain lake two hours by train from Tokyo.",
    story:
      "Most people come to Tochigi for Nikkō, and with reason: one valley holds Japan's most lavish mausoleum shrine, the red Shinkyō bridge and stone paths between centuries-old cedars. Over the Iroha pass is another world — the Lake Chūzenji plateau, Kegon Falls and the Senjōgahara marshland. In the south, Utsunomiya calls itself the gyoza capital, and the plains grow strawberries for the whole country. Autumn is the most beautiful season and also the busiest.",
    bestTime: "May–June and October–November",
    specialties: ["Nikkō yuba (tofu skin)", "Utsunomiya gyoza", "Tochiotome strawberries"],
  },
};
