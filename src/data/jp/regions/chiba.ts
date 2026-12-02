import type { Destination, ProvinceContent } from "@/lib/types";

type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const chibaDestinations: Destination[] = [
  {
    id: "naritasan-shinshoji",
    slug: "naritasan-shinshoji",
    provinceSlug: "chiba",
    name: "Chùa Naritasan Shinshō-ji",
    nameEn: "Naritasan Shinshō-ji Temple",
    type: "temple",
    lng: 140.31828,
    lat: 35.78605,
    summary: "Ngôi chùa Bất Động Minh Vương hơn nghìn năm tuổi, chỉ cách sân bay Narita mười phút tàu.",
    story:
      "Nhiều người hạ cánh ở Narita mà không biết rằng chỉ một ga tàu là tới một trong những ngôi chùa đông người lễ nhất vùng Kantō. Shinshō-ji thờ Bất Động Minh Vương, vị Minh Vương mặt dữ cầm kiếm chém phiền não, và mỗi ngày nhiều lần các nhà sư làm lễ hộ ma trong Đại Bản Đường: lửa bùng lên, trống đánh dồn, ai cũng được vào ngồi xem. Con đường Omotesandō dẫn từ ga lên chùa uốn lượn chừng một cây số, hai bên là nhà gỗ cũ bán lươn nướng — vì sông hồ quanh Narita xưa nhiều lươn. Phía sau các điện là công viên Naritasan với hồ, thác nhỏ và lối đi dưới tán phong. Nếu có quá cảnh dài, đây là cách tiêu năm, sáu tiếng đáng hơn ngồi ở sân bay.",
    facts: [
      "Chùa được lập năm 940 và thờ Bất Động Minh Vương.",
      "Lễ hộ ma được cử hành nhiều lần mỗi ngày trong Đại Bản Đường; ai cũng được vào dự.",
      "Lễ hộ ma sáng bắt đầu 05:30 từ tháng 4 đến tháng 9 và 06:00 từ tháng 10 đến tháng 3.",
      "Phố Omotesandō từ ga lên chùa nổi tiếng với các quán lươn nướng.",
      "Bảo tàng thư pháp Naritasan nằm trong công viên phía sau chùa.",
    ],
    travelTips: [
      "Từ sân bay Narita đi tàu JR hoặc Keisei một ga tới ga Narita / Keisei-Narita, rồi đi bộ khoảng 15 phút.",
      "Kiểm tra giờ chuyến bay và gửi hành lý ở tủ khoá sân bay trước khi đi.",
      "Ăn lươn ở Omotesandō buổi trưa sớm; các quán nổi tiếng xếp hàng từ khoảng 11 giờ.",
    ],
    bestTime: "Tháng 11 và tháng 1",
    visitDuration: "2 giờ",
    ticket: "Vào chùa miễn phí; bảo tàng thư pháp 800 JPY (dưới 18 tuổi miễn phí)",
    openingHours: "Khuôn viên mở tự do, chùa không công bố giờ đóng cổng; lễ hộ ma sáng bắt đầu 05:30 (tháng 4–9) hoặc 06:00 (tháng 10–3); bảo tàng thư pháp 09:00–16:00, nghỉ thứ Hai",
    badges: ["popular"],
    tags: ["chùa", "Phật giáo", "gần sân bay", "nghi lễ"],
    nearby: ["sensoji"],
    sourceUrl: "https://www.naritasan.or.jp/about/qa/",
    verifiedAt: "2026-12-03",
    featured: true,
  },
];

export const chibaProvince: ProvinceEditorial = {
  slug: "chiba",
  summary: "Bán đảo phía đông Tokyo, cửa ngõ sân bay Narita, với chùa nghìn năm, làng chài và bờ biển Bōsō.",
  story:
    "Phần lớn khách nước ngoài chạm chân xuống Nhật Bản ở Chiba mà không biết, vì sân bay Narita nằm ở đây. Ngay cạnh sân bay là chùa Shinshō-ji và con phố lươn nướng. Đi xa hơn về phía đông là thị trấn sông nước Sawara với nhà kho ven kênh, còn bán đảo Bōsō ở phía nam có bờ biển đá, làng chài và những cánh đồng hoa nở sớm nhất vùng Kantō. Biển nhiều cá nên món ăn ở đây xoay quanh cá mòi, cá nục và lạc rang.",
  bestTime: "Tháng 1–4 và 10–11",
  specialties: ["Lươn nướng Narita", "Lạc rang Chiba", "Cá băm namerō"],
};
