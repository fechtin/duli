import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "hirosaki-castle": {
    name: "Hirosaki Castle",
    summary: "A three-storey keep surviving from the Edo period in a park of about 2,600 cherry trees, now being hauled back onto its old stone base.",
    story:
      "Hirosaki's keep was built in 1810 and is one of the twelve Edo-period keeps still standing — small, but the real thing rather than a concrete rebuild. In 2015, to repair the bulging stone wall beneath it, the whole roughly 400-tonne tower was moved about 70 metres into the inner bailey. The move back began in July 2026, with sessions where townspeople pulled on the ropes themselves; because the foundations proved more damaged than expected, the city pushed the return to its original spot to March 2027. Around the keep is a broad park of moats, wooden gates and about 2,600 cherry trees. In late April the fallen petals cover the moat in a pink carpet that locals call the “flower raft”.",
    facts: [
      "The current keep was built in 1810 and is one of the 12 surviving Edo-period keeps.",
      "In 2015 the keep was moved about 70 metres so the stone wall below could be repaired.",
      "On the schedule the city published on 28 October 2026, the keep returns to its original position in March 2027 and is fixed onto the base around autumn 2027.",
      "The keep's interior has been closed since 24 November 2025, expected to stay closed until the end of fiscal 2032.",
      "Hirosaki Park has about 2,600 cherry trees; the blossom festival runs from late April to early May.",
    ],
    travelTips: [
      "Don't come to go inside the keep — it is closed for years — but seeing a castle “in transit” from outside is a rare sight.",
      "In blossom season the paid area stays open until 21:00: walk the moats as the lights come on and go in after the tour groups leave.",
      "From 24 November to 31 March the Honmaru area is free; wear non-slip shoes in the deep snow, and come in February for the snow lantern festival.",
    ],
    bestTime: "Late April–early May and November",
    visitDuration: "2 hours",
    ticket: "Park free; Honmaru/Kita-no-kuruwa area 320 JPY (children 100 JPY), combined ticket with Fujita Garden and the botanical garden 520 JPY; free 24 Nov–31 Mar",
    openingHours:
      "Park open all day; Honmaru area 09:00–17:00 (1 April–23 November, until 21:00 during the blossom festival); keep interior closed until about 2032",
  },
  "oirase-gorge": {
    name: "Oirase Gorge",
    summary: "The stream that flows out of Lake Towada, with a walking path of about 14 km past waterfalls, mossy rocks and beech forest.",
    story:
      "Oirase is the only stream that flows out of Lake Towada, running about 14 km from Nenokuchi down to Yakeyama. The path hugs the water the whole way and is mostly flat, so you can walk a stretch and then catch the bus that runs alongside on Route 102. There are more than a dozen waterfalls along the way; the most memorable is Choshi Otaki, which spans the main stream — legend says fish could not get past it, which is why Lake Towada once had no fish. The rocks along the banks are thick with moss, the water fast and clear, and in October the whole gorge turns red and gold. I like it best early on a summer morning, with mist still on the water and the coaches not yet arrived.",
    facts: [
      "The stream is about 14 km long, from Nenokuchi on Lake Towada to Yakeyama.",
      "Oirase is designated a Special Place of Scenic Beauty and a Natural Monument.",
      "Choshi Otaki is the only waterfall on Oirase's main stream.",
      "In 2026 Aomori Prefecture closed the gorge section of Route 102 to all traffic for the first time, on 13 September.",
    ],
    travelTips: [
      "Walk upstream, from Yakeyama or Ishigedo towards Nenokuchi, so the waterfalls are always in front of you.",
      "The roughly 9 km from Ishigedo to Choshi Otaki is the finest part; if you tire, flag down the JR bus at the stops along the road.",
      "In winter the path is under snow and buses are sparse; in January–February join an ice-waterfall tour rather than going alone.",
    ],
    bestTime: "June–July and mid-to-late October",
    visitDuration: "Half a day",
    ticket: "",
    openingHours: "Open all day",
  },
  "nebuta-museum-warasse": {
    name: "Nebuta Museum Wa Rasse",
    summary: "A museum beside Aomori station showing the giant nebuta lantern floats of the August festival, lit all year round.",
    story:
      "Aomori's Nebuta Festival lasts only from 2 to 7 August, but at Wa Rasse you can stand right beside floats several metres tall that paraded that very summer. Each one is a scene of warriors or myth built on a wire frame, covered in washi paper and painted, then lit from inside, so the dark hall glows. Up close you see the brushstrokes, the wax lines that keep the colours apart and where the sheets of paper overlap — things you cannot make out watching a parade from the kerb. The building is wrapped in red steel ribbons like a curtain and stands right next to JR Aomori station and the Bay Bridge. At show times there are drums and haneto dancing, and visitors get pulled in to shout “Rassera!” too.",
    facts: [
      "The Aomori Nebuta Festival is held every year from 2 to 7 August.",
      "The festival is an Important Intangible Folk Cultural Property of Japan.",
      "The name Wa Rasse comes from “Rassera”, the cry of the haneto dancers.",
      "The museum closes on 9–10 August to swap in the new year's floats.",
    ],
    travelTips: [
      "It is about a minute's walk from the east exit of JR Aomori station; come in the late afternoon and carry on to the Bay Bridge for the sunset.",
      "Check the day's drum and haneto show times at the ticket desk to time your visit.",
      "If you can't make the August festival, this is the closest you'll get to nebuta; festival-week rooms also have to be booked months ahead.",
    ],
    bestTime: "All year",
    visitDuration: "1 hour",
    ticket: "620 JPY (high school 460 JPY, elementary and junior high 260 JPY)",
    openingHours: "09:00–19:00 (May–August), 09:00–18:00 (September–April); last entry 30 minutes before closing; closed 9–10 August, 31 December and 1 January",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  aomori: {
    summary: "The northern tip of Honshu: an old castle among cherry trees, a mossy gorge and giant lantern floats in August.",
    story:
      "Aomori sits at the very top of Honshu, with the country's deepest winter snow and a short, blazing summer. In the west is Hirosaki, a city with an Edo-period wooden castle and apple orchards spread across the foot of Mount Iwaki. In the middle of the prefecture are Lake Towada and Oirase Gorge, where you can walk all morning beside running water and small waterfalls. Aomori city on the bay lives for Nebuta week in early August, when giant lantern floats parade through the streets. Eating here means fresh seafood at Furukawa market and ramen in a dried-sardine broth, with an apple whatever the season.",
    bestTime: "April–May, August and October",
    specialties: ["Pick-your-own seafood rice bowl (nokke-don)", "Dried-sardine (niboshi) ramen", "Scallops grilled with miso (kaiyaki miso)"],
  },
};
