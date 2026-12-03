import type { Destination, ProvinceContent } from "@/lib/types";

type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const nagasakiDestinations: Destination[] = [
  {
    id: "glover-garden",
    slug: "glover-garden",
    provinceSlug: "nagasaki",
    name: "Vườn Glover",
    nameEn: "Glover Garden",
    type: "park",
    lng: 129.8691,
    lat: 32.7334,
    summary: "Những ngôi nhà gỗ kiểu phương Tây của thương nhân nước ngoài thời mở cảng, trên sườn đồi nhìn xuống cảng Nagasaki.",
    story:
      "Khi Nagasaki mở cửa cho thương nhân phương Tây năm 1859, họ dựng nhà trên đồi Minami-yamate, nhìn thẳng xuống cảng. Ngôi nhà của thương nhân người Scotland Thomas Glover dựng năm 1863 là toà nhà gỗ kiểu phương Tây cổ nhất còn lại ở Nhật Bản, với hiên rộng, mái ngói Nhật và khung cửa sổ kiểu Âu. Glover buôn tàu, súng và than, góp tay vào mỏ than Takashima và nhà máy đóng tàu của Nagasaki, nên nhà ông nằm trong Di sản Thế giới về Cách mạng Công nghiệp Minh Trị. Vườn còn quy tụ thêm mấy ngôi nhà Tây khác được chuyển về từ khắp thành phố. Đi thang cuốn lên đỉnh rồi thả bộ xuống dốc là cách đỡ mỏi chân nhất, và chiều muộn là lúc cảng đẹp nhất.",
    facts: [
      "Nhà Glover cũ dựng năm 1863, là toà nhà gỗ kiểu phương Tây cổ nhất còn lại ở Nhật.",
      "Nhà Glover cũ thuộc Di sản Thế giới “Các địa điểm Cách mạng Công nghiệp Minh Trị” (2015).",
      "Bảng giá vé mới (người lớn 1.300 JPY) áp dụng từ ngày 1/4/2026.",
      "Từ 1/11 đến 31/12 vườn mở muộn đến 20:00 để ngắm cảng về đêm.",
    ],
    travelTips: [
      "Đi tàu điện đến trạm Ōura Tenshudō, đi bộ lên dốc qua nhà thờ Ōura.",
      "Đi thang cuốn lên cổng số 2 trên cao rồi đi dần xuống; nhận khách đến 20 phút trước giờ đóng.",
      "Tháng 11–12 ở lại đến chập tối để nhìn đèn cảng và xưởng đóng tàu bên kia vịnh.",
    ],
    bestTime: "Tháng 3–5 và 10–12",
    visitDuration: "1,5 giờ",
    ticket: "1.300 JPY (học sinh tiểu học đến THPT 650 JPY), giá từ 1/4/2026",
    openingHours: "08:00–18:00; 1/11–31/12 mở đến 20:00; nhận khách đến 20 phút trước giờ đóng",
    badges: ["unesco", "popular", "verified"],
    tags: ["khai cảng", "biệt thự", "vườn", "UNESCO", "viewpoint"],
    nearby: ["nagasaki-peace-park", "gunkanjima"],
    sourceUrl: "https://glover-garden.jp/guide/",
    verifiedAt: "2026-12-03",
  },
  {
    id: "nagasaki-peace-park",
    slug: "nagasaki-peace-park",
    provinceSlug: "nagasaki",
    name: "Công viên Hoà bình Nagasaki",
    nameEn: "Nagasaki Peace Park",
    type: "park",
    lng: 129.8640,
    lat: 32.7769,
    summary: "Công viên tưởng niệm vụ ném bom nguyên tử ngày 9/8/1945, cạnh tâm chấn và Bảo tàng Bom nguyên tử.",
    story:
      "Lúc 11:02 ngày 9/8/1945, Mỹ thả một quả bom nguyên tử plutonium xuống thung lũng Urakami ở phía bắc Nagasaki. Theo thành phố, đến cuối năm 1945 khoảng 74.000 người đã chết và khoảng 75.000 người bị thương; trong số nạn nhân có người Triều Tiên bị đưa đến làm việc ở các nhà máy và tù binh Đồng minh. Trên đồi phía bắc tâm chấn là Công viên Hoà bình với bức tượng Hoà bình cao 9,7 m: tay phải chỉ lên trời về phía mối đe doạ của bom, tay trái duỗi ngang cầu hoà bình. Đi bộ xuống phía nam là cột đen đánh dấu tâm chấn, rồi Bảo tàng Bom nguyên tử với đồng hồ dừng ở 11:02, chai lọ chảy dính vào nhau và lời kể của người sống sót. Hãy dành thời gian cho bảo tàng: công viên cho bạn hình ảnh, còn bảo tàng cho bạn con người.",
    facts: [
      "Bom nổ lúc 11:02 ngày 9/8/1945 trên thung lũng Urakami.",
      "Thành phố ước tính khoảng 74.000 người chết và 75.000 người bị thương đến cuối năm 1945.",
      "Tượng Hoà bình cao 9,7 m do nhà điêu khắc Kitamura Seibō tạc, hoàn thành năm 1955.",
      "Lễ tưởng niệm hoà bình được tổ chức tại công viên vào sáng 9/8 hằng năm.",
      "Bảo tàng Bom nguyên tử miễn phí phòng trưng bày vào ngày 9/8.",
    ],
    travelTips: [
      "Đi tàu điện đến trạm Heiwa-kōen hoặc Matsuyama-machi; công viên và bảo tàng cách nhau 10 phút đi bộ.",
      "Bảo tàng chỉ 200 JPY; một số khu trưng bày đang sửa đến khoảng tháng 3/2027, xem thông báo trước.",
      "Đây là nơi tưởng niệm: nói khẽ, không leo lên tượng đài, và hỏi trước khi chụp người đang cầu nguyện.",
    ],
    bestTime: "Quanh năm",
    visitDuration: "2–3 giờ",
    ticket: "Công viên miễn phí; Bảo tàng Bom nguyên tử 200 JPY (học sinh 100 JPY)",
    openingHours:
      "Công viên mở cả ngày; bảo tàng 08:30–17:30 (tháng 9–4), 08:30–18:30 (tháng 5–8), 08:30–20:00 (7–9/8); nhận khách đến 30 phút trước giờ đóng; nghỉ 29–31/12",
    badges: ["verified"],
    tags: ["tưởng niệm", "chiến tranh", "lịch sử hiện đại", "bảo tàng"],
    nearby: ["glover-garden"],
    sourceUrl: "https://www.city.nagasaki.lg.jp/heiwa/3030000/3030300/p005150.html",
    verifiedAt: "2026-12-03",
    featured: true,
  },
  {
    id: "gunkanjima",
    slug: "gunkanjima",
    provinceSlug: "nagasaki",
    name: "Đảo Gunkanjima (Hashima)",
    nameEn: "Gunkanjima (Hashima Island)",
    type: "island",
    lng: 129.7383,
    lat: 32.6277,
    summary: "Hòn đảo mỏ than bỏ hoang ngoài khơi Nagasaki, phủ kín chung cư bê tông, chỉ lên được bằng tour có giấy phép.",
    story:
      "Hashima vốn là một rạn đá nhỏ, được Mitsubishi mua năm 1890 rồi lấn biển dần để khai thác than dưới đáy biển. Đến cuối thập niên 1950, khoảng 5.300 người sống trên một hòn đảo dài chừng 480 m, trong những dãy chung cư bê tông san sát — nhìn từ xa giống chiến hạm, nên mới có tên Gunkanjima. Trong thập niên 1940, người lao động từ bán đảo Triều Tiên và người Trung Quốc bị đưa đến làm việc trong mỏ, trong điều kiện khắc nghiệt. Khi đảo được ghi danh Di sản Thế giới năm 2015, chính phủ Nhật thừa nhận trước UNESCO rằng nhiều người Triều Tiên và người khác đã bị đưa đến trái ý muốn và bị buộc lao động; năm 2021 Uỷ ban Di sản Thế giới bày tỏ “hết sức lấy làm tiếc” vì phần thuyết minh chưa thể hiện đầy đủ điều này. Mỏ đóng cửa năm 1974, và hôm nay bạn chỉ được đi trên lối tham quan ở mũi nam, nhìn những bức tường mục dần ra biển.",
    facts: [
      "Mitsubishi mua đảo năm 1890; mỏ than đóng cửa năm 1974.",
      "Dân số đảo lên đến khoảng 5.300 người vào cuối thập niên 1950.",
      "Thập niên 1940 người lao động Triều Tiên và người Trung Quốc bị buộc làm việc trong mỏ.",
      "Đảo thuộc Di sản Thế giới “Các địa điểm Cách mạng Công nghiệp Minh Trị” (2015).",
      "Chỉ năm hãng tàu được thành phố cấp phép đưa khách lên đảo.",
    ],
    travelTips: [
      "Đặt tour trước với một trong các hãng được cấp phép; không có cách tự lên đảo.",
      "Sóng gió có thể khiến tàu chỉ chạy vòng quanh đảo mà không cập bến, kể cả hôm trời trông có vẻ êm.",
      "Đi giày bệt, không mang ô (bị cấm), mang nước và thuốc say sóng; trên đảo không có nhà vệ sinh.",
    ],
    bestTime: "Tháng 4–6 và 10–11",
    visitDuration: "2–3 giờ",
    ticket:
      "Tour tàu tuỳ hãng (ví dụ Gunkanjima Concierge từ 5.500 JPY ngày thường, 6.000 JPY cuối tuần), cộng phí lên đảo 650 JPY (học sinh 320 JPY) từ 1/4/2026",
    openingHours: "09:00–17:20 tuỳ hãng, mỗi hãng một chuyến sáng và một chuyến chiều; lên đảo khoảng 45 phút; phụ thuộc sóng gió",
    badges: ["unesco", "popular", "verified"],
    tags: ["mỏ cũ", "đảo", "UNESCO", "chiến tranh", "phế tích"],
    nearby: ["glover-garden", "nagasaki-peace-park"],
    sourceUrl: "https://www.gunkanjima-concierge.com/",
    verifiedAt: "2026-12-03",
    featured: true,
  },
];

