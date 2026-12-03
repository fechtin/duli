import type { Destination, ProvinceContent } from "@/lib/types";

type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const niigataDestinations: Destination[] = [
  {
    id: "sado-kinzan",
    slug: "sado-kinzan",
    provinceSlug: "niigata",
    name: "Mỏ vàng Sado (Sado Kinzan)",
    nameEn: "Sado Gold Mine",
    type: "unesco",
    lng: 138.25775,
    lat: 38.04091,
    summary: "Mỏ vàng bạc đào suốt gần bốn thế kỷ trên đảo Sado, nay là Di sản Thế giới với đường hầm thời Edo mở cho khách đi bộ.",
    story:
      "Từ đầu thế kỷ 17, vàng và bạc của Sado chảy về kho của Mạc phủ Tokugawa, và thị trấn mỏ Aikawa có lúc đông hơn nhiều thành phố trên đất liền. Mỏ chỉ đóng cửa năm 1989, nên trong một buổi bạn đi được cả hai thời: đường hầm Sōdayū đào bằng tay thời Edo, nơi những hình nhân cử động diễn lại cảnh thợ mỏ bơm nước và đục đá, và đường hầm Dōyū thời Minh Trị với đường ray, máy móc còn nguyên. Ra khỏi hầm, ngẩng lên là Dōyū no Warito — đỉnh núi bị thợ mỏ đào xẻ làm đôi, như có ai bổ một nhát rìu. Năm 2024 khu mỏ thành Di sản Thế giới, kèm một phần trưng bày về điều kiện lao động của thợ mỏ, kể cả người Triều Tiên thời chiến. Trong hầm lạnh quanh năm; tôi đi giữa mùa hè vẫn ước có cái áo khoác.",
    facts: [
      "“Các mỏ vàng đảo Sado” được công nhận Di sản Thế giới vào tháng 7/2024.",
      "Mỏ Aikawa khai thác từ đầu thế kỷ 17 đến khi đóng cửa năm 1989.",
      "Dōyū no Warito là đỉnh núi bị đào xẻ làm đôi bằng tay để lấy mạch vàng.",
      "Tuyến tham quan chính gồm hai đường hầm Sōdayū (thời Edo) và Dōyū (thời Minh Trị).",
    ],
    travelTips: [
      "Từ Niigata đi tàu cao tốc jetfoil hoặc phà sang cảng Ryōtsu, rồi đi bus hay thuê xe khoảng một giờ sang Aikawa ở bờ tây.",
      "Mang áo khoác: trong hầm lạnh quanh năm, kể cả tháng 8.",
      "Mùa đông 2026–2027 mỏ nghỉ các thứ Tư (và 3/12) để bảo trì — xem lịch trước khi đặt vé tàu.",
    ],
    bestTime: "Tháng 5–10",
    visitDuration: "1,5–2 giờ",
    ticket: "1.500 JPY (tiểu học 750 JPY); từ 1/1/2027 là 2.000 JPY (tiểu học 1.000 JPY); tour có hướng dẫn 5.000 JPY, đặt trước",
    openingHours:
      "08:00–17:30 (tháng 4–10, vào cửa đến 16:00), 08:30–17:00 (tháng 11–3, vào cửa đến 15:30); tháng 12/2026–2/2027 nghỉ thứ Tư",
    badges: ["unesco", "verified"],
    tags: ["mỏ cũ", "vàng", "UNESCO", "lịch sử", "đảo"],
    nearby: [],
    sourceUrl: "https://www.sado-kinzan.com/price/",
    verifiedAt: "2026-12-03",
    featured: true,
  },
];

export const niigataProvince: ProvinceEditorial = {
  slug: "niigata",
  summary: "Tỉnh lúa gạo và rượu sake bên biển Nhật Bản, tuyết dày về mùa đông, ngoài khơi là đảo vàng Sado.",
  story:
    "Niigata là đồng bằng lúa lớn nhất bờ biển Nhật Bản: gạo Koshihikari vùng Uonuma được người Nhật coi là ngon nhất nước, và tỉnh có nhiều xưởng sake hơn bất cứ nơi nào khác. Mùa đông, gió từ Siberia đổ tuyết dày lên núi, nuôi các khu trượt tuyết và cả nước nấu rượu. Từ thành phố Niigata, tàu cao tốc chở bạn sang đảo Sado — nơi từng có mỏ vàng của Mạc phủ, những làng chài thuyền chậu và kịch Nō ngoài trời. Shinkansen từ Tokyo tới Niigata chưa đầy hai giờ, vậy mà tỉnh này vẫn vắng khách nước ngoài một cách đáng tiếc.",
  bestTime: "Tháng 5–10",
  specialties: ["Mì hegi soba", "Bánh sasa-dango gói lá tre", "Cơm hộp gỗ wappa-meshi"],
};
