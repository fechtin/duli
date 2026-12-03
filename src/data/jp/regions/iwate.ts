import type { Destination, ProvinceContent } from "@/lib/types";

type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const iwateDestinations: Destination[] = [
  {
    id: "chuson-ji",
    slug: "chuson-ji",
    provinceSlug: "iwate",
    name: "Chùa Chūson-ji (Trung Tôn Tự)",
    nameEn: "Chuson-ji",
    type: "temple",
    lng: 141.10207,
    lat: 39.00094,
    summary: "Ngôi chùa trên đồi rừng tuyết tùng ở Hiraizumi, nơi giữ Kim Sắc Đường dát vàng từ năm 1124.",
    story:
      "Đầu thế kỷ 12, Fujiwara no Kiyohira mở rộng Chūson-ji thành trung tâm của Hiraizumi, kinh đô phương bắc mà dòng họ ông cai quản suốt bốn đời. Thứ còn lại nguyên vẹn nhất là Konjikidō, Kim Sắc Đường hoàn thành năm 1124: một gian điện nhỏ phủ lá vàng từ trong ra ngoài, khảm xà cừ và ngà, nay đặt trong một lớp nhà bê tông bọc kính. Dưới bệ tượng là di hài bốn đời họ Fujiwara. Để lên tới đó, bạn đi bộ ngược con dốc Tsukimizaka dưới hàng tuyết tùng mấy trăm năm tuổi, qua hàng chục điện nhỏ. Năm 1689 Bashō đến đây và viết bài haiku về “điện sáng” mà mưa tháng năm đã chừa lại.",
    facts: [
      "Kim Sắc Đường (Konjikidō) hoàn thành năm 1124.",
      "Hiraizumi được UNESCO công nhận Di sản Thế giới năm 2011, Chūson-ji là một thành phần.",
      "Trong Kim Sắc Đường đặt di hài bốn đời họ Fujiwara phương bắc.",
      "Vé tham quan gồm Kim Sắc Đường, bảo tàng Sankōzō, Kinh tạng và Cựu phúc đường.",
    ],
    travelTips: [
      "Dốc Tsukimizaka lên khá đứng, mất khoảng 20–30 phút; mang giày thoải mái và đi chậm.",
      "Mua một vé ở quầy là vào được cả bốn điểm có thu phí; xem Sankōzō trước để hiểu những gì sẽ thấy trong Kim Sắc Đường.",
      "Đến lúc mở cửa 08:30 để vào Kim Sắc Đường trước khi các đoàn kéo tới; bên trong không được chụp ảnh.",
    ],
    bestTime: "Tháng 5 và 10–11",
    visitDuration: "2 giờ",
    ticket: "1.000 JPY (THPT 700 JPY, THCS 500 JPY, tiểu học 300 JPY), gồm Kim Sắc Đường, Sankōzō, Kinh tạng và Cựu phúc đường",
    openingHours: "08:30–17:00 (1/3–3/11), 08:30–16:30 (4/11–cuối tháng 2); mở cửa quanh năm",
    badges: ["unesco", "popular", "verified"],
    tags: ["chùa", "Phật giáo", "UNESCO", "quốc bảo", "vàng"],
    nearby: ["jodogahama", "matsushima-bay"],
    sourceUrl: "https://www.chusonji.or.jp/",
    verifiedAt: "2026-12-03",
    featured: true,
  },
  {
    id: "jodogahama",
    slug: "jodogahama",
    provinceSlug: "iwate",
    name: "Bờ biển Jōdogahama",
    nameEn: "Jodogahama Beach",
    type: "beach",
    lng: 141.97874,
    lat: 39.65245,
    summary: "Vịnh nhỏ ở Miyako với những mỏm đá trắng nhọn, thông xanh và nước trong, tên nghĩa là “bãi Tịnh Độ”.",
    story:
      "Jōdogahama là một vịnh nhỏ trên bờ Sanriku khúc khuỷu của Iwate, nơi những mỏm đá rhyolit trắng mọc lên từ mặt nước, đầu đội thông xanh. Tương truyền cuối thế kỷ 17, nhà sư Reikyō của chùa Jōan-ji đứng ở đây và thốt lên rằng cảnh này như cõi Tịnh Độ, và cái tên ở lại từ đó. Bãi đá cuội trắng, nước xanh ngọc trong đến mức thấy đáy, mùa hè có người tắm biển. Đi thuyền sappa nhỏ vào Hang Xanh (Ao no Dōkutsu), ánh nắng xuyên qua nước làm cả hang sáng lên màu lam. Sóng thần năm 2011 đã quét qua đây; khu bãi được dựng lại, và giờ trông yên bình như chưa từng có gì xảy ra.",
    facts: [
      "Jōdogahama là Danh thắng quốc gia.",
      "Đá trắng ở đây là đá rhyolit, nhiều silic nên có màu trắng.",
      "Bãi nằm trong Vườn quốc gia Sanriku Fukkō (Tái thiết Sanriku).",
      "Tên gọi gắn với lời khen của nhà sư Reikyō vào những năm 1681–1684.",
    ],
    travelTips: [
      "Thuyền sappa vào Hang Xanh chạy khi biển êm, chủ yếu từ xuân đến thu; hỏi ở nhà Marine House ngay bãi.",
      "Đi buổi sáng nắng để thấy nước trong nhất; ngày nhiều mây đá trắng trông xám hơn hẳn.",
      "Từ ga JR Miyako có xe buýt ra bãi; đi xe riêng thì đậu ở bãi đỗ trên đồi rồi đi bộ xuống.",
    ],
    bestTime: "Tháng 5–9",
    visitDuration: "1,5 giờ",
    ticket: "",
    openingHours: "Cả ngày",
    badges: ["hidden-gem"],
    tags: ["bãi biển", "bờ đá", "rừng thông", "địa chất"],
    nearby: ["chuson-ji"],
    sourceUrl: "https://online.bunka.go.jp/heritages/detail/208165",
    verifiedAt: "2026-12-03",
  },
];

export const iwateProvince: ProvinceEditorial = {
  slug: "iwate",
  summary: "Tỉnh rộng thứ hai Nhật Bản, có kinh đô vàng Hiraizumi trong đất liền và bờ biển Sanriku khúc khuỷu phía đông.",
  story:
    "Iwate rộng mà thưa người: núi rừng chiếm phần lớn tỉnh, và các điểm đến nằm cách nhau khá xa. Ở phía nam là Hiraizumi, nơi dòng họ Fujiwara phương bắc dựng một kinh đô Phật giáo dát vàng vào thế kỷ 12 — nay là Di sản Thế giới. Thủ phủ Morioka nhỏ, dễ đi bộ, nổi tiếng với ba món mì: wanko soba, mì lạnh và jajamen. Ra phía đông là bờ Sanriku với vách đá, làng chài và vịnh Jōdogahama đá trắng; vùng này chịu sóng thần năm 2011 và đã dựng lại từng thị trấn. Ở lại vài ngày thì nên có xe, hoặc chọn một trong hai đầu thay vì cố đi cả hai.",
  bestTime: "Tháng 5–6 và 10",
  specialties: ["Mì wanko soba", "Mì lạnh Morioka (reimen)", "Mì jajamen Morioka"],
};
