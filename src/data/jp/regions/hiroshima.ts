import type { Destination, ProvinceContent } from "@/lib/types";

type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const hiroshimaDestinations: Destination[] = [
  {
    id: "hiroshima-peace-memorial",
    slug: "hiroshima-peace-memorial",
    provinceSlug: "hiroshima",
    name: "Công viên Tưởng niệm Hoà bình Hiroshima",
    nameEn: "Hiroshima Peace Memorial Park",
    type: "museum",
    lng: 132.4522,
    lat: 34.3918,
    summary: "Nơi quả bom nguyên tử nổ ngày 6/8/1945: Vòm Bom nguyên tử, đài tưởng niệm người chết và bảo tàng ghi lại những gì đã xảy ra.",
    story:
      "Lúc 8 giờ 15 phút sáng 6/8/1945, Mỹ thả quả bom nguyên tử xuống Hiroshima, và nó nổ trên không gần như ngay trên khu phố đông đúc này. Đến cuối năm 1945, ước tính khoảng 140.000 người đã chết; nhiều người khác mang thương tật và bệnh do phóng xạ suốt phần đời còn lại. Toà nhà Xúc tiến Công nghiệp của tỉnh, cách tâm nổ khoảng 160 m, là một trong số ít công trình còn đứng, và khung vòm trơ trụi ấy được giữ nguyên làm Vòm Bom nguyên tử. Công viên được dựng trên chính nền khu phố đã mất, với đài tưởng niệm hình vòm yên ngựa giữ danh sách tên người chết. Bảo tàng trưng bày những đồ vật cụ thể — một chiếc xe đạp ba bánh, một bộ đồng phục học sinh, chiếc đồng hồ dừng ở 8:15 — cùng lời kể của người sống sót. Hãy dành thời gian, đi chậm, và để những gì bạn thấy tự nói.",
    facts: [
      "Bom nổ lúc 8:15 sáng ngày 6/8/1945.",
      "Thành phố Hiroshima ước tính khoảng 140.000 người chết đến cuối năm 1945.",
      "Vòm Bom nguyên tử được công nhận Di sản Thế giới năm 1996.",
      "Lễ tưởng niệm được tổ chức trong công viên mỗi sáng 6/8.",
    ],
    travelTips: [
      "Mua vé online trước: khung 07:30–08:30 và giờ cuối ngày chỉ dành cho vé đặt trước, mỗi khung tối đa 300 người.",
      "Giữa ngày vẫn mua được vé tại quầy nhưng thường phải xếp hàng; vào bằng cửa phía tây, có làn riêng cho vé online.",
      "Đi công viên trước, rồi vào bảo tàng; dành ít nhất hai giờ cho bảo tàng, và giữ giọng nói nhỏ.",
    ],
    bestTime: "Quanh năm",
    visitDuration: "Nửa ngày",
    ticket: "Công viên miễn phí; Bảo tàng Tưởng niệm Hoà bình 200 JPY (THPT 100 JPY, THCS trở xuống miễn phí)",
    openingHours:
      "Cả ngày; bảo tàng 07:30–19:00 (tháng 3–7 và 9–11), 07:30–20:00 (tháng 8), 07:30–18:00 (tháng 12–2), nghỉ 30–31/12",
    badges: ["unesco", "verified"],
    tags: ["tưởng niệm", "chiến tranh", "bảo tàng", "UNESCO", "lịch sử hiện đại"],
    nearby: ["itsukushima-shrine"],
    sourceUrl: "https://hpmmuseum.jp/modules/info/index.php?action=PageView&page_id=2",
    verifiedAt: "2026-12-03",
    featured: true,
  },
  {
    id: "itsukushima-shrine",
    slug: "itsukushima-shrine",
    provinceSlug: "hiroshima",
    name: "Đền Itsukushima (đảo Miyajima)",
    nameEn: "Itsukushima Shrine",
    type: "temple",
    lng: 132.319,
    lat: 34.2965,
    summary: "Đền Thần đạo dựng trên mặt nước của đảo Miyajima, với cổng torii đỏ đứng giữa biển khi triều lên.",
    story:
      "Cả đảo Miyajima từ xưa được coi là thần, nên đền Itsukushima được dựng trên bãi triều thay vì trên đất. Diện mạo hiện nay có từ khoảng năm 1168, khi Taira no Kiyomori, người nắm quyền lớn nhất triều đình lúc ấy, cho xây lại theo kiểu cung điện quý tộc. Khi triều lên, hành lang đỏ như nổi trên mặt biển; khi triều xuống, bạn có thể đi bộ trên cát ra tận chân cổng torii lớn cao khoảng 16 m. Cổng này không chôn chân xuống đất mà đứng bằng chính trọng lượng của nó. Hươu đi lại khắp phố trước đền, và chúng sẽ giật bản đồ trong tay bạn nếu bạn lơ đễnh. Muốn thấy cả hai cảnh, hãy ở lại đảo một đêm: chiều tối triều lên, sáng sớm triều rút.",
    facts: [
      "Đền là Di sản Thế giới từ năm 1996.",
      "Diện mạo hiện nay có từ khoảng năm 1168, do Taira no Kiyomori cho xây.",
      "Cổng torii lớn đứng bằng trọng lượng của chính nó, không chôn chân xuống nền.",
      "Đợt tu sửa cổng torii lớn kéo dài từ tháng 6/2019 đến tháng 12/2022.",
      "Từ 1/10/2023, người đến đảo trả thuế thăm Miyajima 100 JPY, thu cùng vé phà.",
    ],
    travelTips: [
      "Xem bảng thuỷ triều trên trang của đền trước khi đi: triều cao để thấy đền nổi, triều thấp để đi ra cổng torii.",
      "Phà JR hoặc Matsudai từ Miyajimaguchi mất khoảng 10 phút; thuế 100 JPY được cộng vào vé hoặc trừ khi quẹt thẻ IC.",
      "Cất đồ ăn, bản đồ giấy vào túi: hươu trên đảo rất hay giật đồ.",
    ],
    bestTime: "Tháng 4 và 11",
    visitDuration: "2–3 giờ",
    ticket: "Đền 300 JPY (THPT 200 JPY, tiểu học và THCS 100 JPY); vé chung với Bảo vật quán 500 JPY; thuế thăm đảo 100 JPY",
    openingHours:
      "06:30–18:00 (1/3–14/10), 06:30–17:30 (15/10–30/11 và 4/1–cuối tháng 2), 06:30–17:00 (tháng 12)",
    badges: ["unesco", "popular", "verified"],
    tags: ["Thần đạo", "UNESCO", "thuỷ triều", "đảo", "hươu"],
    nearby: ["hiroshima-peace-memorial", "kintaikyo"],
    sourceUrl: "https://www.itsukushimajinja.jp/jp/admission.html",
    verifiedAt: "2026-12-03",
    featured: true,
  },
  {
    id: "onomichi",
    slug: "onomichi",
    provinceSlug: "hiroshima",
    name: "Phố dốc Onomichi",
    nameEn: "Onomichi",
    type: "city",
    lng: 133.1987,
    lat: 34.4104,
    summary: "Thị trấn cảng dựa lưng vào núi, lối đi bậc thang len giữa chùa cổ, nhà gỗ và mèo, nhìn xuống eo biển Seto.",
    story:
      "Onomichi là một thị trấn cảng nhỏ kẹp giữa núi Senkōji và eo biển hẹp, nơi các nhà buôn giàu có thời xưa dựng chùa ở khắp sườn đồi. Vì thế giữa những bậc đá dốc là hơn hai mươi ngôi chùa, nhà gỗ cũ, quán cà phê nhỏ và những con mèo nằm phơi nắng không buồn tránh đường. Cách đi dễ nhất là lên đỉnh bằng cáp treo, ngắm toàn cảnh eo biển và cầu Onomichi, rồi đi bộ xuống theo con đường văn học khắc thơ văn trên đá. Chùa Senkō-ji nằm chênh vênh trên vách đá giữa sườn, cạnh “ngõ mèo” nổi tiếng. Đây cũng là điểm đầu của Shimanami Kaidō, đường xe đạp băng qua các đảo sang Shikoku. Buổi chiều, ngồi trên bậc thang nhìn phà qua lại dưới eo biển là một trong những cách bỏ thời gian dễ chịu nhất mà tôi biết.",
    facts: [
      "Cáp treo núi Senkōji lên đỉnh mất khoảng 3 phút, chạy 15 phút một chuyến.",
      "Onomichi là điểm đầu phía Honshu của Shimanami Kaidō, tuyến đường nối sang Imabari ở Shikoku.",
      "Con đường văn học (Bungaku no Komichi) có các tảng đá khắc thơ văn của nhà văn gắn với Onomichi.",
      "Phố được Nhật Bản công nhận là Di sản Nhật Bản (Japan Heritage).",
    ],
    travelTips: [
      "Đi cáp treo lên (500 JPY một chiều) rồi đi bộ xuống, đỡ mệt hơn nhiều so với leo ngược lại.",
      "Mang giày đế bám: bậc đá dốc và trơn khi trời mưa.",
      "Muốn đạp xe Shimanami Kaidō thì thuê xe ở bến gần ga và xuất phát buổi sáng.",
    ],
    bestTime: "Tháng 3–5 và 10–11",
    visitDuration: "Nửa ngày",
    ticket: "Phố miễn phí; cáp treo 500 JPY một chiều, 700 JPY khứ hồi (trẻ em 250/350 JPY)",
    openingHours: "Cả ngày; cáp treo khoảng 09:00–17:15, 15 phút một chuyến",
    badges: ["hidden-gem", "verified"],
    tags: ["chùa", "ngõ nhỏ", "cáp treo", "viewpoint", "xe đạp"],
    nearby: ["kurashiki-bikan"],
    sourceUrl: "https://mt-senkoji-rw.jp/fare/",
    verifiedAt: "2026-12-03",
  },
];