export const nagasakiProvince: ProvinceEditorial = {
  slug: "nagasaki",
  summary: "Thành phố cảng từng là cửa sổ duy nhất của Nhật ra phương Tây, và là nơi thứ hai trên thế giới bị bom nguyên tử.",
  story:
    "Suốt hơn hai trăm năm Nhật đóng cửa, Nagasaki là nơi duy nhất tàu Hà Lan và Trung Quốc được cập bến, qua đảo nhân tạo Dejima. Vì vậy thành phố có nhà thờ, khu phố Hoa, những ngôi nhà Tây trên đồi và món ăn lai như champon hay bánh castella. Ngày 9/8/1945 quả bom nguyên tử thứ hai rơi xuống thung lũng Urakami, và Công viên Hoà bình cùng bảo tàng ở đó là chặng không nên bỏ qua. Ngoài khơi là đảo Gunkanjima, tàn tích của mỏ than với một lịch sử lao động cưỡng bức cần được kể thẳng. Thành phố nằm trong lòng chảo đồi, nên buổi tối hãy lên núi Inasa nhìn đèn sáng phủ kín các sườn dốc.",
  bestTime: "Tháng 3–5 và 10–12",
  specialties: ["Mì champon Nagasaki", "Mì xào giòn sara udon", "Bánh castella"],
};
