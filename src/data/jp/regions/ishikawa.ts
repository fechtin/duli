import type { Destination, ProvinceContent } from "@/lib/types";

type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const ishikawaDestinations: Destination[] = [
  {
    id: "kenroku-en",
    slug: "kenroku-en",
    provinceSlug: "ishikawa",
    name: "Vườn Kenroku-en",
    nameEn: "Kenroku-en Garden",
    type: "park",
    lng: 136.66235,
    lat: 36.56243,
    summary: "Khu vườn dạo của dòng họ Maeda cạnh thành Kanazawa, một trong ba vườn cảnh nổi tiếng nhất Nhật Bản.",
    story:
      "Kenroku-en được các đời lãnh chúa Maeda của phiên Kaga bồi đắp suốt gần hai thế kỷ, ngay trước cổng thành Kanazawa. Cái tên nghĩa là “vườn gồm sáu điều”, lấy từ một sách bàn về vườn đời Tống: rộng mà vẫn tĩnh, công phu mà vẫn cổ, nhiều nước mà vẫn nhìn được xa. Biểu tượng của vườn là chiếc đèn đá Kotoji hai chân, một chân đặt trên bờ, một chân dưới nước bên hồ Kasumigaike. Từ đầu tháng 11, người làm vườn buộc hàng trăm sợi dây thừng từ đỉnh cột xuống từng cành thông — kỹ thuật yukitsuri để tuyết dày không đè gãy cành. Một chiếc ô thừng giữa tuyết là hình ảnh tôi nhớ nhất về Kanazawa.",
    facts: [
      "Kenroku-en được xếp cùng Kairaku-en (Mito) và Kōraku-en (Okayama) vào ba vườn nổi tiếng nhất Nhật Bản.",
      "Vườn là Danh thắng Đặc biệt cấp quốc gia.",
      "Dây yukitsuri che thông khỏi tuyết được dựng từ đầu tháng 11 và tháo vào mùa xuân.",
      "Vườn mở cửa miễn phí vào sáng sớm, trước giờ bán vé, qua cổng Hasuike và Zuishinzaka.",
    ],
    travelTips: [
      "Đến giờ mở cửa miễn phí buổi sáng (tháng 11–2 từ 06:00) để có vườn gần như riêng mình.",
      "Mua vé chung với thành Kanazawa ngay bên kia cầu Ishikawa-mon; hai nơi đi bộ liền nhau.",
      "Mùa hoa anh đào vườn thường mở cửa miễn phí khoảng một tuần, nhưng đông nghẹt — đi sớm.",
    ],
    bestTime: "Tháng 4, 11 và 1–2",
    visitDuration: "1,5 giờ",
    ticket: "320 JPY (6–17 tuổi 100 JPY); trên 65 tuổi có giấy tờ được miễn phí",
    openingHours:
      "07:00–18:00 (1/3–15/10), 08:00–17:00 (16/10–cuối tháng 2); vào cửa đến 30 phút trước giờ đóng; mở cả năm",
    badges: ["popular", "verified"],
    tags: ["vườn", "tuyết", "hoa anh đào", "lá đỏ"],
    nearby: ["kanazawa-21st-century-museum", "higashi-chaya"],
    sourceUrl: "https://shiro-niwa.pref.ishikawa.lg.jp/kenrokuen-garden/info.html",
    verifiedAt: "2026-12-03",
    featured: true,
  },
  {
    id: "higashi-chaya",
    slug: "higashi-chaya",
    provinceSlug: "ishikawa",
    name: "Phố trà Higashi Chaya",
    nameEn: "Higashi Chaya District",
    type: "street",
    lng: 136.66668,
    lat: 36.57256,
    summary: "Phố nhà trà geisha từ năm 1820 với những mặt tiền song gỗ kimusuko, nay là quán trà và tiệm lá vàng.",
    story:
      "Năm 1820 phiên Kaga gom các nhà trà rải rác trong thành về một khu bên kia sông Asano, và Higashi Chaya ra đời. Hai dãy nhà gỗ hai tầng chạy song song, mặt tiền là song gỗ mảnh kimusuko cho người trong nhìn ra mà người ngoài không nhìn vào được. Nhà trà Shima, dựng đúng năm 1820, giữ nguyên phòng tiếp khách tầng trên nơi geisha múa và chơi đàn shamisen; nay nó là Di sản Văn hoá Quan trọng mở cho khách vào xem. Kanazawa làm ra gần như toàn bộ lá vàng của Nhật, nên dọc phố là tiệm bán đồ dát vàng, và cả kem phủ nguyên một lá vàng. Đi lúc chạng vạng, khi đèn trong các nhà trà vừa thắp, phố đẹp hơn hẳn ban trưa.",
    facts: [
      "Khu phố trà được lập năm 1820.",
      "Từ năm 2001, đây là Khu bảo tồn nhóm kiến trúc truyền thống quan trọng cấp quốc gia.",
      "Nhà trà Shima (1820) là Di sản Văn hoá Quan trọng của Nhật Bản.",
      "Kanazawa sản xuất phần lớn lá vàng của cả nước.",
    ],
    travelTips: [
      "Đến trước 10:00 hoặc sau 17:00 để chụp phố vắng; buổi trưa đoàn khách kín lối.",
      "Người dân vẫn sống trong nhiều căn nhà — đừng chụp vào trong nhà hay ngồi lên bậc cửa.",
      "Vào nhà trà Shima phải gửi túi xách ở tủ khoá miễn phí; trà matcha trong phòng trà tính tiền riêng.",
    ],
    bestTime: "Quanh năm",
    visitDuration: "1,5 giờ",
    ticket: "Đi phố miễn phí; nhà trà Shima 600 JPY (tiểu học, THCS 300 JPY)",
    openingHours: "Cả ngày; nhà trà Shima 09:30–17:30 (tháng 12–2 đến 17:00), không nghỉ ngày nào",
    badges: ["popular", "verified"],
    tags: ["phố cổ", "nhà cổ", "trà", "thủ công"],
    nearby: ["kenroku-en", "kanazawa-21st-century-museum"],
    sourceUrl: "http://www.ochaya-shima.com/info/info.html",
    verifiedAt: "2026-12-03",
    featured: true,
  },
  {
    id: "kanazawa-21st-century-museum",
    slug: "kanazawa-21st-century-museum",
    provinceSlug: "ishikawa",
    name: "Bảo tàng Nghệ thuật Đương đại Thế kỷ 21 Kanazawa",
    nameEn: "21st Century Museum of Contemporary Art, Kanazawa",
    type: "museum",
    lng: 136.65821,
    lat: 36.56084,
    summary: "Bảo tàng hình tròn tường kính của SANAA, nổi tiếng với “bể bơi” Leandro Erlich nơi người đứng dưới đáy nước.",
    story:
      "Bảo tàng mở năm 2004, do hai kiến trúc sư Kazuyo Sejima và Ryue Nishizawa (SANAA) thiết kế: một chiếc đĩa tròn tường kính không có mặt trước mặt sau, đi vào từ hướng nào cũng được. Ý tưởng là làm bảo tàng như một quảng trường, nên phần giao lưu ở vòng ngoài vào cửa miễn phí và mở đến tối. Tác phẩm ai cũng biết là Swimming Pool của Leandro Erlich: nhìn từ trên, bạn thấy người đứng dưới đáy bể, nhìn qua làn nước gợn. Còn có phòng Blue Planet Sky của James Turrell, trần khoét một ô vuông mở ra trời thật. Từ ngày 6/5/2027 bảo tàng đóng cửa sửa chữa lớn đến tháng 3/2028, nên nếu định đi thì đi trước đó.",
    facts: [
      "Bảo tàng mở cửa năm 2004.",
      "Thiết kế của SANAA (Kazuyo Sejima và Ryue Nishizawa), nhóm nhận giải Pritzker năm 2010.",
      "Khu giao lưu vòng ngoài vào cửa miễn phí.",
      "Bảo tàng đóng cửa sửa chữa từ 6/5/2027 đến tháng 3/2028.",
    ],
    travelTips: [
      "Muốn xuống tầng dưới của Swimming Pool cần đặt giờ trên trang của bảo tàng; vào ngày đông khách suất hết sớm.",
      "Khu triển lãm nghỉ thứ Hai (gặp ngày lễ thì nghỉ ngày thường kế tiếp); bảo tàng đóng hẳn 29/12–1/1.",
      "Đi bộ năm phút là tới Kenroku-en — ghép hai nơi vào cùng một buổi.",
    ],
    bestTime: "Quanh năm",
    visitDuration: "2 giờ",
    ticket: "Khu giao lưu miễn phí; triển lãm đặc biệt đến 18/4/2027: 1.200 JPY (sinh viên 800 JPY, học sinh 400 JPY)",
    openingHours: "10:00–18:00 khu triển lãm (thứ Sáu, thứ Bảy đến 20:00), nghỉ thứ Hai; khu giao lưu 09:00–22:00",
    badges: ["popular", "verified"],
    tags: ["nghệ thuật đương đại", "bảo tàng", "architecture", "family"],
    nearby: ["kenroku-en", "higashi-chaya"],
    sourceUrl: "https://www.kanazawa21.jp/data_list.php?d=1&g=7",
    verifiedAt: "2026-12-03",
  },
];

