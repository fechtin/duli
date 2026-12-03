import type { Destination, ProvinceContent } from "@/lib/types";

type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const miyagiDestinations: Destination[] = [
  {
    id: "matsushima-bay",
    slug: "matsushima-bay",
    provinceSlug: "miyagi",
    name: "Vịnh Matsushima (Tùng Đảo)",
    nameEn: "Matsushima Bay",
    type: "island",
    lng: 141.06421,
    lat: 38.36972,
    summary: "Vịnh nông rải khoảng 260 hòn đảo nhỏ phủ thông, một trong ba cảnh đẹp nhất Nhật Bản theo cách xếp hạng thời Edo.",
    story:
      "Matsushima nghĩa là “đảo thông”, và đúng như tên: khoảng 260 hòn đảo đá trắng, đỉnh mọc thông vặn vẹo, rải khắp một vịnh nông cách Sendai khoảng 40 phút tàu. Từ thời Edo nơi này đã được xếp vào Nihon Sankei — ba cảnh đẹp nhất nước — cùng Amanohashidate và Miyajima. Năm 1689 Bashō đến đây trên hành trình “Con đường hẹp vào miền sâu” và, theo lời kể, xúc động đến mức không viết nổi bài haiku nào. Ngay bến tàu là điện Godaidō trên một hòn đảo nhỏ nối bằng cầu có khe hở nhìn xuống nước, và vài phút đi bộ là chùa Zuigan-ji của dòng họ Date. Cách xem vịnh dễ nhất là lên tàu ngắm đảo 50 phút, rồi về ăn hàu nướng ở các quán dọc bờ.",
    facts: [
      "Vịnh có khoảng 260 hòn đảo lớn nhỏ.",
      "Matsushima là một trong Nihon Sankei, cùng Amanohashidate và Miyajima.",
      "Bashō ghé Matsushima năm 1689 trên hành trình Oku no Hosomichi.",
      "Tàu ngắm đảo tuyến Niōmaru chạy 50 phút, khởi hành mỗi giờ từ 09:00.",
    ],
    travelTips: [
      "Mùa đông bỏ chuyến tàu 16:00 vì trời tối sớm; chuyến cuối là 15:00.",
      "Lên tầng hai tàu (phụ thu 600 JPY, mua trên tàu) để nhìn thoáng hơn và tránh kính mờ.",
      "Chùa Zuigan-ji ngay gần bến: vé 1.000 JPY, đóng cửa từ 15:30 vào tháng 12–1 — xem chùa trước rồi mới đi tàu.",
    ],
    bestTime: "Tháng 4–5 và 10–11; tháng 1–2 cho mùa hàu",
    visitDuration: "Nửa ngày",
    ticket: "Ngắm vịnh miễn phí; tàu ngắm đảo 1.500 JPY (tiểu học 750 JPY), tầng hai thêm 600 JPY",
    openingHours: "Cả ngày; tàu ngắm đảo 09:00–16:00 mỗi giờ một chuyến (mùa đông bỏ chuyến 16:00)",
    badges: ["popular", "verified"],
    tags: ["đảo", "biển", "viewpoint", "chùa", "hải sản"],
    nearby: ["zuihoden", "chuson-ji"],
    sourceUrl: "https://www.matsushima.or.jp/timesheet/",
    verifiedAt: "2026-12-03",
    featured: true,
  },
  {
    id: "zuihoden",
    slug: "zuihoden",
    provinceSlug: "miyagi",
    name: "Lăng Zuihōden (Date Masamune)",
    nameEn: "Zuihoden Mausoleum",
    type: "temple",
    lng: 140.86671,
    lat: 38.25047,
    summary: "Lăng mộ sơn son thếp vàng của Date Masamune, lãnh chúa sáng lập Sendai, giữa rừng tuyết tùng trên đồi Kyōgamine.",
    story:
      "Date Masamune — vị lãnh chúa một mắt dựng nên thành phố Sendai — mất năm 1636, và năm sau con trai ông xây Zuihōden trên ngọn đồi ông đã tự chọn làm nơi yên nghỉ. Lăng được làm theo lối Momoyama: mái đen, cột sơn mài, đầu xà chạm rồng phượng, sư tử và hoa mẫu đơn rực màu như một chiếc hộp sơn. Năm 1931 lăng được xếp hạng quốc bảo, rồi cháy rụi trong trận không kích Sendai năm 1945. Bản bạn thấy hôm nay dựng lại năm 1979, theo ảnh và bản vẽ cũ; khi đào móng, người ta tìm thấy hài cốt và đồ tuỳ táng của Masamune, nay trưng bày ở nhà triển lãm bên cạnh. Lối lên là bậc đá dốc dưới hàng tuyết tùng cao, mát ngay cả giữa trưa hè.",
    facts: [
      "Date Masamune mất năm 1636; Zuihōden được dựng năm 1637.",
      "Lăng gốc được xếp hạng quốc bảo năm 1931 và cháy trong trận không kích năm 1945.",
      "Lăng hiện tại là bản dựng lại hoàn thành năm 1979.",
      "Trên cùng khu đồi còn lăng của lãnh chúa đời thứ hai và thứ ba nhà Date.",
    ],
    travelTips: [
      "Đi xe buýt vòng Loople Sendai đến trạm Zuihōden Iriguchi; vé ngày của xe này được giảm giá vé vào lăng.",
      "Bậc đá lên lăng dốc và trơn khi mưa — mang giày đế bám.",
      "Tháng 12–1 cửa đóng lúc 16:20 và vào lần cuối 16:00; nghỉ ngày 31/12.",
    ],
    bestTime: "Tháng 5–6 và 11",
    visitDuration: "1 giờ",
    ticket: "570 JPY (THPT 410 JPY, tiểu học và THCS 210 JPY)",
    openingHours: "09:00–16:50 (1/2–30/11), 09:00–16:20 (1/12–31/1); vào lần cuối trước 20 phút; nghỉ 31/12",
    badges: ["hidden-gem"],
    tags: ["lịch sử", "kiến trúc", "rừng"],
    nearby: ["matsushima-bay", "yamadera"],
    sourceUrl: "https://www.sentabi.jp/spots/2",
    verifiedAt: "2026-12-03",
  },
];

export const miyagiProvince: ProvinceEditorial = {
  slug: "miyagi",
  summary: "Cửa ngõ vùng Tōhoku: thành phố Sendai của lãnh chúa Date Masamune và vịnh đảo thông Matsushima.",
  story:
    "Miyagi là nơi phần lớn người đi Tōhoku bắt đầu, vì Shinkansen từ Tokyo tới Sendai chỉ khoảng một tiếng rưỡi. Sendai là thành phố lớn nhất vùng, rộng rãi và nhiều cây, được gọi là “thành phố cây xanh”; dấu ấn của Date Masamune ở khắp nơi, từ lăng Zuihōden đến tượng ông cưỡi ngựa trên nền thành cũ. Khoảng 40 phút tàu là tới vịnh Matsushima với hàng trăm đảo nhỏ, và về phía tây là núi Zaō với hồ miệng núi lửa Okama màu ngọc. Bờ biển Miyagi chịu thiệt hại nặng nhất trong trận sóng thần năm 2011; ở các thị trấn ven biển có bảo tàng tưởng niệm đáng ghé. Ăn ở đây nghĩa là lưỡi bò nướng, bánh mochi đậu nành xanh và hàu Matsushima.",
  bestTime: "Tháng 4–5 và 10–11",
  specialties: ["Lưỡi bò nướng Sendai (gyūtan)", "Bánh mochi đậu nành xanh (zunda mochi)", "Hàu nướng Matsushima"],
};
