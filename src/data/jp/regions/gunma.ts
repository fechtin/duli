import type { Destination, ProvinceContent } from "@/lib/types";

type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const gunmaDestinations: Destination[] = [
  {
    id: "kusatsu-onsen",
    slug: "kusatsu-onsen",
    provinceSlug: "gunma",
    name: "Thị trấn suối nước nóng Kusatsu",
    nameEn: "Kusatsu Onsen",
    type: "village",
    lng: 138.5963,
    lat: 36.6229,
    summary: "Thị trấn onsen trên núi xoay quanh Yubatake, một 'ruộng nước nóng' bốc hơi ngay giữa quảng trường.",
    story:
      "Ở hầu hết thị trấn onsen, nước nóng giấu trong các nhà tắm. Ở Kusatsu, nó chảy giữa phố: Yubatake là một dải máng gỗ dài nơi nước suối nóng bỏng, nồng mùi lưu huỳnh, chảy qua để nguội bớt trước khi dẫn về các nhà trọ, cặn khoáng vàng xanh bám dày dưới đáy. Nước quá nóng nên người Kusatsu xưa nghĩ ra yumomi — dùng những tấm ván dài khuấy nước vừa hát cho nguội mà không pha nước lạnh. Ngày nay bạn xem điệu ấy trong nhà Netsunoyu cạnh Yubatake, và có suất cho khách cầm ván thử. Tối, Yubatake lên đèn, người ta khoác yukata đi lại giữa hơi nước. Mình khuyên ngủ lại một đêm, vì Kusatsu đẹp nhất sau khi xe bus khách ngày đã về.",
    facts: [
      "Yubatake là nguồn nước nóng chính giữa thị trấn, nước chảy qua máng gỗ để hạ nhiệt.",
      "Nước suối Kusatsu có tính axit mạnh và mùi lưu huỳnh rõ.",
      "Yumomi là cách khuấy nước nóng bằng ván gỗ cho nguội mà không pha nước lạnh.",
      "Nhà Netsunoyu cạnh Yubatake diễn yumomi và múa mỗi ngày.",
    ],
    travelTips: [
      "Từ Tokyo đi tàu JR tới ga Naganohara-Kusatsuguchi rồi bus khoảng 25 phút, hoặc bus thẳng từ Shinjuku.",
      "Vé xem yumomi chỉ bán tại quầy từ 30 phút trước mỗi suất; không đặt trước được.",
      "Nước rất axit: tháo trang sức bạc trước khi ngâm và tắm tráng lại bằng nước thường sau đó.",
    ],
    bestTime: "Tháng 10–3",
    visitDuration: "Nửa ngày",
    ticket: "Dạo quanh Yubatake miễn phí; xem yumomi ở Netsunoyu 700 JPY (tiểu học 350 JPY)",
    openingHours: "Yubatake mở cả ngày, lên đèn buổi tối; Netsunoyu diễn yumomi lúc 10:00, 10:30, 11:00, 15:30, 16:00 và 16:30",
    badges: ["popular", "verified"],
    tags: ["suối nước nóng", "mùa đông", "về đêm", "văn hoá dân gian"],
    nearby: ["tomioka-silk-mill"],
    sourceUrl: "https://www.kusatsu-onsen.ne.jp/netsunoyu/",
    verifiedAt: "2026-12-03",
    featured: true,
  },
  {
    id: "tomioka-silk-mill",
    slug: "tomioka-silk-mill",
    provinceSlug: "gunma",
    name: "Xưởng tơ Tomioka",
    nameEn: "Tomioka Silk Mill",
    type: "unesco",
    lng: 138.88778,
    lat: 36.25528,
    summary: "Nhà máy ươm tơ kiểu Pháp mà chính phủ Minh Trị dựng năm 1872 để kéo Nhật Bản vào thời công nghiệp.",
    story:
      "Năm 1872, chính phủ Minh Trị cần một thứ để bán ra thế giới, và thứ đó là tơ sống. Họ thuê kỹ sư người Pháp Paul Brunat, nhập máy ươm tơ từ Pháp và dựng ở Tomioka một nhà máy gạch đỏ với khung gỗ — gạch do thợ ngói Nhật nung, xây theo lối Pháp. Các cô gái từ khắp nơi được tuyển về học kéo tơ bằng máy rồi mang kỹ thuật về quê. Nhà máy chạy liên tục tới năm 1987, nên các nhà kho kén dài hơn trăm mét, xưởng ươm tơ với giàn máy cũ và nhà ở của Brunat vẫn còn gần như nguyên vẹn. Đi cùng hướng dẫn viên sẽ thấy nhiều chi tiết mà tự đi dễ bỏ qua.",
    facts: [
      "Xưởng tơ mở cửa năm 1872 do chính phủ Minh Trị xây dựng.",
      "Kỹ sư người Pháp Paul Brunat được mời sang để thiết kế và vận hành.",
      "Nhà máy hoạt động tới năm 1987.",
      "Xưởng tơ Tomioka cùng các di tích liên quan được UNESCO công nhận Di sản Thế giới năm 2014.",
    ],
    travelTips: [
      "Từ ga Takasaki đi tàu Jōshin tới ga Jōshū-Tomioka, rồi đi bộ khoảng 15 phút.",
      "Có tour hướng dẫn 200 JPY mỗi người (THCS trở xuống 100 JPY); hỏi lịch tại quầy vé.",
      "Vào cửa trước 16:30; xưởng nghỉ 29–31/12.",
    ],
    bestTime: "Quanh năm",
    visitDuration: "1,5 giờ",
    ticket: "1.000 JPY (cấp 3, đại học 250 JPY; tiểu học, THCS 150 JPY)",
    openingHours: "09:00–17:00 (vào cửa đến 16:30); nghỉ 29–31/12",
    badges: ["unesco", "verified"],
    tags: ["UNESCO", "công nghiệp", "lịch sử cận đại", "quốc bảo"],
    nearby: ["kusatsu-onsen"],
    sourceUrl: "https://www.tomioka-silk.jp/_tomioka-silk-mill/visit/",
    verifiedAt: "2026-12-03",
  },
];

export const gunmaProvince: ProvinceEditorial = {
  slug: "gunma",
  summary: "Tỉnh núi phía bắc Tokyo, quê của suối nước nóng Kusatsu và nghề tơ tằm đã đưa Nhật Bản vào thời công nghiệp.",
  story:
    "Gunma là tỉnh của núi và nước nóng. Kusatsu, Ikaho, Minakami — những tên onsen quen thuộc với người Tokyo đều ở đây, cách thủ đô chừng hai, ba giờ. Thế kỷ 19, đồng bằng phía nam nuôi tằm cho cả nước, và xưởng tơ Tomioka là nơi Nhật Bản học làm công nghiệp kiểu phương Tây. Mùa đông tuyết phủ các khu trượt tuyết phía bắc, gió khô thổi từ núi xuống đồng bằng. Món ăn đậm chất bột: udon, bánh yaki-manjū nướng phết tương miso ngọt.",
  bestTime: "Tháng 10–3",
  specialties: ["Mì udon Mizusawa", "Bánh nướng yaki-manjū", "Konnyaku Gunma"],
};
