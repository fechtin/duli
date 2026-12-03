import type { Destination, ProvinceContent } from "@/lib/types";

type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const toyamaDestinations: Destination[] = [
  {
    id: "tateyama-kurobe-alpine-route",
    slug: "tateyama-kurobe-alpine-route",
    provinceSlug: "toyama",
    name: "Tuyến Alpine Tateyama Kurobe",
    nameEn: "Tateyama Kurobe Alpine Route",
    type: "mountain",
    lng: 137.59532,
    lat: 36.57748,
    summary: "Chuỗi tàu cáp, xe buýt, cáp treo vượt dãy Bắc Alps từ Toyama sang Nagano, qua cao nguyên Murodō và đập Kurobe.",
    story:
      "Tuyến Alpine nối ga Tateyama bên Toyama với Ōgizawa bên Nagano bằng sáu chặng xe khác nhau: tàu cáp kéo, xe buýt cao nguyên, xe buýt điện chạy trong hầm xuyên núi, cáp treo và tàu cáp ngầm. Điểm cao nhất là Murodō, khoảng 2.450 mét, nơi có hồ núi lửa Mikurigaike và những con đường mòn đá giữa đồng cỏ. Mùa xuân, máy ủi đào xuyên lớp tuyết để mở đường, để lại hai bức tường tuyết Yuki no Ōtani cao có năm gần 20 mét. Đầu bên kia là đập Kurobe, đập cao nhất Nhật Bản, xả nước thành cột bụi trắng từ cuối tháng 6 đến giữa tháng 10. Đi trọn tuyến mất gần cả ngày, và với tôi chặng đáng nhớ nhất là cáp treo Tateyama — một nhịp dài không có cột đỡ nào ở giữa.",
    facts: [
      "Murodō, điểm cao nhất của tuyến, nằm ở khoảng 2.450 mét.",
      "Đập Kurobe cao 186 mét, cao nhất Nhật Bản.",
      "Tuyến chỉ chạy từ giữa tháng 4 đến 30/11; mùa đông đóng hoàn toàn.",
      "Cáp treo Tateyama vượt cả nhịp mà không có cột đỡ ở giữa.",
    ],
    travelTips: [
      "Mùa 2026 đã đóng ngày 30/11; mùa 2027 dự kiến mở 15/4 — bức tường tuyết đẹp nhất trong vài tuần đầu.",
      "Đặt vé web trước cho tháng 4–5 và mùa lá đỏ; các chặng hay xếp hàng, nhất là cáp treo.",
      "Gửi hành lý lớn chuyển thẳng sang đầu bên kia, và mang áo ấm: trên Murodō lạnh hơn dưới chân núi cả chục độ.",
    ],
    bestTime: "Tháng 4–5 và 10",
    visitDuration: "Cả ngày",
    ticket: "Một chiều ga Tateyama–Ōgizawa 10.940 JPY (trẻ em 5.480 JPY); khứ hồi 19.680 JPY (trẻ em 9.840 JPY)",
    openingHours: "Chạy từ 15/4 đến 30/11 (mùa 2027 dự kiến 15/4–30/11); giờ chuyến đầu và chuyến cuối đổi theo mùa",
    badges: ["popular", "verified"],
    tags: ["núi", "tuyết", "cáp treo", "hồ", "viewpoint"],
    nearby: ["kurobe-gorge-railway", "matsumoto-castle"],
    sourceUrl: "https://www.alpen-route.com/access_new/fare/person/",
    verifiedAt: "2026-12-03",
    featured: true,
  },
  {
    id: "kurobe-gorge-railway",
    slug: "kurobe-gorge-railway",
    provinceSlug: "toyama",
    name: "Tàu toa trần hẻm núi Kurobe",
    nameEn: "Kurobe Gorge Railway",
    type: "mountain",
    lng: 137.58519,
    lat: 36.81542,
    summary: "Đoàn tàu nhỏ chở công nhân làm đập năm xưa, nay chở khách sâu vào hẻm núi chữ V sâu nhất Nhật Bản.",
    story:
      "Đường ray khổ hẹp này được Công ty Điện lực xây để chở người và vật liệu lên các đập thuỷ điện trên sông Kurobe, rồi mới mở cho khách đi từ năm 1953. Từ ga Unazuki Onsen đến ga cuối Keyakidaira dài khoảng 20 km, tàu chạy chậm qua hơn bốn mươi đường hầm và hơn hai mươi cây cầu, sát vách đá đến mức bạn nghe được tiếng nước dưới chân. Toa mở không có cửa kính, gió lạnh và tiếng bánh sắt vang thẳng vào tai. Động đất Noto đầu năm 2024 làm sạt đá ở khu Kanetsuri, nên suốt hai năm rưỡi tàu chỉ chạy tới Nekomata; ngày 1/10/2026 tuyến mới thông lại đến Keyakidaira. Mùa lá đỏ cuối tháng 10, cả hẻm núi đổi màu từng ngày.",
    facts: [
      "Tuyến Unazuki–Keyakidaira dài khoảng 20 km.",
      "Tàu bắt đầu chở khách du lịch chính thức từ năm 1953.",
      "Sau động đất Noto 2024, tàu chỉ chạy tới Nekomata cho đến hết tháng 9/2026.",
      "Toàn tuyến chạy lại từ ngày 1/10/2026.",
    ],
    travelTips: [
      "Tàu nghỉ mùa đông: mùa 2026 kết thúc 6/12 (riêng 1–6/12 chỉ chạy Unazuki–Sasadaira); mùa sau thường mở khoảng cuối tháng 4.",
      "Đặt chỗ trước; vé đi Keyakidaira có lúc chỉ nhận qua điện thoại, nên kiểm tra trang hãng khi lên kế hoạch.",
      "Ngồi toa mở thì mang áo gió và khăn quàng; khu đi dạo quanh Keyakidaira vẫn bị hạn chế vì đang sửa chữa sau động đất.",
    ],
    bestTime: "Tháng 5 và 10–11",
    visitDuration: "Nửa ngày",
    ticket: "Một chiều Unazuki–Keyakidaira 2.480 JPY (trẻ em 1.240 JPY); toa có cửa kính thêm 600 JPY mỗi lượt",
    openingHours:
      "Chạy khoảng cuối tháng 4 đến 30/11 (năm 2026 kéo dài đến 6/12, chỉ tới Sasadaira); nghỉ mùa đông",
    badges: ["popular"],
    tags: ["tàu", "thung lũng", "lá đỏ", "suối nước nóng"],
    nearby: ["tateyama-kurobe-alpine-route"],
    sourceUrl: "https://www.kurotetu.co.jp/news-detail/?post=650",
    verifiedAt: "2026-12-03",
  },
];

