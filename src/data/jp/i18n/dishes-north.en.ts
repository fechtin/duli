import type { DishTranslation } from "@/lib/types";

export const dishes: Record<string, DishTranslation> = {
  "jp-jingisukan": {
    name: "Jingisukan (Grilled Lamb)",
    summary: "Lamb grilled on a domed cast-iron pan, with vegetables around the rim catching the fat that runs down.",
    story:
      "Hokkaido started raising sheep in the early 20th century for wool, and the meat slowly became the whole island's barbecue. The pan rises in the middle: the lamb goes on top, bean sprouts, onion and pumpkin sit around the rim soaking up the fat. Lamb marinated in sauce beforehand is the Takikawa way; in Sapporo it is grilled plain and dipped afterwards. The dish is named after Genghis Khan, though nobody has ever shown the khan ate anything like it. Wear old clothes: the smoke stays with you.",
    ingredients: ["Lamb", "Bean sprouts", "Onion", "Pumpkin", "Soy dipping sauce"],
    flavor: "Smoky, rich, faintly gamy",
    bestTime: "Dinner",
  },
  "jp-sapporo-miso-ramen": {
    name: "Sapporo Miso Ramen",
    summary: "Ramen in a rich miso broth, topped with stir-fried sprouts, corn and a pat of butter — Sapporo's way through winter.",
    story:
      "Miso ramen became Sapporo's dish in the 1950s, when shops here began seasoning the broth with miso instead of soy sauce. Bean sprouts and minced pork are tossed over high heat in a wok before the broth goes in, so the bowl carries a smoky edge. The noodles are yellow, curly and springy to hold the soup; a thin layer of fat on top keeps the bowl hot even when it is below zero outside. Corn and butter are extras, and they suit the miso well. In Susukino, the Ganso Ramen Yokocho alley is nothing but small noodle shops.",
    ingredients: ["Curly noodles", "Miso broth", "Bean sprouts", "Minced pork", "Corn and butter"],
    flavor: "Rich, savoury, warming",
    bestTime: "Winter",
  },
  "jp-kaisen-don": {
    name: "Kaisendon (Seafood Rice Bowl)",
    summary: "A bowl of rice buried under raw northern seafood: sea urchin, salmon roe, crab, scallops.",
    story:
      "At Hakodate's morning market, Sapporo's Nijo Market or the shops near Otaru's harbour, kaisendon is breakfast rather than a treat. The rice is covered with what Hokkaido's seas give in plenty: sea urchin, salmon roe, crab meat, scallops, sweet shrimp. Many places let you pick each topping or build your own bowl. Sea urchin is best in summer, when Shakotan and Rishiri are in season. Go early: market stalls close when they sell out.",
    ingredients: ["Rice", "Sea urchin (uni)", "Salmon roe (ikura)", "Crab meat", "Scallops"],
    flavor: "Sweet of the sea, rich, fresh",
    bestTime: "Breakfast",
  },
  "jp-wanko-soba": {
    name: "Wanko Soba",
    summary: "Bite-sized portions of soba tossed into your bowl one after another until you put the lid on.",
    story:
      "Wanko soba comes from the hospitality of Hanamaki and Morioka: a host never lets a guest's bowl sit empty. Each serving is a single mouthful, and the server standing beside you calls out \"hai, jan-jan\" and drops in the next one the moment you swallow. To stop, you must close the lid before the next portion lands. Roughly 10–15 small bowls equal one ordinary bowl of soba, and many shops hand a certificate to anyone who reaches 100. Tuna sashimi, mushrooms and spring onion on the side let you change the taste halfway.",
    ingredients: ["Soba noodles", "Dashi broth", "Tuna sashimi", "Nameko mushrooms", "Spring onion"],
    flavor: "Clean and light",
    bestTime: "Lunch",
  },
  "jp-gyutan": {
    name: "Sendai Gyutan",
    summary: "Thick-cut beef tongue, salt-cured and grilled over charcoal, served with barley rice and oxtail soup.",
    story:
      "Sendai has grilled beef tongue since after the Second World War, when a local cook worked out what to do with a cut few people used. The tongue is sliced thick, scored, cured in salt to tenderise it and grilled over charcoal. The standard set comes with rice mixed with barley, a bowl of clear oxtail soup and a dish of spicy pickles. It is crisp outside and chewy-tender inside — nothing like the thin tongue slices at a yakiniku grill. Most of the tongue served in Sendai is now imported; the skill is still local.",
    ingredients: ["Beef tongue", "Salt", "Barley rice", "Oxtail soup", "Spicy pickles"],
    flavor: "Lightly salty, charcoal-scented, chewy and crisp",
    bestTime: "Lunch or dinner",
  },
  "jp-zunda-mochi": {
    name: "Zunda Mochi",
    summary: "Soft rice cakes coated in mashed young soybeans, the green of new leaves.",
    story:
      "Zunda is boiled edamame, peeled of its thin inner skin and mashed with sugar and a pinch of salt, leaving a few pieces of bean for bite. People in Sendai and across Tohoku spread it over soft mochi, a snack their grandparents already ate. It is gently sweet and tastes of fresh green beans, lighter than red-bean paste. At Sendai Station you will also find the zunda shake, a bean milkshake young people love. Late summer, when the new beans come in, gives the brightest green.",
    ingredients: ["Edamame", "Mochi", "Sugar", "Salt"],
    flavor: "Lightly sweet, nutty, fresh-bean aroma",
    bestTime: "Late summer",
  },
  "jp-kiritanpo": {
    name: "Kiritanpo Hot Pot",
    summary: "Freshly cooked rice pounded, shaped around a wooden stick and toasted, then simmered in chicken broth.",
    story:
      "In Akita they say kiritanpo began with hunters and woodcutters in the mountains: rice half-pounded so the grains still show, pressed around a cedar stick and toasted by the fire. Slide out the stick, cut it on the slant, and drop the pieces into a pot of Hinai-jidori chicken broth with burdock, maitake mushrooms, leeks and Japanese parsley. The rice soaks up the broth and still stays chewy. Late autumn, with the new rice, is when Akita households cook it most. For just a taste, many shops sell kiritanpo grilled with miso.",
    ingredients: ["Freshly pounded rice", "Hinai-jidori chicken", "Burdock", "Maitake mushrooms", "Japanese parsley (seri)"],
    flavor: "Sweet chicken broth, toasted rice",
    bestTime: "Autumn and winter",
  },
  "jp-imoni": {
    name: "Imoni (Taro Stew)",
    summary: "A pot of taro simmered with beef, cooked on the riverbanks of Yamagata as autumn arrives.",
    story:
      "Once the rice is in, people in Yamagata head to the riverbank to cook imoni — an outing called an imoni-kai, half picnic, half party. The Yamagata version simmers taro with thin-sliced beef, konnyaku and leeks in sweet soy broth; next door in Miyagi it is pork and miso, and each side teases the other about which is right. Every September, the Nippon-ichi Imonikai Festival on the Mamigasaki River cooks imoni in a pot more than 6 m across, stirred and ladled with an excavator. Come in September or October and you will find supermarkets lending out pots and selling firewood.",
    ingredients: ["Taro", "Beef", "Konnyaku", "Leeks", "Soy sauce"],
    flavor: "Sweet, savoury, floury",
    bestTime: "September–October",
  },
  "jp-kitakata-ramen": {
    name: "Kitakata Ramen",
    summary: "Flat, wavy noodles in a clear soy broth — in Kitakata people eat it for breakfast too.",
    story:
      "Kitakata is a small city in the Aizu region, known for its good groundwater, white-walled storehouses and a remarkable number of ramen shops for its size. The noodles are flat and wavy, made with plenty of water so they are soft yet springy; the broth is pork bone and dried sardines seasoned with soy, clear and light. Each bowl is topped with plenty of chashu, bamboo shoots and spring onion. The local quirk is asa-ra, \"morning ramen\": many shops open early for night-shift workers and townspeople. With Sapporo and Hakata, Kitakata is often named one of Japan's three great ramen towns.",
    ingredients: ["Flat wavy noodles", "Pork bone and dried sardine broth", "Soy sauce", "Chashu pork", "Bamboo shoots"],
    flavor: "Clean, lightly salty, springy noodles",
    bestTime: "Breakfast",
  },
  "jp-edomae-sushi": {
    name: "Edomae Sushi",
    summary: "Tokyo-style nigiri: the fish is cured, marinated or simmered before it meets the vinegared rice.",
    story:
      "\"Edomae\" means \"in front of Edo\" — the bay before the old city, where its fish came from. Nigiri was born here in the early 19th century as fast food sold from roadside stalls. Without refrigeration, cooks had to work the fish: gizzard shad (kohada) cured in salt and vinegar, tuna marinated in soy (zuke), conger eel (anago) simmered and brushed with sweet sauce. Those techniques are still how Tokyo sushi counters are judged. Sit at the counter, let the chef set the order (omakase), and eat each piece as soon as it is put down.",
    ingredients: ["Vinegared rice", "Gizzard shad (kohada)", "Tuna", "Conger eel (anago)", "Wasabi"],
    flavor: "Clean, lightly tart, deep fish flavour",
    bestTime: "Lunch or dinner",
  },
  "jp-monjayaki": {
    name: "Monjayaki",
    summary: "A runny batter poured onto the griddle with shredded cabbage, eaten gooey with a tiny spatula straight off the plate.",
    story:
      "Monjayaki belongs to Tsukishima, reclaimed land by the mouth of the Sumida River, where Monja Street lines up a few dozen shops. Cabbage, squid, mentaiko and cheese are chopped on the griddle and pushed into a ring like a dam, then the thin batter is poured into the middle to thicken. It never takes a shape: you press a little against the griddle with a small spatula (hagashi), wait for the underside to crisp, and eat it off the spatula. Older Tokyoites remember it as a childhood snack from the corner sweet shop. First time, ask the staff to make it for you.",
    ingredients: ["Thin flour batter", "Cabbage", "Squid", "Spicy cod roe (mentaiko)", "Cheese"],
    flavor: "Savoury-sweet, crispy edges, rich",
    bestTime: "Dinner",
  },
  "jp-shirasu-don": {
    name: "Shirasu-don",
    summary: "Rice heaped with baby sardines, raw or boiled — the dish of the Shonan fishing towns and Suruga Bay.",
    story:
      "Shirasu are translucent baby sardines and anchovies, caught close to shore in Sagami Bay and Suruga Bay. Boiled in salt water (kama-age) they keep, but raw shirasu spoil fast, so you only get them near the ports — Enoshima, Kamakura, Mochimune. A bowl of rice is covered with the fish, grated ginger, spring onion and a few drops of soy; many places offer half raw, half boiled. There is a fishing closure early in the year, when shops have only boiled or frozen fish. On rough days, when the boats stay in, the \"nama-shirasu\" sign outside comes down.",
    ingredients: ["Baby sardines (shirasu)", "White rice", "Grated ginger", "Spring onion", "Soy sauce"],
    flavor: "Lightly sweet, gently briny",
    bestTime: "March–December",
  },
  "jp-utsunomiya-gyoza": {
    name: "Utsunomiya Gyoza",
    summary: "Thin-skinned pan-fried dumplings packed with vegetables, from the city that calls itself Japan's gyoza capital.",
    story:
      "Gyoza reached Utsunomiya after the war with soldiers returning from Manchuria, where they had grown used to northern Chinese dumplings. The filling is mostly vegetables — cabbage, garlic chives, garlic — with minced pork, wrapped small, fried until the bottoms crisp and then steamed with a splash of water. Shops sell them by the plate, boiled and deep-fried too. Every year Utsunomiya and Hamamatsu fight for first place in the national survey of household spending on gyoza. Walk out of JR Utsunomiya Station and you will meet a statue of Venus wrapped in a gyoza skin.",
    ingredients: ["Wheat wrappers", "Minced pork", "Cabbage", "Garlic chives", "Garlic"],
    flavor: "Crisp bottoms, juicy filling",
    bestTime: "Lunch",
  },
  "jp-mito-natto": {
    name: "Mito Natto",
    summary: "Small fermented soybeans wrapped in rice straw — Mito's station-platform souvenir since the late 19th century.",
    story:
      "Legend says Minamoto no Yoshiie's troops left boiled beans in straw bags for their horses, found them stringy a few days later, and natto was born. The legend is hard to check; how Mito became natto's hometown is clearer: when the railway arrived in the late 19th century, straw-wrapped natto was sold on the platform as a gift. Ibaraki grows a small-bean variety that ferments quickly and eats soft. The everyday way: stir hard until it strings, add soy, mustard and spring onion, and spoon it over hot rice. The smell and the slime put many people off at first; plain white rice is the easiest way in.",
    ingredients: ["Small soybeans", "Rice straw", "Soy sauce", "Mustard", "Spring onion"],
    flavor: "Pungent, nutty, sticky",
    bestTime: "Breakfast",
  },
  "jp-hoto": {
    name: "Hoto Noodles",
    summary: "Thick, flat wheat noodles simmered with pumpkin and vegetables in miso, served in the iron pot.",
    story:
      "Kai, today's Yamanashi, is all mountains and little paddy, so people here ate wheat. Hoto are thick, flat wheat noodles, unsalted and not boiled beforehand: they go straight into the pot, and their starch thickens the miso broth. Pumpkin cooks down to a mash alongside taro, mushrooms and Chinese cabbage, sometimes with meat. Locals link the dish to the warlord Takeda Shingen, though that is a story rather than a record. There are plenty of hoto shops around Lake Kawaguchi — a good stop after watching Mt Fuji in a cold wind.",
    ingredients: ["Hoto noodles", "Pumpkin", "Miso", "Taro", "Chinese cabbage"],
    flavor: "Sweet pumpkin, deep miso, thick",
    bestTime: "Winter",
  },
  "jp-shinshu-soba": {
    name: "Shinshu Soba",
    summary: "Buckwheat noodles from Nagano, where cold highlands and thin soil suit buckwheat better than rice.",
    story:
      "Shinshu is the old name for Nagano. Cold plateaus, big swings between day and night, poor soil — rice struggles, but buckwheat grows fragrant. In Togakushi the noodles are laid out in small horseshoe-shaped bundles on a bamboo tray, called bocchi-mori. Eat them cold (zaru) to taste the buckwheat clearly, dipped in tsuyu with wasabi and spring onion; at the end the shop brings the noodle cooking water (soba-yu) to pour into your dipping cup and drink. From October, \"shin-soba\" (new soba) signs go up outside shops as the autumn harvest is milled.",
    ingredients: ["Buckwheat flour", "Tsuyu dipping sauce", "Wasabi", "Spring onion"],
    flavor: "Nutty, cool, clean",
    bestTime: "October–November",
  },
  "jp-oyaki": {
    name: "Oyaki",
    summary: "Wheat buns filled with pickled greens, aubergine or red beans, grilled or steamed — Nagano's farmhouse snack.",
    story:
      "In mountainous Nagano, where rice was once scarce, rounds of wheat and buckwheat dough were both meal and snack. The classic filling is pickled nozawana greens fried in oil; there is also aubergine with miso, pumpkin and red bean. Each area has its method: toasted on the hearth and finished in the ashes, pan-fried, or steamed. Ogawa village, west of Nagano city, still bakes them the old hearth way. They fit in one hand, and taste best hot while you wander around Zenko-ji.",
    ingredients: ["Wheat flour", "Pickled nozawana greens", "Aubergine", "Miso", "Red beans"],
    flavor: "Homely; savoury or sweet depending on the filling",
    bestTime: "Year-round",
  },
  "jp-hida-beef": {
    name: "Hida Beef",
    summary: "Black wagyu raised in Gifu, finely marbled, eaten in Takayama's old town as beef sushi.",
    story:
      "Hida beef is Kuroge Wagyu raised in Gifu for at least 14 months, and only meat that makes the higher quality grades may carry the name. The herd traces back to Yasufuku, a breeding bull brought from Hyogo in the early 1980s. In Takayama's old town, the cheapest taste is lightly seared beef sushi served on a rice cracker instead of a plate. The home-style dish is hoba-miso: beef grilled with miso on a dried magnolia leaf over a small burner. The fat melts at a low temperature, so a brief sear is enough.",
    ingredients: ["Hida beef", "Magnolia leaf (hoba)", "Miso", "Leeks"],
    flavor: "Rich, sweet, melting",
    bestTime: "Year-round",
  },
  "jp-hitsumabushi": {
    name: "Hitsumabushi",
    summary: "Grilled eel chopped over rice and eaten three ways: plain, with condiments, then with hot dashi.",
    story:
      "Hitsumabushi is how Nagoya eats eel. The eel is split along the belly and grilled straight over charcoal without steaming, so the skin crisps, then brushed with sweet sauce, chopped small and spread over rice in a wooden tub (ohitsu). Divide the rice into four: the first portion plain; the second with spring onion, wasabi and nori; the third under hot dashi like ochazuke; the last whichever way you liked best. Famous shops have long lines at weekend lunch, so arrive before opening. Eel keeps getting pricier as young fish grow scarce.",
    ingredients: ["Grilled eel", "Rice", "Tare sauce", "Spring onion and wasabi", "Dashi"],
    flavor: "Sweet-savoury, charcoal-scented",
    bestTime: "Lunch",
  },
  "jp-tebasaki": {
    name: "Nagoya Tebasaki",
    summary: "Unbattered fried chicken wings brushed with sweet soy, sesame and pepper — Nagoya's beer snack.",
    story:
      "Wings were once a cheap cut nobody wanted, until Nagoya's drinking places turned them into a snack of their own around the 1960s. They are fried crisp without batter, brushed with sweet soy sauce and finished with sesame and plenty of pepper. Two long-running chains, Furaibo and Sekai no Yamachan, each have their school: one leans sweet and saucy, the other peppery. To eat: split the joint, hold a piece in your teeth and pull out the bone. A mug of beer on the side is the proper way.",
    ingredients: ["Chicken wings", "Sweet soy sauce", "White sesame", "Pepper", "Salt"],
    flavor: "Sweet-salty, peppery, crisp skin",
    bestTime: "Evening",
  },
  "jp-masu-zushi": {
    name: "Masu-zushi (Trout Sushi)",
    summary: "Vinegared trout pressed onto rice in a round wooden box lined with bamboo leaves, cut like a cake.",
    story:
      "Masu-zushi comes from Toyama's Jinzu River, where cherry salmon (sakura masu) run upstream every spring. Bamboo leaves line a round wooden box, slices of salt- and vinegar-cured fish go in, then vinegared rice; the leaves are folded over and the whole thing is pressed tight. In the Edo period the Toyama domain presented it to the shogun. Today it is Toyama's best-known station bento, each box with a small plastic knife to cut it into wedges. It is best the day you buy it, while the fish is still pink and the rice soft.",
    ingredients: ["Masu trout", "Vinegared rice", "Bamboo leaves", "Salt", "Vinegar"],
    flavor: "Lightly tart, sweet-salty, leafy aroma",
    bestTime: "Year-round",
  },
  "jp-echizen-crab": {
    name: "Echizen Crab",
    summary: "Male snow crab landed by Fukui's boats, each wearing a yellow tag — the season opens on 6 November.",
    story:
      "Echizen-gani is male snow crab (zuwaigani) caught in the Sea of Japan by Fukui's fishing boats. Every crab landed gets a yellow tag naming its port, to set it apart from crab from elsewhere. The season for males opens on 6 November and runs to 20 March; the smaller females, seko-gani, may only be caught until the end of December and are prized for their roe and innards. Fukui people prefer them boiled in salt water right at the port and eaten as they are, letting the sweetness of the meat speak. Mikuni and Echizen ports have markets selling them ready-boiled, and many inns serve whole crab dinners.",
    ingredients: ["Male snow crab", "Salt water", "Sanbaizu vinegar"],
    flavor: "Sweet meat, sea-salty",
    bestTime: "November–March",
  },
  "jp-kanazawa-oden": {
    name: "Kanazawa Oden",
    summary: "Kanazawa's oden in clear dashi, eaten all year — and in winter, a crab shell stuffed with crab.",
    story:
      "Elsewhere oden is cold-weather food, but in Kanazawa shops serve it all year and locals treat it as an everyday drinking snack. The dashi is clear and pale so the ingredients speak for themselves. Besides the radish, eggs and fish cakes found everywhere, there are local items: kuruma-fu (wheel-shaped wheat gluten), bai-gai sea snails, and kani-men — a female crab's shell packed with its meat, roe and innards, available only in the female-crab season of November–December. Many old shops sit around Omicho Market and the Katamachi district. They are often tiny, a few seats around the pot; come early if you want kani-men.",
    ingredients: ["Daikon radish", "Wheel gluten (kuruma-fu)", "Bai-gai sea snails", "Stuffed crab shell (kani-men)", "Dashi"],
    flavor: "Clean, sweet dashi",
    bestTime: "Year-round",
  },
  "jp-shizuoka-oden": {
    name: "Shizuoka Oden",
    summary: "Dark-broth oden simmered with beef tendon, served on skewers and dusted with fish powder and seaweed.",
    story:
      "Shizuoka's oden broth is nearly black, cooked with beef tendon and dark soy and topped up with water and ingredients day after day. Everything is skewered, including kuro-hanpen — grey fish cakes of sardine and mackerel ground with the bones. Before eating, sprinkle on dashi-ko, a powder of dried fish and aonori seaweed, with a dab of mustard. Children once ate oden at sweet shops after school; today the Aoba Oden-gai alley in the city centre is where office workers linger in the evening. Many shops tally the bill by counting the empty skewers on your table.",
    ingredients: ["Beef tendon", "Kuro-hanpen fish cake", "Dark soy sauce", "Dashi-ko fish powder", "Aonori seaweed"],
    flavor: "Deep, sweet-salty, fishy aroma",
    bestTime: "Winter",
  },
};
