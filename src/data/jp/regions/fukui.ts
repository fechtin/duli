import type { Destination, ProvinceContent } from "@/lib/types";

type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const fukuiDestinations: Destination[] = [
  {
    id: "tojinbo",
    slug: "tojinbo",
    provinceSlug: "fukui",
    name: "Vách đá Tōjinbō",
    nameEn: "Tojinbo Cliffs",
    type: "viewpoint",
    lng: 136.12583,
    lat: 36.23768,
    summary: "Dải vách đá cột lục giác dài khoảng 1 km đổ thẳng xuống biển Nhật Bản, ngắm hoàng hôn đẹp nhất bờ Hokuriku.",
    story:
      "Tōjinbō là một dải đá andesit nứt thành những cột năm, sáu cạnh xếp sát nhau như bó bút chì khổng lồ, chạy khoảng một cây số dọc bờ biển Mikuni. Cảnh này hiếm đến mức cả khu được xếp hạng Di tích Thiên nhiên cấp quốc gia. Tên gọi lấy từ một nhà sư hung bạo tên Tōjinbō, tương truyền bị đẩy xuống vực từ chính mỏm đá này; người ta kể biển nổi giông suốt bốn mươi chín ngày sau đó. Không có lan can trên phần lớn mỏm đá, nên bạn được đứng sát mép nhìn sóng đập — và cũng vì thế phải cẩn thận. Đến lúc chiều tà, mặt trời lặn thẳng xuống biển ngay trước mặt.",
    facts: [
      "Vách đá cột (columnar joint) andesit dài khoảng 1 km dọc bờ biển.",
      "Tōjinbō là Di tích Thiên nhiên và Danh thắng cấp quốc gia.",
      "Tàu ngắm cảnh chạy khoảng 30 phút từ Tōjinbō ra đảo Oshima và quay về.",
      "Tháp Tōjinbō cao 55 mét, đỉnh tháp ở độ cao khoảng 100 mét so với mặt biển.",
    ],
    travelTips: [
      "Từ ga Mikuni (tàu Echizen) đi bus Keifuku khoảng 15 phút đến bến cuối Tōjinbō.",
      "Đi giày đế bám: đá ướt và trơn, nhiều chỗ không có rào chắn.",
      "Tàu ngắm vách hay nghỉ khi biển động, nhất là mùa đông — gọi hỏi trước nếu muốn đi tàu.",
    ],
    bestTime: "Tháng 4–10",
    visitDuration: "1,5 giờ",
    ticket: "Đi dọc vách đá miễn phí; tàu ngắm cảnh 2.000 JPY (tiểu học 1.000 JPY); tháp Tōjinbō 500 JPY",
    openingHours: "Cả ngày; tàu ngắm cảnh 09:00–16:00 (mùa đông đến 15:30); tháp 09:00–17:00 (mùa đông đến 16:30)",
    badges: ["popular", "verified"],
    tags: ["vách đá", "bờ biển", "địa chất", "sunset"],
    nearby: ["eihei-ji"],
    sourceUrl: "https://fuku-iro.jp/spot/detail_10144.html",
    verifiedAt: "2026-12-03",
    featured: true,
  },
  {
    id: "eihei-ji",
    slug: "eihei-ji",
    provinceSlug: "fukui",
    name: "Chùa Eihei-ji (Vĩnh Bình Tự)",
    nameEn: "Eihei-ji",
    type: "temple",
    lng: 136.35602,
    lat: 36.05571,
    summary: "Đại bản sơn của Thiền phái Tào Động do thiền sư Dōgen lập năm 1244, nơi tăng sinh vẫn tu tập hằng ngày giữa rừng tuyết tùng.",
    story:
      "Thiền sư Dōgen, người mang Thiền Tào Động từ nhà Tống về Nhật, rời Kyoto lên núi Fukui lập Eihei-ji năm 1244 để tránh xa phố thị. Gần tám thế kỷ sau, đây vẫn là một tu viện thật: tăng sinh trẻ dậy trước bình minh, toạ thiền, lau hành lang bằng tay, và bạn sẽ gặp họ đi lại lặng lẽ trong lúc tham quan. Các điện chính nằm trên sườn đồi, nối với nhau bằng những hành lang gỗ có mái, lên xuống bằng bậc thang, nên đi một vòng là đi giữa rừng tuyết tùng cổ thụ. Hãy ngẩng lên ở điện Sanshōkaku: trần nhà phủ kín 230 bức tranh hoa chim do các hoạ sĩ vẽ năm 1930. Đi vào sáng mùa đông, khi tuyết phủ mái và tiếng mõ vang trong hành lang, tôi hiểu vì sao Dōgen chọn nơi này.",
    facts: [
      "Chùa do thiền sư Dōgen lập năm 1244.",
      "Eihei-ji và Sōji-ji (Yokohama) là hai đại bản sơn của Thiền phái Tào Động.",
      "Trần điện Sanshōkaku có 230 bức tranh vẽ năm 1930.",
      "Các điện chính nối với nhau bằng hành lang có mái, đi tham quan bên trong theo một vòng.",
    ],
    travelTips: [
      "Từ ga Fukui có bus thẳng Eiheiji Liner, khoảng 30 phút.",
      "Đây là tu viện đang hoạt động: giữ im lặng, không chụp tăng sinh và đi tất vì phải bỏ giày.",
      "Vào mùa đông hành lang gỗ rất lạnh — mang tất dày.",
    ],
    bestTime: "Tháng 5–6, 11 và 1–2",
    visitDuration: "1,5 giờ",
    ticket: "700 JPY (tiểu học, THCS 300 JPY)",
    openingHours: "08:30–16:30 (vào cửa đến 16:00), mở quanh năm; giờ có thể đổi theo lịch tu tập của chùa",
    badges: ["hidden-gem", "verified"],
    tags: ["chùa", "thiền", "Phật giáo", "rừng"],
    nearby: ["tojinbo"],
    sourceUrl: "https://daihonzan-eiheiji.com/sanpai.html",
    verifiedAt: "2026-12-03",
    featured: true,
  },
];

export const fukuiProvince: ProvinceEditorial = {
  slug: "fukui",
  summary: "Tỉnh nhỏ bên biển Nhật Bản có vách đá Tōjinbō, chùa Thiền Eihei-ji, cua Echizen và hoá thạch khủng long.",
  story:
    "Fukui ít được nhắc đến bằng các tỉnh láng giềng, nhưng chứa vài thứ hiếm có: vách đá cột Tōjinbō, đại bản sơn Thiền Tào Động Eihei-ji, và mỏ hoá thạch khủng long phong phú nhất Nhật Bản ở Katsuyama, nơi có bảo tàng khủng long lớn. Mùa đông, cua tuyết Echizen đánh bắt ngoài khơi được gắn thẻ vàng riêng. Từ năm 2024 Shinkansen Hokuriku đã chạy tới ga Fukui và Tsuruga, nên đi từ Kanazawa chỉ khoảng hai mươi phút. Ở lại một đêm ở suối nước nóng Awara, sáng ra Tōjinbō, chiều lên Eihei-ji là một ngày rất trọn.",
  bestTime: "Tháng 4–5 và 11–2",
  specialties: ["Mì soba củ cải echizen oroshi", "Cơm thịt heo chiên sốt (sauce katsudon)", "Cua Echizen"],
};
