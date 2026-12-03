import type { Destination, ProvinceContent } from "@/lib/types";

type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const kochiDestinations: Destination[] = [
  {
    id: "katsurahama",
    slug: "katsurahama",
    provinceSlug: "kochi",
    name: "Bãi biển Katsurahama",
    nameEn: "Katsurahama Beach",
    type: "beach",
    lng: 133.57446,
    lat: 33.49711,
    summary: "Bãi cát cong giữa hai mũi đá nhìn ra Thái Bình Dương, nơi tượng Sakamoto Ryōma đứng ngóng biển.",
    story:
      "Katsurahama là vòng cung cát nằm giữa hai mũi Ryūzu và Ryūō ở mũi bán đảo Urado, phía nam thành phố Kōchi, sau lưng là rừng thông. Từ xưa đây đã là chỗ ngắm trăng nổi tiếng của vùng Tosa, đến mức dân ca Yosakoi-bushi cũng nhắc tên. Trên mũi Ryūzu, tượng đồng Sakamoto Ryōma — người con Tosa góp tay lật đổ Mạc phủ cuối thời Edo — khoanh tay nhìn thẳng ra Thái Bình Dương. Sóng ở đây vỗ mạnh và đổi chiều bất ngờ, nên cấm tắm biển; người ta đến để đi dạo, ngồi trên cát nghe sóng. Đi theo lối nhỏ lên mũi Ryūō đến đền Watatsumi trên mỏm đá, ngoảnh lại là cả vòng cung bãi biển.",
    facts: [
      "Tượng Sakamoto Ryōma cao 5,3 m, kể cả bệ là 13,5 m.",
      "Katsurahama từ lâu được gọi là “danh thắng ngắm trăng” của Tosa.",
      "Bãi biển nằm giữa hai mũi Ryūzu và Ryūō, ở đầu bán đảo Urado.",
      "Biển ở đây cấm tắm vì sóng mạnh và thay đổi thất thường.",
    ],
    travelTips: [
      "Xe buýt Tosaden từ Minami-Harimayabashi đến bến cuối Katsurahama khoảng 30 phút, rồi đi bộ 5 phút ra biển.",
      "Thứ Bảy, Chủ nhật và ngày lễ có hướng dẫn viên tình nguyện miễn phí lúc 10:30 và 13:30, tập trung ở trạm thông tin Katsurahama.",
      "Bảo tàng Sakamoto Ryōma trên đồi sau bãi biển thu phí riêng; xem triển lãm đang mở trước khi lên.",
    ],
    bestTime: "Tháng 3–5 và 9–11",
    visitDuration: "1,5 giờ",
    ticket: "",
    openingHours: "Cả ngày; bãi đỗ xe 08:30–18:00 (500 JPY, cổng mở 06:00–22:30)",
    badges: ["popular", "verified"],
    tags: ["bãi biển", "lịch sử", "viewpoint", "rừng thông", "bờ biển"],
    nearby: ["shimanto-river"],
    sourceUrl: "https://kochi-tabi.jp/kanko/dtl.php?ID=702",
    verifiedAt: "2026-12-03",
    featured: true,
  },
  {
    id: "shimanto-river",
    slug: "shimanto-river",
    provinceSlug: "kochi",
    name: "Sông Shimanto và cầu chìm Sada",
    nameEn: "Shimanto River (Sada Chinkabashi)",
    type: "bridge",
    lng: 132.88566,
    lat: 33.01543,
    summary: "Con sông dài nhất Shikoku, nổi tiếng vì nước trong và những cây cầu chìm không lan can để lũ tràn qua.",
    story:
      "Shimanto dài 196 km, uốn lượn qua núi rừng phía tây Kōchi trước khi ra biển ở Shimanto-shi, và dòng chính không có con đập lớn nào chặn ngang. Người Nhật gọi nó là “dòng nước trong cuối cùng”. Thứ làm nên dáng sông là những cây cầu chìm (chinkabashi): cầu bê tông thấp sát mặt nước, không có lan can, để mùa lũ nước cứ thế tràn qua mà không cuốn cầu đi. Cầu Sada là cây dài nhất và gần cửa sông nhất, dài 291,6 m, trụ cầu sơn xanh. Đứng giữa cầu nhìn dòng nước xanh lục chảy dưới chân, thỉnh thoảng một chiếc xe hơi bò qua từ tốn, bạn hiểu vì sao người ta đi cả quãng đường xa đến đây chỉ để đứng.",
    facts: [
      "Sông Shimanto dài 196 km, dài nhất Shikoku.",
      "Theo Bộ Đất đai Nhật Bản, sông có 47 cầu chìm tính cả dòng chính và các nhánh.",
      "Cầu chìm Sada dài 291,6 m, là cây dài nhất và nằm xa nhất về hạ lưu.",
      "Cầu chìm không có lan can để nước lũ tràn qua mà không đánh sập cầu.",
    ],
    travelTips: [
      "Cầu không có lan can và xe vẫn chạy qua: giữ trẻ nhỏ sát bên, nhường xe và đừng đứng chụp ảnh giữa làn đường.",
      "Từ ga Nakamura đi xe khoảng 20 phút; hầm Sada trên đường vào đang sửa, đi một làn luân phiên đến 10/12/2026.",
      "Có thuyền mái che chạy dưới cầu Sada khoảng 50 phút, phải gọi đặt trước; dịp Tuần lễ Vàng và Obon cầu hạn chế xe.",
    ],
    bestTime: "Tháng 4–6 và 10–11",
    visitDuration: "2 giờ",
    ticket: "",
    openingHours: "Cả ngày",
    badges: ["hidden-gem", "verified"],
    tags: ["sông", "cầu", "yên tĩnh", "xa xôi", "đạp xe"],
    nearby: ["katsurahama"],
    sourceUrl: "https://www.shimanto-kankou.com/kanko/shimanto-river/shimantoriver.html",
    verifiedAt: "2026-12-03",
  },
];

export const kochiProvince: ProvinceEditorial = {
  slug: "kochi",
  summary: "Tỉnh phía nam Shikoku nhìn ra Thái Bình Dương, quê của Sakamoto Ryōma, cá ngừ nướng rơm và sông Shimanto.",
  story:
    "Kōchi quay mặt ra Thái Bình Dương, sau lưng là dãy núi chắn ngang Shikoku, nên từ xưa người Tosa nổi tiếng thẳng tính, uống rượu khoẻ và không ngại đi ngược. Sakamoto Ryōma là con của đất này, và tên ông ở khắp nơi, từ sân bay đến tượng đồng trên bãi Katsurahama. Ở thành phố Kōchi, sáng Chủ nhật có chợ phiên dọc đại lộ Otesuji dưới chân thành, và quán ăn chung Hirome Ichiba đông từ trưa đến khuya với món cá ngừ katsuo nướng rơm. Tháng 8, cả thành phố nhảy Yosakoi trên phố. Còn đi xa về phía tây là sông Shimanto, nơi thời gian chậm hẳn lại.",
  bestTime: "Tháng 3–5 và 8–11",
  specialties: ["Cá ngừ katsuo nướng rơm (warayaki tataki)", "Sushi rau núi (inaka-zushi)", "Mâm tiệc sawachi"],
};
