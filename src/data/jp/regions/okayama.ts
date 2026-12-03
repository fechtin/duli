import type { Destination, ProvinceContent } from "@/lib/types";

type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const okayamaDestinations: Destination[] = [
  {
    id: "korakuen",
    slug: "korakuen",
    provinceSlug: "okayama",
    name: "Vườn Kōrakuen",
    nameEn: "Okayama Korakuen Garden",
    type: "park",
    lng: 133.9374,
    lat: 34.6663,
    summary: "Một trong ba khu vườn nổi tiếng nhất Nhật Bản, bãi cỏ rộng bên sông Asahi với thành Okayama đen làm nền.",
    story:
      "Lãnh chúa Ikeda Tsunamasa cho làm Kōrakuen cuối thế kỷ 17 và vườn hoàn thành năm 1700, như một nơi nghỉ ngơi và tiếp khách của dòng họ. Khác với các vườn đá chật chội ở Kyoto, đây là kiểu vườn dạo bước: bãi cỏ rộng, hồ nước, đồi nhỏ, ruộng lúa và nương chè nằm xen nhau, nối bằng lối đi vòng. Từ đồi Yuishinzan giữa vườn, bạn thấy thành Okayama đen sẫm bên kia sông Asahi, như được đặt vào khung cảnh có chủ đích. Vườn còn nuôi sếu đầu đỏ, và vào dịp đầu năm người ta thả chúng đi dạo trên bãi cỏ. Bây giờ đây là một trong “ba vườn nổi tiếng nhất Nhật Bản” cùng Kenroku-en và Kairaku-en. Buổi sáng sớm, khi bãi cỏ còn đọng sương và chưa có đoàn khách, vườn yên như một sân nhà.",
    facts: [
      "Vườn hoàn thành năm 1700 dưới thời lãnh chúa Ikeda Tsunamasa.",
      "Kōrakuen là một trong ba vườn nổi tiếng nhất Nhật Bản, cùng Kenroku-en (Kanazawa) và Kairaku-en (Mito).",
      "Vườn được chỉ định là Danh thắng Đặc biệt của Nhật Bản.",
      "Trong vườn có ruộng lúa và nương chè vẫn được canh tác.",
    ],
    travelTips: [
      "Mua vé chung với thành Okayama (800 JPY) rồi đi bộ qua cầu Tsukimi sang thành.",
      "Học sinh THPT trở xuống vào miễn phí đến hết 31/3/2027.",
      "Từ ga Okayama đi tàu điện mặt đất đến trạm Shiroshita, rồi đi bộ khoảng 10 phút.",
    ],
    bestTime: "Tháng 3–4 và 11",
    visitDuration: "1,5 giờ",
    ticket: "500 JPY (từ 65 tuổi 200 JPY, THPT trở xuống miễn phí đến 31/3/2027); vé chung với thành Okayama 800 JPY",
    openingHours: "07:30–18:00 (20/3–30/9), 08:00–17:00 (1/10–19/3); vào cửa đến 15 phút trước giờ đóng",
    badges: ["popular", "verified"],
    tags: ["vườn", "thành cổ", "hoa anh đào", "lá đỏ"],
    nearby: ["kurashiki-bikan"],
    sourceUrl: "https://okayama-korakuen.jp/goriyo/441.html",
    verifiedAt: "2026-12-03",
    featured: true,
  },
  {
    id: "kurashiki-bikan",
    slug: "kurashiki-bikan",
    provinceSlug: "okayama",
    name: "Khu phố cổ Kurashiki Bikan",
    nameEn: "Kurashiki Bikan Historical Quarter",
    type: "street",
    lng: 133.7726,
    lat: 34.5965,
    summary: "Con kênh hàng liễu giữa những kho tường trắng ô đen, từng là cảng gạo của Mạc phủ, nay có bảo tàng tranh phương Tây đầu tiên của Nhật.",
    story:
      "Thời Edo, Kurashiki là đất trực thuộc Mạc phủ, và con kênh này là nơi thuyền chở gạo, bông vào các kho hai bên bờ. Những kho ấy vẫn còn: tường trắng ốp ngói đen kẻ ô kiểu namako, mái ngói xám, hàng liễu rủ xuống mặt nước. Sang thời Minh Trị, nhà Ōhara mở nhà máy sợi Kurabo, và năm 1930 Ōhara Magosaburō mở Bảo tàng Ōhara — bảo tàng tư nhân đầu tiên của Nhật trưng bày nghệ thuật phương Tây, có cả El Greco và Monet. Nhà máy sợi gạch đỏ cũ giờ là khu Ivy Square phủ đầy dây thường xuân. Ban ngày phố đông, nhưng sau 17:00 khi các tiệm đóng cửa và đèn bên kênh bật lên, bạn có cả con kênh cho riêng mình.",
    facts: [
      "Thời Edo, Kurashiki là lãnh địa trực thuộc Mạc phủ (tenryō), một cảng trung chuyển gạo.",
      "Bảo tàng Ōhara mở năm 1930, là bảo tàng tư nhân đầu tiên của Nhật trưng bày nghệ thuật phương Tây.",
      "Kurashiki Ivy Square là nhà máy sợi Kurabo cũ xây bằng gạch đỏ.",
      "Bảo tàng Ōhara sẽ đóng cửa toàn bộ để tu sửa từ 9/1/2029 đến 31/3/2030.",
    ],
    travelTips: [
      "Từ ga JR Kurashiki đi bộ khoảng 10 phút về phía nam là tới kênh.",
      "Bảo tàng Ōhara nghỉ thứ Hai; tháng 12–2 đóng lúc 15:00, nên vào buổi sáng.",
      "Ở lại sau 17:00 để đi dọc kênh lúc lên đèn, khi đoàn khách đã về.",
    ],
    bestTime: "Tháng 3–5 và 10–11",
    visitDuration: "Nửa ngày",
    ticket: "Khu phố miễn phí; Bảo tàng Ōhara 2.000 JPY (dưới 18 tuổi 500 JPY)",
    openingHours: "Cả ngày; Bảo tàng Ōhara 09:00–17:00 (tháng 3–11), 09:00–15:00 (tháng 12–2), nghỉ thứ Hai",
    badges: ["popular", "verified"],
    tags: ["kênh nước", "phố cổ", "bảo tàng", "nghệ thuật"],
    nearby: ["korakuen"],
    sourceUrl: "https://www.ohara.or.jp/visitor_info",
    verifiedAt: "2026-12-03",
    featured: true,
  },
];

export const okayamaProvince: ProvinceEditorial = {
  slug: "okayama",
  summary: "Tỉnh “xứ nắng” bên biển nội địa Seto, có vườn Kōrakuen, phố kênh Kurashiki và đào, nho nổi tiếng.",
  story:
    "Okayama tự gọi mình là “xứ sở nắng đẹp” vì ít ngày mưa, và khí hậu ấy nuôi những trái đào trắng, nho Muscat mà người Nhật mua làm quà biếu. Đây cũng là quê của Momotarō, cậu bé chui ra từ quả đào trong truyện cổ, nên tượng và bánh kibi dango có ở khắp ga. Thành phố Okayama có vườn Kōrakuen và toà thành đen người ta gọi là “thành Quạ”. Chỉ mười mấy phút tàu là tới Kurashiki với con kênh và các kho tường trắng. Từ cảng Uno, phà sang đảo nghệ thuật Naoshima chỉ khoảng 20 phút, nên nhiều người lấy Okayama làm chỗ nghỉ chân trước khi ra biển Seto.",
  bestTime: "Tháng 3–5 và 10–11",
  specialties: ["Cơm hải sản trộn (bara-zushi)", "Cơm thịt chiên sốt demi (demi-katsudon)", "Bánh kibi dango"],
};
