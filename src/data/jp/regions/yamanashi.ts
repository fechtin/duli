import type { Destination, ProvinceContent } from "@/lib/types";

type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const yamanashiDestinations: Destination[] = [
  {
    id: "chureito-pagoda",
    slug: "chureito-pagoda",
    provinceSlug: "yamanashi",
    name: "Tháp Chūreitō (công viên Arakurayama Sengen)",
    nameEn: "Chureito Pagoda",
    type: "viewpoint",
    lng: 138.80139,
    lat: 35.50119,
    summary: "Tháp năm tầng màu son trên sườn núi Arakura, khung cảnh tháp, hoa anh đào và núi Phú Sĩ in trên vô số tấm bưu thiếp.",
    story:
      "Chūreitō trông như một ngôi chùa tháp, nhưng thật ra là đài tưởng niệm bằng bê tông dựng đầu những năm 1960 cho người Fujiyoshida chết trong chiến tranh. Từ chân núi, bạn leo 398 bậc thang, hoặc đi đường dốc thoai thoải khoảng 15–20 phút, lên tới đài ngắm phía sau tháp. Từ đó tháp đỏ đứng phía trước, thành phố ở dưới, và Phú Sĩ chiếm trọn nền trời. Mùa xuân có khoảng 650 cây anh đào Somei-Yoshino nở quanh tháp, mùa thu là lá đỏ. Lượng khách tăng nhanh đến mức tháng 2/2026 thành phố quyết định không tổ chức lễ hội hoa anh đào để giảm tải cho khu dân cư bên dưới. Khung cảnh vẫn ở đó, chỉ là bạn nên đến như một người khách biết điều.",
    facts: [
      "Chūreitō là đài tưởng niệm người chết trận của Fujiyoshida, không phải chùa Phật giáo.",
      "Cầu thang Sakuya-hime lên đài ngắm có 398 bậc.",
      "Quanh tháp có khoảng 650 cây anh đào Somei-Yoshino.",
      "Thành phố Fujiyoshida không tổ chức lễ hội hoa anh đào năm 2026 vì quá tải khách.",
    ],
    travelTips: [
      "Đến lúc bình minh: trời trong nhất, nắng sớm chiếu thẳng vào mặt Phú Sĩ, và đài ngắm chưa phải xếp hàng.",
      "Từ ga Shimoyoshida đi bộ 10–15 phút qua khu dân cư; đừng vào sân nhà, đừng đỗ xe dọc đường, dùng nhà vệ sinh công cộng.",
      "Mang giày đi bộ và nước; mùa hoa cuối tuần bãi đỗ xe miễn phí kín từ buổi sáng.",
    ],
    bestTime: "Tháng 4 và 11",
    visitDuration: "1,5 giờ",
    ticket: "",
    openingHours: "Cả ngày",
    badges: ["popular", "verified"],
    tags: ["viewpoint", "hoa anh đào", "tháp", "tưởng niệm", "lá đỏ"],
    nearby: ["lake-kawaguchi"],
    sourceUrl: "https://www.yamanashi-kankou.jp/kankou/spot/p1_4919.html",
    verifiedAt: "2026-12-03",
    featured: true,
  },
  {
    id: "lake-kawaguchi",
    slug: "lake-kawaguchi",
    provinceSlug: "yamanashi",
    name: "Hồ Kawaguchi (Kawaguchiko)",
    nameEn: "Lake Kawaguchi",
    type: "lake",
    lng: 138.755,
    lat: 35.513,
    summary: "Hồ dễ đến nhất trong Ngũ Hồ Phú Sĩ, nơi bờ bắc nhìn thẳng sang núi Phú Sĩ phản chiếu trên mặt nước.",
    story:
      "Kawaguchiko là hồ đông khách nhất trong năm hồ dưới chân phía bắc Phú Sĩ, vì có ga tàu, xe buýt từ Tokyo và nhà trọ suối nước nóng ngay ven hồ. Hokusai từng vẽ ngọn núi soi bóng trên mặt hồ này trong bộ tranh Ba mươi sáu cảnh Phú Sĩ. Bờ nam có thị trấn và cáp treo lên núi Tenjō; bờ bắc, quanh công viên Ōishi, là chỗ nhìn Phú Sĩ qua mặt nước, với vườn oải hương đầu hè và cỏ kochia đỏ mùa thu. Thuê xe đạp chạy vòng bờ bắc vào sáng sớm là cách tôi thích nhất: mặt hồ lặng, núi in bóng rõ, đường còn vắng xe đoàn. Mùa đông trời trong và lạnh, Phú Sĩ phủ tuyết hiện ra gần như cả ngày.",
    facts: [
      "Hồ Kawaguchi là một thành phần của Di sản Thế giới “Phú Sĩ – nơi thờ phụng và nguồn cảm hứng nghệ thuật” (2013).",
      "Bức “Kōshū Misaka suimen” của Hokusai vẽ bóng Phú Sĩ trên mặt hồ Kawaguchi.",
      "Kawaguchiko là một trong Ngũ Hồ Phú Sĩ, cùng Yamanaka, Sai, Shōji và Motosu.",
      "Năm 2024 thị trấn từng dựng tấm chắn trước một cửa hàng tiện lợi gần ga vì khách đứng giữa đường chụp Phú Sĩ.",
    ],
    travelTips: [
      "Chụp Phú Sĩ thì đứng trên vỉa hè: không bước xuống lòng đường, không vào đất tư, mang rác về.",
      "Công viên Ōishi rất hay kẹt xe mùa cao điểm; đi xe buýt vòng quanh hồ hoặc đạp xe, đừng đỗ xe dọc đường.",
      "Phú Sĩ hiện rõ nhất vào sáng sớm mùa đông; trưa hè mây thường che kín đỉnh.",
    ],
    bestTime: "Tháng 11–2 và 4",
    visitDuration: "Nửa ngày",
    ticket: "",
    openingHours: "Cả ngày",
    badges: ["unesco", "popular", "verified"],
    tags: ["hồ", "núi", "phản chiếu", "UNESCO", "đường ven hồ"],
    nearby: ["chureito-pagoda"],
    sourceUrl: "https://fujisan.ne.jp/news/6746/",
    verifiedAt: "2026-12-03",
    featured: true,
  },
];

export const yamanashiProvince: ProvinceEditorial = {
  slug: "yamanashi",
  summary: "Tỉnh nằm dưới chân phía bắc núi Phú Sĩ, với năm hồ, vườn nho và những góc nhìn Phú Sĩ quen thuộc nhất.",
  story:
    "Phần lớn những bức ảnh Phú Sĩ bạn từng thấy được chụp từ Yamanashi: tháp Chūreitō, mặt hồ Kawaguchi, làng Oshino. Tỉnh nằm trọn trong núi, cách Tokyo khoảng hai tiếng xe buýt, nên rất nhiều người chỉ đi về trong ngày. Phía trong là bồn địa Kōfu, đất của dòng họ Takeda thời Chiến Quốc, nay trồng nho, đào và làm vang từ giống nho Kōshū. Ngủ lại một đêm ở ven hồ thì bạn có Phú Sĩ lúc bình minh, trước khi xe đoàn tới. Mùa đông lạnh và khô, nhưng đó lại là mùa núi lộ ra rõ nhất.",
  bestTime: "Tháng 11–2 và 4",
  specialties: ["Mì hōtō", "Mì udon Yoshida", "Bánh shingen-mochi"],
};
