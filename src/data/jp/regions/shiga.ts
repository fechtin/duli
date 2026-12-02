import type { Destination, ProvinceContent } from "@/lib/types";

type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const shigaDestinations: Destination[] = [
  {
    id: "hikone-castle",
    slug: "hikone-castle",
    provinceSlug: "shiga",
    name: "Thành Hikone",
    nameEn: "Hikone Castle",
    type: "palace",
    lng: 136.25189,
    lat: 35.27642,
    summary: "Tháp thành nguyên gốc đầu thế kỷ 17 trên đồi nhìn ra hồ Biwa, một trong năm tháp thành được xếp hạng quốc bảo.",
    story:
      "Hikone là thành của dòng họ Ii, gia thần thân tín nhất của nhà Tokugawa, và họ giữ nó khoảng 260 năm cho tới thời Minh Trị. Tháp chính nhỏ, ba tầng, nhưng là đồ thật: dựng đầu thế kỷ 17, nhiều phần gỗ được tháo từ thành Ōtsu mang về, và còn nguyên đến nay. Leo lên bằng những cầu thang dốc gần như dựng đứng, bạn sẽ thấy hồ Biwa trải ra phía tây và thị trấn cũ phía nam. Dưới chân đồi là vườn Genkyū-en với ao nước, cầu gỗ và một trà thất, chụp từ đây thấy tháp thành nằm trên ngọn cây. Người đứng đầu nổi tiếng nhất của họ Ii là Ii Naosuke, vị đại thần ký hiệp ước mở cửa với Mỹ năm 1858 và bị ám sát hai năm sau đó.",
    facts: [
      "Tháp chính là một trong năm tháp thành quốc bảo, cùng Himeji, Matsumoto, Inuyama và Matsue.",
      "Dòng họ Ii giữ thành Hikone từ đầu thời Edo cho tới cuộc Minh Trị Duy Tân.",
      "Giá vé tăng từ 800 lên 1.000 JPY từ ngày 1/10/2024.",
      "Ii Naosuke ký hiệp ước thương mại với Mỹ năm 1858 và bị ám sát ở cổng Sakurada năm 1860.",
    ],
    travelTips: [
      "Từ ga Hikone đi bộ thẳng khoảng 15 phút; đến lúc mở cửa 08:30 để vào tháp chính trước các đoàn khách.",
      "Trong tháp phải tháo giày và cầu thang rất dốc; mang túi đựng giày và để tay rảnh.",
      "Vé thành đã gồm vườn Genkyū-en; nếu muốn xem cả bảo tàng thành, mua vé chung 1.500 JPY.",
    ],
    bestTime: "Tháng 4 và 11",
    visitDuration: "2 giờ",
    ticket: "1.000 JPY gồm vườn Genkyū-en (tiểu học, THCS 300 JPY); vé chung với Bảo tàng thành Hikone 1.500 JPY",
    openingHours: "08:30–17:00 (vào cửa đến 16:30); mở cửa quanh năm",
    badges: ["popular", "verified"],
    tags: ["thành cổ", "quốc bảo", "vườn", "hoa anh đào"],
    nearby: ["enryaku-ji"],
    sourceUrl: "https://hikonecastle.com/information.html",
    verifiedAt: "2026-12-03",
    featured: true,
  },
  {
    id: "enryaku-ji",
    slug: "enryaku-ji",
    provinceSlug: "shiga",
    name: "Chùa Enryaku-ji (núi Hiei)",
    nameEn: "Enryaku-ji, Mount Hiei",
    type: "temple",
    lng: 135.84093,
    lat: 35.07045,
    summary: "Tổ đình phái Thiên Thai trải khắp đỉnh núi Hiei, nơi những người sáng lập gần như mọi tông phái Phật giáo Nhật từng tu học.",
    story:
      "Năm 788, nhà sư Saichō dựng một am nhỏ trên núi Hiei, phía đông bắc Kyoto, và từ đó mọc lên Enryaku-ji, trung tâm của phái Thiên Thai Nhật Bản. Chùa không phải một khuôn viên mà là cả ngọn núi, chia làm ba khu Tōdō, Saitō và Yokawa, cách nhau bằng đường rừng và xe bus. Hōnen, Shinran, Dōgen, Nichiren, những người lập ra các tông Tịnh Độ, Thiền Tào Động và Nhật Liên, đều từng tu ở đây trước khi xuống núi. Quyền lực của chùa lớn đến mức năm 1571 Oda Nobunaga cho đốt trụi cả núi; Konpon-chūdō bạn thấy bây giờ được dựng lại năm 1642. Từ tháng 1/2026, sảnh chính này đóng cửa khoảng hai năm để đại tu, và ngọn đèn 'không bao giờ tắt' được dời sang sảnh Manpai-dō gần đó, nơi bạn đứng còn gần ngọn đèn hơn trước.",
    facts: [
      "Saichō lập chùa năm 788; Enryaku-ji là tổ đình của phái Thiên Thai Nhật Bản.",
      "Chùa thuộc di sản thế giới 'Di tích lịch sử cố đô Kyoto' (1994).",
      "Konpon-chūdō, quốc bảo, được dựng lại năm 1642 và đang đại tu từ năm 2016; bên trong đóng cửa từ tháng 1/2026 khoảng hai năm.",
      "Ngọn đèn pháp 'không tắt' và tượng Dược Sư thay thế đang được đặt tạm ở sảnh Manpai-dō.",
      "Năm 1571, Oda Nobunaga cho quân đốt toàn bộ các chùa trên núi.",
    ],
    travelTips: [
      "Từ phía Shiga đi cáp treo Sakamoto; phía Kyoto có cáp treo Eizan nhưng thường nghỉ mùa đông, nên kiểm tra trước.",
      "Trên núi lạnh hơn Kyoto rõ rệt, mùa đông có tuyết; khu Saitō và Yokawa mở muộn hơn (09:30) vào tháng 12–2.",
      "Một vé dùng cho cả ba khu; nếu chỉ có nửa ngày thì đi Tōdō và Saitō, Yokawa xa hơn nhiều.",
    ],
    bestTime: "Tháng 5–6 và 10–11",
    visitDuration: "Nửa ngày",
    ticket: "1.000 JPY vé chung ba khu Tōdō, Saitō, Yokawa (THCS, THPT 600 JPY; tiểu học 300 JPY); bảo tàng Kokuhō-den thêm 500 JPY",
    openingHours: "09:00–16:00 (nhận khách đến 15:45); khu Saitō và Yokawa mở từ 09:30 vào tháng 12–2",
    badges: ["unesco", "verified"],
    tags: ["Phật giáo", "núi thiêng", "rừng", "quốc bảo"],
    nearby: ["hikone-castle", "ginkaku-ji"],
    sourceUrl: "https://www.hieizan.or.jp/tickets/",
    verifiedAt: "2026-12-03",
    featured: true,
  },
];

export const shigaProvince: ProvinceEditorial = {
  slug: "shiga",
  summary: "Tỉnh bao quanh hồ Biwa, hồ nước ngọt lớn nhất Nhật Bản, chỉ cách Kyoto một ngọn núi.",
  story:
    "Hồ Biwa chiếm khoảng một phần sáu diện tích tỉnh Shiga, và gần như mọi thứ ở đây xoay quanh nó: thành Hikone nhìn ra hồ, những ngôi làng chài với cổng torii đứng giữa nước, các tuyến đạp xe vòng quanh bờ. Phía tây hồ là núi Hiei với chùa Enryaku-ji, ngay sau lưng Kyoto. Vì nằm trên đường giữa Kyoto và miền đông, Shiga từng là đất của thương nhân Ōmi, những người đi buôn khắp nước với triết lý 'ba bên cùng lợi'. Hầu hết khách chỉ đi tàu ngang qua trên đường tới Kyoto, nên ra khỏi ga là thấy ngay sự yên tĩnh mà Kyoto không còn.",
  bestTime: "Tháng 4–5 và 10–11",
  specialties: ["Bò Ōmi", "Cá diếc ủ funazushi", "Mì Ōmi champon"],
};
