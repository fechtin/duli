import type { Destination, ProvinceContent } from "@/lib/types";

type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const aomoriDestinations: Destination[] = [
  {
    id: "hirosaki-castle",
    slug: "hirosaki-castle",
    provinceSlug: "aomori",
    name: "Thành Hirosaki",
    nameEn: "Hirosaki Castle",
    type: "palace",
    lng: 140.46366,
    lat: 40.60793,
    summary: "Toà thành ba tầng còn nguyên từ thời Edo giữa công viên khoảng 2.600 cây anh đào, nay đang được kéo trở về nền đá cũ.",
    story:
      "Tháp thành Hirosaki dựng năm 1810, là một trong mười hai tháp thành thời Edo còn đứng đến hôm nay, nhỏ thôi nhưng là đồ thật chứ không phải bê tông dựng lại. Năm 2015, để sửa bức tường đá đang phình ra, người ta kéo nguyên toà tháp nặng khoảng 400 tấn đi chừng 70 mét vào giữa sân trong. Tháng 7/2026 bắt đầu cuộc kéo ngược về, có cả đợt mời người dân cầm dây cùng kéo; vì nền móng hư hỏng hơn dự tính, thành phố dời mốc về đúng vị trí sang tháng 3/2027. Bên ngoài khu tháp là công viên rộng với hào nước, cổng gỗ và khoảng 2.600 cây anh đào. Cuối tháng 4, cánh hoa rụng phủ kín mặt hào thành một tấm thảm hồng mà người Hirosaki gọi là “bè hoa”.",
    facts: [
      "Tháp thành hiện tại dựng năm 1810, thuộc nhóm 12 tháp thành thời Edo còn tồn tại.",
      "Năm 2015 tháp được kéo đi khoảng 70 mét để sửa tường đá bên dưới.",
      "Theo lịch thành phố công bố 28/10/2026, tháp về vị trí cũ trong tháng 3/2027 và được cố định lên nền khoảng mùa thu 2027.",
      "Bên trong tháp đóng cửa từ 24/11/2025, dự kiến đến hết năm tài khoá 2032.",
      "Công viên Hirosaki có khoảng 2.600 cây anh đào; lễ hội hoa diễn ra cuối tháng 4 đến đầu tháng 5.",
    ],
    travelTips: [
      "Đừng đến để vào trong tháp: tháp đang đóng nhiều năm, nhưng nhìn từ ngoài thì đây là dịp hiếm thấy một toà thành đang “đi đường”.",
      "Mùa hoa, khu thu phí mở đến 21:00 — dạo hào lúc đèn lên rồi vào sau khi đoàn khách về.",
      "Từ 24/11 đến 31/3 khu Honmaru không thu vé; mang giày chống trơn vì tuyết dày, và đến trong tháng 2 để xem lễ hội đèn tuyết.",
    ],
    bestTime: "Cuối tháng 4–đầu tháng 5 và tháng 11",
    visitDuration: "2 giờ",
    ticket: "Công viên miễn phí; khu Honmaru/Kita-no-kuruwa 320 JPY (trẻ em 100 JPY), vé chung có vườn Fujita và vườn thực vật 520 JPY; 24/11–31/3 miễn phí",
    openingHours:
      "Công viên mở cả ngày; khu Honmaru 09:00–17:00 (1/4–23/11, mùa lễ hội hoa đến 21:00); bên trong tháp đóng cửa đến khoảng năm 2032",
    badges: ["popular", "verified"],
    tags: ["thành cổ", "hoa anh đào", "lịch sử", "công viên", "lá đỏ"],
    nearby: ["nebuta-museum-warasse", "oirase-gorge"],
    sourceUrl: "https://www.hirosakipark.jp/price.html",
    verifiedAt: "2026-12-03",
    featured: true,
  },
  {
    id: "oirase-gorge",
    slug: "oirase-gorge",
    provinceSlug: "aomori",
    name: "Khe suối Oirase",
    nameEn: "Oirase Gorge",
    type: "waterfall",
    lng: 140.97895,
    lat: 40.54046,
    summary: "Con suối chảy ra từ hồ Towada, có lối đi bộ khoảng 14 km dọc thác nước, đá rêu và rừng sồi.",
    story:
      "Oirase là dòng nước duy nhất chảy ra khỏi hồ Towada, từ cửa Nenokuchi xuống Yakeyama dài khoảng 14 km. Lối đi bộ bám sát mặt nước suốt quãng đường, phần lớn bằng phẳng, nên bạn có thể đi một đoạn rồi bắt xe buýt chạy song song trên quốc lộ 102. Dọc đường có hơn chục thác, đáng nhớ nhất là thác Chōshi Ōtaki chắn ngang dòng chính — tương truyền cá không vượt lên được, nên hồ Towada từng không có cá. Đá ven suối phủ dày rêu, nước chảy nhanh mà trong, và vào tháng 10 cả khe phủ lá đỏ vàng. Tôi thích đi vào sáng sớm mùa hè, khi sương còn bám trên mặt nước và xe khách chưa đến.",
    facts: [
      "Suối dài khoảng 14 km, từ Nenokuchi bên hồ Towada đến Yakeyama.",
      "Oirase được xếp hạng Danh thắng đặc biệt và Di tích thiên nhiên quốc gia.",
      "Thác Chōshi Ōtaki là thác duy nhất nằm ngay trên dòng chính của Oirase.",
      "Năm 2026 tỉnh Aomori lần đầu cấm hoàn toàn xe cộ trên quốc lộ 102 đoạn khe suối vào ngày 13/9.",
    ],
    travelTips: [
      "Đi theo chiều ngược dòng, từ Yakeyama hoặc Ishigedo lên Nenokuchi, để thác nước luôn ở trước mặt.",
      "Đoạn Ishigedo – thác Chōshi Ōtaki khoảng 9 km là phần đẹp nhất; đi mệt thì đón xe buýt JR ở các trạm dọc đường.",
      "Mùa đông lối đi phủ tuyết và xe buýt thưa; tháng 1–2 nên đi theo tour ngắm thác băng thay vì tự đi.",
    ],
    bestTime: "Tháng 6–7 và giữa–cuối tháng 10",
    visitDuration: "Nửa ngày",
    ticket: "",
    openingHours: "Cả ngày",
    badges: ["popular"],
    tags: ["suối", "thác nước", "rừng", "lá đỏ", "đi bộ"],
    nearby: ["hirosaki-castle", "nebuta-museum-warasse"],
    sourceUrl: "https://www.pref.aomori.lg.jp/release/2026/81264.html",
    verifiedAt: "2026-12-03",
    featured: true,
  },
  {
    id: "nebuta-museum-warasse",
    slug: "nebuta-museum-warasse",
    provinceSlug: "aomori",
    name: "Bảo tàng Nebuta Warasse",
    nameEn: "Nebuta Museum Wa Rasse",
    type: "museum",
    lng: 140.73597,
    lat: 40.82957,
    summary: "Bảo tàng cạnh ga Aomori trưng bày những xe đèn nebuta khổng lồ của lễ hội tháng 8, sáng đèn quanh năm.",
    story:
      "Lễ hội Nebuta ở Aomori chỉ kéo dài từ 2 đến 7/8, nhưng ở Warasse bạn có thể đứng sát những chiếc xe đèn cao vài mét vừa diễu hành mùa hè năm đó. Mỗi chiếc là một cảnh võ tướng hay thần thoại làm bằng khung dây, dán giấy washi rồi vẽ màu, bên trong thắp đèn nên cả gian trưng bày tối mà rực lên. Lại gần sẽ thấy nét cọ, vệt sáp ngăn màu và chỗ giấy dán chồng lên nhau — những thứ đứng xa xem diễu hành không nhìn ra. Toà nhà bọc những thanh thép đỏ như rèm, đứng ngay cạnh ga JR Aomori và cầu Bay Bridge. Có giờ biểu diễn trống và điệu nhảy haneto, khi đó khách được kéo vào hô “Rassera!” cùng.",
    facts: [
      "Lễ hội Nebuta Aomori diễn ra hằng năm từ 2 đến 7/8.",
      "Lễ hội là Di sản văn hoá dân gian phi vật thể quan trọng của Nhật Bản.",
      "Tên Warasse lấy từ tiếng hô “Rassera” của người nhảy haneto.",
      "Bảo tàng đóng cửa ngày 9–10/8 để thay xe đèn trưng bày của năm mới.",
    ],
    travelTips: [
      "Từ cửa đông ga JR Aomori đi bộ khoảng 1 phút; đến cuối buổi chiều rồi đi tiếp ra cầu Bay Bridge ngắm hoàng hôn.",
      "Xem lịch biểu diễn trống và haneto trong ngày ngay ở quầy vé để canh giờ vào.",
      "Không đi được dịp lễ hội tháng 8 thì đây là cách gần nhất để thấy nebuta; nhà trọ dịp lễ hội cũng phải đặt trước nhiều tháng.",
    ],
    bestTime: "Quanh năm",
    visitDuration: "1 giờ",
    ticket: "620 JPY (THPT 460 JPY, tiểu học và THCS 260 JPY)",
    openingHours: "09:00–19:00 (tháng 5–8), 09:00–18:00 (tháng 9–4); vào lần cuối trước 30 phút; nghỉ 9–10/8, 31/12 và 1/1",
    badges: ["festival", "verified"],
    tags: ["lễ hội", "bảo tàng", "đèn lồng", "nghệ thuật dân gian"],
    nearby: ["hirosaki-castle", "oirase-gorge"],
    sourceUrl: "https://www.nebuta.jp/warasse/shisetsu/pay.html",
    verifiedAt: "2026-12-03",
  },
];

export const aomoriProvince: ProvinceEditorial = {
  slug: "aomori",
  summary: "Mũi cực bắc đảo Honshu: thành cổ giữa rừng anh đào, khe suối rêu phủ và lễ hội đèn khổng lồ tháng 8.",
  story:
    "Aomori nằm ở đầu trên cùng của Honshu, mùa đông tuyết dày nhất nước và mùa hè ngắn mà rực. Phía tây là Hirosaki, thành phố của toà thành gỗ thời Edo và vườn táo trải khắp chân núi Iwaki. Giữa tỉnh là hồ Towada và khe suối Oirase, nơi bạn đi bộ cả buổi dọc nước chảy và thác nhỏ. Thành phố Aomori ở bờ vịnh thì sống cho tuần lễ Nebuta đầu tháng 8, khi những xe đèn khổng lồ diễu qua phố. Ăn ở đây là hải sản tươi ở chợ Furukawa và mì ramen nước dùng cá cơm khô, kèm một quả táo bất kể mùa nào.",
  bestTime: "Tháng 4–5, tháng 8 và tháng 10",
  specialties: ["Cơm hải sản tự chọn (nokke-don)", "Mì ramen cá cơm khô (niboshi)", "Sò điệp nướng miso (kaiyaki miso)"],
};
