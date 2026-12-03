import type { LivingFestival } from "@/lib/living/livingAtlas";

// Japan's living layer: the seasonal calendar names REAL destination ids (the Korea model — see
// placeAtlas in src/lib/living/livingAtlas.ts). Vietnamese is the source; translations live in
// ./living-i18n.ts, keyed "<month>:<destinationId>" and by festival id.
//
// Sakura and maples move with latitude, so they are placed per destination, by the JMA normals
// (1991–2020): sakura kaika Naha (hikanzakura) ~16/1, Tokyo 24/3, Kyoto 26/3, Sapporo 1/5,
// Aomori/Hirosaki late April — https://www.data.jma.go.jp/sakura/data/sakura003_07.html ;
// maple colouring Sapporo late Oct, Sendai late Nov, Kyoto early Dec —
// https://www.data.jma.go.jp/sakura/data/phn_015.html . Windows, never precise dates.

/** Month ("1"–"12") → what is in season where. */
export const jpSeasonalCalendar: Record<string, { destinationId: string; state: string; icon: string }[]> = {
  "1": [
    { destinationId: "churaumi-aquarium", state: "Anh đào hikanzakura nở sớm nhất nước trên bán đảo Motobu", icon: "🌸" },
    { destinationId: "jigokudani-monkey-park", state: "Khỉ tuyết ngâm mình trong suối nóng", icon: "🐒" },
    { destinationId: "shirakawa-go", state: "Nhà mái tranh gasshō chìm trong tuyết", icon: "❄️" },
    { destinationId: "nara-park", state: "Đốt cỏ núi Wakakusa, tối thứ Bảy cuối tháng", icon: "🔥" },
  ],
  "2": [
    { destinationId: "sapporo-odori-park", state: "Lễ hội tuyết: tượng tuyết kín công viên", icon: "⛄" },
    { destinationId: "otaru-canal", state: "Nến trong đèn tuyết dọc bờ kênh", icon: "🕯️" },
    { destinationId: "dazaifu-tenmangu", state: "Hoa mơ nở quanh điện chính", icon: "🌼" },
    { destinationId: "kushiro-marsh", state: "Sếu đầu đỏ về bãi cho ăn trên tuyết", icon: "🕊️" },
  ],
  "3": [
    { destinationId: "todai-ji", state: "Lễ Omizutori: đuốc lửa trên hiên Nigatsu-dō", icon: "🔥" },
    { destinationId: "kumamoto-castle", state: "Anh đào quanh thành từ cuối tháng", icon: "🌸" },
    { destinationId: "shinjuku-gyoen", state: "Anh đào Tokyo nở từ cuối tháng", icon: "🌸" },
  ],
  "4": [
    { destinationId: "philosophers-path", state: "Anh đào rủ hai bờ kênh, đầu tháng", icon: "🌸" },
    { destinationId: "yoshinoyama", state: "Anh đào nở dần từ chân núi lên đỉnh", icon: "🌸" },
    { destinationId: "takayama-old-town", state: "Lễ hội Takayama mùa xuân (14–15/4)", icon: "🏮" },
    { destinationId: "hirosaki-castle", state: "Anh đào quanh hào thành, cuối tháng", icon: "🌸" },
  ],
  "5": [
    { destinationId: "goryokaku", state: "Anh đào muộn trên pháo đài hình sao, đầu tháng", icon: "🌸" },
    { destinationId: "hitachi-seaside-park", state: "Đồi nemophila xanh lam", icon: "💙" },
    { destinationId: "tateyama-kurobe-alpine-route", state: "Tường tuyết Yuki-no-Ōtani hai bên đường", icon: "❄️" },
    { destinationId: "sensoji", state: "Lễ hội Sanja, cuối tuần thứ ba của tháng", icon: "🏮" },
  ],
  "6": [
    { destinationId: "meiji-jingu", state: "Diên vĩ nở trong vườn Gyoen", icon: "💜" },
    { destinationId: "yamadera", state: "Lá non phủ xanh đường bậc đá lên chùa", icon: "🌿" },
    { destinationId: "kerama-islands", state: "Hết mùa mưa Okinawa, biển vào mùa", icon: "🏝️" },
  ],
  "7": [
    { destinationId: "farm-tomita", state: "Oải hương nở kín đồi", icon: "💜" },
    { destinationId: "gion", state: "Lễ hội Gion suốt tháng 7", icon: "🏮" },
    { destinationId: "kumano-nachi-taisha", state: "Lễ hội lửa Nachi (14/7)", icon: "🔥" },
    { destinationId: "yonaha-maehama-beach", state: "Cao điểm mùa tắm biển", icon: "🏖️" },
  ],
  "8": [
    { destinationId: "nebuta-museum-warasse", state: "Lễ hội Nebuta Aomori (2–7/8)", icon: "🏮" },
    { destinationId: "zuihoden", state: "Thất tịch Sendai treo giấy màu khắp phố", icon: "🎋" },
    { destinationId: "ginkaku-ji", state: "Chữ Đại thắp lửa trên núi sau chùa (16/8)", icon: "🔥" },
    { destinationId: "kamikochi", state: "Mùa leo núi cao, trời mát", icon: "🥾" },
  ],
  "9": [
    { destinationId: "tateyama-kurobe-alpine-route", state: "Lá đổi màu ở Murodō từ cuối tháng", icon: "🍁" },
    { destinationId: "shirakawa-go", state: "Lúa chín vàng quanh làng", icon: "🌾" },
    { destinationId: "sumiyoshi-taisha", state: "Đêm ngắm trăng Trung thu bên cầu cong", icon: "🌕" },
  ],
  "10": [
    { destinationId: "noboribetsu-jigokudani", state: "Lá đỏ quanh thung lũng địa ngục", icon: "🍁" },
    { destinationId: "oirase-gorge", state: "Lá đỏ dọc suối, giữa–cuối tháng", icon: "🍁" },
    { destinationId: "takayama-old-town", state: "Lễ hội Takayama mùa thu (9–10/10)", icon: "🏮" },
    { destinationId: "kamikochi", state: "Thông rụng lá vàng trước mùa đóng cửa", icon: "🍂" },
  ],
  "11": [
    { destinationId: "mount-takao", state: "Lá đỏ trên đường mòn, giữa–cuối tháng", icon: "🍁" },
    { destinationId: "kenroku-en", state: "Dựng dây yukitsuri che tuyết cho thông", icon: "🌲" },
    { destinationId: "kiyomizu-dera", state: "Lá đỏ và đèn chiếu đêm, cuối tháng", icon: "🍁" },
    { destinationId: "shuri-castle", state: "Lễ hội thành Shuri, đầu tháng", icon: "🏯" },
  ],
  "12": [
    { destinationId: "tenryu-ji", state: "Lá phong cuối mùa quanh hồ, đầu tháng", icon: "🍁" },
    { destinationId: "kasuga-taisha", state: "Lễ hội On-matsuri (15–18/12)", icon: "🎎" },
    { destinationId: "sapporo-odori-park", state: "Đèn trắng thắp sáng đến 25/12", icon: "✨" },
    { destinationId: "kinosaki-onsen", state: "Mùa cua tuyết, tắm suối nóng giữa trời lạnh", icon: "🦀" },
  ],
};

