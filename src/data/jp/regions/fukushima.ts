import type { Destination, ProvinceContent } from "@/lib/types";

type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const fukushimaDestinations: Destination[] = [
  {
    id: "ouchi-juku",
    slug: "ouchi-juku",
    provinceSlug: "fukushima",
    name: "Làng trạm Ōuchi-juku",
    nameEn: "Ouchi-juku",
    type: "village",
    lng: 139.86066,
    lat: 37.33363,
    summary: "Trạm dừng chân thời Edo trên đường núi Aizu, hai hàng nhà mái tranh dày dọc một con phố đất.",
    story:
      "Thời Edo, Ōuchi-juku là một trạm nghỉ trên tuyến đường nối Aizu với Nikkō và Edo, nơi lữ khách và đoàn chở hàng dừng chân qua đêm. Sang thời Minh Trị, đường mới đi vòng nơi khác, làng bị bỏ quên, và chính vì vậy mà những ngôi nhà mái tranh dày còn đứng nguyên hai bên con phố thẳng, có mương nước trong chảy dọc. Hôm nay gần như nhà nào cũng là tiệm: bán bánh nướng, đồ thủ công, và nhất là negi soba — mì soba ăn bằng một cọng hành boa rô dài thay đũa. Leo lên bậc đá ở cuối phố để nhìn xuống cả hai dãy mái tranh; đó là tấm ảnh mà ai đến cũng chụp. Mùa đông tuyết phủ trắng mái, và vào lễ hội tuyết tháng 2, đèn lồng tuyết được thắp dọc con phố.",
    facts: [
      "Ōuchi-juku là Khu bảo tồn quần thể kiến trúc truyền thống quan trọng (từ năm 1981).",
      "Làng là trạm nghỉ trên tuyến Aizu-Nishi Kaidō thời Edo.",
      "Lễ hội tuyết Ōuchi-juku diễn ra vào tháng 2 hằng năm, có đèn lồng tuyết và pháo hoa.",
      "Mì negi soba ăn bằng một cọng hành dài thay cho đũa.",
    ],
    travelTips: [
      "Phần lớn cửa tiệm mở khoảng 09:00–16:00 và giờ thay đổi theo thời tiết — đến giữa buổi sáng.",
      "Từ ga Yunokami-Onsen (tuyến Aizu) đi taxi hoặc xe buýt mùa vụ khoảng 15–20 phút; đi xe riêng thì phí đỗ xe trả tiền mặt.",
      "Mùa đông đường được dọn tuyết nhưng phải dùng lốp tuyết; dịp lễ hội tuyết bãi đỗ đầy sớm, nên đi tàu.",
    ],
    bestTime: "Tháng 10 và tháng 2",
    visitDuration: "2 giờ",
    ticket: "",
    openingHours: "Cả ngày; phần lớn cửa tiệm mở khoảng 09:00–16:00",
    badges: ["popular"],
    tags: ["làng cổ", "mái tranh", "tuyết", "nhà cổ"],
    nearby: ["tsuruga-castle"],
    sourceUrl: "https://ouchi-juku.com/",
    verifiedAt: "2026-12-03",
    featured: true,
  },
  {
    id: "tsuruga-castle",
    slug: "tsuruga-castle",
    provinceSlug: "fukushima",
    name: "Thành Tsuruga (Aizu-Wakamatsu)",
    nameEn: "Tsuruga Castle",
    type: "palace",
    lng: 139.92977,
    lat: 37.48774,
    summary: "Toà thành ngói đỏ duy nhất Nhật Bản, nơi phiên Aizu cầm cự một tháng trong chiến tranh Boshin năm 1868.",
    story:
      "Tsuruga-jō, người địa phương gọi là thành Aizu-Wakamatsu, là nơi phiên Aizu trung thành với Mạc phủ đứng trận cuối cùng của mình. Năm 1868, trong chiến tranh Boshin, quân triều đình vây thành khoảng một tháng, nã pháo đến mức tháp thành thủng lỗ chỗ, và Aizu đầu hàng. Trong lúc vây, 19 thiếu niên của đội Bạch Hổ (Byakkotai) trên đồi Iimori tưởng thành đã cháy nên tự sát — câu chuyện người Aizu vẫn kể cho đến hôm nay. Tháp thành bị dỡ năm 1874, dựng lại bằng bê tông năm 1965, và năm 2011 được lợp lại bằng ngói tráng men đỏ như thời Edo — giờ là tháp thành duy nhất ở Nhật có mái ngói đỏ. Bên trong là bảo tàng lịch sử Aizu; tầng trên cùng nhìn ra cả lòng chảo và núi Bandai.",
    facts: [
      "Năm 1868 thành bị vây khoảng một tháng trong chiến tranh Boshin.",
      "Tháp thành bị dỡ năm 1874 và dựng lại năm 1965.",
      "Từ năm 2011 tháp được lợp ngói đỏ, là tháp thành duy nhất ở Nhật có mái ngói đỏ.",
      "Đội thiếu niên Bạch Hổ tự sát trên đồi Iimori trong trận chiến Aizu.",
    ],
    travelTips: [
      "Mua vé chung 520 JPY để xem cả trà thất Rinkaku trong khuôn viên thành.",
      "Đi xe buýt vòng Haikara-san hoặc Akabe từ ga Aizu-Wakamatsu, xuống trạm Tsurugajō Iriguchi.",
      "Kết hợp với đồi Iimori (đội Bạch Hổ) và Ōuchi-juku trong một chuyến hai ngày quanh Aizu.",
    ],
    bestTime: "Tháng 4 và 10–11",
    visitDuration: "1,5 giờ",
    ticket: "410 JPY (trẻ em 150 JPY); vé chung với trà thất Rinkaku 520 JPY, vé chung ba điểm 730 JPY",
    openingHours: "08:30–17:00 (vào lần cuối 16:30); mở cửa mọi ngày",
    badges: ["popular", "verified"],
    tags: ["thành cổ", "lịch sử", "bảo tàng", "hoa anh đào"],
    nearby: ["ouchi-juku"],
    sourceUrl: "https://www.tsurugajo.com/tsurugajo/",
    verifiedAt: "2026-12-03",
    featured: true,
  },
];

export const fukushimaProvince: ProvinceEditorial = {
  slug: "fukushima",
  summary: "Tỉnh rộng thứ ba Nhật Bản: thành phố samurai Aizu, làng mái tranh Ōuchi-juku và vùng hồ quanh núi Bandai.",
  story:
    "Fukushima được chia làm ba vùng rõ rệt: Hamadōri ven biển Thái Bình Dương, Nakadōri ở giữa với các thành phố lớn, và Aizu trong núi phía tây. Với người đi chơi, Aizu là trái tim: thành Tsuruga ngói đỏ, câu chuyện đội Bạch Hổ, làng trạm Ōuchi-juku và những quán rượu sake lâu đời. Phía bắc là núi Bandai, núi lửa mà vụ phun trào năm 1888 tạo nên vùng hồ Urabandai, trong đó có cụm hồ Goshikinuma đổi màu theo khoáng chất. Vùng ven biển vẫn đang hồi phục sau sự cố hạt nhân năm 2011, còn phần lớn tỉnh đi lại bình thường từ lâu. Ăn ở đây là ramen Kitakata sợi dẹt, mì negi soba và canh kozuyu của Aizu.",
  bestTime: "Tháng 4–5 và 10",
  specialties: ["Mì ramen Kitakata", "Mì negi soba Ōuchi-juku", "Canh kozuyu Aizu"],
};
