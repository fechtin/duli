import type { Destination, ProvinceContent } from "@/lib/types";

type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const saitamaDestinations: Destination[] = [
  {
    id: "kawagoe",
    slug: "kawagoe",
    provinceSlug: "saitama",
    name: "Phố nhà kho Kawagoe",
    nameEn: "Kawagoe Old Town",
    type: "city",
    lng: 139.48331,
    lat: 35.92349,
    summary: "Dãy nhà kho mái đen tường đất dựng lại sau trận hoả hoạn năm 1893, cách Tokyo chưa tới một giờ tàu.",
    story:
      "Năm 1893, một trận cháy thiêu rụi gần như cả trung tâm Kawagoe, thành phố buôn bán từng cung cấp hàng cho Edo qua đường sông. Các thương gia dựng lại bằng kiểu nhà kura: tường đất trát dày, mái ngói đen nặng, cửa sổ có cánh sắt đóng lại khi có lửa. Kết quả là con phố Ichibangai trông như bước ra từ một bức ảnh cũ, và người ta gọi Kawagoe là 'Tiểu Edo'. Giữa phố là tháp chuông gỗ Toki no Kane vẫn điểm giờ bốn lần mỗi ngày. Rẽ vào ngõ bên cạnh là Kashiya Yokochō, ngõ kẹo kiểu cũ bán kẹo đường đen, bánh khoai lang và que kẹo dài cả mét. Kawagoe nổi tiếng về khoai lang, nên món gì ở đây cũng có khoai.",
    facts: [
      "Phố nhà kho được dựng lại sau trận đại hoả hoạn Kawagoe năm 1893.",
      "Năm 1999, khu phố được chọn là Khu bảo tồn quần thể kiến trúc truyền thống quan trọng của Nhật Bản.",
      "Tháp chuông Toki no Kane điểm giờ tự động bốn lần mỗi ngày: 6 giờ, 12 giờ, 15 giờ và 18 giờ.",
      "Ngõ kẹo Kashiya Yokochō nằm ở con ngõ rẽ ra từ phố nhà kho.",
    ],
    travelTips: [
      "Từ Ikebukuro đi tàu Tōbu Tōjō tới ga Kawagoe, rồi bus 'Koedo' hoặc đi bộ khoảng 25 phút lên phố cổ.",
      "Đến ngày thường buổi sáng; cuối tuần phố Ichibangai đông và nhiều cửa hàng phải xếp hàng.",
      "Phần lớn cửa hàng đóng khoảng 17–18 giờ, nên đừng tới quá muộn.",
    ],
    bestTime: "Tháng 3–5 và 10–11",
    visitDuration: "Nửa ngày",
    ticket: "",
    openingHours: "Phố mở cả ngày; phần lớn cửa hàng chỉ mở ban ngày",
    badges: ["popular"],
    tags: ["phố cổ", "nhà cổ", "ẩm thực đường phố", "chuông"],
    nearby: ["sensoji"],
    sourceUrl: "https://www.city.kawagoe.saitama.jp/kurashi/bunka/1003787/1003798/1003884/1003925/1004039.html",
    verifiedAt: "2026-12-03",
    featured: true,
  },
];

export const saitamaProvince: ProvinceEditorial = {
  slug: "saitama",
  summary: "Tỉnh giáp ranh phía bắc Tokyo, phần lớn là ngoại ô, nhưng giữ lại được một Kawagoe như thời Edo.",
  story:
    "Với nhiều người Tokyo, Saitama là chỗ để ngủ chứ không phải để chơi, và chính người Saitama hay đem chuyện đó ra đùa. Nhưng chỉ cần bốn mươi phút tàu là tới Kawagoe với phố nhà kho mái đen, chuông gỗ và ngõ kẹo. Phía tây là vùng núi Chichibu với chùa trên núi, lễ hội đêm mùa đông và những bờ sông đá. Đồng bằng Saitama trồng nhiều lúa mì, nên udon ở đây là món hằng ngày.",
  bestTime: "Tháng 3–5 và 10–12",
  specialties: ["Khoai lang Kawagoe", "Mì udon Musashino", "Bánh gạo senbei Sōka"],
};
