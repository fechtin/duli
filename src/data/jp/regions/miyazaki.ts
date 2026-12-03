import type { Destination, ProvinceContent } from "@/lib/types";

type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const miyazakiDestinations: Destination[] = [
  {
    id: "takachiho-gorge",
    slug: "takachiho-gorge",
    provinceSlug: "miyazaki",
    name: "Hẻm núi Takachiho",
    nameEn: "Takachiho Gorge",
    type: "waterfall",
    lng: 131.3009,
    lat: 32.7025,
    summary: "Hẻm núi vách đá nứt thành cột, nơi thác Manai đổ xuống dòng nước xanh và bạn có thể chèo thuyền ngay bên dưới.",
    story:
      "Rất lâu trước kia, những dòng dung nham và tro nóng phun ra từ núi lửa Aso tràn tới đây, nguội lại thành lớp đá nứt thành những cột nhiều cạnh; sông Gokase cắt dần qua lớp đá ấy thành một hẻm núi hẹp, vách dựng đứng. Điểm nhìn mà ai cũng chụp là thác Manai đổ từ trên vách xuống mặt nước xanh lục. Có một lối đi bộ chạy dọc mép hẻm, nhưng cách gần thác nhất là thuê thuyền chèo 30 phút và tự chèo đến sát chân thác. Takachiho cũng là vùng của các thần thoại Nhật: người ta kể rằng các vị thần đã từ trời xuống chính vùng núi này. Đi thuyền thì nên đặt trước: sáng một ngày thường đầu tháng 12, quầy thuyền đã báo phải chờ hai tiếng rưỡi.",
    facts: [
      "Vách hẻm núi là đá núi lửa nứt thành cột, hình thành từ dòng chảy vụn núi lửa phun ra từ Aso.",
      "Thuyền chèo cho thuê 30 phút, tối đa 3 người mỗi thuyền.",
      "Đặt thuyền chỉ qua mạng, mở từ 09:00 hai tuần trước ngày đi và đóng 09:00 hai ngày trước.",
      "Giá thuê thuyền thay đổi theo ngày; tháng 12/2026 là 4.100 hoặc 5.100 JPY mỗi thuyền.",
    ],
    travelTips: [
      "Đặt thuyền trên mạng đúng 09:00 hai tuần trước; không nhận đặt qua điện thoại và không có danh sách chờ.",
      "Vé trong ngày bán từ sáng tại quầy thuyền, không chọn được giờ; ngày cao điểm có thể hết sạch.",
      "Lối đi bộ dọc hẻm núi miễn phí và mở cả ngày, nên đến sớm để đỗ xe ở bãi gần thác.",
    ],
    bestTime: "Tháng 5–6 và 10–11",
    visitDuration: "1,5–2 giờ",
    ticket: "Lối đi bộ miễn phí; thuyền 30 phút 4.100–5.100 JPY/thuyền tuỳ ngày, quá giờ thêm 1.000 JPY mỗi 10 phút",
    openingHours: "Cả ngày; thuyền 08:30–17:00 (nhận khách đến 16:30)",
    badges: ["popular", "verified"],
    tags: ["thung lũng", "thác nước", "đá núi lửa", "truyền thuyết"],
    nearby: ["mount-aso"],
    sourceUrl: "https://takachiho-kanko.info/boat/detail.php",
    verifiedAt: "2026-12-03",
    featured: true,
  },
];

export const miyazakiProvince: ProvinceEditorial = {
  slug: "miyazaki",
  summary: "Bờ biển nắng phía đông Kyūshū và vùng núi thần thoại Takachiho.",
  story:
    "Miyazaki có khí hậu ấm và nắng nhiều, với hàng cọ dọc bờ biển Nichinan và những bãi sóng mà dân lướt ván cả nước tìm về. Nhưng phần lôi cuốn nhất lại nằm sâu trong núi phía bắc: Takachiho, nơi thần thoại kể các vị thần từ trời giáng xuống, có hẻm núi vách đá hình cột và điệu múa thần kagura. Từ Takachiho đến Aso bên Kumamoto chỉ chừng một giờ rưỡi lái xe, nên nhiều người ghép hai nơi trong một chuyến. Ăn thì nhớ gọi gà nam ban chiên phủ sốt tartar, món ra đời ở chính Miyazaki.",
  bestTime: "Tháng 3–5 và 10–11",
  specialties: ["Gà chiên nam ban (chicken nanban)", "Bò Miyazaki", "Canh nguội hiyajiru"],
};