export const hiroshimaProvince: ProvinceEditorial = {
  slug: "hiroshima",
  summary: "Thành phố mang ký ức bom nguyên tử, cùng đảo thiêng Miyajima và những thị trấn cảng bên biển Seto.",
  story:
    "Phần lớn người đến Hiroshima vì một ngày năm 1945, và Công viên Tưởng niệm Hoà bình là nơi nên đến trước tiên. Nhưng thành phố hôm nay là một nơi sống động, có tàu điện mặt đất chạy khắp phố và những quầy okonomiyaki nướng nhiều lớp bắp cải, mì ngay trước mặt bạn. Cách trung tâm chưa đến một giờ là đảo Miyajima với đền Itsukushima trên mặt nước. Đi về phía đông, Onomichi là thị trấn dốc của chùa và mèo, nơi bắt đầu đường xe đạp Shimanami Kaidō. Mùa đông là mùa hàu của vịnh Hiroshima, nướng tại chỗ trên đảo hay ăn sống ở quán nhỏ gần cảng.",
  bestTime: "Tháng 3–5 và 10–11",
  specialties: ["Bánh xèo Nhật kiểu Hiroshima (okonomiyaki)", "Hàu nướng vịnh Hiroshima", "Bánh lá phong (momiji manjū)"],
};
