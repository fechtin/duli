import type { Destination, ProvinceContent } from "@/lib/types";

type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const aichiDestinations: Destination[] = [
  {
    id: "nagoya-castle",
    slug: "nagoya-castle",
    provinceSlug: "aichi",
    name: "Thành Nagoya",
    nameEn: "Nagoya Castle",
    type: "palace",
    lng: 136.8992,
    lat: 35.1856,
    summary: "Thành của nhà Tokugawa với đôi cá chép vàng trên nóc; tháp chính đang đóng cửa, nhưng cung Honmaru dựng lại bằng gỗ thì mở cho khách vào.",
    story:
      "Tokugawa Ieyasu cho xây thành Nagoya từ năm 1610 để giữ con đường giữa Edo và Kyoto, rồi giao cho con trai Yoshinao. Tháp chính và cung Honmaru cháy rụi trong trận không kích tháng 5/1945; tháp được dựng lại bằng bê tông năm 1959, với đôi shachihoko mạ vàng trên nóc. Từ tháng 5/2018 tháp đóng cửa vì không đủ an toàn trước động đất, chờ dự án dựng lại bằng gỗ, và đến nay vẫn chưa có lịch mở lại. Điều đáng đến bây giờ là cung Honmaru: dựng lại bằng gỗ bách Nhật theo bản vẽ và ảnh chụp trước chiến tranh, mở cửa hoàn toàn năm 2018. Bên trong là những phòng chiếu tatami nối nhau, vách cửa lùa vẽ hổ báo trên nền vàng, trần gỗ chạm, còn thơm mùi gỗ mới. Bạn vẫn đứng dưới chân tháp để chụp ảnh được, chỉ là không lên trên.",
    facts: [
      "Thành được khởi công năm 1610 theo lệnh Tokugawa Ieyasu.",
      "Tháp chính và cung Honmaru bị thiêu huỷ trong trận không kích tháng 5/1945.",
      "Tháp chính bê tông dựng lại năm 1959 đã đóng cửa từ tháng 5/2018.",
      "Cung Honmaru dựng lại bằng gỗ và mở cửa toàn bộ năm 2018.",
      "Từ 1/10/2026 vé vào thành tăng từ 500 lên 1.000 JPY.",
    ],
    travelTips: [
      "Vé chung đã gồm cung Honmaru; vào cung trước 16:00 và đi từ cổng chính hay cổng đông tới cửa cung mất khoảng 10 phút.",
      "Đến lúc 09:00 khi mở cửa: cung Honmaru có thể giới hạn người vào khi đông.",
      "Đi tàu điện ngầm tuyến Meijō, xuống ga Nagoyajō rồi đi bộ vài phút tới cổng đông.",
    ],
    bestTime: "Tháng 3–4 và 11",
    visitDuration: "2 giờ",
    ticket: "1.000 JPY (từ 1/10/2026; học sinh THCS trở xuống miễn phí); tháp chính đóng cửa",
    openingHours:
      "09:00–16:30; cung Honmaru và kho báu Nishinomaru vào đến 16:00; nghỉ 29/12–1/1; giờ kéo dài vào mùa lễ hội xuân, thu",
    badges: ["popular", "verified"],
    tags: ["thành cổ", "cung điện", "kiến trúc gỗ", "lịch sử", "hoa anh đào"],
    nearby: ["atsuta-jingu", "inuyama-castle"],
    sourceUrl: "https://www.nagoyajo.city.nagoya.jp/info/fee/",
    verifiedAt: "2026-12-03",
    featured: true,
  },
  {
    id: "atsuta-jingu",
    slug: "atsuta-jingu",
    provinceSlug: "aichi",
    name: "Đền Atsuta Jingū",
    nameEn: "Atsuta Jingu",
    type: "temple",
    lng: 136.9087,
    lat: 35.1283,
    summary: "Đền Thần đạo lớn giữa rừng long não ở nam Nagoya, nơi tương truyền giữ thanh kiếm Kusanagi, một trong ba thần khí của Hoàng gia.",
    story:
      "Atsuta là một trong những đền được kính trọng nhất Nhật Bản, vì tương truyền nơi đây giữ thanh kiếm Kusanagi — một trong ba thần khí của Hoàng gia, chưa ai ngoài thần quan được nhìn thấy. Theo truyền thống, đền được lập năm 113 khi công chúa Miyasu đem thanh kiếm của hoàng tử Yamato Takeru về thờ. Lối vào là con đường sỏi dưới tán long não cổ thụ, vài cây được cho là hơn nghìn năm tuổi. Dọc đường có đoạn tường đất mái ngói gọi là Nobunaga-bei, do Oda Nobunaga cúng sau chiến thắng Okehazama năm 1560. Đền rộng và yên ngay giữa thành phố; buổi sáng, bạn chỉ nghe tiếng sỏi dưới chân và tiếng chim trên cây.",
    facts: [
      "Thần thể của đền là thanh kiếm Kusanagi, không bao giờ đem ra trưng bày.",
      "Theo truyền thống, đền được lập năm 113.",
      "Tường Nobunaga-bei do Oda Nobunaga dâng cúng sau trận Okehazama năm 1560.",
      "Bảo tàng kiếm Kusanagi-kan trong khuôn viên trưng bày đao kiếm do người dân dâng cúng qua nhiều thế kỷ.",
    ],
    travelTips: [
      "Đi tàu Meitetsu tới ga Jingū-mae (3 phút tới cổng đông) hoặc tàu điện ngầm Meijō tới ga Jingū-nishi (7 phút tới cổng tây).",
      "Vào sân đền miễn phí; Bảo tàng và Kusanagi-kan mỗi nơi 500 JPY, vé chung 800 JPY, mở 09:00–16:30.",
      "Ăn trưa cơm lươn hitsumabushi ở khu gần đền, nhưng đến trước giờ mở bán vì quán xếp hàng dài.",
    ],
    bestTime: "Quanh năm",
    visitDuration: "1,5 giờ",
    ticket:
      "Vào sân miễn phí; Bảo tàng 500 JPY, Kusanagi-kan 500 JPY (học sinh 200 JPY), vé chung 800 JPY",
    openingHours:
      "Cả ngày; Bảo tàng và Kusanagi-kan 09:00–16:30 (vào đến 16:00), nghỉ vài ngày quanh thứ Năm cuối mỗi tháng và 25–31/12",
    badges: ["popular"],
    tags: ["Thần đạo", "rừng", "cây cổ thụ", "lịch sử", "truyền thuyết"],
    nearby: ["nagoya-castle"],
    sourceUrl: "https://www.nagoya-info.jp/spot/detail/66/",
    verifiedAt: "2026-12-03",
  },
  {
    id: "inuyama-castle",
    slug: "inuyama-castle",
    provinceSlug: "aichi",
    name: "Thành Inuyama",
    nameEn: "Inuyama Castle",
    type: "palace",
    lng: 136.9392,
    lat: 35.3883,
    summary: "Một trong năm thành có tháp chính là quốc bảo, tháp gỗ nguyên bản đứng trên vách đá nhìn xuống sông Kiso.",
    story:
      "Khác thành Nagoya, tháp chính Inuyama là đồ thật: một trong mười hai tháp thành còn nguyên từ thời trước Minh Trị, và một trong năm tháp được xếp hạng quốc bảo. Thành đứng trên gò đá sát sông Kiso, nên còn có tên Hakutei-jō, mượn từ bài thơ Bạch Đế Thành của Lý Bạch. Từ thời Edo đến tận năm 2004, thành thuộc sở hữu riêng của dòng họ Naruse, rồi mới chuyển cho một quỹ quản lý. Bên trong là cầu thang gỗ dốc đứng, sàn gỗ bóng mòn vì chân người, và tầng trên cùng có hành lang hẹp đi vòng bên ngoài. Đứng trên đó, nhìn sông Kiso uốn qua đồng bằng và dãy núi ở phía bắc, bạn hiểu vì sao người ta xây thành chỗ này. Dưới chân thành là phố cũ với nhà gỗ và quầy ăn vặt, đủ cho một buổi chiều.",
    facts: [
      "Tháp chính Inuyama là một trong năm tháp thành được xếp hạng quốc bảo.",
      "Dòng họ Naruse sở hữu riêng thành đến năm 2004.",
      "Tên Hakutei-jō (Bạch Đế Thành) lấy từ thơ Lý Bạch.",
      "Từ 4/1 đến 28/2/2027 một phần tầng 4 và hành lang ngoài đóng để sửa lan can; tháp vẫn mở.",
    ],
    travelTips: [
      "Đi tàu Meitetsu từ Nagoya tới ga Inuyama-yuen hoặc Inuyama, rồi đi bộ khoảng 15–20 phút.",
      "Cầu thang trong tháp rất dốc và phải tháo giày: mặc đồ dễ leo, xách túi gọn.",
      "Đến lúc 09:00; cuối tuần đông, thành có thể hạn chế người vào và phải xếp hàng.",
    ],
    bestTime: "Tháng 3–4 và 11",
    visitDuration: "1,5–2 giờ",
    ticket: "1.000 JPY (tiểu học và THCS 200 JPY)",
    openingHours: "09:00–17:00 (vào đến 16:30); nghỉ 29–31/12",
    badges: ["popular", "verified"],
    tags: ["thành cổ", "quốc bảo", "kiến trúc gỗ", "sông", "viewpoint"],
    nearby: ["nagoya-castle"],
    sourceUrl: "https://inuyama-castle.jp/guide/",
    verifiedAt: "2026-12-03",
    featured: true,
  },
];

