import type { Destination, ProvinceContent } from "@/lib/types";

type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const kumamotoDestinations: Destination[] = [
  {
    id: "kumamoto-castle",
    slug: "kumamoto-castle",
    provinceSlug: "kumamoto",
    name: "Thành Kumamoto",
    nameEn: "Kumamoto Castle",
    type: "palace",
    lng: 130.7049,
    lat: 32.8069,
    summary: "Toà thành tường đá cong vút của Katō Kiyomasa, vẫn đang được sửa sau hai trận động đất 2016 và 2026.",
    story:
      "Katō Kiyomasa xây thành Kumamoto vào đầu thế kỷ 17, nổi tiếng với những bức tường đá cong dần lên như cánh cung, chân thoải mà đỉnh dựng đứng để không ai trèo nổi. Năm 1877 thành chịu vây trong cuộc nổi dậy Satsuma; tháp chính cháy trước trận đánh và được dựng lại bằng bê tông năm 1960. Động đất tháng 4/2016 làm sập hàng loạt tường đá và hư hại gần như mọi công trình; tháp chính mở cửa lại năm 2021, còn tường và các tháp canh thì vẫn đang được sửa từng viên đá một. Ngày 28/7/2026 một trận động đất mạnh 7,1 độ lại làm sập tường đá ở khoảng 40 chỗ; thành đóng cửa hơn hai tuần và mở lại từ 13/8. Đi trên lối tham quan trên cao, bạn sẽ thấy những viên đá được đánh số xếp thành hàng chờ về chỗ cũ — cảnh đó đáng xem không kém tháp chính.",
    facts: [
      "Thành được Katō Kiyomasa hoàn thành vào đầu thế kỷ 17.",
      "Tháp chính cháy năm 1877 và được dựng lại bằng bê tông năm 1960.",
      "Tháp chính sửa xong sau động đất 2016 vào năm 2021.",
      "Động đất ngày 28/7/2026 làm sập tường đá ở khoảng 40 chỗ; thành mở lại từ 13/8/2026.",
      "Tháp Uto-yagura là một trong số ít công trình gốc còn lại, hiện vẫn đang sửa tường đá.",
    ],
    travelTips: [
      "Tàu điện đến trạm Kumamotojō/Shiyakusho-mae rồi đi bộ lên; mua vé trực tuyến trước để khỏi xếp hàng.",
      "Mua vé chung với Wakuwakuza (850 JPY) để xem phim và mô hình về lịch sử thành.",
      "Một số khu vẫn rào; đi theo lối tham quan đặc biệt và xem trang thông báo về khu đang đóng.",
    ],
    bestTime: "Tháng 3–4 và 10–11",
    visitDuration: "2 giờ",
    ticket: "800 JPY (học sinh tiểu học, THCS 300 JPY); vé chung với Wakuwakuza 850 JPY",
    openingHours: "09:00–17:00 (tháng 9–6), 09:00–19:00 (tháng 7–8); nhận khách đến 1 giờ trước giờ đóng; nghỉ 29/12",
    badges: ["popular", "verified"],
    tags: ["thành cổ", "lịch sử", "hoa anh đào", "kiến trúc"],
    nearby: ["mount-aso"],
    sourceUrl: "https://castle.kumamoto-guide.jp/info/",
    verifiedAt: "2026-12-03",
    featured: true,
  },
  {
    id: "mount-aso",
    slug: "mount-aso",
    provinceSlug: "kumamoto",
    name: "Núi lửa Aso",
    nameEn: "Mount Aso",
    type: "mountain",
    lng: 131.0846,
    lat: 32.8817,
    summary: "Núi lửa còn hoạt động giữa một trong những miệng hõm núi lửa lớn nhất thế giới, với đồng cỏ xanh và làng mạc trong lòng chảo.",
    story:
      "Aso không phải một ngọn núi mà là cả một lòng chảo: miệng hõm núi lửa dài khoảng 25 km, rộng 18 km, bên trong có đồng ruộng, đường tàu và các thị trấn với hàng chục nghìn người. Giữa lòng chảo là nhóm đỉnh trung tâm, trong đó Nakadake vẫn bốc khói. Khi núi yên, bạn có thể lái xe lên mép miệng núi lửa và nhìn xuống hồ nước màu xanh ngọc sôi sùng sục; nhưng chỉ cần khí lưu huỳnh tăng hay mức cảnh báo nâng lên là khu này đóng. Năm 2026 mức cảnh báo lên 3 vào tháng 8, rồi hạ về 2 từ 1/9 với vùng cấm khoảng 1 km quanh miệng núi lửa, và đến đầu tháng 12 thành phố Aso vẫn đóng đường lên miệng núi lửa. Dù không lên được miệng, đồng cỏ Kusasenri với ngựa thả và điểm ngắm Daikanbō trên vành chảo vẫn cho bạn thấy trọn quy mô của Aso.",
    facts: [
      "Miệng hõm núi lửa Aso dài khoảng 25 km theo hướng bắc–nam và rộng khoảng 18 km.",
      "Nakadake là miệng núi lửa còn hoạt động; việc lên xem phụ thuộc mức cảnh báo và khí núi lửa.",
      "Tháng 8/2026 mức cảnh báo nâng lên 3, từ 1/9/2026 hạ về 2 (cấm vào khoảng 1 km quanh miệng).",
      "Xem miệng núi lửa miễn phí; chỉ đường Aso Park Road thu phí xe.",
    ],
    travelTips: [
      "Trước khi đi, xem trang thông tin khí núi lửa Aso trong ngày; miệng núi lửa có thể đóng bất cứ lúc nào.",
      "Người bị hen suyễn hoặc bệnh tim phổi không nên lại gần miệng núi lửa kể cả khi mở cửa.",
      "Thuê xe từ Kumamoto là cách tiện nhất để đi cả Kusasenri, Daikanbō và đền Aso trong một ngày.",
    ],
    bestTime: "Tháng 4–6 và 10–11",
    visitDuration: "Nửa ngày",
    ticket: "Xem miệng núi lửa miễn phí; đường Aso Park Road 1.000 JPY/ô tô, 400 JPY/xe máy",
    openingHours:
      "09:00–17:00 (1/12–19/3), 08:30–17:30 (tháng 11), 08:30–18:00 (20/3–31/10) cho đường lên miệng núi lửa; đầu tháng 12/2026 đường đang đóng",
    badges: ["popular", "verified"],
    tags: ["núi lửa", "đồi cỏ", "viewpoint", "vườn quốc gia"],
    nearby: ["kumamoto-castle", "takachiho-gorge"],
    sourceUrl: "https://www.city.aso.kumamoto.jp/tourism/spot/park_road_fee/",
    verifiedAt: "2026-12-03",
    featured: true,
  },
];

export const kumamotoProvince: ProvinceEditorial = {
  slug: "kumamoto",
  summary: "Tỉnh của thành Kumamoto và núi lửa Aso, nơi nước ngầm trong vắt chảy ra từ lòng đất núi lửa.",
  story:
    "Kumamoto đứng giữa Kyūshū, và hai thứ định hình nó là núi lửa Aso và những trận động đất. Nước mưa ngấm qua lớp đất núi lửa Aso thành nguồn nước ngầm mà cả thành phố Kumamoto uống, nên nước máy ở đây lấy hoàn toàn từ lòng đất. Thành Kumamoto vẫn đang được sửa sau trận động đất năm 2016, và trận động đất tháng 7/2026 lại làm sập thêm tường đá — đi tham quan lúc này cũng là xem một công trường phục dựng. Từ thành phố, một giờ lái xe là bạn đã ở trong lòng chảo Aso, giữa đồng cỏ thả ngựa và bò thịt đỏ.",
  bestTime: "Tháng 3–5 và 10–11",
  specialties: ["Thịt ngựa sống (basashi)", "Mì ramen Kumamoto", "Củ sen nhồi mù tạt (karashi renkon)"],
};