/** Festivals with dated occurrences — a date without a source is never written (check:content). */
export const jpFestivals: LivingFestival[] = [
  {
    id: "jp-shogatsu", name: "Tết dương lịch (Shōgatsu) và hatsumōde", months: [1], icon: "⛩️",
    destinationIds: ["meiji-jingu", "sensoji", "fushimi-inari"],
    description: "Ba ngày đầu năm cả nước đi lễ đền chùa lần đầu trong năm: rút quẻ, mua bùa mới, đốt bùa cũ. Đền lớn ở Tokyo và Kyoto xếp hàng từ nửa đêm 31/12.",
    occurrences: [{ start: "2027-01-01", end: "2027-01-03", fixedDate: true }],
  },
  {
    id: "jp-wakakusa-yamayaki", name: "Đốt cỏ núi Wakakusa (Nara)", months: [1], icon: "🔥",
    destinationIds: ["nara-park", "todai-ji"],
    description: "Tối 23/1/2027: pháo hoa từ 18:15, sau đó châm lửa đốt cả sườn cỏ núi Wakakusa, nhìn rõ từ công viên Nara.",
    occurrences: [{ start: "2027-01-23", end: "2027-01-23", sourceUrl: "https://yamayaki.pref.nara.lg.jp/" }],
  },
  {
    id: "jp-sapporo-snow", name: "Lễ hội tuyết Sapporo", months: [2], icon: "⛄",
    destinationIds: ["sapporo-odori-park"],
    description: "4–11/2/2027 ở ba điểm: công viên Ōdōri với tượng tuyết và băng lớn, Susukino với tượng băng, và Tsudome cho trẻ con trượt tuyết.",
    occurrences: [{ start: "2027-02-04", end: "2027-02-11", sourceUrl: "https://www.snowfes.com/" }],
  },
  {
    id: "jp-otaru-snow-light", name: "Đường đèn tuyết Otaru", months: [2], icon: "🕯️",
    destinationIds: ["otaru-canal"],
    description: "Khoảng tuần thứ hai của tháng 2, nến được thắp trong đèn tuyết dọc kênh Otaru và đường ray cũ Temiya mỗi tối.",
  },
  {
    id: "jp-omizutori", name: "Lễ Omizutori (Shuni-e) chùa Tōdai-ji", months: [3], icon: "🔥",
    destinationIds: ["todai-ji"],
    description: "Từ 1 đến 14/3, mỗi tối các nhà sư rước đuốc lớn dọc hiên điện Nigatsu-dō; người đứng dưới tin tàn lửa rơi xuống mang lại một năm bình an.",
  },
  {
    id: "jp-sakura", name: "Mùa hoa anh đào", months: [3, 4, 5], icon: "🌸",
    destinationIds: ["shinjuku-gyoen", "philosophers-path", "hirosaki-castle", "goryokaku"],
    description: "Anh đào đi từ nam lên bắc: Kyushu, Tokyo và Kyoto cuối 3–đầu 4, Tōhoku giữa–cuối 4, Hokkaido tháng 5. Okinawa đã nở từ cuối tháng 1.",
  },
  {
    id: "jp-takayama-matsuri", name: "Lễ hội Takayama", months: [4, 10], icon: "🏮",
    destinationIds: ["takayama-old-town"],
    description: "Hai lần mỗi năm, 14–15/4 và 9–10/10, phố cổ Takayama kéo các xe hoa sơn mài ra đường, có múa rối cơ khí karakuri và thắp đèn lồng vào buổi tối.",
  },
  {
    id: "jp-sanja-matsuri", name: "Lễ hội Sanja (Asakusa)", months: [5], icon: "🏮",
    destinationIds: ["sensoji"],
    description: "Cuối tuần thứ ba của tháng 5, hàng trăm kiệu thần mikoshi được khiêng lắc qua các phố quanh chùa Sensō-ji, đông nhất vào ngày Chủ nhật.",
  },
  {
    id: "jp-gion-matsuri", name: "Lễ hội Gion (Kyoto)", months: [7], icon: "🏮",
    destinationIds: ["gion"],
    description: "Kéo dài cả tháng 7; đỉnh điểm là hai đợt diễu hành xe hoa yamaboko ngày 17 và 24/7, và các đêm yoiyama trước mỗi đợt, khi xe hoa thắp đèn lồng đứng chờ trên phố.",
  },
  {
    id: "jp-nachi-fire", name: "Lễ hội lửa Nachi", months: [7], icon: "🔥",
    destinationIds: ["kumano-nachi-taisha"],
    description: "Ngày 14/7, mười hai bó đuốc lớn được rước xuống bậc đá dẫn tới thác Nachi để đón mười hai kiệu thần.",
  },
  {
    id: "jp-nebuta", name: "Lễ hội Nebuta Aomori", months: [8], icon: "🏮",
    destinationIds: ["nebuta-museum-warasse"],
    description: "2–7/8, những chiếc lồng đèn khổng lồ hình võ tướng diễu qua trung tâm Aomori, kèm đoàn nhảy haneto ai mặc đồ đúng kiểu cũng nhập được.",
  },
  {
    id: "jp-sendai-tanabata", name: "Lễ Thất tịch Sendai", months: [8], icon: "🎋",
    destinationIds: ["zuihoden", "matsushima-bay"],
    description: "6–8/8, các phố mua sắm có mái che ở trung tâm Sendai treo kín những dải giấy màu dài chấm đất.",
  },
  {
    id: "jp-gozan-okuribi", name: "Lửa tiễn hồn Gozan (Kyoto)", months: [8], icon: "🔥",
    destinationIds: ["ginkaku-ji", "kinkaku-ji", "arashiyama-bamboo-grove"],
    description: "Tối 16/8, cuối dịp Obon, năm ngọn núi quanh Kyoto lần lượt thắp lửa thành chữ và hình, bắt đầu với chữ Đại sau chùa Ginkaku-ji.",
  },
  {
    id: "jp-autumn-leaves", name: "Mùa lá đỏ", months: [10, 11, 12], icon: "🍁",
    destinationIds: ["oirase-gorge", "mount-takao", "kiyomizu-dera", "tenryu-ji"],
    description: "Lá bắt đầu đổi màu ở Hokkaido và vùng núi cao từ cuối tháng 9, xuống Tōhoku tháng 10, Tokyo giữa–cuối 11 và Kyoto cuối 11–đầu 12.",
  },
  {
    id: "jp-shuri-festival", name: "Lễ hội thành Shuri", months: [10, 11], icon: "🏯",
    destinationIds: ["shuri-castle"],
    description: "Cuối tháng 10–đầu tháng 11, Naha tái hiện đoàn rước của vua và hoàng hậu Lưu Cầu cùng nghi lễ triều đình quanh thành Shuri.",
  },
  {
    id: "jp-kasuga-onmatsuri", name: "Lễ hội On-matsuri (Kasuga Taisha)", months: [12], icon: "🎎",
    destinationIds: ["kasuga-taisha", "nara-park"],
    description: "15–18/12, thần đền Wakamiya được rước xuống miếu tạm giữa rừng; trưa 17/12 đoàn rước trang phục các thời đại đi từ trung tâm Nara tới miếu tạm.",
    occurrences: [{ start: "2026-12-15", end: "2026-12-18", sourceUrl: "https://onmatsuri.kasugataisha.or.jp/" }],
  },
  {
    id: "jp-sapporo-white-illumination", name: "Lễ hội đèn trắng Sapporo", months: [11, 12, 1, 2], icon: "✨",
    destinationIds: ["sapporo-odori-park"],
    description: "Công viên Ōdōri sáng đèn từ 20/11 đến 25/12/2026; phố Ekimae-dōri giữ đèn đến 11/2, vài điểm khác đến 14/3/2027.",
    occurrences: [{ start: "2026-11-20", end: "2026-12-25", sourceUrl: "https://www.visit-hokkaido.jp/event/detail/143" }],
  },
];

export { jpFestivalDescription, jpFestivalName, jpSeasonalState } from "./living-i18n";
