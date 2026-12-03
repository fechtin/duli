import type { Destination, ProvinceContent } from "@/lib/types";

type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const fukuokaDestinations: Destination[] = [
  {
    id: "dazaifu-tenmangu",
    slug: "dazaifu-tenmangu",
    provinceSlug: "fukuoka",
    name: "Đền Dazaifu Tenmangū",
    nameEn: "Dazaifu Tenmangu",
    type: "temple",
    lng: 130.5347,
    lat: 33.5214,
    summary: "Đền thờ Sugawara no Michizane, vị thần học vấn mà học sinh cả nước đến cầu thi đỗ, giữa khoảng 6.000 cây mơ.",
    story:
      "Sugawara no Michizane là một học giả và đại thần bị đày khỏi Kyoto xuống Dazaifu, và mất tại đây năm 903. Đền được dựng trên mộ ông, và theo thời gian ông được thờ như thần học vấn, nên mùa thi nào sân đền cũng kín bảng gỗ ema viết tên trường. Chính điện hiện nay dựng năm 1591; từ tháng 5/2023 nó được tu sửa lớn lần đầu sau 124 năm, trong lúc đó việc thờ cúng chuyển sang một điện tạm có cả khu rừng nhỏ trên mái, do kiến trúc sư Fujimoto Sōsuke thiết kế. Từ 19/9/2026 người ta đã lại được vái lạy ngay trước chính điện, còn điện tạm đang được tháo dỡ. Con phố từ ga Dazaifu lên đền bán bánh umegae-mochi nướng nóng; tôi luôn mua một chiếc ăn ngay khi đi bộ.",
    facts: [
      "Sugawara no Michizane mất ở Dazaifu năm 903; đền dựng trên nơi chôn ông.",
      "Chính điện hiện tại được dựng năm 1591.",
      "Đợt đại tu chính điện bắt đầu tháng 5/2023, lần đầu sau 124 năm.",
      "Từ 19/9/2026 khách lại được vái lạy ngay trước chính điện, sau khoảng 3 năm rưỡi.",
      "Đền có khoảng 6.000 cây mơ, nở từ cuối tháng 1 đến tháng 3.",
    ],
    travelTips: [
      "Từ Fukuoka (Tenjin) đi tàu Nishitetsu đến ga Dazaifu, rồi đi bộ khoảng 5 phút theo phố hàng.",
      "Đến trước 09:00: từ giữa sáng xe đoàn đổ về và phố bánh umegae-mochi kín người.",
      "Mùa thi (tháng 1–2) và dịp năm mới đền đông nhất; muốn yên thì chọn ngày thường giữa tuần.",
    ],
    bestTime: "Tháng 2–3 và 11",
    visitDuration: "1,5–2 giờ",
    ticket: "",
    openingHours:
      "06:30–18:30 (tháng 12–3), 06:00–19:00 (tháng 4–5), 06:00–19:30 (tháng 6–8), 06:30–19:00 (tháng 10–11); mở 06:00 từ xuân phân, 06:30 từ thu phân",
    badges: ["popular", "verified"],
    tags: ["Thần đạo", "hoa", "lịch sử", "kiến trúc"],
    nearby: ["nakasu-yatai", "yoshinogari"],
    sourceUrl: "https://www.dazaifutenmangu.or.jp/archives/1980",
    verifiedAt: "2026-12-03",
    featured: true,
  },
  {
    id: "nakasu-yatai",
    slug: "nakasu-yatai",
    provinceSlug: "fukuoka",
    name: "Quầy ăn đêm yatai Nakasu",
    nameEn: "Nakasu Yatai Stalls",
    type: "nightlife",
    lng: 130.4053,
    lat: 33.5915,
    summary: "Một dãy quầy ăn kéo rèm dựng mỗi tối dọc bờ sông Naka, nơi bạn ngồi sát vai người lạ ăn ramen tonkotsu.",
    story:
      "Mỗi chiều, chủ quầy kéo những chiếc xe đẩy ra bờ sông Naka ở rìa đảo Nakasu, dựng mái, treo rèm noren, bày bếp — và đến sáng thì mọi thứ biến mất như chưa từng có. Fukuoka là thành phố còn giữ nhiều yatai nhất Nhật Bản, và từ năm 2013 thành phố có hẳn một điều lệ riêng quy định chỗ dựng và giờ dựng quầy. Mỗi quầy chỉ chừng chục ghế quanh một quầy bếp, nên bạn sẽ ngồi sát vai dân văn phòng và khách du lịch. Món nên gọi là ramen Hakata nước hầm xương heo, xiên nướng yakitori và oden. Ánh đèn của dãy quán bar bên kia sông phản chiếu xuống mặt nước, và đó là lúc Fukuoka vui nhất.",
    facts: [
      "Fukuoka là thành phố có nhiều quầy yatai nhất Nhật Bản.",
      "Điều lệ cơ bản về yatai của thành phố Fukuoka có hiệu lực từ năm 2013.",
      "Thành phố cho phép dựng quầy từ 17:00 đến 04:00 sáng hôm sau, kể cả thời gian dựng và dọn.",
      "Ngoài Nakasu, yatai còn tập trung ở Tenjin và Nagahama.",
    ],
    travelTips: [
      "Đến khoảng 18:00–19:00 khi quầy vừa mở; sau 20:00 nhiều quầy phải xếp hàng.",
      "Mang tiền mặt; mỗi người gọi ít nhất một món và một đồ uống, ăn xong nhường chỗ.",
      "Hôm mưa to hoặc gió mạnh nhiều quầy nghỉ đột xuất; xem trang mạng xã hội của quầy trước.",
    ],
    bestTime: "Tháng 10–4",
    visitDuration: "1,5 giờ",
    ticket: "",
    openingHours: "Khoảng 18:00–01:00, tuỳ quầy; thành phố cho phép dựng quầy 17:00–04:00; hay nghỉ khi mưa",
    badges: ["popular", "verified"],
    tags: ["ẩm thực đường phố", "nightlife", "late-night", "sông"],
    nearby: ["dazaifu-tenmangu"],
    sourceUrl: "https://www.city.fukuoka.lg.jp/keizai/yatai/shisei/yataikoubo.html",
    verifiedAt: "2026-12-03",
    featured: true,
  },
];

export const fukuokaProvince: ProvinceEditorial = {
  slug: "fukuoka",
  summary: "Cửa ngõ của Kyūshū, nơi thành phố lớn ăn ramen ở quầy ven sông và đền cổ chỉ cách nửa giờ tàu.",
  story:
    "Fukuoka nhìn ra eo biển về phía bán đảo Triều Tiên, nên từ thời cổ nó đã là cửa ngõ của Nhật với lục địa — Dazaifu từng là trụ sở cai quản cả Kyūshū và lo việc ngoại giao. Hôm nay thành phố Fukuoka gọn đến mức sân bay chỉ cách trung tâm vài ga tàu điện ngầm. Ban ngày bạn đi Dazaifu Tenmangū, tối về Nakasu ngồi quầy yatai ăn ramen tonkotsu. Đây cũng là chỗ khởi đầu hợp lý cho một vòng Kyūshū: tàu Shinkansen chạy xuống Kumamoto và Kagoshima, tàu tốc hành chạy sang Nagasaki và Ōita.",
  bestTime: "Tháng 3–5 và 10–11",
  specialties: ["Mì ramen Hakata (tonkotsu)", "Lẩu lòng motsunabe", "Trứng cá tuyết cay mentaiko"],
};
