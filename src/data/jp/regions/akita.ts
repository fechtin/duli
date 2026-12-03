import type { Destination, ProvinceContent } from "@/lib/types";

type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const akitaDestinations: Destination[] = [
  {
    id: "kakunodate",
    slug: "kakunodate",
    provinceSlug: "akita",
    name: "Phố võ sĩ Kakunodate",
    nameEn: "Kakunodate Samurai District",
    type: "street",
    lng: 140.56216,
    lat: 39.59783,
    summary: "Con phố tường gỗ đen của tầng lớp võ sĩ, giữ gần như nguyên bố cục từ năm 1620, rủ đầy anh đào mỗi tháng 4.",
    story:
      "Năm 1620, nhà Ashina dựng lại thị trấn Kakunodate dưới chân núi Furushiro, chia đôi bằng một khoảnh đất trống chắn lửa: phía bắc cho võ sĩ, phía nam cho thương nhân. Bốn trăm năm sau, phố võ sĩ vẫn giữ con đường rộng, tường ván đen, cổng gỗ và những cây bách, cây thông già trong vườn. Cuối tháng 4, những cây anh đào rủ cành trổ hoa phủ lên các bờ tường đen, và dọc sông Hinokinai gần đó là đường hầm anh đào dài khoảng 2 km. Vài nhà mở cửa cho khách: nhà Aoyagi và Kawarada thu phí, nhà Iwahashi, Odano và Matsumoto vào miễn phí. Mùa thu phố đỏ lá, mùa đông tuyết đọng trên mái và cổng, và vắng đến mức nghe rõ tiếng giày mình.",
    facts: [
      "Bố cục thị trấn được nhà Ashina dựng năm 1620.",
      "Phố võ sĩ Kakunodate được chọn làm Khu bảo tồn quần thể kiến trúc truyền thống quan trọng năm 1976.",
      "Hàng anh đào rủ của phố võ sĩ được xếp hạng Di tích thiên nhiên quốc gia.",
      "Nhà Ishiguro ngừng đón khách từ 30/11/2026.",
    ],
    travelTips: [
      "Từ ga JR Kakunodate (tàu Akita Shinkansen) đi bộ khoảng 20 phút đến phố võ sĩ.",
      "Mùa hoa cuối tháng 4 rất đông: đến trước 08:00 để có con phố gần như cho riêng mình.",
      "Ghé một tiệm đồ gỗ bọc vỏ anh đào (kabazaiku) — nghề thủ công riêng của Kakunodate.",
    ],
    bestTime: "Cuối tháng 4 và cuối tháng 10–đầu tháng 11",
    visitDuration: "2–3 giờ",
    ticket: "Đi phố miễn phí; nhà Aoyagi và Kawarada thu phí riêng (Aoyagi khoảng 500 JPY), nhà Iwahashi, Odano, Matsumoto miễn phí",
    openingHours: "Phố mở cả ngày; các nhà võ sĩ chỉ mở ban ngày, giờ mỗi nhà khác nhau",
    badges: ["popular"],
    tags: ["phố cổ", "hoa anh đào", "nhà cổ", "lá đỏ", "lịch sử"],
    nearby: ["lake-tazawa"],
    sourceUrl: "https://tazawako-kakunodate.com/spots/5996/",
    verifiedAt: "2026-12-03",
    featured: true,
  },
  {
    id: "lake-tazawa",
    slug: "lake-tazawa",
    provinceSlug: "akita",
    name: "Hồ Tazawa",
    nameEn: "Lake Tazawa",
    type: "lake",
    lng: 140.66327,
    lat: 39.72484,
    summary: "Hồ sâu nhất Nhật Bản, 423,4 m, nước xanh thẫm và tượng nàng Tatsuko bằng vàng đứng bên bờ tây.",
    story:
      "Tazawa là một hồ miệng núi lửa gần tròn, sâu 423,4 m — sâu nhất Nhật Bản — nên nước có màu xanh lam thẫm mà ít hồ nào có. Truyền thuyết kể nàng Tatsuko cầu trăm ngày trăm đêm để giữ mãi nhan sắc, uống nước suối theo lời thần báo mộng rồi hoá thành rồng và lặn xuống đáy hồ. Bức tượng Tatsuko bằng đồng mạ vàng của nhà điêu khắc Funakoshi Yasutake đứng ở bờ tây từ năm 1968, đẹp nhất khi nắng chiều chiếu ngang. Hồ còn mang một câu chuyện buồn: loài cá hồi đen kunimasu chỉ sống ở đây đã tuyệt chủng sau khi người ta dẫn nước suối axit vào hồ năm 1940, rồi bất ngờ được tìm thấy lại ở hồ Saiko dưới chân Phú Sĩ năm 2010. Đường quanh hồ khoảng 20 km, thích hợp nhất là đi xe hoặc đạp xe.",
    facts: [
      "Hồ Tazawa sâu 423,4 m, là hồ sâu nhất Nhật Bản.",
      "Tượng Tatsuko do Funakoshi Yasutake tạc, hoàn thành năm 1968.",
      "Cá kunimasu tuyệt chủng ở Tazawa sau năm 1940 và được tìm lại ở hồ Saiko năm 2010.",
      "Mặt trăng mọc trên hồ Tazawa được chọn vào danh sách “Trăm cảnh trăng đẹp Nhật Bản” năm 2022.",
    ],
    travelTips: [
      "Xe buýt vòng quanh hồ từ ga JR Tazawako chỉ có vài chuyến mỗi ngày — xem giờ trước hoặc thuê xe ở ga.",
      "Đến tượng Tatsuko và cổng torii đỏ của đền Gozanoishi vào chiều muộn để có ánh sáng đẹp nhất.",
      "Kết hợp với Kakunodate cùng ngày: hai ga chỉ cách nhau khoảng 15 phút Shinkansen.",
    ],
    bestTime: "Tháng 5–10",
    visitDuration: "2 giờ",
    ticket: "",
    openingHours: "Cả ngày",
    badges: ["hidden-gem"],
    tags: ["hồ", "truyền thuyết", "viewpoint", "đạp xe"],
    nearby: ["kakunodate"],
    sourceUrl: "https://www.tohokukanko.jp/attractions/detail_1604.html",
    verifiedAt: "2026-12-03",
  },
];

export const akitaProvince: ProvinceEditorial = {
  slug: "akita",
  summary: "Tỉnh tuyết phía tây bắc Tōhoku: phố võ sĩ Kakunodate, hồ sâu nhất nước và suối nước nóng trong núi.",
  story:
    "Akita nằm bên bờ biển Nhật Bản, mùa đông tuyết phủ dày và nhịp sống chậm hơn hẳn phía Thái Bình Dương. Tàu Akita Shinkansen chạy xuyên núi từ Morioka, dừng ở hồ Tazawa và Kakunodate — hai điểm dễ ghép chung một ngày. Sâu trong núi là cụm suối nước nóng Nyūtō với những nhà tắm mái tranh, nước trắng đục, tuyết vây quanh vào tháng 1. Trên bán đảo Oga, đêm giao thừa có những người đeo mặt nạ quỷ namahage đi từng nhà doạ trẻ con lười. Mùa đông ở đây ăn lẩu kiritanpo — cơm giã quấn quanh que tuyết tùng nướng thơm — với rượu sake địa phương.",
  bestTime: "Cuối tháng 4, tháng 10 và tháng 1–2",
  specialties: ["Lẩu kiritanpo", "Mì udon Inaniwa", "Củ cải muối hun khói (iburigakko)"],
};