export const aichiProvince: ProvinceEditorial = {
  slug: "aichi",
  summary: "Quê của ba vị tướng thống nhất Nhật Bản, nay là đất công nghiệp quanh Nagoya với một nền ẩm thực rất riêng.",
  story:
    "Oda Nobunaga, Toyotomi Hideyoshi và Tokugawa Ieyasu đều sinh ra ở vùng đất nay là Aichi. Nagoya, thành phố lớn thứ tư Nhật Bản, lớn lên quanh thành của nhà Tokugawa; ngày nay quanh nó là nhà máy ô tô, đồ gốm Seto và cảng biển. Người Nagoya ăn đậm vị: miso đỏ trong mì udon và thịt cốt lết, cơm lươn hitsumabushi ăn theo ba cách, cánh gà tebasaki tẩm tiêu. Nhiều người chỉ đi ngang Nagoya trên tàu Shinkansen, nhưng một hai ngày ở đây đủ cho thành Nagoya, đền Atsuta và tháp thành gỗ thật ở Inuyama. Mùa xuân và mùa thu dễ chịu nhất; mùa hè Nagoya nóng và ẩm.",
  bestTime: "Tháng 3–5 và 10–11",
  specialties: ["Cơm lươn hitsumabushi", "Cánh gà tebasaki", "Mì miso nikomi udon"],
};
