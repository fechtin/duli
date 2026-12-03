import type { Destination, ProvinceContent } from "@/lib/types";

type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const tokushimaDestinations: Destination[] = [
  {
    id: "naruto-whirlpools",
    slug: "naruto-whirlpools",
    provinceSlug: "tokushima",
    name: "Xoáy nước Naruto (Uzu-no-michi)",
    nameEn: "Naruto Whirlpools",
    type: "viewpoint",
    lng: 134.64211,
    lat: 34.23618,
    summary: "Eo biển nơi nước triều đổ qua tạo thành những xoáy nước, nhìn thẳng xuống từ sàn kính dưới gầm cầu Ōnaruto.",
    story:
      "Eo Naruto nằm giữa Tokushima và đảo Awaji, nơi biển nội địa Seto và Thái Bình Dương chênh nhau mực nước mỗi lần triều lên xuống. Nước dồn qua khe hẹp ấy nhanh đến mức cuộn thành những xoáy tròn, mùa triều cường có xoáy to cả chục mét. Uzu-no-michi là lối đi bộ dài 450 m treo dưới mặt cầu Ōnaruto, cao 45 m trên biển, với vài ô sàn kính để bạn nhìn thẳng xuống dòng nước. Điều quan trọng nhất: xoáy không có lúc nào cũng có. Nó mạnh nhất quanh giờ nước đổi chiều, và giờ ấy dịch đi mỗi ngày theo bảng thuỷ triều. Đi đúng giờ thì đứng trên kính nghe gió rít mà nhìn mặt biển xoay vòng; đi sai giờ thì chỉ thấy một eo biển chảy xiết.",
    facts: [
      "Uzu-no-michi dài 450 m tính đến phòng quan sát, cao 45 m trên mặt biển.",
      "Lối đi nằm trong kết cấu dầm của cầu Ōnaruto, nối Tokushima với đảo Awaji.",
      "Xoáy mạnh nhất vào những ngày triều cường (ōshio), quanh thời điểm nước đổi chiều.",
      "Trang Uzu-no-michi đăng mỗi ngày giờ triều lên, triều xuống và mức “khả năng thấy xoáy” theo từng nửa giờ.",
    ],
    travelTips: [
      "Xem bảng thuỷ triều (潮見表) trên trang Uzu-no-michi trước khi đi rồi canh giờ đến; đừng tin một giờ cố định nào.",
      "Nghỉ ngày thứ Hai tuần thứ hai của tháng 3, 6, 9 và 12; tháng 12/2026 còn đóng thêm 14–16/12.",
      "Muốn thấy xoáy sát mặt nước thì đi thêm tàu ngắm xoáy ở cảng Kameura gần đó, cũng canh theo thuỷ triều.",
    ],
    bestTime: "Tháng 3–4 và 9–10",
    visitDuration: "1,5 giờ",
    ticket: "510 JPY (THCS–THPT 410 JPY, tiểu học 260 JPY)",
    openingHours:
      "09:00–18:00 (tháng 3–9), 09:00–17:00 (tháng 10–2), 08:00–19:00 dịp Tuần lễ Vàng và nghỉ hè; vào cửa trước 30 phút; xoáy chỉ rõ quanh giờ nước đổi chiều",
    badges: ["popular", "verified"],
    tags: ["hiện tượng tự nhiên", "thuỷ triều", "cầu", "sàn kính", "viewpoint"],
    nearby: ["ritsurin-garden", "iya-kazurabashi"],
    sourceUrl: "https://www.uzunomichi.jp/usage-guide-uzu-no-michi/",
    verifiedAt: "2026-12-03",
    featured: true,
  },
  {
    id: "iya-kazurabashi",
    slug: "iya-kazurabashi",
    provinceSlug: "tokushima",
    name: "Cầu dây leo Iya (Kazurabashi)",
    nameEn: "Iya Kazurabashi Vine Bridge",
    type: "bridge",
    lng: 133.83542,
    lat: 33.87509,
    summary: "Cây cầu bện bằng dây leo bắc qua thung lũng Iya, cứ ba năm lại được làm lại một lần.",
    story:
      "Thung lũng Iya ở sâu trong núi phía tây Tokushima, đường vào là những khúc cua men vách đá trên dòng sông xanh ngọc. Từ xưa người ở đây bắc cầu bằng dây leo sarunashi, và tương truyền là để khi quân truy đuổi kéo đến thì có thể chặt đứt ngay — thung lũng này gắn với truyền thuyết tàn quân nhà Heike trốn vào núi. Cầu hôm nay dài 45 m, rộng 2 m, cách mặt nước 14 m, bên trong có cáp thép nhưng mặt cầu vẫn là những thanh gỗ đặt thưa. Bước lên rồi mới thấy khe hở giữa các thanh rộng thế nào, và cầu đung đưa theo từng bước chân. Đi hết 45 m ấy mất vài phút, mà ai cũng nhớ lâu hơn thế.",
    facts: [
      "Cầu dài 45 m, rộng 2 m, cao 14 m trên mặt nước.",
      "Cứ ba năm cầu được tháo ra làm lại một lần.",
      "Cầu được đèn chiếu sáng mỗi tối 19:00–21:30, nhưng giờ đó không được đi qua.",
      "Cầu làm từ dây leo sarunashi bện quanh lõi cáp thép.",
    ],
    travelTips: [
      "Mang giày đế bám, đừng đi dép: khe giữa các thanh gỗ đủ lọt chân trẻ nhỏ.",
      "Gửi xe ở bãi Kazurabashi Yume-butai (500 JPY) rồi đi bộ khoảng 5 phút; xe buýt từ ga JR Ōboke thưa chuyến, xem giờ trước.",
      "Đến ngay lúc mở cửa để tránh xe đoàn; mưa lớn có cảnh báo thì cầu có thể đóng tạm.",
    ],
    bestTime: "Tháng 5 và 11",
    visitDuration: "1 giờ",
    ticket: "550 JPY (tiểu học 350 JPY, trẻ chưa đi học miễn phí)",
    openingHours: "08:00–17:00 (tháng 9–3), 08:00–18:00 (tháng 4–6), 07:30–18:30 (tháng 7–8); mở cả năm",
    badges: ["hidden-gem", "verified"],
    tags: ["cầu", "thung lũng", "truyền thuyết", "xa xôi", "lá đỏ"],
    nearby: ["naruto-whirlpools", "kotohiragu"],
    sourceUrl: "https://miyoshi-tourism.jp/spot/iyanokazurabashi/",
    verifiedAt: "2026-12-03",
    featured: true,
  },
];

export const tokushimaProvince: ProvinceEditorial = {
  slug: "tokushima",
  summary: "Tỉnh phía đông Shikoku của xoáy nước Naruto, thung lũng núi Iya và điệu múa Awa Odori.",
  story:
    "Tokushima là cửa ngõ vào Shikoku nếu bạn đi từ Kobe qua đảo Awaji: vừa qua cầu Ōnaruto là đến eo biển có xoáy nước. Đây cũng là nơi bắt đầu con đường hành hương 88 chùa quanh Shikoku, nên hay gặp người mặc áo trắng đội nón lá đi bộ ven đường. Mỗi năm giữa tháng 8, cả thành phố Tokushima xuống đường múa Awa Odori suốt mấy đêm liền. Đi về phía tây là vùng núi Iya với hẻm Ōboke, cầu dây leo và những làng bám sườn dốc mà xe buýt phải vòng mãi mới tới. Hai đầu tỉnh khác nhau như hai nước, và đáng ở mỗi đầu ít nhất một đêm.",
  bestTime: "Tháng 4–5, 8 và 10–11",
  specialties: ["Mì ramen Tokushima", "Mì sōmen Handa", "Gà Awa-odori nướng"],
};
