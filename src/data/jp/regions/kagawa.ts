import type { Destination, ProvinceContent } from "@/lib/types";

type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const kagawaDestinations: Destination[] = [
  {
    id: "ritsurin-garden",
    slug: "ritsurin-garden",
    provinceSlug: "kagawa",
    name: "Vườn Ritsurin",
    nameEn: "Ritsurin Garden",
    type: "park",
    lng: 134.04393,
    lat: 34.3295,
    summary: "Khu vườn dạo của các lãnh chúa Takamatsu, tựa lưng vào núi Shiun, với hồ, đồi giả và những cây thông uốn hàng trăm năm.",
    story:
      "Các đời lãnh chúa Takamatsu mất hơn một thế kỷ để làm xong Ritsurin, và ngày 16/3/1875 khu vườn được mở cho dân chúng như một công viên của tỉnh. Đây là vườn dạo kiểu Nhật: bạn đi theo lối mòn quanh hồ, và cứ mỗi khúc quanh lại mở ra một khung cảnh mới, có tính toán từ trước. Thông ở đây được cắt tỉa từng cành, có cây như cây ngũ diệp tùng Neagari trồng từ năm 1833 mà rễ trồi hẳn lên mặt đất. Leo lên đồi Hiraihō để nhìn xuống hồ Nanko với cây cầu cong Engetsu-kyō — tấm ảnh mà gần như ai đến cũng chụp. Rồi ngồi trong trà thất Kikugetsu-tei, uống một chén matcha nhìn ra mặt nước; tôi nghĩ đó là cách xem vườn đúng nhất.",
    facts: [
      "Ritsurin được nhà nước xếp hạng Danh thắng đặc biệt (Tokubetsu Meishō).",
      "Vườn mở cửa cho công chúng như công viên của tỉnh ngày 16/3/1875.",
      "Trà thất Kikugetsu-tei được cho là dựng vào cuối thế kỷ 17.",
      "Cây ngũ diệp tùng Neagari được trồng năm 1833.",
      "Vào cửa miễn phí ngày 1/1, 16/3 (ngày mở vườn) và 3/12 (ngày của tỉnh Kagawa).",
    ],
    travelTips: [
      "Đến lúc mở cửa (05:30 mùa hè, 07:00 mùa đông) để có vườn gần như một mình.",
      "Thuyền gỗ dạo hồ Nanko có người chèo, chỗ có hạn; xem giờ và giá trên trang của vườn trước khi đi.",
      "Từ ga JR Ritsurin-kōen-kitaguchi đi bộ khoảng 3 phút đến cổng Bắc; cổng Đông cách ga Kotoden Ritsurin-kōen khoảng 10 phút.",
    ],
    bestTime: "Tháng 4, 6 và 11",
    visitDuration: "1,5–2 giờ",
    ticket: "500 JPY (trẻ em 170 JPY)",
    openingHours:
      "Mở cả năm, giờ đổi theo tháng: 05:30–19:00 (tháng 6–8) đến 07:00–17:00 (tháng 12–1); đóng tạm khi có cảnh báo bão",
    badges: ["popular", "verified"],
    tags: ["vườn", "hồ", "trà", "lá đỏ", "rừng thông"],
    nearby: ["naoshima", "kotohiragu"],
    sourceUrl: "https://www.my-kagawa.jp/ritsuringarden/feature/ritsuringarden/guide",
    verifiedAt: "2026-12-03",
    featured: true,
  },
  {
    id: "naoshima",
    slug: "naoshima",
    provinceSlug: "kagawa",
    name: "Đảo nghệ thuật Naoshima",
    nameEn: "Naoshima",
    type: "island",
    lng: 133.97414,
    lat: 34.45635,
    summary: "Hòn đảo nhỏ trên biển nội địa Seto, nơi các bảo tàng của Andō Tadao và quả bí ngô của Kusama Yayoi nằm giữa làng chài.",
    story:
      "Naoshima từng là đảo của nhà máy luyện đồng và vài làng chài, cho đến khi tập đoàn Benesse bắt đầu đưa nghệ thuật đương đại ra đây từ cuối những năm 1980. Giờ đây bạn xuống phà ở cảng Miyanoura, gặp ngay quả bí ngô đỏ chấm bi của Kusama Yayoi, rồi đạp xe hay đi xe buýt qua những con dốc sang khu Benesse. Nơi phải đến nhất là Bảo tàng Chichu, Andō Tadao xây gần như toàn bộ chìm trong lòng đồi để không làm vỡ cảnh biển. Bên trong chỉ có ba nghệ sĩ: năm bức Hoa súng của Monet dưới ánh sáng tự nhiên, phòng ánh sáng của James Turrell và quả cầu đá đường kính 2,2 m của Walter De Maria. Đừng vội: ở lại một đêm thì bạn có buổi chiều trên bờ biển, khi khách đi trong ngày đã về hết.",
    facts: [
      "Bảo tàng Chichu mở năm 2004, do Andō Tadao thiết kế, phần lớn nằm dưới mặt đất.",
      "Chichu trưng năm bức Hoa súng thời cuối đời của Claude Monet, chỉ chiếu sáng bằng ánh trời.",
      "Phà từ Uno (Okayama) sang Miyanoura mất khoảng 20 phút, giá 370 JPY.",
      "Từ Takamatsu có phà thường (khoảng 50 phút, 680 JPY) và tàu cao tốc (khoảng 30 phút, 1.590 JPY).",
    ],
    travelTips: [
      "Vé Chichu bán theo khung giờ và phải đặt trước trên trang Benesse Art Site; hết vé online thì không bán tại quầy.",
      "Phần lớn bảo tàng trên đảo nghỉ thứ Hai (gặp ngày lễ thì nghỉ thứ Ba); Chichu đóng bảo trì từ 12/1 đến 19/3/2027.",
      "Phà không nhận đặt chỗ, ai đến trước lên trước: ra cảng sớm, nhất là chuyến về cuối ngày.",
    ],
    bestTime: "Tháng 4–5 và 10–11",
    visitDuration: "Cả ngày",
    ticket:
      "Lên đảo miễn phí; Bảo tàng Chichu 2.500 JPY ngày thường, 2.700 JPY cuối tuần và ngày lễ (mua online; tại quầy thêm 300 JPY), dưới 15 tuổi miễn phí nhưng vẫn phải đặt",
    openingHours:
      "Bảo tàng Chichu 10:00–17:00 (vào cửa trước 16:00), nghỉ thứ Hai; đóng bảo trì 12/1–19/3/2027",
    badges: ["trending", "verified"],
    tags: ["đảo", "nghệ thuật đương đại", "bảo tàng", "kiến trúc", "phà"],
    nearby: ["ritsurin-garden", "korakuen"],
    sourceUrl: "https://benesse-artsite.jp/art/chichu.html",
    verifiedAt: "2026-12-03",
    featured: true,
  },
  {
    id: "kotohiragu",
    slug: "kotohiragu",
    provinceSlug: "kagawa",
    name: "Đền Kotohira-gū (Konpira-san)",
    nameEn: "Kotohira-gu (Konpira-san)",
    type: "temple",
    lng: 133.80939,
    lat: 34.18399,
    summary: "Ngôi đền của người đi biển trên sườn núi Zōzu, lên tới chính điện phải leo 785 bậc đá.",
    story:
      "Người Nhật gọi thân mật là Konpira-san, và từ thời Edo đây là đền mà dân thuyền buôn, ngư dân khắp nước muốn một lần trong đời đến lễ. Con dốc bắt đầu giữa phố, hai bên là tiệm udon, tiệm bánh và quầy gậy chống cho thuê, rồi càng lên càng dốc. Tới chính điện là 785 bậc, chừng nửa giờ leo; ai còn sức thì đi tiếp đến Okusha ở bậc thứ 1.368. Dọc đường đừng bỏ qua điện Asahi-sha, mất khoảng 40 năm mới xong năm 1845, chạm khắc dày đến từng mái hiên. Thời xưa người không đi được còn gửi chó mang lễ vật đi thay, nhờ khách đường chuyền tay nhau dắt lên — tục lệ người ta gọi là “chó Konpira”. Lên đến sân chính điện, quay lưng lại là cả đồng bằng Sanuki trải ra tới biển.",
    facts: [
      "Từ chân dốc đến chính điện có 785 bậc đá, đến Okusha là 1.368 bậc.",
      "Thần thờ chính là Ōmononushi và Thiên hoàng Sutoku.",
      "Điện Asahi-sha hoàn thành năm 1845 sau khoảng 40 năm xây.",
      "Thư viện (Shoin) của đền giữ tranh cửa trượt của Maruyama Ōkyo.",
    ],
    travelTips: [
      "Leo một chiều đến chính điện mất khoảng 30 phút; mang nước và giày êm, đoạn ngay trước cổng Ōmon dốc nhất.",
      "Đường lên Okusha có thể đóng không báo trước khi bão, mưa lớn hay cây đổ.",
      "Thư viện nghỉ thứ Ba; Bảo vật quán nghỉ thứ Ba trong 1/10–30/11. Từ 30/12/2026 đến 17/1/2027 cấm xe riêng vào gần đền.",
    ],
    bestTime: "Tháng 4 và 11",
    visitDuration: "2–3 giờ",
    ticket: "Lên đền miễn phí; Bảo vật quán, Thư viện và Takahashi Yuichi-kan thu phí riêng",
    openingHours: "Cổng Ōmon 06:00–18:00; cửa chính điện 07:00–17:00; Okusha 09:00–16:30",
    badges: ["popular", "verified"],
    tags: ["Thần đạo", "leo núi", "kiến trúc gỗ", "viewpoint", "lịch sử"],
    nearby: ["ritsurin-garden", "iya-kazurabashi"],
    sourceUrl: "https://www.konpira.or.jp/",
    verifiedAt: "2026-12-03",
  },
];

