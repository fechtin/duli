import type { Destination, ProvinceContent } from "@/lib/types";

type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const shizuokaDestinations: Destination[] = [
  {
    id: "miho-no-matsubara",
    slug: "miho-no-matsubara",
    provinceSlug: "shizuoka",
    name: "Rừng thông Miho no Matsubara",
    nameEn: "Miho no Matsubara",
    type: "beach",
    lng: 138.5236,
    lat: 34.995,
    summary: "Bờ biển sỏi đen với rừng thông chạy dài, nhìn qua vịnh Suruga sang núi Phú Sĩ, nơi gắn với truyền thuyết tấm áo lông vũ của tiên nữ.",
    story:
      "Miho no Matsubara là dải bờ biển trên bán đảo Miho ở Shimizu, phủ rừng thông đen, nhìn qua vịnh Suruga thẳng tới Phú Sĩ. Truyền thuyết kể một ngư dân thấy tấm áo lông vũ treo trên cành thông và chỉ trả lại khi tiên nữ múa cho anh xem — câu chuyện thành vở kịch Nō “Hagoromo”. Cây thông Hagoromo hôm nay là thế hệ thứ ba, đứng cạnh đền nhỏ ngay sau bãi biển. Con đường gỗ Kami no Michi rợp bóng thông nối nó với đền Miho. Bãi biển là sỏi đen chứ không phải cát mịn, sóng mạnh, không hợp để bơi nhưng rất hợp ngồi nhìn núi. Những sáng mùa đông trời quang, Phú Sĩ phủ tuyết hiện lên trên mặt biển, và bạn hiểu vì sao người xưa vẽ mãi cảnh này.",
    facts: [
      "Miho no Matsubara là một thành phần của Di sản Thế giới “Phú Sĩ – nơi thờ phụng và nguồn cảm hứng nghệ thuật” (2013).",
      "Năm 2013 ICOMOS từng đề nghị loại Miho khỏi hồ sơ vì cách núi khoảng 45 km, nhưng Ủy ban Di sản vẫn đưa vào.",
      "Truyền thuyết tấm áo lông vũ (hagoromo) là nguồn của vở kịch Nō “Hagoromo”.",
      "Trung tâm Miho-shirube mở năm 2019, giới thiệu lịch sử rừng thông và việc bảo vệ nó.",
    ],
    travelTips: [
      "Từ ga JR Shimizu đi xe buýt khoảng 25 phút, xuống ở bến Miho-no-Matsubara-iriguchi.",
      "Đến sáng sớm tháng 11–2 để thấy Phú Sĩ rõ nhất; trưa hè thường mờ hơi nước.",
      "Ghé trung tâm Miho-shirube (09:00–16:30, mở cả năm) để biết lịch sử và bản đồ lối đi trong rừng thông.",
    ],
    bestTime: "Tháng 11–2",
    visitDuration: "1,5 giờ",
    ticket: "",
    openingHours: "Cả ngày; trung tâm Miho-shirube 09:00–16:30, mở cả năm",
    badges: ["unesco", "verified"],
    tags: ["rừng thông", "bờ biển", "truyền thuyết", "UNESCO", "núi"],
    nearby: ["lake-kawaguchi"],
    sourceUrl: "https://miho-no-matsubara.jp/center/",
    verifiedAt: "2026-12-03",
    featured: true,
  },
  {
    id: "jogasaki-coast",
    slug: "jogasaki-coast",
    provinceSlug: "shizuoka",
    name: "Bờ biển Jōgasaki",
    nameEn: "Jogasaki Coast",
    type: "viewpoint",
    lng: 139.1386,
    lat: 34.8953,
    summary: "Bờ vách dung nham đen trên bán đảo Izu, với cây cầu treo Kadowaki bắc qua một khe đá sóng vỗ.",
    story:
      "Khoảng 4.000 năm trước, núi lửa Ōmuro phun trào và dung nham chảy ra lấp một phần biển, tạo nên dải bờ vách dài phía nam thành phố Itō. Sóng bào mòn dần mép dung nham thành những vách đá dựng đứng, hang khoét và cột đá lục giác. Điểm ai cũng đến là cầu treo Kadowaki dài 48 mét, cao 23 mét so với mặt nước, rung nhẹ mỗi khi có người bước qua. Ngay cạnh là ngọn hải đăng Kadowaki có đài ngắm nhìn dọc bờ vách và về phía núi Ōmuro. Từ đây có lối đi bộ men theo mép đá xuyên rừng thông, đi một đoạn ngắn là đã thoát khỏi đám đông quanh cầu.",
    facts: [
      "Bờ biển hình thành từ dung nham của núi Ōmuro phun trào khoảng 4.000 năm trước.",
      "Cầu treo Kadowaki dài 48 m, cao 23 m so với mặt biển.",
      "Từ cầu có thể thấy các cột đá lục giác (columnar joint) do dung nham co lại khi nguội.",
      "Jōgasaki là một điểm của Công viên Địa chất Toàn cầu UNESCO bán đảo Izu.",
    ],
    travelTips: [
      "Từ bãi xe Kadowaki đi bộ khoảng 3 phút tới cầu; đi tàu thì xuống ga Jōgasaki-kaigan rồi đi bộ chừng 20–30 phút.",
      "Đừng đến sát mép vách: đá dung nham dễ sụt, và sóng lớn khi có bão.",
      "Mang giày đế bám; lối đi ven vách nhiều rễ cây và đá lởm chởm, trời mưa rất trơn.",
    ],
    bestTime: "Tháng 3–5 và 10–11",
    visitDuration: "1,5–2 giờ",
    ticket: "",
    openingHours: "Cả ngày",
    badges: ["hidden-gem", "verified"],
    tags: ["bờ đá", "cầu", "địa chất", "hải đăng", "đá núi lửa"],
    nearby: ["hakone-owakudani", "hakone-shrine-lake-ashi"],
    sourceUrl: "https://izugeopark.org/geosites/kadowakizaki/",
    verifiedAt: "2026-12-03",
  },
];

export const shizuokaProvince: ProvinceEditorial = {
  slug: "shizuoka",
  summary: "Dải tỉnh ven Thái Bình Dương dưới chân phía nam núi Phú Sĩ, với đồi chè, bán đảo suối nước nóng Izu và bờ biển nhìn ra núi.",
  story:
    "Shizuoka trải dài dọc bờ biển giữa Tokyo và Nagoya, nên tàu Shinkansen chạy ngang qua gần như cả tỉnh. Phía bắc là sườn nam Phú Sĩ; nhìn từ đây, ngọn núi thường đứng sau những luống chè xanh hoặc bên kia vịnh Suruga. Phía đông là bán đảo Izu, bờ dung nham, suối nước nóng và những làng chài bán cá kinmedai mắt vàng. Ở giữa là thành phố Shizuoka, nơi Tokugawa Ieyasu chọn sống những năm cuối đời. Mùa đông khô và trong là lúc núi Phú Sĩ hiện rõ nhất từ bờ biển.",
  bestTime: "Tháng 11–2 và 4–5",
  specialties: ["Lẩu oden Shizuoka", "Mì yakisoba Fujinomiya", "Cơm cá cơm trắng (shirasu-don)"],
};
