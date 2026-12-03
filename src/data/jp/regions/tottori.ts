import type { Destination, ProvinceContent } from "@/lib/types";

type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const tottoriDestinations: Destination[] = [
  {
    id: "tottori-sand-dunes",
    slug: "tottori-sand-dunes",
    provinceSlug: "tottori",
    name: "Cồn cát Tottori",
    nameEn: "Tottori Sand Dunes",
    type: "park",
    lng: 134.2277,
    lat: 35.5413,
    summary: "Dải cồn cát ven biển Nhật Bản dài khoảng 16 km, nơi bạn leo lên đỉnh cát “Lưng ngựa” để nhìn thẳng ra biển.",
    story:
      "Cát ở đây trôi từ núi Chūgoku xuống sông Sendai, ra biển rồi bị sóng và gió mùa tây bắc đẩy ngược vào bờ suốt hàng chục nghìn năm. Kết quả là một dải cồn kéo dài khoảng 16 km theo hướng đông tây, rộng chừng 2,4 km; phần mọi người gọi là “cồn cát Tottori” chỉ là một góc của nó. Từ bãi đỗ xe, bạn đi xuống một lòng chảo cát rồi leo con dốc Umanose — “Lưng ngựa” — cao khoảng 47 m. Leo cát mệt hơn leo cầu thang nhiều, nhưng lên tới nơi là thấy biển Nhật Bản trải ngang trước mặt. Gió vẽ lên mặt cát những gợn sóng nhỏ, đẹp nhất vào sáng sớm khi chưa có dấu chân. Chiều muộn, bóng người trên sống cát kéo dài thành những vệt đen rất ăn ảnh.",
    facts: [
      "Cồn cát trải khoảng 16 km đông tây và 2,4 km bắc nam, theo tỉnh Tottori.",
      "Đỉnh “Lưng ngựa” (Umanose) cao hơn 47 m.",
      "Cồn cát nằm trong Vườn quốc gia bờ biển San'in.",
      "Viết, vẽ lên cát bị cấm theo điều lệ của tỉnh, vi phạm có thể bị phạt đến 50.000 JPY.",
    ],
    travelTips: [
      "Đến sáng sớm hoặc trước hoàng hôn: giữa trưa cát nóng, ánh sáng gắt và gợn cát đã bị giẫm nát.",
      "Đi giày bạn không ngại dính cát, hoặc thuê ủng ở các quầy gần lối vào; dép lê rất khó leo dốc.",
      "Ghé Trung tâm du khách (09:00–17:00, miễn phí) để xem điều kiện gió cát và bản đồ trước khi xuống.",
    ],
    bestTime: "Tháng 4–5 và 10–11",
    visitDuration: "2 giờ",
    ticket: "",
    openingHours: "Cả ngày; Trung tâm du khách 09:00–17:00",
    badges: ["popular", "verified"],
    tags: ["cồn cát", "địa chất", "sunset", "viewpoint", "vườn quốc gia"],
    nearby: ["adachi-museum", "matsue-castle"],
    sourceUrl: "https://www.pref.tottori.lg.jp/sakyujimusho/",
    verifiedAt: "2026-12-03",
    featured: true,
  },
];

export const tottoriProvince: ProvinceEditorial = {
  slug: "tottori",
  summary: "Tỉnh ít dân nhất Nhật Bản, nổi tiếng nhờ cồn cát lớn ven biển và mùa cua tuyết.",
  story:
    "Tottori là tỉnh ít người nhất nước Nhật, và cảm giác đó hiện rõ ngay khi bạn ra khỏi thành phố: đồng lúa, núi thấp, bờ biển gần như không có ai. Thứ kéo người ta đến là cồn cát ở rìa phía bắc thành phố Tottori — một khoảng cát rộng mà bạn không nghĩ sẽ gặp ở Nhật. Mùa đông là mùa cua tuyết Matsuba cập cảng Sakaiminato và Iwami, và các quán quanh ga bắt đầu treo bảng giá cua. Phía tây có núi Daisen, ngọn núi cao nhất vùng Chūgoku, và thị trấn Sakaiminato của tác giả truyện tranh Mizuki Shigeru. Tottori hợp với một chuyến đi chậm nối sang Shimane, thay vì chạy vội trong một ngày.",
  bestTime: "Tháng 4–5 và 10–11",
  specialties: ["Cua tuyết Matsuba", "Mì ramen xương bò Tottori", "Chả đậu phụ Tottori (tōfu chikuwa)"],
};