export const ishikawaProvince: ProvinceEditorial = {
  slug: "ishikawa",
  summary: "Đất của nhà Maeda giàu nhất các phiên thời Edo, với Kanazawa còn nguyên phố cũ, vườn cảnh và nghề thủ công.",
  story:
    "Thời Edo, phiên Kaga của dòng họ Maeda là phiên giàu nhất nước sau chính Mạc phủ, và họ dồn tiền vào trà đạo, kịch Nō, gốm Kutani, sơn mài Wajima và lá vàng thay vì vào quân đội. Kanazawa không bị ném bom trong Thế chiến II, nên phố samurai, phố nhà trà và chợ Ōmichō vẫn đứng gần như cũ. Từ khi Shinkansen Hokuriku nối tới năm 2015, thành phố cách Tokyo khoảng hai tiếng rưỡi. Bán đảo Noto phía bắc tỉnh vẫn đang dựng lại sau động đất ngày 1/1/2024; Kanazawa thì đón khách bình thường. Đến vào mùa đông, bạn được ăn cua tuyết và nhìn những chiếc ô thừng yukitsuri dưới tuyết.",
  bestTime: "Tháng 4, 11 và 1–2",
  specialties: ["Lẩu vịt jibuni", "Oden Kanazawa", "Cà ri Kanazawa"],
};
