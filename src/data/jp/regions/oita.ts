import type { Destination, ProvinceContent } from "@/lib/types";

type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const oitaDestinations: Destination[] = [
  {
    id: "beppu-jigoku",
    slug: "beppu-jigoku",
    provinceSlug: "oita",
    name: "Bảy “địa ngục” suối nóng Beppu",
    nameEn: "Beppu Hells (Jigoku Meguri)",
    type: "park",
    lng: 131.4697,
    lat: 33.3159,
    summary: "Bảy hồ và mạch nước nóng quá nóng để tắm — xanh lam, đỏ máu, phun cột — ở thị trấn suối nóng Beppu.",
    story:
      "Người Beppu gọi “địa ngục” (jigoku) là những chỗ đất phun hơi nước, bùn sôi và nước nóng mà chẳng ai dám xuống tắm. Bảy địa ngục trong vé chung nằm phần lớn ở khu Kannawa, mỗi cái một màu: Umi Jigoku xanh lam như nước biển và nóng khoảng 98°C, Chinoike Jigoku đỏ như máu vì đất sét chứa sắt, Tatsumaki Jigoku là mạch nước phun lên đều đặn chừng nửa giờ một lần. Có chỗ thì thả trứng vào giỏ luộc bằng hơi đất, có chỗ nuôi cá sấu bằng nước nóng — đúng kiểu điểm du lịch đời Chiêu Hoà, hơi cũ kỹ nhưng vui. Bốn trong bảy địa ngục được công nhận là danh thắng quốc gia. Đi xong, ghé quán jigoku-mushi gần đó để hấp rau và hải sản bằng chính hơi nước nóng của Kannawa.",
    facts: [
      "Vé chung gồm bảy địa ngục: Umi, Chinoike, Tatsumaki, Shiraike, Oniishibōzu, Oniyama và Kamado.",
      "Nước ở Umi Jigoku nóng khoảng 98°C.",
      "Umi, Chinoike, Tatsumaki và Shiraike Jigoku được công nhận là danh thắng quốc gia năm 2009.",
      "Giá vé chung hiện tại áp dụng từ 1/2/2025, dùng được trong ngày mua và ngày hôm sau.",
    ],
    travelTips: [
      "Năm địa ngục ở Kannawa đi bộ được; Chinoike và Tatsumaki cách khoảng 3 km, đi bus hoặc taxi.",
      "Vé chung có hạn hai ngày, nên chia làm hai buổi nếu bạn ở lại Beppu một đêm.",
      "Đến Tatsumaki Jigoku thì hỏi giờ phun kế tiếp để khỏi đứng chờ cả nửa tiếng.",
    ],
    bestTime: "Tháng 10–4",
    visitDuration: "2–3 giờ",
    ticket: "Vé chung 7 địa ngục 2.400 JPY (tiểu học, THCS 1.200 JPY), hiệu lực 2 ngày",
    openingHours: "08:00–17:00, mở cửa quanh năm",
    badges: ["popular", "verified"],
    tags: ["suối nước nóng", "địa chất", "ẩm thực", "family"],
    nearby: ["yufuin"],
    sourceUrl: "https://www.beppu-jigoku.com/fee/index.html",
    verifiedAt: "2026-12-03",
    featured: true,
  },
  {
    id: "yufuin",
    slug: "yufuin",
    provinceSlug: "oita",
    name: "Thị trấn suối nóng Yufuin",
    nameEn: "Yufuin",
    type: "village",
    lng: 131.369,
    lat: 33.2667,
    summary: "Thị trấn suối nóng dưới chân núi Yufu hai đỉnh, với hồ Kinrin bốc hơi trong sáng mùa đông.",
    story:
      "Nếu Beppu là thành phố suối nóng ồn ào thì Yufuin là bản đối lập: một thung lũng lòng chảo dưới núi Yufu, ruộng lúa xen giữa các nhà trọ ryokan thấp mái. Từ ga, con phố Yunotsubo kéo dài về phía hồ Kinrin, hai bên là tiệm bánh, tiệm đồ gốm và quán cà phê — đông đúc giữa trưa. Hồ Kinrin nhỏ, đáy có mạch nước nóng chảy lên, nên vào những sáng lạnh từ thu sang đông, mặt hồ bốc hơi mờ mờ. Muốn thấy cảnh đó, bạn phải ngủ lại Yufuin và ra hồ lúc trời vừa sáng, trước khi các đoàn khách đầu tiên tới. Tối về, ngâm mình trong bồn tắm của ryokan nhìn ra núi Yufu là lý do chính để ở lại.",
    facts: [
      "Đáy hồ Kinrin có cả nước suối lạnh và nước suối nóng chảy lên.",
      "Sáng lạnh từ thu sang đông, mặt hồ Kinrin bốc hơi thành sương.",
      "Từ ga Yufuin đến hồ Kinrin đi bộ khoảng 20–30 phút qua phố Yunotsubo.",
      "Yunotsubo là đường xe chạy bình thường chứ không phải phố đi bộ, và có nhà dân sinh sống.",
    ],
    travelTips: [
      "Ngủ lại một đêm để ra hồ Kinrin lúc sáng sớm, trước khi xe đoàn đến.",
      "Từ Beppu đi bus khoảng một giờ; từ Fukuoka có tàu tốc hành và bus cao tốc thẳng đến Yufuin.",
      "Đi phố Yunotsubo vào buổi sáng hoặc sau 16:00; giữa trưa đông nghẹt.",
    ],
    bestTime: "Tháng 10–2",
    visitDuration: "Nửa ngày",
    ticket: "",
    openingHours: "Cả ngày; cửa hàng trên phố Yunotsubo thường mở ban ngày",
    badges: ["popular"],
    tags: ["suối nước nóng", "hồ", "sương sớm", "mua sắm"],
    nearby: ["beppu-jigoku"],
    sourceUrl: "https://www.yufuin.gr.jp/",
    verifiedAt: "2026-12-03",
  },
];

export const oitaProvince: ProvinceEditorial = {
  slug: "oita",
  summary: "Tỉnh có nhiều nguồn suối nóng nhất Nhật Bản, từ Beppu bốc hơi khắp phố đến Yufuin yên tĩnh dưới núi.",
  story:
    "Đứng trên đồi nhìn xuống Beppu, bạn sẽ thấy hàng trăm cột hơi trắng bốc lên giữa mái nhà — đó là cách Ōita giới thiệu mình. Tỉnh này dẫn đầu Nhật Bản về số nguồn và lượng nước suối nóng, và người ta dùng hơi nóng ấy để tắm, để nấu ăn, để sưởi. Beppu là thành phố suối nóng đông đúc với các “địa ngục” và nhà tắm công cộng giá rẻ; cách một giờ đi bus là Yufuin, thị trấn ryokan dưới chân núi Yufu. Ăn thì có gà tẩm bột chiên toriten và gà rán karaage, món mà người Ōita gọi là đặc sản của mình.",
  bestTime: "Tháng 10–4",
  specialties: ["Gà tẩm bột chiên toriten", "Gà rán karaage Nakatsu", "Cá thu Seki (seki-saba)"],
};
