import type { Destination, ProvinceContent } from "@/lib/types";

type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const mieDestinations: Destination[] = [
  {
    id: "ise-jingu",
    slug: "ise-jingu",
    provinceSlug: "mie",
    name: "Thần cung Ise (Nội cung và Ngoại cung)",
    nameEn: "Ise Grand Shrine",
    type: "temple",
    lng: 136.72518,
    lat: 34.455,
    summary: "Ngôi đền thiêng nhất của Thần đạo, thờ nữ thần Mặt Trời Amaterasu, cứ hai mươi năm lại được dựng lại từ gỗ mới.",
    story:
      "Ise Jingū không phải một ngôi đền mà là cả một quần thể hơn trăm đền lớn nhỏ, với hai trung tâm: Ngoại cung (Gekū) gần ga Iseshi, thờ thần lương thực Toyouke, và Nội cung (Naikū) cách đó mấy cây số, thờ Amaterasu, tổ thần của hoàng gia. Cứ hai mươi năm một lần, điện thờ chính được dựng lại y hệt bằng gỗ bách mới trên mảnh đất bên cạnh, nên kiến trúc ở đây vừa cổ vừa luôn mới tinh. Bạn vào Nội cung qua cầu gỗ Uji-bashi, đi trên lối sỏi trắng giữa rừng tuyết tùng, rửa tay ở bờ sông Isuzu rồi lên bậc đá trước điện chính, nơi chỉ được nhìn qua tấm rèm trắng và không được chụp ảnh. Cái lạ là bạn gần như không thấy gì, và chính vì thế nó để lại ấn tượng. Ra khỏi cổng là phố Oharai-machi và hẻm Okage Yokochō, nơi ăn bánh Akafuku và bát udon Ise mềm nhũn để kết thúc buổi viếng.",
    facts: [
      "Lễ Shikinen Sengū dựng lại điện thờ mỗi 20 năm; lần thứ 62 diễn ra năm 2013, lần kế tiếp dự kiến năm 2033.",
      "Nội cung thờ Amaterasu, Ngoại cung thờ Toyouke, thần lo việc dâng lương thực cho Amaterasu.",
      "Thần cung Ise gồm 125 đền lớn nhỏ, trải ở nhiều nơi trong tỉnh Mie.",
      "Giờ viếng đổi theo tháng: muộn nhất đến 19:00 vào tháng 5–8, sớm nhất đóng lúc 17:00 vào tháng 10–12.",
    ],
    travelTips: [
      "Theo lệ xưa, viếng Ngoại cung trước rồi mới đến Nội cung; giữa hai nơi có bus chạy khoảng 15 phút.",
      "Đến Nội cung trước 08:00 để đi lối sỏi khi còn vắng, rồi xuống phố Oharai-machi khi các quán bắt đầu mở.",
      "Không chụp ảnh từ bậc đá trước điện chính trở vào; đi giày dễ bước vì lối sỏi dày.",
    ],
    bestTime: "Quanh năm",
    visitDuration: "Nửa ngày",
    ticket: "",
    openingHours: "05:00–17:00 vào tháng 10–12; 05:00–18:00 tháng 1–4 và 9; 05:00–19:00 tháng 5–8; giờ thay đổi dịp đầu năm",
    badges: ["popular", "verified"],
    tags: ["nghi lễ", "rừng", "kiến trúc gỗ", "phố cổ"],
    nearby: ["meoto-iwa"],
    sourceUrl: "https://www.isejingu.or.jp/visit/",
    verifiedAt: "2026-12-03",
    featured: true,
  },
  {
    id: "meoto-iwa",
    slug: "meoto-iwa",
    provinceSlug: "mie",
    name: "Đá Vợ Chồng Meoto Iwa (Futami)",
    nameEn: "Meoto Iwa (Wedded Rocks)",
    type: "viewpoint",
    lng: 136.78871,
    lat: 34.50843,
    summary: "Hai tảng đá giữa biển Futami được buộc vào nhau bằng sợi thừng rơm thiêng, nơi mặt trời mọc giữa hai đá vào mùa hạ chí.",
    story:
      "Ở bờ biển Futami, cách Ise khoảng hai mươi phút xe bus, hai tảng đá một lớn một nhỏ nhô lên khỏi mặt nước và được nối với nhau bằng một sợi thừng rơm thiêng shimenawa. Người ta gọi chúng là đá vợ chồng, nhưng với đền Futami Okitama phía sau, chúng là cổng torii trông ra hòn đá thiêng Okitama chìm dưới biển. Ngày xưa người hành hương tắm biển ở đây để thanh tẩy trước khi lên Thần cung Ise, nên đến nay vẫn có lệ ghé Futami trước. Khắp sân đền là tượng ếch, vì 'kaeru' trong tiếng Nhật vừa là con ếch vừa là 'trở về'. Khoảng tháng 5 đến tháng 7, mặt trời mọc đúng giữa hai tảng đá, và những sáng trời thật trong còn thấy được bóng núi Phú Sĩ ở xa.",
    facts: [
      "Đá lớn cao khoảng 9 m, đá nhỏ khoảng 4 m; sợi thừng shimenawa được thay mới vài lần mỗi năm.",
      "Với đền Futami Okitama, đôi đá là cổng torii trông ra hòn đá thiêng Okitama dưới biển.",
      "Từ tháng 5 đến tháng 7, mặt trời mọc ở khoảng giữa hai tảng đá.",
      "Tượng ếch khắp sân đền là lời chơi chữ 'kaeru': ếch và trở về.",
    ],
    travelTips: [
      "Đến lúc bình minh vào tháng 5–7; ngày trời trong có thể thấy núi Phú Sĩ phía sau đôi đá.",
      "Xem lịch thay thừng shimenawa trên trang của đền nếu muốn dự lễ.",
      "Từ ga JR Futaminoura đi bộ khoảng 15 phút, hoặc đi bus từ Iseshi xuống trạm Meoto-iwa Higashiguchi.",
    ],
    bestTime: "Tháng 5–7",
    visitDuration: "1 giờ",
    ticket: "",
    openingHours: "Cả ngày; quầy bùa của đền 07:00–16:45 (tháng 11–2 đến 16:15)",
    badges: ["verified"],
    tags: ["ven biển", "bình minh", "nghi lễ", "truyền thuyết"],
    nearby: ["ise-jingu"],
    sourceUrl: "https://futamiokitamajinja.or.jp/faq/",
    verifiedAt: "2026-12-03",
  },
];

export const mieProvince: ProvinceEditorial = {
  slug: "mie",
  summary: "Tỉnh của Thần cung Ise, bờ biển răng cưa Ise-Shima và nghề lặn biển của các bà ama.",
  story:
    "Suốt thời Edo, người Nhật dành dụm cả đời cho một chuyến 'Oise-mairi', đi bộ tới Ise viếng nữ thần Mặt Trời, và tỉnh Mie đến nay vẫn sống nhờ con đường hành hương ấy. Quanh Thần cung là phố cổ bán bánh mochi, udon và bia thủ công. Xuống phía nam là bán đảo Shima với bờ biển răng cưa, những bè nuôi ngọc trai ở vịnh Ago và các bà ama vẫn lặn bắt bào ngư bằng hơi thở. Vào trong đất liền có Matsusaka, quê của một trong những loại bò wagyu đắt nhất Nhật Bản. Phần lớn khách đi trong ngày từ Nagoya hay Osaka, nhưng ở lại một đêm mới kịp đón bình minh ở Futami.",
  bestTime: "Quanh năm",
  specialties: ["Mì udon Ise", "Tôm hùm Ise", "Bò Matsusaka"],
};
