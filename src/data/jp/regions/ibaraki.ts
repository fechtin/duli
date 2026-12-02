import type { Destination, ProvinceContent } from "@/lib/types";

type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const ibarakiDestinations: Destination[] = [
  {
    id: "hitachi-seaside-park",
    slug: "hitachi-seaside-park",
    provinceSlug: "ibaraki",
    name: "Công viên ven biển Hitachi",
    nameEn: "Hitachi Seaside Park",
    type: "park",
    lng: 140.59139,
    lat: 36.40056,
    summary: "Công viên quốc gia bên bờ Thái Bình Dương, nơi cả một ngọn đồi chuyển xanh lam vì hoa nemophila mỗi tháng 5.",
    story:
      "Hai lần mỗi năm, đồi Miharashi trong công viên Hitachi đổi màu cả ngọn. Cuối tháng 4 đến giữa tháng 5, khoảng 5,3 triệu cây nemophila nở xanh lam phủ kín sườn đồi, xanh tới mức ở trên đỉnh không phân biệt được đâu là hoa đâu là trời và biển phía sau. Tháng 10, những bụi kochia tròn như cục bông chuyển từ xanh sang đỏ tía. Ngoài hai mùa ấy công viên vẫn đẹp — có tulip, thuỷ tiên, hoa zinnia mùa hè — nhưng ít người tới hơn hẳn. Công viên rộng, đi bộ rất mỏi; thuê xe đạp hoặc đi tàu hoả nhỏ chạy vòng mới tiết kiệm sức.",
    facts: [
      "Đồi Miharashi rộng khoảng 4,2 ha, mùa xuân có khoảng 5,3 triệu cây nemophila.",
      "Nemophila thường đẹp nhất từ cuối tháng 4 đến giữa tháng 5, kochia đỏ từ cuối tháng 9 đến đầu tháng 10.",
      "Mùa hoa xuân và thu có phụ thu 350 yên thêm vào vé vào cổng.",
      "Công viên nghỉ thứ Ba, trừ các đợt mở liên tục vào mùa hoa.",
    ],
    travelTips: [
      "Từ Ueno đi tàu JR Jōban tới ga Katsuta rồi bus khoảng 15–20 phút; mùa nemophila có chuyến tăng cường.",
      "Mùa nemophila nên đến lúc mở cổng; cuối tuần và Tuần lễ Vàng hàng chờ bus ở ga Katsuta rất dài.",
      "Thuê xe đạp ở cổng để đi hết đồi và bờ biển trong một buổi.",
    ],
    bestTime: "Tháng 4–5 và 10",
    visitDuration: "Nửa ngày",
    ticket: "450 JPY (từ 65 tuổi 210 JPY, THCS trở xuống miễn phí); mùa hoa 3/4–6/5 và 9/10–3/11/2026 phụ thu 350 JPY (người lớn 800 JPY, từ 65 tuổi 560 JPY)",
    openingHours: "09:30–17:00 (1/3–17/7 và tháng 9–10), 09:30–18:00 (18/7–31/8), 09:30–16:30 (tháng 11–2); nghỉ thứ Ba (trừ các đợt mở liên tục mùa hoa), 31/12, 1/1 và vài ngày đầu tháng 2",
    badges: ["popular", "verified"],
    tags: ["hoa", "đạp xe", "công viên", "mùa xuân"],
    nearby: ["ueno-park"],
    sourceUrl: "https://www.hitachikaihin.jp/guide/schedule.html",
    verifiedAt: "2026-12-03",
    featured: true,
  },
];

export const ibarakiProvince: ProvinceEditorial = {
  slug: "ibaraki",
  summary: "Tỉnh nông nghiệp ven Thái Bình Dương phía đông bắc Tokyo, nổi tiếng với natto và đồi hoa Hitachi.",
  story:
    "Ibaraki thường đứng cuối các bảng xếp hạng độ hấp dẫn của các tỉnh Nhật, và người ở đây đã quen nghe chuyện đó. Nhưng tỉnh này có đồi nemophila ở Hitachi, vườn Kairakuen ở Mito với ba nghìn cây mơ nở đầu xuân, và bờ biển dài đầy cá. Mito là quê của natto, đậu tương lên men dây dính mà người ngoại tỉnh hay sợ. Mùa đông, các quán ven biển nấu lẩu cá anko, còn nông dân phơi khoai lang thành hoshi-imo dẻo ngọt.",
  bestTime: "Tháng 2–5 và 10",
  specialties: ["Natto Mito", "Lẩu cá anko", "Khoai lang sấy hoshi-imo"],
};
