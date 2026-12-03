import type { Destination, ProvinceContent } from "@/lib/types";

type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const yamagataDestinations: Destination[] = [
  {
    id: "yamadera",
    slug: "yamadera",
    provinceSlug: "yamagata",
    name: "Chùa núi Yamadera (Risshaku-ji)",
    nameEn: "Yamadera (Risshaku-ji)",
    type: "temple",
    lng: 140.4374,
    lat: 38.31256,
    summary: "Ngôi chùa bám trên vách đá núi lửa, leo khoảng một nghìn bậc đá qua rừng tuyết tùng để tới đài ngắm Godaidō.",
    story:
      "Risshaku-ji được nhà sư Ennin lập năm 860, nhưng người ta gọi nó đơn giản là Yamadera — “chùa núi”. Từ cổng Sanmon, bạn leo khoảng một nghìn bậc đá dưới tán tuyết tùng, qua những tảng đá khắc tên người đã khuất và những tượng Phật nhỏ đội mũ len đỏ, tới điện Okunoin trên đỉnh. Ngay dưới đó là Godaidō, một gian gỗ chìa ra mép vực, nhìn xuống thung lũng, dòng sông và nhà ga bé xíu bên dưới. Năm 1689 Bashō leo lên đây và viết bài haiku nổi tiếng về tiếng ve thấm vào đá giữa sự tĩnh lặng. Đến vào sáng sớm một ngày thường, khi chỉ có tiếng mình thở và tiếng chim, bạn sẽ hiểu vì sao.",
    facts: [
      "Chùa do nhà sư Ennin (Từ Giác Đại sư) lập năm 860.",
      "Từ cổng Sanmon lên Okunoin có khoảng một nghìn bậc đá.",
      "Bashō viết bài haiku về tiếng ve ở Yamadera năm 1689.",
      "Điện Konponchūdō giữ ngọn đèn “bất diệt” chia lửa từ chùa Enryaku-ji.",
    ],
    travelTips: [
      "Từ ga JR Yamadera (tuyến Senzan, khoảng 1 giờ từ Sendai) đi bộ 5 phút tới chân núi.",
      "Vé vào chỉ nhận tiền mặt; mang nước và giày leo vì bậc đá trơn khi mưa.",
      "Tháng 12–3 nhận khách 08:30–15:00 và có thể đóng sớm hơn khi tuyết lớn — đi sớm trong ngày.",
    ],
    bestTime: "Tháng 5–6 và cuối tháng 10–đầu tháng 11",
    visitDuration: "2 giờ",
    ticket: "500 JPY (trẻ từ 4 tuổi 200 JPY); chỉ nhận tiền mặt",
    openingHours: "08:00–16:00 (tháng 4–9), 08:00–15:30 (tháng 10–11), 08:30–15:00 (tháng 12–3, đóng cổng 16:00)",
    badges: ["popular", "verified"],
    tags: ["chùa", "Phật giáo", "viewpoint", "lá đỏ", "leo núi"],
    nearby: ["zuihoden", "ginzan-onsen"],
    sourceUrl: "https://rissyakuji.jp/sanpai/",
    verifiedAt: "2026-12-03",
    featured: true,
  },
  {
    id: "ginzan-onsen",
    slug: "ginzan-onsen",
    provinceSlug: "yamagata",
    name: "Suối nước nóng Ginzan",
    nameEn: "Ginzan Onsen",
    type: "village",
    lng: 140.53153,
    lat: 38.56937,
    summary: "Phố suối nước nóng hai bờ con suối hẹp, ryokan gỗ ba bốn tầng thời Taishō và đèn khí ga sáng trong tuyết.",
    story:
      "Ginzan nghĩa là “núi bạc”: nơi này lớn lên quanh một mỏ bạc cũ, rồi thành làng suối nước nóng khi mỏ cạn. Những gì bạn thấy hôm nay chủ yếu từ thời Taishō và đầu Shōwa — ryokan gỗ ba, bốn tầng với ban công chạm khắc và cửa kính, xếp sát nhau hai bên con suối Ginzan, nối bằng những cây cầu nhỏ. Khi trời tối, đèn khí ga dọc bờ suối bật lên, và vào mùa đông, với tuyết dày trên mái, khung cảnh giống hệt những tấm ảnh bạn đã thấy. Chính vì những tấm ảnh ấy mà con phố nhỏ này quá tải, nên từ mùa đông 2024 khách đi trong ngày phải đậu xe ngoài và đi xe buýt đưa đón có đặt chỗ. Nếu có thể, ngủ lại một đêm: sau khi khách ngày về hết, phố mới thật sự là của bạn.",
    facts: [
      "Làng phát triển quanh mỏ bạc Nobezawa, một trong những mỏ bạc lớn đầu thời Edo.",
      "Phần lớn ryokan hiện tại có dáng kiến trúc gỗ thời Taishō đến đầu Shōwa.",
      "Mùa đông 2026–2027 (19/12/2026–7/3/2027) xe riêng không được vào; khách đi trong ngày đi xe buýt từ Taishō Roman-kan.",
      "Vé xe buýt có giờ ưu tiên chiều về, 90 phút sau giờ đi.",
    ],
    travelTips: [
      "Mùa đông: đặt vé xe buýt trên trang chính thức trước 17:00 ngày hôm trước; mua tại chỗ đắt hơn 300 JPY và chỉ có khi còn ghế.",
      "Chọn chuyến đi lúc 11:00–14:00 (rẻ nhất), nhưng muốn thấy đèn sáng thì đi sau 14:00 — chiều đông trời tối từ khoảng 16:30.",
      "Ngủ lại thì đặt ryokan sớm nhiều tháng; khách có đặt phòng làm theo hướng dẫn đi lại của ryokan.",
    ],
    bestTime: "Tháng 12–2 (tuyết) và tháng 10",
    visitDuration: "2 giờ",
    ticket: "Vào phố miễn phí; mùa đông (19/12/2026–7/3/2027) phải đi xe buýt đưa đón khứ hồi: đặt trước 700–1.200 JPY tuỳ giờ, mua tại chỗ thêm 300 JPY",
    openingHours: "Cả ngày; mùa đông xe buýt đi 09:00–18:00 từ Taishō Roman-kan, chuyến về cuối 19:30",
    badges: ["popular", "verified"],
    tags: ["suối nước nóng", "tuyết", "làng cổ", "về đêm"],
    nearby: ["yamadera"],
    sourceUrl: "https://www.ginzanonsen.jp/winter/2026/",
    verifiedAt: "2026-12-03",
    featured: true,
  },
];

