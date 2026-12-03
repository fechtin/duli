import type { DishTranslation } from "@/lib/types";

export const dishes: Record<string, DishTranslation> = {
  "jp-yudofu": {
    name: "Yudofu (simmered tofu)",
    summary: "Silken tofu warmed in a kombu broth and lifted out to dip in soy sauce — Kyoto's winter temple dish.",
    story:
      "Kyoto has soft groundwater and a long tradition of temple vegetarian cooking, so its tofu is smooth and sweet. Yudofu barely has a recipe: a clay pot of cold water lined with a sheet of kombu, tofu slipped in, heated until it just starts to tremble, then lifted out and dipped in seasoned soy sauce with spring onion and ginger. Around Nanzen-ji, yudofu restaurants have been open since the Edo period and still serve it in tatami rooms looking onto a garden. Eat it slowly and hot, on a bitter December day, to get the point of it.",
    ingredients: ["Silken tofu", "Kombu", "Soy sauce", "Spring onion", "Ginger"],
    flavor: "Clean, soft, sweet soybean",
    bestTime: "Winter",
  },
  "jp-yatsuhashi": {
    name: "Yatsuhashi",
    summary: "Kyoto's cinnamon-scented rice-flour sweet — baked crisp in the curve of a koto, or soft and folded around red bean paste.",
    story:
      "Yatsuhashi comes in two forms. The baked kind is a rice-flour, sugar and cinnamon biscuit curved like the body of a koto, crunchy as a cracker; the name is said to come from the Edo-period koto master Yatsuhashi Kengyō. The unbaked kind, nama yatsuhashi, is a thin sheet of steamed rice dough folded into a triangle around sweet red bean paste, now also in matcha, black sesame and seasonal fruit flavours. It is Kyoto's most common gift to take home, stacked high along the slopes up to Kiyomizu-dera and inside Kyoto Station.",
    ingredients: ["Rice flour", "Sugar", "Cinnamon", "Red bean paste"],
    flavor: "Lightly sweet, cinnamon",
    bestTime: "Year-round",
  },
  "jp-takoyaki": {
    name: "Takoyaki",
    summary: "Octopus-filled batter balls cooked in a cast-iron mould and topped with sauce, mayonnaise and bonito flakes — Osaka's snack.",
    story:
      "A shop in Osaka is said to have cooked the first takoyaki in the 1930s, and the city has claimed the dish ever since. A thin, stock-based batter is poured into an iron plate of round hollows, a piece of octopus drops into each, and the cook turns them non-stop with a pick until they are evenly round, set outside and still almost liquid inside. On go brown sauce, mayonnaise, aonori seaweed and bonito flakes that writhe in the heat. Take the first bite carefully — the inside is hotter than you think.",
    ingredients: ["Stock-based batter", "Octopus", "Pickled red ginger", "Takoyaki sauce", "Bonito flakes"],
    flavor: "Sweet-savoury, rich, molten inside",
    bestTime: "Afternoon to evening",
  },
  "jp-okonomiyaki": {
    name: "Okonomiyaki (Osaka style)",
    summary: "A cabbage-filled batter pancake cooked on an iron griddle with whatever you like in it — exactly what the name says.",
    story:
      "\"Okonomi\" means as you like it: in Osaka, batter, egg, shredded cabbage and your choice of pork belly, squid or prawns are mixed together in a bowl, then poured into a thick round on a hot griddle. Many places let you cook it yourself at the table, with staff stopping by only to help with the flip. The finished pancake is brushed with thick brown sauce and mayonnaise, scattered with aonori and bonito flakes, and cut with a small spatula rather than chopsticks. Add a beer and you have an Osaka dinner.",
    ingredients: ["Flour", "Cabbage", "Egg", "Pork belly", "Okonomiyaki sauce"],
    flavor: "Sweet-savoury, rich, griddle-smoky",
    bestTime: "Evening",
  },
  "jp-kushikatsu": {
    name: "Kushikatsu",
    summary: "Breaded, deep-fried skewers of meat, vegetables and seafood dipped in a shared sauce tin — the drinking food of Shinsekai.",
    story:
      "Kushikatsu belongs to Shinsekai, the working-class quarter beneath Tsūtenkaku tower: skewers of beef, onion, prawn, lotus root or quail egg are coated in batter and breadcrumbs and dropped into hot oil. On the table sits a shared tin of sweet-savoury sauce, and everyone knows the rule — dip once only, never after you have bitten. Want more sauce? Scoop it up with the raw cabbage leaves that usually come free. Kushikatsu and draught beer is how Osaka closes out the working day.",
    ingredients: ["Beef", "Vegetables", "Prawns", "Breadcrumbs", "Dipping sauce"],
    flavor: "Crisp, rich, sweet-savoury",
    bestTime: "Evening",
  },
  "jp-kakinoha-zushi": {
    name: "Kakinoha-zushi (persimmon-leaf sushi)",
    summary: "Pressed rice topped with salted mackerel or salmon and wrapped in a persimmon leaf — a speciality of Nara's mountains.",
    story:
      "Landlocked Nara got its salted mackerel from the Kumano coast, carried over the mountains into Yoshino. It was sliced thin, laid on vinegared rice, wrapped in persimmon leaves and pressed overnight in a wooden box; the leaf keeps the fish from spoiling and leaves a faint fragrance. Peel the leaf off before eating — it isn't eaten. Boxes of kakinoha-zushi are now sold at Nara's main stations and around Yoshinoyama, the handiest gift or train lunch there is.",
    ingredients: ["Vinegared rice", "Salted mackerel", "Salmon", "Persimmon leaf"],
    flavor: "Gently sour, salty fish, leafy aroma",
    bestTime: "Lunch",
  },
  "jp-kobe-beef": {
    name: "Kobe Beef",
    summary: "Heavily marbled beef from Tajima cattle raised in Hyōgo, usually seared on an iron griddle in front of you.",
    story:
      "Not every cow in Kobe is Kobe beef: only Tajima cattle born and raised in Hyōgo Prefecture, and only meat that clears the association's marbling grade, may carry the name. Every animal has an individual ID number, and certified restaurants often display the certificate at the counter. The most common way to eat it is teppanyaki: the chef sears a thick cut on the griddle, cuts it into small cubes and serves it with salt or a little mustard. It is so rich that a few pieces are enough — ordering the small portion is the smart move.",
    ingredients: ["Tajima beef", "Salt", "Fried garlic", "Grilled vegetables"],
    flavor: "Rich, melt-in-the-mouth",
    bestTime: "Dinner",
  },
  "jp-akashiyaki": {
    name: "Akashiyaki",
    summary: "Soft, eggy octopus dumplings dipped in warm dashi — Akashi's \"elder brother\" of takoyaki.",
    story:
      "Akashi is known for the octopus caught in the Akashi Strait, and locals simply call this dish \"tamagoyaki\" — egg cakes. The batter is mostly egg, so the dumplings are yellow and fluffy like a savoury custard, with none of takoyaki's crust. They come on a tilted wooden board with a bowl of warm dashi; you dip each one in the broth before eating it. Many people regard it as the forerunner of Osaka's takoyaki.",
    ingredients: ["Egg", "Flour", "Akashi octopus", "Dashi broth"],
    flavor: "Soft, eggy, sweet broth",
    bestTime: "Lunch",
  },
  "jp-matsuba-crab": {
    name: "Matsuba Crab (snow crab)",
    summary: "Male snow crab landed at the San'in ports, each tagged with its port — the winter feast of Tottori and northern Hyōgo.",
    story:
      "Matsuba-gani is the name for male snow crab caught off the San'in coast and landed at ports such as Sakaiminato (Tottori) and Kasumi (Hyōgo). Each crab wears a tag on its leg naming the port, so buyers know where it came from. The season opens in early November and runs to March; at hot-spring towns like Kinosaki, a winter dinner is a full crab course: boiled, charcoal-grilled, raw with soy sauce, and a crab hot pot finished with rice porridge. The smaller females, full of roe, are sold under a different name and cost far less.",
    ingredients: ["Male snow crab", "Kombu broth", "Ponzu", "Rice for porridge"],
    flavor: "Sweet meat, clean sea flavour",
    bestTime: "November–March",
  },
  "jp-matsusaka-beef": {
    name: "Matsusaka Beef",
    summary: "Beef from Japanese Black heifers raised around Matsusaka (Mie), with fat that melts — best eaten as sukiyaki.",
    story:
      "Matsusaka beef comes only from Japanese Black heifers that have never calved, fattened for a long time in the area around Matsusaka city in Mie Prefecture. Its fat melts at a low temperature, so the local favourite is sukiyaki: thin slices seared quickly with sugar and soy sauce in an iron pan, then dipped in beaten raw egg. Matsusaka lies on the road to Ise Grand Shrine, and plenty of pilgrims stop for a beef meal on the way.",
    ingredients: ["Matsusaka beef", "Soy sauce", "Sugar", "Raw egg", "Japanese leek"],
    flavor: "Sweet fat, melt-in-the-mouth",
    bestTime: "Dinner",
  },
  "jp-kishu-umeboshi": {
    name: "Kishu Umeboshi (pickled ume)",
    summary: "Wakayama's salted, sun-dried ume plums — sour and salty enough to make you wince, eaten with plain rice.",
    story:
      "Wakayama, once called Kishū, grows more ume than any other prefecture, mostly around Minabe and Tanabe, where the ume-growing system is recognised by the FAO as agricultural heritage. Nankō plums picked in June are salted in tubs for about a month, then dried on bamboo trays in the summer sun. The traditional kind is sharply salty and sour; newer versions steeped in honey or red shiso are milder. One umeboshi in the middle of a bowl of white rice, or tucked inside an onigiri, is the most familiar way to eat it.",
    ingredients: ["Nankō ume", "Salt", "Red shiso leaves", "Honey (sweet type)"],
    flavor: "Sharply sour and salty, fragrant finish",
    bestTime: "Year-round",
  },
  "jp-hiroshima-okonomiyaki": {
    name: "Hiroshima-style Okonomiyaki",
    summary: "Built in layers — thin crêpe, a mound of cabbage, pork, fried noodles, egg — rather than mixed together as in Osaka.",
    story:
      "In Hiroshima, okonomiyaki is built in layers on the griddle: a crêpe-thin batter, a mountain of shredded cabbage and bean sprouts, pork belly, then the whole stack is flipped onto a bed of fried soba or udon noodles and finished with a fried egg underneath. The cabbage steams inside until it turns sweet. It gets a coat of thick okonomiyaki sauce and is eaten straight off the griddle with a small spatula. The Okonomi-mura building near Hondōri has floor after floor of okonomiyaki counters, each with its own style.",
    ingredients: ["Thin batter crêpe", "Cabbage", "Fried soba noodles", "Pork belly", "Egg"],
    flavor: "Sweet cabbage, sweet-savoury sauce",
    bestTime: "Lunch",
  },
  "jp-hiroshima-oysters": {
    name: "Hiroshima Grilled Oysters",
    summary: "Oysters farmed on rafts in Hiroshima Bay, grilled in the shell at the stalls along Miyajima's main street.",
    story:
      "Hiroshima Bay is calm and rich in plankton, and the prefecture farms more than half of Japan's oysters on lines of bamboo rafts floating in the bay. Winter is when they are plumpest. On Miyajima's shopping street, oysters are grilled whole over charcoal and eaten the moment they open, with a dash of soy sauce or lemon. There are also breaded kaki-furai, oyster rice (kaki-meshi) and dote-nabe, a hot pot with miso smeared around the rim.",
    ingredients: ["Hiroshima Bay oysters", "Soy sauce", "Lemon", "Miso (for hot pot)"],
    flavor: "Sweet of the sea, rich, charcoal-smoky",
    bestTime: "November–February",
  },
  "jp-fugu": {
    name: "Shimonoseki Fugu (pufferfish)",
    summary: "Tiger pufferfish prepared by licensed chefs, sliced paper-thin into a chrysanthemum or cooked as a hot pot — Shimonoseki's winter dish.",
    story:
      "Pufferfish carries toxin in its liver and ovaries, so in Japan only chefs holding a prefectural licence may prepare it, and serving the liver is prohibited. Shimonoseki is the town most closely tied to fugu: locals call it \"fuku\", a homophone of good fortune, and at the market prices are agreed by finger signals hidden inside a cloth bag. The flesh is sliced so thin you can see the plate's pattern through it, arranged like a chrysanthemum and dipped in ponzu with spring onion; the rest goes into a tecchiri hot pot, finished with rice porridge in the broth. Hire-zake — a grilled fin steeped in hot sake — is the drink that goes with it.",
    ingredients: ["Tiger pufferfish", "Ponzu", "Spring onion", "Grated daikon with chilli", "Vegetables and tofu (for hot pot)"],
    flavor: "Clean, gently chewy, sweet finish",
    bestTime: "November–February",
  },
  "jp-izumo-soba": {
    name: "Izumo Soba",
    summary: "Dark buckwheat noodles milled with the husk, served in three stacked round lacquer dishes.",
    story:
      "Izumo soba is counted with wanko soba (Iwate) and Togakushi soba (Nagano) as one of Japan's three famous sobas. The buckwheat is milled with its husk, so the noodles are dark and smell strongly of grain. The signature style is warigo: cold noodles divided into three stacked round lacquer dishes, the dipping sauce poured straight over the top tier, and whatever is left tipped into the next one down. In cold weather, order kamaage soba — noodles lifted straight from the pot with their thick cooking water.",
    ingredients: ["Whole-husk buckwheat flour", "Tsuyu dipping sauce", "Spring onion", "Grated daikon", "Nori"],
    flavor: "Nutty, deep, slightly sweet sauce",
    bestTime: "Lunch",
  },
  "jp-sanuki-udon": {
    name: "Sanuki Udon",
    summary: "Kagawa's firm, springy udon, usually eaten at self-service shops that open early in the morning.",
    story:
      "Kagawa — once called Sanuki — calls itself the \"udon prefecture\", and udon shops are easier to find here than coffee shops. The noodles are just flour, salt and water, kneaded hard until they have the firm springiness the Japanese call \"koshi\". At self-service shops you order a size, warm the noodles yourself, ladle over a dried-sardine broth and help yourself to tempura from the trays; kamatama is simply hot noodles tossed with raw egg and soy sauce. Many shops open early and close when the noodles run out.",
    ingredients: ["Udon noodles", "Dried-sardine broth", "Spring onion", "Tempura", "Raw egg"],
    flavor: "Chewy, clean, gently sweet broth",
    bestTime: "Breakfast",
  },
  "jp-katsuo-tataki": {
    name: "Straw-seared Katsuo Tataki",
    summary: "Skipjack tuna loin seared over a roaring straw fire, charred outside and raw within, sliced thick and eaten with salt.",
    story:
      "In Kōchi the straw fire is the main ingredient: a loin of katsuo on iron skewers is held over burning straw that flares a metre high for a few dozen seconds, just long enough to char and smoke the outside while the centre stays red. It is sliced thick and eaten Kōchi style with salt and sliced garlic, or dressed with ponzu, onion and ginger. At Hirome Market some stalls sear it in front of you. The fish has two best seasons: the lighter first catch of spring and the fattier returning fish of autumn.",
    ingredients: ["Skipjack tuna (katsuo)", "Straw", "Salt", "Garlic", "Ponzu"],
    flavor: "Straw-smoky, sweet fish, bold",
    bestTime: "April–May and September–October",
  },
  "jp-taimeshi": {
    name: "Taimeshi (sea bream rice)",
    summary: "Ehime's sea bream rice comes two ways: raw slices in egg and soy over rice, or a whole fish cooked in the pot with the rice.",
    story:
      "Ehime farms more red sea bream than any other prefecture, and its taimeshi comes in two completely different versions. Uwajima style, from the south: slices of raw sea bream soaked in soy sauce mixed with raw egg and sesame, all poured over a bowl of hot rice — a dish fishermen are said to have eaten on their boats. Matsuyama and Hōjō style: a whole, lightly grilled sea bream laid on rice in a clay pot and cooked together so the rice takes on its flavour, then flaked and mixed in. When ordering in Ehime, ask which kind they make.",
    ingredients: ["Red sea bream", "Rice", "Soy sauce", "Raw egg", "Sesame"],
    flavor: "Sweet fish, clean, soy-savoury",
    bestTime: "Lunch",
  },
  "jp-hakata-ramen": {
    name: "Hakata Ramen (tonkotsu)",
    summary: "Milky pork-bone broth and very thin straight noodles — choose how firm you want them and order a refill when they run out.",
    story:
      "Hakata broth is pork bones boiled hard for hours until it turns milky-white and full of aroma. The thin straight noodles cook in seconds, so you choose the firmness — from soft to \"barikata\" (very firm) — and when the noodles are gone you call for \"kaedama\", a fresh portion dropped into the remaining soup. On the table are pickled red ginger, spicy pickled mustard greens and toasted sesame to add yourself. Eating at a ramen counter, or at the yatai stalls along the river in Nakasu at night, is Fukuoka at its most typical.",
    ingredients: ["Pork bones", "Thin noodles", "Chashu pork", "Pickled red ginger", "Spicy pickled mustard greens"],
    flavor: "Rich pork bone, lightly salty",
    bestTime: "Late night",
  },
  "jp-motsunabe": {
    name: "Motsunabe (offal hot pot)",
    summary: "Beef offal hot pot with cabbage, garlic chives and sliced garlic in a soy or miso broth, finished with champon noodles.",
    story:
      "Motsunabe spread through post-war Fukuoka, when beef offal was the cheap meat anyone could afford. Cleaned beef small intestine goes into the pot with a heap of cabbage and garlic chives, topped with sliced garlic and chilli, and a soy or miso broth is poured over. Once the cabbage wilts and the fat from the offal melts into the soup, the pot turns sweet and rich. At the end, champon noodles go into what is left — many people say that is the best part.",
    ingredients: ["Beef offal", "Cabbage", "Garlic chives", "Garlic", "Champon noodles"],
    flavor: "Sweet, rich, garlicky",
    bestTime: "Winter",
  },
  "jp-mentaiko": {
    name: "Karashi Mentaiko (spicy pollock roe)",
    summary: "Pollock roe sacs cured in a chilli marinade and eaten on plain rice — Fukuoka's number-one gift to take home.",
    story:
      "Mentaiko traces back to Korea's chilli-cured roe, myeongnan-jeot; the founder of the Fukuya company grew up in Busan, came back to Hakata after the war and reworked it for Japanese tastes, then let other makers copy the method rather than keep it to himself. Whole pollock roe sacs are cured in a chilli and sake marinade and eaten raw in slices on white rice, stuffed into rice balls or tossed with butter through pasta. Hakata has dozens of mentaiko shops, each with its own level of heat.",
    ingredients: ["Pollock roe", "Chilli", "Sake", "Salt"],
    flavor: "Salty, spicy, rich",
    bestTime: "Year-round",
  },
  "jp-nagasaki-champon": {
    name: "Nagasaki Champon",
    summary: "Thick noodles cooked right in a chicken-and-pork-bone broth, piled with stir-fried seafood, pork and vegetables.",
    story:
      "Champon was born in Nagasaki at the end of the Meiji era: Chen Pingshun, a Fujian-born restaurant owner at Shikairō, created a cheap, filling bowl of noodles for poor Chinese students. Pork, squid, prawns, fish cake, cabbage and bean sprouts are stir-fried over high heat, chicken and pork-bone broth is poured in, and the thick noodles are cooked in the same pot so they soak up the soup. The bowl comes full to the brim, the broth cloudy and sweet with vegetables. Shikairō is still open near Glover Garden.",
    ingredients: ["Thick champon noodles", "Pork", "Squid and prawns", "Cabbage", "Bone broth"],
    flavor: "Sweet vegetables, mildly rich, deep broth",
    bestTime: "Lunch",
  },
  "jp-castella": {
    name: "Castella (Nagasaki sponge cake)",
    summary: "An eggy, honeyed sponge cake brought by the Portuguese, with crunchy sugar crystals at the base.",
    story:
      "Castella reached Nagasaki with Portuguese trading ships in the 16th century; the name is thought to come from \"pão de Castela\", bread from Castile. Over the centuries Nagasaki's bakers made it moister and richer than the original, with more egg, sugar and starch syrup. It is baked in large square wooden frames and cut into long bars, glossy brown on top, with a layer of crunchy zarame sugar crystals at the bottom. Unsweetened green tea balances it best.",
    ingredients: ["Egg", "Sugar", "Flour", "Starch syrup", "Zarame sugar crystals"],
    flavor: "Sweet, moist, eggy",
    bestTime: "Year-round",
  },
  "jp-basashi": {
    name: "Basashi (horse meat sashimi)",
    summary: "Thinly sliced raw horse meat dipped in sweet soy sauce with ginger and garlic — a familiar dish in Kumamoto.",
    story:
      "Kumamoto produces more horse meat for food than anywhere else in Japan, and basashi is on the menu at almost every izakaya there. The meat is sliced thin and served chilled by cut: lean red meat, marbled meat, and the white fat from under the mane, called tategami. It is dipped in sweet Kyushu soy sauce with fresh ginger, grated garlic and spring onion. Horse meat for eating raw in Japan has its own hygiene standards; if you're new to it, a small plate of the lean cut is a good start.",
    ingredients: ["Horse meat", "Sweet soy sauce", "Ginger", "Garlic", "Spring onion"],
    flavor: "Sweet meat, cool, tender",
    bestTime: "Dinner",
  },
  "jp-toriten": {
    name: "Toriten (chicken tempura)",
    summary: "Chicken marinated in garlic and soy, fried in a light tempura batter and dipped in ponzu with mustard.",
    story:
      "Toriten is Ōita's chicken tempura, so common in Ōita city and Beppu that it turns up in bento boxes and school lunches. Thigh or breast is marinated in garlic, ginger and soy sauce, dipped in thin tempura batter and fried, so the coating is lighter and softer than karaage. Locals dip it in ponzu or vinegared soy sauce with a little yellow mustard. After a hot-spring soak in Beppu, a plate of toriten with rice makes an easy dinner.",
    ingredients: ["Chicken", "Tempura batter", "Garlic", "Soy sauce", "Yellow mustard"],
    flavor: "Lightly crisp, savoury, gently tangy",
    bestTime: "Dinner",
  },
  "jp-chicken-nanban": {
    name: "Chicken Nanban",
    summary: "Egg-battered fried chicken dipped in sweet vinegar and topped with tartar sauce — Miyazaki's set-meal favourite.",
    story:
      "Chicken nanban was born in Nobeoka, Miyazaki Prefecture, as a staff meal in the kitchen of a Western-style restaurant. The chicken is floured, dipped in egg, fried golden and plunged straight into sweet vinegar, \"nanban-zu\", so the coating soaks up the sweet-sour flavour while staying tender. A restaurant in Miyazaki city later added an egg tartar sauce on top, and that version spread across the country. It comes with white rice and shredded cabbage.",
    ingredients: ["Chicken", "Egg", "Nanban sweet vinegar", "Tartar sauce", "Cabbage"],
    flavor: "Sweet-sour, creamy, crisp yet tender",
    bestTime: "Lunch",
  },
  "jp-kurobuta": {
    name: "Kagoshima Kurobuta (black pork)",
    summary: "Black Berkshire pork raised in Kagoshima and finished on sweet potato, usually eaten as tonkatsu or shabu-shabu.",
    story:
      "Kagoshima kurobuta are Berkshire pigs, black-haired and slower-growing than ordinary breeds; in their last months before market they are fed sweet potato, the crop Kagoshima grows more of than anywhere else in Japan. The meat is fine-grained, the fat white, sweet and never cloying. The two classic ways to eat it are thick-cut tonkatsu and shabu-shabu, swished briefly through a pot of broth. Tenmonkan, Kagoshima's central district, has plenty of black-pork restaurants.",
    ingredients: ["Black pork", "Breadcrumbs", "Cabbage", "Tonkatsu sauce"],
    flavor: "Sweet meat, clean fat",
    bestTime: "Dinner",
  },
  "jp-shirokuma": {
    name: "Shirokuma (Kagoshima shaved ice)",
    summary: "A mound of shaved ice with condensed milk, fruit and beans arranged into a polar bear's face — Kagoshima's way to beat the heat.",
    story:
      "Shirokuma means \"polar bear\": seen from above, the shaved ice drizzled with condensed milk and dotted with fruit for eyes and nose looks like a polar bear's face. The base is fine shaved ice soaked in sweet milk syrup, topped with peach, pineapple, mandarin, cherries, raisins and red beans. Mujaki in Tenmonkan is known as the original, and even its regular size is more than two people can finish. Cup versions are now sold in supermarkets all over Kyushu.",
    ingredients: ["Shaved ice", "Condensed milk", "Tinned fruit", "Red beans"],
    flavor: "Milky sweet, icy",
    bestTime: "Summer",
  },
  "jp-okinawa-soba": {
    name: "Okinawa Soba",
    summary: "Called soba but made from wheat: thick, flat noodles in a pork-and-bonito broth, topped with braised pork.",
    story:
      "Okinawa soba contains no buckwheat at all: the noodles are pure wheat flour, thick, slightly flat and chewy, closer to Chinese noodles than mainland soba. The broth is made from pork bones and bonito flakes, clear and light. On top go braised pork belly or tender stewed spare ribs (then it is called soki soba), fish cake and pickled red ginger. Every table has a bottle of koregusu — chillies steeped in awamori — for a few drops of heat and aroma.",
    ingredients: ["Wheat noodles", "Pork-bone and bonito broth", "Stewed spare ribs", "Fish cake", "Pickled red ginger"],
    flavor: "Light, sweet pork broth, gentle chilli heat",
    bestTime: "Lunch",
  },
  "jp-goya-champuru": {
    name: "Goya Champuru",
    summary: "Bitter melon stir-fried with island tofu, egg and pork — Okinawa's most familiar home dish.",
    story:
      "\"Champuru\" means mixed up in the Okinawan language, and that is exactly what this is: thinly sliced bitter melon stir-fried with firm, almost meaty shima-dofu island tofu, pork or luncheon meat, with beaten egg stirred through at the end. The egg and pork fat soften the goya's bitterness, and bonito flakes go on as it is served. It is everyday home cooking in Okinawa, best in summer when goya is plentiful.",
    ingredients: ["Goya bitter melon", "Shima-dofu island tofu", "Egg", "Pork", "Bonito flakes"],
    flavor: "Mildly bitter, salty and rich",
    bestTime: "Summer",
  },
};
