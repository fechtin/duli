// Food Explorer — quán ăn Nhật Bản (026 §Atlas Score).
// Chỉ chọn quán lâu năm, nổi tiếng, còn mở cửa (đối chiếu 2026-12-03). Giá và giờ là mức tham
// khảo từ trang của quán hoặc trang du lịch của thành phố — có thể đổi, kiểm tra lại trước khi đi.
import type { Restaurant } from "@/lib/types";

export const jpRestaurants: Restaurant[] = [
  // Sushi Edomae — Tokyo
  {
    id: "jp-tsukiji-sushisei", dishId: "jp-edomae-sushi", name: "Tsukiji Sushisei (tiệm chính)", provinceSlug: "tokyo",
    address: "4-13-9 Tsukiji, Chūō-ku, Tokyo", lng: 139.77048, lat: 35.66481,
    priceRange: "3.000–8.000 JPY", openHours: "10:00–14:30, 17:00–20:30 (cuối tuần 10:00–20:30); nghỉ thứ Tư",
    labels: ["atlas-pick", "local-favorite"], atlasScore: 88,
    reasons: [
      "Mở từ năm 1889, một trong những tiệm sushi Edomae lâu đời nhất còn ở Tsukiji",
      "Nằm sát chợ ngoài Tsukiji — ăn trưa xong đi dạo các sạp hải sản",
      "Có suất nigiri định sẵn, không cần biết tiếng Nhật vẫn gọi được",
    ],
  },
  // Monjayaki — Tokyo
  {
    id: "jp-monja-kondo", dishId: "jp-monjayaki", name: "Monja Kondō (tiệm chính, Tsukishima)", provinceSlug: "tokyo",
    address: "3-12-10 Tsukishima, Chūō-ku, Tokyo", lng: 139.78115, lat: 35.66257,
    priceRange: "1.500–3.500 JPY", openHours: "17:00–22:00 (thứ Bảy, Chủ nhật, lễ 11:30–22:00); nghỉ 31/12–3/1",
    labels: ["local-favorite", "family"], atlasScore: 86,
    reasons: [
      "Mở từ năm 1950, quán monja lâu năm nhất trên phố Monja Tsukishima",
      "Tự đổ bột lên vỉ sắt giữa bàn, ăn thẳng bằng xẻng nhỏ — nhân viên chỉ cách nếu bạn lúng túng",
      "Ngày thường chỉ mở buổi tối; trưa cuối tuần là lúc dễ có bàn nhất",
    ],
  },
  // Kushikatsu — Osaka
  {
    id: "jp-kushikatsu-daruma", dishId: "jp-kushikatsu", name: "Kushikatsu Daruma (tiệm gốc Shinsekai)", provinceSlug: "osaka",
    address: "2-3-9 Ebisu-higashi, Naniwa-ku, Osaka", lng: 135.50630, lat: 34.65190,
    priceRange: "1.500–2.500 JPY", openHours: "11:00–22:30 (thứ Bảy, Chủ nhật, lễ 10:30–22:30); mở mọi ngày",
    labels: ["street-food", "local-favorite"], atlasScore: 87,
    reasons: [
      "Mở từ năm 1929 ở Shinsekai, nơi món xiên chiên kushikatsu thành danh",
      "Luật nhà: chấm sốt chung đúng một lần — muốn thêm sốt thì múc bằng lá bắp cải",
      "Xiên từ khoảng 143 JPY, đứng cạnh tháp Tsūtenkaku",
    ],
  },
  // Okonomiyaki — Osaka
  {
    id: "jp-mizuno", dishId: "jp-okonomiyaki", name: "Okonomiyaki Mizuno (Dōtonbori)", provinceSlug: "osaka",
    address: "1-4-15 Dōtonbori, Chūō-ku, Osaka", lng: 135.50322, lat: 34.66837,
    priceRange: "1.500–3.000 JPY", openHours: "11:00–22:00; mở mọi ngày (nghỉ 1–2/1)",
    labels: ["atlas-pick", "family"], atlasScore: 88,
    reasons: [
      "Mở từ năm 1945, quán okonomiyaki gia đình giữa phố Dōtonbori",
      "Món nhà là yamaimo-yaki: bột gần như toàn khoai mỡ nạo nên mềm và xốp",
      "Đầu bếp làm sẵn trên vỉ trước mặt, bạn chỉ việc ăn",
    ],
  },
  // Yudōfu — Kyoto
  {
    id: "jp-nanzenji-junsei", dishId: "jp-yudofu", name: "Nanzenji Junsei", provinceSlug: "kyoto",
    address: "Nanzenji-monzen, Sakyō-ku, Kyoto", lng: 135.78992, lat: 35.01138,
    priceRange: "3.850–9.350 JPY", openHours: "11:00–15:30, 17:00–21:30; nghỉ không cố định",
    labels: ["atlas-pick", "fine-dining"], atlasScore: 89,
    reasons: [
      "Đậu phụ hầm ăn trong khu vườn của Junsei Shoin, tòa nhà dựng thời Edo làm trường y",
      "Ngay cổng chùa Nanzen-ji — ghép vào buổi đi bộ Con đường Triết học",
      "Suất yudōfu rẻ nhất khoảng 3.850 JPY, có thể đặt bàn qua trang của quán",
    ],
  },
  // Jingisukan — Hokkaido
  {
    id: "jp-jingisukan-daruma", dishId: "jp-jingisukan", name: "Jingisukan Daruma (tiệm chính)", provinceSlug: "hokkaido",
    address: "Crystal Bldg 1F, Minami 5-jō Nishi 4, Chūō-ku, Sapporo", lng: 141.35246, lat: 43.05384,
    priceRange: "1.500–3.500 JPY", openHours: "17:00–05:00; mở mọi ngày",
    labels: ["local-favorite", "atlas-pick"], atlasScore: 90,
    reasons: [
      "Mở từ năm 1954 ở Susukino, quán thịt cừu nướng được dân Sapporo nhắc tên đầu tiên",
      "Ngồi quầy, mỗi người một chảo gang hình mũ, rau nướng chung với mỡ cừu",
      "Mở tới gần sáng — đi muộn sau 21:00 thường đỡ xếp hàng",
    ],
  },
  // Gyūtan — Sendai
  {
    id: "jp-aji-tasuke", dishId: "jp-gyutan", name: "Aji Tasuke (tiệm chính)", provinceSlug: "miyagi",
    address: "4-4-13 Ichibanchō, Aoba-ku, Sendai", lng: 140.87023, lat: 38.26416,
    priceRange: "2.000–3.500 JPY", openHours: "11:30–21:00; nghỉ thứ Ba",
    labels: ["local-favorite", "atlas-pick"], atlasScore: 89,
    reasons: [
      "Quán tự nhận là nơi khởi đầu món lưỡi bò nướng của Sendai",
      "Suất định sẵn đủ bộ ba kinh điển: lưỡi bò nướng than, canh đuôi bò, cơm lúa mạch",
      "Ngay phố mua sắm Ichibanchō, khoảng 20 phút đi bộ từ ga Sendai",
    ],
  },
  // Hitsumabushi — Nagoya
  {
    id: "jp-atsuta-horaiken", dishId: "jp-hitsumabushi", name: "Atsuta Hōraiken (tiệm chính)", provinceSlug: "aichi",
    address: "503 Gōdo-chō, Atsuta-ku, Nagoya", lng: 136.90689, lat: 35.12014,
    priceRange: "5.000–7.000 JPY", openHours: "11:30–14:00, 16:30–20:30; nghỉ thứ Tư, thứ Năm tuần 2 và 4",
    labels: ["atlas-pick", "fine-dining"], atlasScore: 91,
    reasons: [
      "Mở từ năm 1873; cái tên “hitsumabushi” là nhãn hiệu đăng ký của nhà này",
      "Ăn ba cách: nguyên bản, thêm gia vị, rồi chan nước dùng ở bát cuối",
      "Gần đền Atsuta; giờ cao điểm thường phải ghi tên và chờ lâu, nên tới ngay giờ mở cửa",
    ],
  },
  // Okonomiyaki kiểu Hiroshima
  {
    id: "jp-micchan", dishId: "jp-hiroshima-okonomiyaki", name: "Micchan Sōhonten (Hatchōbori)", provinceSlug: "hiroshima",
    address: "6-7 Hatchōbori, Naka-ku, Hiroshima", lng: 132.46359, lat: 34.39579,
    priceRange: "1.200–2.500 JPY", openHours: "11:30–14:30, 17:30–21:00 (cuối tuần, lễ 11:00–14:30, 17:00–21:00)",
    labels: ["local-favorite", "family"], atlasScore: 87,
    reasons: [
      "Mở từ năm 1950, một trong những quán okonomiyaki lâu đời nhất Hiroshima",
      "Bánh xếp lớp: bột mỏng, bắp cải chất cao, mì xào và trứng ở đáy",
      "Ngồi quầy nhìn đầu bếp lật bánh trên vỉ sắt; cách trạm tàu điện Hatchōbori 5 phút",
    ],
  },
  // Udon Sanuki — Kagawa
  {
    id: "jp-yamagoe-udon", dishId: "jp-sanuki-udon", name: "Yamagoe Udon", provinceSlug: "kagawa",
    address: "602-2 Hagaikami, Ayagawa-chō, Kagawa", lng: 133.92828, lat: 34.22573,
    priceRange: "350–800 JPY", openHours: "09:00–13:30; nghỉ thứ Tư, Chủ nhật",
    labels: ["local-favorite", "street-food"], atlasScore: 88,
    reasons: [
      "Nơi món kama-tama nổi tiếng: udon vừa vớt khỏi nồi trộn với trứng sống",
      "Tự phục vụ kiểu Sanuki: bưng bát, chọn tempura, trả tiền rồi ăn ngoài vườn",
      "Ở vùng quê Ayagawa, cần ô tô; hết mì là đóng sớm, nên đến trước 11:00",
    ],
  },
  // Ramen Hakata — Fukuoka
  {
    id: "jp-ganso-nagahamaya", dishId: "jp-hakata-ramen", name: "Ganso Nagahamaya", provinceSlug: "fukuoka",
    address: "2-5-25 Nagahama, Chūō-ku, Fukuoka", lng: 130.38661, lat: 33.59244,
    priceRange: "600–1.000 JPY", openHours: "06:00–01:45; nghỉ 31/12–5/1",
    labels: ["local-favorite", "street-food"], atlasScore: 90,
    reasons: [
      "Khởi đầu là xe đẩy từ năm 1952 cạnh chợ cá Nagahama, nay vẫn chỉ bán một món",
      "Gọi độ cứng của sợi khi đặt món, ăn xong gọi “kaedama” để thêm sợi",
      "Mở từ 6 giờ sáng tới gần 2 giờ đêm — bữa sáng của dân chợ cá",
    ],
  },
  // Champon — Nagasaki
  {
    id: "jp-shikairo", dishId: "jp-nagasaki-champon", name: "Shikairō", provinceSlug: "nagasaki",
    address: "4-5 Matsugae-machi, Nagasaki", lng: 129.86976, lat: 32.73648,
    priceRange: "1.500–2.500 JPY", openHours: "11:30–15:00, 17:00–20:00; nghỉ không cố định (xem lịch trên trang quán)",
    labels: ["atlas-pick", "family"], atlasScore: 90,
    reasons: [
      "Ông Trần Bình Thuận mở quán năm 1899 và nghĩ ra món champon tại đây",
      "Phòng ăn trên cao nhìn ra cảng Nagasaki, đi bộ tới Vườn Glover",
      "Không nhận đặt bàn; đến ngay giờ mở cửa để khỏi xếp hàng",
    ],
  },
  // Okinawa soba — Okinawa
  {
    id: "jp-kishimoto-shokudo", dishId: "jp-okinawa-soba", name: "Kishimoto Shokudō (tiệm chính)", provinceSlug: "okinawa",
    address: "5 Toguchi, Motobu-chō, Okinawa", lng: 127.89590, lat: 26.66032,
    priceRange: "700–1.200 JPY", openHours: "11:00–17:00; nghỉ thứ Tư",
    labels: ["local-favorite", "atlas-pick"], atlasScore: 88,
    reasons: [
      "Mở từ năm 1905, được coi là quán soba Okinawa lâu đời nhất còn bán",
      "Sợi vẫn nhồi theo lối cũ bằng nước tro gỗ nên dai và hơi sậm màu",
      "Cách Thủy cung Churaumi khoảng 15 phút lái xe; chỉ nhận tiền mặt",
    ],
  },
  // Wanko soba — Iwate
  {
    id: "jp-azumaya", dishId: "jp-wanko-soba", name: "Azumaya (tiệm chính, Morioka)", provinceSlug: "iwate",
    address: "1-8-3 Nakanohashi-dōri, Morioka", lng: 141.15654, lat: 39.70051,
    priceRange: "4.500–6.000 JPY", openHours: "11:00–15:00, 17:00–19:00; nghỉ thứ Tư đầu tháng",
    labels: ["atlas-pick", "family"], atlasScore: 87,
    reasons: [
      "Mở từ năm 1907, tiệm wanko soba lâu đời ở trung tâm Morioka",
      "Người phục vụ đổ từng miếng soba vào bát tới khi bạn đậy nắp — đậy nắp là xin thua",
      "Ai ăn được từ 100 bát trở lên được tặng giấy chứng nhận; buổi tối nhận khách wanko soba tới 18:30",
    ],
  },
  // Oden Kanazawa — Ishikawa
  {
    id: "jp-akadama", dishId: "jp-kanazawa-oden", name: "Kanazawa Oden Akadama (tiệm chính)", provinceSlug: "ishikawa",
    address: "2-21-2 Katamachi, Kanazawa", lng: 136.65177, lat: 36.55964,
    priceRange: "1.000–3.500 JPY", openHours: "12:00–15:00, 16:00–23:00 (Chủ nhật, lễ tới 22:00); nghỉ thứ Hai",
    labels: ["local-favorite", "atlas-pick"], atlasScore: 86,
    reasons: [
      "Mở từ năm 1927, quán oden nhắc tới nhiều nhất ở phố Katamachi",
      "Nồi oden kiểu Kanazawa có bánh mì căn kurumabu và chả cá màu hồng",
      "Mỗi xiên chỉ vài trăm JPY, gọi từng món như ăn vặt",
    ],
  },
  // Fugu — Yamaguchi
  {
    id: "jp-shunpanro", dishId: "jp-fugu", name: "Shunpanrō (tiệm chính, Shimonoseki)", provinceSlug: "yamaguchi",
    address: "4-2 Amidaiji-chō, Shimonoseki", lng: 130.94808, lat: 33.95912,
    priceRange: "8.800–35.000 JPY", openHours: "11:00–14:00, 17:00–22:00; cần đặt trước",
    labels: ["fine-dining", "atlas-pick"], atlasScore: 92,
    reasons: [
      "Năm 1888 được Thủ tướng Itō Hirobumi cấp phép, thành quán cá nóc hợp pháp đầu tiên của Nhật",
      "Hòa ước Shimonoseki 1895 được ký tại đây; nhà tưởng niệm nằm ngay cạnh",
      "Suất cá nóc rẻ nhất khoảng 8.800 JPY cộng 10% phí phục vụ; đặt trước vài ngày",
    ],
  },
];