export const yamagataProvince: ProvinceEditorial = {
  slug: "yamagata",
  summary: "Tỉnh núi của anh đào quả và bò Yonezawa, có chùa trên vách đá Yamadera và phố suối nước nóng Ginzan.",
  story:
    "Yamagata là một chuỗi lòng chảo giữa núi, mùa hè nóng và mùa đông tuyết dày, nên trái cây ở đây ngọt nổi tiếng — gần ba phần tư anh đào quả của Nhật đến từ tỉnh này. Gần Sendai nhất là Yamadera, ngôi chùa trên vách đá mà Bashō đã leo. Đi lên phía bắc là Ginzan Onsen với ryokan gỗ hai bờ suối, còn ở núi Zaō, mùa đông gió và tuyết đóng lên cây thông thành những “quái vật tuyết”. Phía tây, ba ngọn núi Dewa Sanzan là nơi tu hành của các yamabushi từ hơn một nghìn năm. Mùa thu, cả tỉnh tụ tập bên sông nấu lẩu khoai môn imoni — một lễ hội ăn uống ngoài trời.",
  bestTime: "Tháng 6–7, tháng 10 và tháng 1–2",
  specialties: ["Lẩu khoai môn imoni", "Bò Yonezawa", "Mì soba Yamagata (ita-soba)"],
};