export const kagawaProvince: ProvinceEditorial = {
  slug: "kagawa",
  summary: "Tỉnh nhỏ nhất Nhật Bản, quê của udon Sanuki và cửa ngõ ra các đảo nghệ thuật trên biển Seto.",
  story:
    "Kagawa nhỏ đến mức đi tàu từ đầu này sang đầu kia chỉ hơn một giờ, nhưng người Nhật nhớ đến nó trước hết vì một món: udon Sanuki. Quán udon tự phục vụ mở từ sáng sớm, bát rẻ, sợi dai, và nhiều người lái xe đi “săn” vài quán trong một buổi sáng. Thủ phủ Takamatsu có vườn Ritsurin và bến phà ra các đảo của biển nội địa Seto: Naoshima với bảo tàng, Shōdoshima với vườn ô liu. Vào sâu đất liền là Kotohira, nơi bạn leo bậc đá lên đền của người đi biển. Ba ngày ở Kagawa là đủ cho vườn, đảo và đền — với vài bát udon mỗi ngày.",
  bestTime: "Tháng 4–5 và 10–11",
  specialties: ["Mì udon Sanuki", "Gà nướng nguyên đùi (honetsuki-dori)", "Canh bánh dày nhân đậu đỏ (an-mochi zōni)"],
};
