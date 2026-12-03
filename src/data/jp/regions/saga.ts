import type { Destination, ProvinceContent } from "@/lib/types";

type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const sagaDestinations: Destination[] = [
  {
    id: "yoshinogari",
    slug: "yoshinogari",
    provinceSlug: "saga",
    name: "Công viên di chỉ Yoshinogari",
    nameEn: "Yoshinogari Historical Park",
    type: "park",
    lng: 130.3843,
    lat: 33.3271,
    summary: "Làng có hào bao quanh thời Yayoi, được dựng lại trên chính di chỉ: nhà sàn, chòi canh và hàng rào gỗ.",
    story:
      "Năm 1986, khi khảo sát đất để làm khu công nghiệp, người ta đào trúng một khu định cư lớn thời Yayoi, giai đoạn trồng lúa nước và đồ kim loại mới vào Nhật. Khu làng được bao bởi hào kép, có chòi canh, hàng rào gỗ nhọn và hàng nghìn mộ chum. Thay cho khu công nghiệp, nơi này thành di tích đặc biệt quốc gia rồi thành công viên, với những ngôi nhà mái tranh, kho sàn cao và chính điện hai tầng được dựng lại theo dấu cột tìm thấy dưới đất. Leo lên chòi canh, nhìn ra cánh đồng phẳng của đồng bằng Saga, bạn sẽ hiểu vì sao người xưa chọn chỗ này. Công viên rộng và ít bóng cây, nên đi vào ngày mát thì dễ chịu hơn nhiều.",
    facts: [
      "Di chỉ được phát hiện năm 1986 trong đợt khảo sát làm khu công nghiệp.",
      "Đây là khu định cư có hào bao quanh thời Yayoi lớn bậc nhất Nhật Bản.",
      "Vòng hào ngoài bao quanh khoảng 40 ha.",
      "Trẻ dưới 15 tuổi vào cửa miễn phí.",
    ],
    travelTips: [
      "Từ ga JR Yoshinogari-kōen đi bộ khoảng 15 phút đến cổng Đông.",
      "Mang mũ và nước: công viên rộng, đường đi giữa các khu phần lớn không có bóng mát.",
      "Các lớp trải nghiệm thời Yayoi nhận khách đến 15:30; đến trước trưa nếu muốn thử.",
    ],
    bestTime: "Tháng 3–5 và 10–11",
    visitDuration: "2–3 giờ",
    ticket: "460 JPY (từ 65 tuổi 200 JPY, dưới 15 tuổi miễn phí)",
    openingHours: "09:00–17:00 (tháng 6–8 đến 18:00); nghỉ 31/12, thứ Hai tuần thứ ba của tháng 1 và ngày hôm sau",
    badges: ["hidden-gem", "verified"],
    tags: ["khảo cổ", "tiền sử", "lịch sử", "family"],
    nearby: ["dazaifu-tenmangu"],
    sourceUrl: "https://www.yoshinogari.jp/information/use/",
    verifiedAt: "2026-12-03",
    featured: true,
  },
];

export const sagaProvince: ProvinceEditorial = {
  slug: "saga",
  summary: "Tỉnh đồng bằng giữa Fukuoka và Nagasaki, của gốm sứ Arita, suối nước nóng và một ngôi làng Yayoi dựng lại.",
  story:
    "Saga thường chỉ là khung cửa sổ tàu giữa Fukuoka và Nagasaki, và chính vì vậy nó yên hơn hẳn hai tỉnh láng giềng. Phía đông là đồng bằng lúa với di chỉ Yoshinogari, nơi người ta đọc được cách người Nhật sống cách đây gần hai nghìn năm. Phía tây là Arita và Imari, những thị trấn làm sứ từ thế kỷ 17 mà hàng của họ từng theo tàu Hà Lan sang châu Âu. Thêm vào đó là các thị trấn suối nước nóng Ureshino và Takeo, và cảng cá Yobuko nổi tiếng với mực ăn sống.",
  bestTime: "Tháng 3–5 và 10–11",
  specialties: ["Bò Saga", "Mực sống Yobuko", "Đậu phụ hầm nước suối nóng Ureshino"],
};
