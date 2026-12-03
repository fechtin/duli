import type { Destination, ProvinceContent } from "@/lib/types";

type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const ehimeDestinations: Destination[] = [
  {
    id: "dogo-onsen",
    slug: "dogo-onsen",
    provinceSlug: "ehime",
    name: "Suối nước nóng Dōgo (Dōgo Onsen Honkan)",
    nameEn: "Dogo Onsen Honkan",
    type: "village",
    lng: 132.7864,
    lat: 33.85206,
    summary: "Nhà tắm công cộng bằng gỗ dựng năm 1894 ở Matsuyama, vừa mở lại toàn bộ năm 2024 sau năm năm rưỡi tu sửa.",
    story:
      "Dōgo được coi là một trong những suối nước nóng lâu đời nhất Nhật Bản, và toà Honkan gỗ ba tầng hoàn thành năm 1894 là trái tim của khu phố này. Từ năm 2019 toà nhà vừa tu sửa chống động đất vừa mở cửa một phần, đến ngày 11/7/2024 mới mở lại toàn bộ. Bạn chọn một trong mấy “khoá tắm”: rẻ nhất là xuống thẳng bồn Kami-no-yu ở tầng trệt, đắt hơn là tắm bồn Tama-no-yu nhỏ hơn rồi lên phòng nghỉ trên lầu, mặc yukata uống trà ăn bánh. Natsume Sōseki từng dạy học ở Matsuyama và cho nhân vật Botchan ngâm mình ở đây, nên quanh phố đâu cũng thấy tên Botchan. Đến tối, khi đèn trong các ô cửa gỗ bật sáng và khách mặc yukata đi guốc gỗ lóc cóc ngoài phố, toà nhà đẹp nhất.",
    facts: [
      "Toà Kami-no-yu của Dōgo Onsen Honkan hoàn thành năm 1894 và là Di sản Văn hoá quan trọng từ năm 1994.",
      "Sau đợt tu sửa bắt đầu năm 2019, Honkan mở lại toàn bộ ngày 11/7/2024.",
      "Honkan có hai bồn tắm, Kami-no-yu và Tama-no-yu, kết hợp với phòng nghỉ thành bốn khoá tắm chính.",
      "Yūshinden là phòng tắm riêng dựng cho hoàng gia, hôm nay chỉ xem theo tour có hướng dẫn (500 JPY).",
    ],
    travelTips: [
      "Các khoá thường không nhận đặt chỗ, xếp hàng mua vé; đi sáng sớm (mở 06:00) hoặc sau 20:00 để tránh hàng dài.",
      "Hai phòng nghỉ riêng trên tầng 3 phải đặt trước trên trang đặt chỗ, chỉ 5 lượt một ngày mỗi phòng.",
      "Khoá tầng trệt chỉ có bồn tắm, không có chỗ nghỉ: mang khăn riêng theo.",
    ],
    bestTime: "Tháng 10–3",
    visitDuration: "1,5 giờ",
    ticket:
      "Kami-no-yu tầng trệt 700 JPY; Kami-no-yu + phòng nghỉ tầng 2 1.300 JPY; Tama-no-yu + tầng 2 2.000 JPY; Tama-no-yu + phòng riêng tầng 3 2.500 JPY (trẻ 2–11 tuổi nửa giá)",
    openingHours:
      "06:00–23:00 (vào cửa trước 22:30) với khoá tầng trệt; các khoá có phòng nghỉ 06:00–22:00, vào trước 20:30–21:00; nghỉ một ngày trong tháng 12",
    badges: ["popular", "verified"],
    tags: ["suối nước nóng", "kiến trúc gỗ", "lịch sử", "về đêm"],
    nearby: ["matsuyama-castle"],
    sourceUrl: "https://dogo.jp/onsen/honkan",
    verifiedAt: "2026-12-03",
    featured: true,
  },
  {
    id: "matsuyama-castle",
    slug: "matsuyama-castle",
    provinceSlug: "ehime",
    name: "Thành Matsuyama",
    nameEn: "Matsuyama Castle",
    type: "palace",
    lng: 132.76575,
    lat: 33.84565,
    summary: "Toà thành trên đỉnh núi Katsuyama giữa thành phố, một trong mười hai tháp thành còn giữ nguyên từ thời Edo.",
    story:
      "Katō Yoshiaki bắt đầu xây thành Matsuyama năm 1602 trên đỉnh núi Katsuyama cao 132 m, ngay giữa thành phố bây giờ. Tháp thành bạn thấy hôm nay được dựng lại vào cuối thời Edo, và là một trong mười hai tháp thành gốc còn lại ở Nhật — không phải bê tông đúc lại như nhiều nơi. Đường lên có thể đi bộ hai mươi phút, hoặc ngồi cáp treo, hoặc ngồi ghế lift một người lơ lửng qua tán cây, mà tôi thấy vui hơn hẳn. Trên đỉnh, các lớp cổng và tường đá dựng thành mê cung để làm chậm kẻ tấn công. Leo cầu thang gỗ dốc đứng lên tầng cao nhất của tháp, bạn nhìn ra toàn Matsuyama và biển nội địa Seto phía xa.",
    facts: [
      "Thành được khởi công năm 1602 dưới thời lãnh chúa Katō Yoshiaki.",
      "Núi Katsuyama nơi đặt thành cao 132 m.",
      "Tháp thành Matsuyama là một trong mười hai tháp thành gốc còn tồn tại ở Nhật.",
      "Lên núi có cáp treo (khoảng 3 phút) và ghế lift (khoảng 6 phút) chạy song song.",
    ],
    travelTips: [
      "Ghế lift ngừng chạy khi trời mưa; ngày mưa thì đi cáp treo hoặc đi bộ.",
      "Vé tháp thành bán đến 30 phút trước giờ đóng; tháng 12–1 tháp đóng sớm lúc 16:30.",
      "Ghé vườn Ninomaru dưới chân thành trên đường xuống, rồi đi tàu điện mặt đất (tram) sang Dōgo.",
    ],
    bestTime: "Tháng 3–4 và 11",
    visitDuration: "2 giờ",
    ticket: "Tháp thành 520 JPY (tiểu học 160 JPY); cáp treo hoặc ghế lift khứ hồi 520 JPY, một chiều 270 JPY",
    openingHours:
      "Tháp thành 09:00–17:00 (tháng 8 đến 17:30, tháng 12–1 đến 16:30), nghỉ thứ Tư tuần thứ ba của tháng 12; cáp treo 08:30–17:30",
    badges: ["popular", "verified"],
    tags: ["thành cổ", "lịch sử", "cáp treo", "viewpoint", "hoa anh đào"],
    nearby: ["dogo-onsen"],
    sourceUrl: "https://www.matsuyamajo.jp/guide/",
    verifiedAt: "2026-12-03",
    featured: true,
  },
];

export const ehimeProvince: ProvinceEditorial = {
  slug: "ehime",
  summary: "Tỉnh tây bắc Shikoku của quýt, của suối nước nóng Dōgo và cung đường xe đạp Shimanami vượt biển.",
  story:
    "Nhắc đến Ehime, người Nhật nghĩ ngay đến quýt: sườn đồi nào nhìn ra biển cũng có vườn quýt, và nhiều nơi bán nước quýt như bán nước lọc. Thủ phủ Matsuyama dễ chịu đến lạ: tàu điện mặt đất chạy từ toà thành trên đồi đến suối nước nóng Dōgo chưa đến hai mươi phút. Phía bắc, đường Shimanami Kaidō nối Imabari với Onomichi bên Hiroshima qua một chuỗi đảo và cầu, có làn riêng cho xe đạp. Phía nam là Uwajima và những thị trấn ven vịnh ít khách hơn hẳn. Ở Ehime, bạn ngâm nước nóng buổi tối và đạp xe qua biển buổi sáng.",
  bestTime: "Tháng 3–5 và 10–11",
  specialties: ["Cơm cá tráp (taimeshi)", "Chả cá chiên jakoten", "Bánh cuộn Ichiroku (Ichiroku-taruto)"],
};