export const toyamaProvince: ProvinceEditorial = {
  slug: "toyama",
  summary: "Vịnh biển sâu nằm ngay dưới những đỉnh núi cao 3.000 mét, nơi đi một ngày từ bãi cá lên tuyết.",
  story:
    "Ít nơi nào ở Nhật dãy núi mọc thẳng từ biển như Toyama: từ bờ vịnh Toyama, những ngày trời trong bạn nhìn thấy cả dãy Tateyama phủ tuyết sừng sững phía sau thành phố. Vịnh sâu hơn 1.000 mét ngay sát bờ, nên tôm trắng, mực đom đóm và cá cam buri mùa đông đều đánh bắt gần, đem về chợ còn tươi. Nước tuyết từ núi chảy xuống thành những con sông dốc, và chính sức nước ấy sinh ra đập Kurobe cùng con tàu hẻm núi. Shinkansen Hokuriku đưa bạn từ Tokyo đến Toyama trong khoảng hai giờ, và từ đây vượt tuyến Alpine sang Nagano là một trong những ngày đi đáng giá nhất Nhật Bản.",
  bestTime: "Tháng 4–5 và 10",
  specialties: ["Cơm cá hồi lá tre (masu-zushi)", "Tôm trắng Toyama (shiro-ebi)", "Mì ramen Toyama Black"],
};
