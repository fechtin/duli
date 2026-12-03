import type { Destination, ProvinceContent } from "@/lib/types";

type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const gifuDestinations: Destination[] = [
  {
    id: "shirakawa-go",
    slug: "shirakawa-go",
    provinceSlug: "gifu",
    name: "Làng cổ Shirakawa-gō (Ogimachi)",
    nameEn: "Shirakawa-go",
    type: "village",
    lng: 136.9064,
    lat: 36.2578,
    summary: "Làng nhà mái tranh dốc gassho-zukuri giữa thung lũng núi tuyết, nơi người dân vẫn sống trong những ngôi nhà vài trăm năm tuổi.",
    story:
      "Gassho-zukuri nghĩa là “chắp tay”: mái tranh dốc đứng như hai bàn tay khép lại, đủ dốc để tuyết vùng núi Hida trượt xuống. Ogimachi là làng lớn nhất ở Shirakawa-gō, với hơn một trăm ngôi nhà như thế nằm giữa ruộng lúa bên sông Shō. Gác mái rộng của những ngôi nhà này xưa dùng để nuôi tằm, còn tầng dưới là bếp lửa ấm cả mùa đông. Đây không phải bảo tàng: phần lớn nhà vẫn có người ở, một số mở cửa cho khách xem hoặc làm nhà trọ. Mùa đông, khi mái tranh phủ tuyết dày, làng thắp đèn vài tối trong tháng 1 — và đó là lúc bạn cần đặt chỗ từ nhiều tháng trước.",
    facts: [
      "Làng gassho-zukuri Shirakawa-gō và Gokayama thành Di sản Thế giới năm 1995.",
      "Từ 1/10/2025, bãi xe của làng tăng giá xe con từ 1.000 lên 2.000 JPY, xe buýt lớn lên 10.000 JPY.",
      "Lễ thắp đèn 2027 chỉ diễn ra 4 tối (11, 17, 24, 31/1), 17:30–19:30, hoàn toàn bằng đặt chỗ trước.",
      "Đài ngắm Shiroyama phía trên làng là góc nhìn toàn cảnh mái tranh quen thuộc.",
    ],
    travelTips: [
      "Đi xe buýt từ Takayama hoặc Kanazawa; nếu tự lái, gửi xe ở bãi Seseragi (08:00–17:00) — từ 09:00–16:00 xe khách không được chạy vào khu di sản.",
      "Muốn xem thắp đèn mùa đông: cần vé vào cổng đặt trước (qua tour xe buýt, chỗ đỗ xe đặt trước hoặc nhà trọ trong làng); không bán vé tại chỗ, đài ngắm có vé riêng.",
      "Tháng 12–2 phải có lốp xe mùa đông; mang giày chống trượt và đèn pin, nhiệt độ buổi tối xuống −10°C.",
    ],
    bestTime: "Tháng 1–2 và 10–11",
    visitDuration: "2–3 giờ",
    ticket: "Vào làng miễn phí; một số nhà mở cửa thu vé riêng; bãi xe làng 2.000 JPY/xe con",
    openingHours: "Cả ngày; bãi xe Seseragi 08:00–17:00 (vào đến 16:30)",
    badges: ["unesco", "popular", "verified"],
    tags: ["làng cổ", "mái tranh", "UNESCO", "tuyết", "lễ hội ánh sáng"],
    nearby: ["takayama-old-town", "kenroku-en"],
    sourceUrl: "https://shirakawa-go.gr.jp/events/441/",
    verifiedAt: "2026-12-03",
    featured: true,
  },
  {
    id: "takayama-old-town",
    slug: "takayama-old-town",
    provinceSlug: "gifu",
    name: "Phố cổ Takayama (Sanmachi Suji)",
    nameEn: "Takayama Old Town",
    type: "city",
    lng: 137.2611,
    lat: 36.1406,
    summary: "Ba con phố nhà gỗ thời Edo trong thị trấn núi Hida, với lò rượu sake, chợ sáng ven sông và dinh quan cũ.",
    story:
      "Takayama từng là đất của dòng họ Kanamori, rồi từ 1692 do Mạc phủ cai quản trực tiếp vì rừng gỗ quý của vùng Hida. Phố Sanmachi giữ được hàng nhà gỗ sẫm màu, mái thấp, có rãnh nước chảy dọc chân tường. Lò sake treo quả cầu lá tuyết tùng sugitama trước cửa; khi nó chuyển từ xanh sang nâu là mẻ rượu mới đã chín. Buổi sáng, chợ Miyagawa bày rau, dưa muối và đồ thủ công dọc bờ sông. Đi thêm vài phút là Takayama Jinya, dinh quan Mạc phủ còn giữ gần như nguyên vẹn. Mười giờ sáng phố đã đông, nên tôi thích dạo lúc bảy giờ, khi chỉ có tiếng nước trong rãnh.",
    facts: [
      "Takayama Jinya là dinh quan quận thời Edo duy nhất còn giữ được toà nhà chính.",
      "Lễ hội Takayama diễn ra hai lần mỗi năm: 14–15/4 và 9–10/10.",
      "Lễ rước xe hoa Takayama nằm trong hồ sơ UNESCO “Yama, Hoko, Yatai” (2016).",
      "Từ 1/4/2026, vé Takayama Jinya tăng lên 500 JPY.",
    ],
    travelTips: [
      "Đi chợ sáng Miyagawa trước, rồi vào phố Sanmachi trước 09:30 khi xe đoàn chưa tới.",
      "Takayama Jinya mở 08:45–17:00 (tháng 4–10) và 08:45–16:30 (tháng 11–3), nghỉ dịp năm mới.",
      "Thử bò Hida nướng xiên ở quầy ven phố, và mua sake theo ly nhỏ ở các lò còn mở cửa.",
    ],
    bestTime: "Tháng 4 và 10",
    visitDuration: "Nửa ngày",
    ticket: "Phố cổ miễn phí; Takayama Jinya 500 JPY (từ 1/4/2026; học sinh THPT trở xuống miễn phí)",
    openingHours: "Cả ngày; Takayama Jinya 08:45–17:00 (tháng 4–10), 08:45–16:30 (tháng 11–3)",
    badges: ["popular", "verified"],
    tags: ["phố cổ", "nhà cổ", "chợ", "rượu gạo", "lễ hội"],
    nearby: ["shirakawa-go", "kamikochi"],
    sourceUrl: "https://jinya.gifu.jp/",
    verifiedAt: "2026-12-03",
    featured: true,
  },
];

export const gifuProvince: ProvinceEditorial = {
  slug: "gifu",
  summary: "Tỉnh núi giữa lòng Nhật Bản, từ phố gỗ Takayama và làng mái tranh Shirakawa-gō đến sông Nagara nơi người ta còn đánh cá bằng chim cốc.",
  story:
    "Gifu chia làm hai nửa rõ rệt. Phía bắc là Hida, vùng núi cao tuyết dày, nơi thợ mộc nổi tiếng cả nước và nơi có Takayama, Shirakawa-gō, suối nước nóng Okuhida. Phía nam là Mino, đồng bằng sông ngòi quanh thành phố Gifu, với nghề làm giấy washi, dao Seki và đánh cá bằng chim cốc trên sông Nagara vào mùa hè. Từ Nagoya chỉ khoảng hai tiếng tàu là tới Takayama, nhưng cảm giác như đã đi rất xa. Mùa đông khó đi nhưng đẹp nhất; mùa thu lá đỏ trên núi Hida cũng đáng một chuyến riêng.",
  bestTime: "Tháng 4, 10–11 và 1–2",
  specialties: ["Bò Hida", "Mì ramen Takayama", "Bánh gohei-mochi"],
};
