import type { DestinationTranslation, ProvinceTranslation } from "@/lib/types";

export const destinations: Record<string, DestinationTranslation> = {
  "kusatsu-onsen": {
    name: "Kusatsu Onsen",
    summary: "A mountain hot spring town built around the Yubatake, a steaming 'hot water field' in the middle of the square.",
    story:
      "In most onsen towns the hot water hides inside the bathhouses. In Kusatsu it runs through the street: the Yubatake is a long run of wooden channels where scalding, sulphur-heavy spring water flows to cool before being piped to the inns, a thick yellow-green mineral crust coating the bottom. The water is so hot that people in old Kusatsu invented yumomi — stirring it with long wooden paddles while singing, to cool it without adding cold water. Today you can watch it at the Netsunoyu hall beside the Yubatake, and there are sessions where visitors try a paddle themselves. At night the Yubatake is lit up and people wander through the steam in yukata. I'd stay the night, because Kusatsu is at its best after the day-trip buses have left.",
    facts: [
      "The Yubatake is the main hot spring source in the town centre, its water running through wooden channels to cool.",
      "Kusatsu's spring water is strongly acidic with a distinct smell of sulphur.",
      "Yumomi is the method of cooling the hot water by stirring it with wooden paddles, without adding cold water.",
      "The Netsunoyu hall beside the Yubatake stages yumomi and dance performances every day.",
    ],
    travelTips: [
      "From Tokyo take the JR train to Naganohara-Kusatsuguchi then a bus of about 25 minutes, or a direct bus from Shinjuku.",
      "Yumomi tickets are sold only at the counter from 30 minutes before each show; no reservations.",
      "The water is very acidic: take off silver jewellery before bathing and rinse with plain water afterwards.",
    ],
    bestTime: "October–March",
    visitDuration: "Half a day",
    ticket: "Walking around the Yubatake is free; the yumomi show at Netsunoyu is 700 JPY (elementary 350 JPY)",
    openingHours: "The Yubatake is open all day and lit at night; Netsunoyu stages yumomi at 10:00, 10:30, 11:00, 15:30, 16:00 and 16:30",
  },
  "tomioka-silk-mill": {
    name: "Tomioka Silk Mill",
    summary: "A French-style silk reeling mill the Meiji government built in 1872 to pull Japan into the industrial age.",
    story:
      "In 1872 the Meiji government needed something to sell to the world, and that something was raw silk. It hired the French engineer Paul Brunat, imported reeling machines from France and built in Tomioka a red-brick mill with a timber frame — bricks fired by Japanese tile makers, laid in the French manner. Young women from all over the country were recruited to learn machine reeling and take the technique back home. The mill ran continuously until 1987, so the cocoon warehouses over a hundred metres long, the reeling hall with its old machines and Brunat's residence survive almost intact. Going with a guide shows you details that are easy to miss on your own.",
    facts: [
      "The mill opened in 1872, built by the Meiji government.",
      "French engineer Paul Brunat was invited to design and run it.",
      "The mill operated until 1987.",
      "Tomioka Silk Mill and related sites were inscribed as a UNESCO World Heritage Site in 2014.",
    ],
    travelTips: [
      "From Takasaki station take the Jōshin line to Jōshū-Tomioka, then walk about 15 minutes.",
      "Guided tours cost 200 JPY per person (junior high and under 100 JPY); ask for times at the ticket desk.",
      "Enter before 16:30; the mill is closed 29–31 December.",
    ],
    bestTime: "Year-round",
    visitDuration: "1.5 hours",
    ticket: "1,000 JPY (high school and university 250 JPY; elementary and junior high 150 JPY)",
    openingHours: "09:00–17:00 (last entry 16:30); closed 29–31 December",
  },
};

export const provinces: Record<string, ProvinceTranslation> = {
  gunma: {
    summary: "A mountain prefecture north of Tokyo, home of Kusatsu's hot springs and the silk industry that took Japan into the industrial age.",
    story:
      "Gunma is a prefecture of mountains and hot water. Kusatsu, Ikaho, Minakami — onsen names every Tokyoite knows are all here, two or three hours from the capital. In the 19th century the southern plains raised silkworms for the whole country, and Tomioka Silk Mill is where Japan learned Western-style industry. In winter snow covers the northern ski areas and dry winds sweep down from the mountains onto the plain. The food leans on flour: udon, and yaki-manjū buns grilled with sweet miso glaze.",
    bestTime: "October–March",
    specialties: ["Mizusawa udon", "Grilled yaki-manjū buns", "Gunma konnyaku"],
  },
};
