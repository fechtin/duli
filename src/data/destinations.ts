import type { Destination } from "@/lib/types";
import { northMountainsDestinations } from "./regions/northMountains.ts";
import { redRiverDeltaDestinations } from "./regions/redRiverDelta.ts";
import { northCentralDestinations } from "./regions/northCentral.ts";
import { southCentralHighlandsDestinations } from "./regions/southCentralHighlands.ts";
import { southeastDestinations } from "./regions/southeast.ts";
import { mekongDestinations } from "./regions/mekong.ts";
import { northeastDepthDestinations } from "./regions/depth/northeast.ts";
import { redRiverDeltaDepthDestinations } from "./regions/depth/redRiverDelta.ts";
import { mekongDeltaDepthDestinations } from "./regions/depth/mekongDelta.ts";
import { southCentralCoastDepthDestinations } from "./regions/depth/southCentralCoast.ts";
import { southeastDepthDestinations } from "./regions/depth/southeast.ts";
import { centralHighlandsDepthDestinations } from "./regions/depth/centralHighlands.ts";
import { northwestDepthDestinations } from "./regions/depth/northwest.ts";
import { northCentralCoastDepthDestinations } from "./regions/depth/northCentralCoast.ts";
// Hub depth (tasks/038) — tourist hubs get 14-22 entries instead of the flat 3 the 033
// coverage pass left them with, so an itinerary has something to build a day out of.
import { daNangCoreDestinations } from "./regions/hubs/daNangCore.ts";
import { daNangOuterDestinations } from "./regions/hubs/daNangOuter.ts";
import { hoiAnOldTownDestinations } from "./regions/hubs/hoiAnOldTown.ts";
import { hoiAnAroundDestinations } from "./regions/hubs/hoiAnAround.ts";
import { hanoiOldQuarterDestinations } from "./regions/hubs/hanoiOldQuarter.ts";
import { hanoiCitadelDestinations } from "./regions/hubs/hanoiCitadel.ts";
import { hanoiOuterDestinations } from "./regions/hubs/hanoiOuter.ts";
import { hcmCenterDestinations } from "./regions/hubs/hcmCenter.ts";
import { hcmOuterDestinations } from "./regions/hubs/hcmOuter.ts";
import { hueRoyalDestinations } from "./regions/hubs/hueRoyal.ts";
import { hueAroundDestinations } from "./regions/hubs/hueAround.ts";
import { daLatCityDestinations } from "./regions/hubs/daLatCity.ts";
import { daLatAroundDestinations } from "./regions/hubs/daLatAround.ts";
import { nhaTrangDestinations } from "./regions/hubs/nhaTrang.ts";
import { phuQuocDestinations } from "./regions/hubs/phuQuoc.ts";
import { sapaDestinations } from "./regions/hubs/sapa.ts";
import { haLongDestinations } from "./regions/hubs/haLong.ts";
import { ninhBinhDestinations } from "./regions/hubs/ninhBinh.ts";
// Tour stops (tasks/039) — places published itineraries visit that the 038 pass missed. Candidates
// whose coordinate could not be resolved were dropped rather than guessed.
import { hanoiTourDestinations } from "./regions/tours/hanoi.ts";
import { hcmTourDestinations } from "./regions/tours/hcm.ts";
import { daLatTourDestinations } from "./regions/tours/daLat.ts";
import { phuQuocTourDestinations } from "./regions/tours/phuQuoc.ts";
import { centralTourDestinations } from "./regions/tours/central.ts";

// Seed destinations — official content, Vietnamese source (Bible 009 §5).
// This is the AUTHORING source for D1 (scripts/build-d1-seed.mjs). The client reads from
// the API, not this module.
// Galleries use deterministic illustrated placeholders (no external hosting; cost ≈ 0).
// Real photos can later be served from R2 by swapping GalleryImage.seed for a key.

export const destinations: Destination[] = [
  // ── Hà Giang ──────────────────────────────────────────────
  {
    id: "lung-cu-flag-tower",
    sourceUrl: "https://vi.wikipedia.org/wiki/C%E1%BB%99t_c%E1%BB%9D_L%C5%A9ng_C%C3%BA",
    verifiedAt: "2026-08-06",
    slug: "lung-cu-flag-tower",
    provinceSlug: "ha-giang",
    name: "Cột cờ Lũng Cú",
    nameEn: "Lung Cu Flag Tower",
    type: "mountain",
    lng: 105.3133,
    lat: 23.3617,
    summary:
      "Cột cờ trên đỉnh núi Rồng, điểm cực Bắc của đất nước; leo hết bậc đá thì cả cao nguyên đá và đường biên theo sông Nho Quế mở ra dưới chân.",
    story:
      "Lũng Cú là chỗ xa nhất về phía bắc mà bạn có thể đứng trên đất Việt Nam, và cảm giác đó rõ nhất khi gió từ bên kia biên giới thổi qua, lạnh trong veo kể cả giữa hè. Lá cờ rộng 54m², người ta hay nhắc là tượng trưng cho 54 dân tộc, từ dưới chân núi đã thấy, lên gần thì nghe cả tiếng vải đập trong gió. Đường lên là 839 bậc đá, đi chậm, nghỉ vài chặng là tới. Trên đỉnh, cao nguyên đá Đồng Văn trải ra một màu xám xanh, lác đác ruộng bậc thang và bản người Mông, dòng Nho Quế uốn theo đường biên. Hai cái hồ nhỏ dưới chân núi mà dân gọi là mắt rồng cũng chỉ thấy rõ từ trên này.",
    facts: [
      "Cột cờ cao 33,15m, đặt trên đỉnh núi Rồng ở độ cao gần 1.470m.",
      "Lá cờ có diện tích 54m², tượng trưng cho 54 dân tộc Việt Nam.",
      "Từ đỉnh cột cờ nhìn xuống thấy hai hồ nước mà dân địa phương gọi là 'mắt rồng'.",
    ],
    travelTips: [
      "Mang áo ấm kể cả mùa hè: trên đỉnh gió lộng, lạnh hơn dưới thị trấn nhiều.",
      "Lên sớm lúc trời còn quang; sương mù ở đây kéo lên che kín tầm nhìn khá thường.",
    ],
    bestTime: "Tháng 10–12 (mùa hoa tam giác mạch) hoặc tháng 9 (mùa lúa chín)",
    visitDuration: "Nửa ngày",
    ticket: "25.000đ",
    openingHours: "07:00 – 18:00",
    badges: ["popular", "verified"],
    tags: ["mountain", "culture", "photography"],
    nearby: ["dong-van-old-town", "ma-pi-leng-pass"],
    featured: true,
  },
  {
    id: "ma-pi-leng-pass",
    sourceUrl: "https://vi.wikipedia.org/wiki/%C4%90%C3%A8o_M%C3%A3_P%C3%AD_L%C3%A8ng",
    verifiedAt: "2026-08-06",
    slug: "ma-pi-leng-pass",
    provinceSlug: "ha-giang",
    name: "Đèo Mã Pì Lèng",
    nameEn: "Ma Pi Leng Pass",
    type: "mountain",
    lng: 105.2667,
    lat: 23.2333,
    summary:
      "Đoạn đèo trên đường Hạnh Phúc giữa Đồng Văn và Mèo Vạc, một bên vách đá, một bên vực sông Nho Quế xanh ngọc; được xếp vào 'tứ đại đỉnh đèo'.",
    story:
      "Mã Pì Lèng là đoạn đường mà người lái nào cũng tự giảm ga. Đường Hạnh Phúc bám vách núi, bên này là đá tai mèo dựng đứng, bên kia là vực rơi thẳng xuống sông Nho Quế, nước xanh màu ngọc đến mức nhìn như không thật. Dừng ở điểm ngắm giữa đèo, gió hút từ hẻm vực lên, bạn mới thấy con đường mình vừa đi chỉ là một vạch mảnh cắt vào núi. Tên đèo theo tiếng Mông là 'sống mũi con ngựa', nhìn cái sườn núi gồ lên giữa hai bên dốc là hiểu vì sao. Nếu còn thời gian, xuống bến đi thuyền một vòng hẻm Tu Sản, từ mặt nước ngước lên hai vách đá cao hút, cảm giác khác hẳn lúc đứng trên đèo.",
    facts: [
      "Đèo dài khoảng 20km, ở độ cao gần 1.500m.",
      "Tên 'Mã Pì Lèng' theo tiếng Mông nghĩa là 'sống mũi con ngựa'.",
      "Hẻm vực Tu Sản bên dưới là hẻm vực sâu nhất Đông Nam Á.",
    ],
    travelTips: [
      "Xuống bến đi thuyền sông Nho Quế một vòng hẻm Tu Sản; ngước từ dưới lên nhìn đèo và vách đá còn ấn tượng hơn trên đường.",
      "Chạy chậm, nhất là lúc mưa và sương; đường hẹp, nhiều khúc cua gấp, xe tải vẫn qua lại.",
    ],
    bestTime: "Tháng 9–11, trời khô ráo, ít sương",
    visitDuration: "2–3 giờ",
    ticket: "",
    openingHours: "Cả ngày",
    badges: ["trending", "hidden-gem"],
    tags: ["mountain", "photography"],
    nearby: ["lung-cu-flag-tower", "dong-van-old-town"],
  },
  {
    id: "dong-van-old-town",
    sourceUrl: "https://vi.wikipedia.org/wiki/Ph%E1%BB%91_c%E1%BB%95_%C4%90%E1%BB%93ng_V%C4%83n",
    verifiedAt: "2026-08-06",
    slug: "dong-van-old-town",
    provinceSlug: "ha-giang",
    name: "Phố cổ Đồng Văn",
    nameEn: "Dong Van Old Town",
    type: "village",
    lng: 105.3633,
    lat: 23.2783,
    summary:
      "Dãy nhà trình tường, mái ngói âm dương hơn trăm năm tuổi giữa cao nguyên đá; tối lên đèn và sáng Chủ nhật họp chợ phiên là hai lúc đáng ở lại.",
    story:
      "Phố cổ Đồng Văn chỉ dài vài dãy nhà, nhưng là nhà trình tường đất, mái ngói âm dương đã xỉn màu cả thế kỷ, nép dưới vách núi đá. Chiều muộn các nhà treo đèn lồng, mấy quán cà phê trong nhà cổ mở cửa, khách ngồi lẫn với người Mông, người Tày, người Hoa trong phố. Sáng Chủ nhật chợ phiên họp ngay cạnh phố: váy áo thổ cẩm, tiếng khèn, chảo thắng cố sôi từ sớm, người từ các bản xa đi bộ hay chạy xe máy xuống từ tờ mờ. Đi Hà Giang mà chỉ ghé Đồng Văn buổi trưa thì chưa gặp Đồng Văn; ở lại một đêm, sáng ra đúng phiên chợ, mới thấy phố này sống thế nào.",
    facts: [
      "Khu phố cổ hình thành từ đầu thế kỷ 20.",
      "Kiến trúc pha trộn giữa người Mông, Tày và Hoa.",
      "Chợ phiên Đồng Văn họp vào Chủ nhật hằng tuần.",
    ],
    travelTips: [
      "Ở lại một đêm trong phố cổ: lúc đèn lồng lên và quán cà phê nhà cổ mở là lúc phố dễ chịu nhất.",
      "Thử thắng cố và rượu ngô ở chợ phiên, ngồi chung bàn với người đi chợ; chọn chảo nào đông người địa phương.",
    ],
    bestTime: "Cuối tuần để kịp phiên chợ",
    visitDuration: "Nửa ngày",
    ticket: "",
    openingHours: "Cả ngày",
    badges: ["hidden-gem"],
    tags: ["village", "culture", "food"],
    nearby: ["ma-pi-leng-pass", "lung-cu-flag-tower"],
  },

  // ── Lào Cai (Sa Pa) ───────────────────────────────────────
  {
    id: "sa-pa-town",
    sourceUrl: "https://en.wikipedia.org/wiki/Sa_Pa",
    verifiedAt: "2026-08-06",
    slug: "sa-pa-town",
    provinceSlug: "lao-cai",
    name: "Sa Pa",
    nameEn: "Sa Pa",
    type: "mountain",
    lng: 103.8438,
    lat: 22.3361,
    summary:
      "Thị trấn trên sườn Hoàng Liên Sơn, sương kéo qua phố từng đợt; quanh đó là ruộng bậc thang Mường Hoa và bản người Mông, người Dao.",
    story:
      "Sa Pa đón bạn bằng một đợt sương kéo ngang phố và cái lạnh phải mặc thêm áo ngay khi xuống xe, kể cả mùa hè. Thị trấn giờ đông và nhiều khách sạn, nhưng đi vài cây số xuống thung lũng Mường Hoa là khác hẳn: ruộng bậc thang xếp từ đáy thung lên tới chân mây, mùa lúa chín vàng từng tầng, phụ nữ Mông gùi rau đi dọc đường ra chợ. Trời quang thì từ phố nhìn thấy đỉnh Fansipan; muốn lên có cáp treo đi thẳng, hoặc leo bộ với người dẫn đường. Chiều muộn mây sà xuống nhuộm dãy núi một màu tím xám, phố lên đèn, lúc đó Sa Pa yên hơn hẳn ban ngày.",
    facts: [
      "Sa Pa nằm ở độ cao khoảng 1.500–1.650m.",
      "Là cửa ngõ lên Fansipan, 'nóc nhà Đông Dương' cao 3.143m.",
      "Ruộng bậc thang Sa Pa từng được tạp chí du lịch quốc tế bình chọn đẹp nhất thế giới.",
    ],
    travelTips: [
      "Mùa lúa chín tháng 9 là lúc ruộng bậc thang Mường Hoa đẹp nhất, nhưng cũng đông nhất; đặt phòng trước.",
      "Chỉ có một ngày thì lên Fansipan bằng cáp treo; leo bộ cần sức khỏe và người dẫn đường, mất vài ngày.",
    ],
    bestTime: "Tháng 9 (lúa chín) hoặc tháng 3–5 (trời trong)",
    visitDuration: "2 ngày",
    ticket: "",
    openingHours: "Cả ngày",
    badges: ["popular", "verified"],
    tags: ["mountain", "culture", "photography"],
    nearby: [],
    featured: true,
  },

  // ── Quảng Ninh (Hạ Long) ──────────────────────────────────
  {
    id: "ha-long-bay",
    sourceUrl: "https://vi.wikipedia.org/wiki/V%E1%BB%8Bnh_H%E1%BA%A1_Long",
    verifiedAt: "2026-08-06",
    slug: "ha-long-bay",
    provinceSlug: "quang-ninh",
    name: "Vịnh Hạ Long",
    nameEn: "Ha Long Bay",
    type: "unesco",
    lng: 107.0,
    lat: 20.9101,
    summary:
      "Vịnh đá vôi với khoảng 1.600 hòn đảo nhô lên khỏi mặt nước; ngủ một đêm trên tàu để thấy vịnh lúc vắng là cách đi đáng nhất.",
    story:
      "Người Hạ Long kể vịnh này là nơi rồng mẹ hạ xuống, nhả ngọc thành đảo che cho dân, nên mới có tên 'rồng hạ'. Truyền thuyết nghe cho vui, còn thực tế là hàng nghìn khối đá vôi đứng lên từ mặt nước, cái nào cũng phủ cây xanh, chân đá bị sóng khoét hõm vào. Tàu ra vịnh thường chạy chung tuyến, ban ngày đông, nhưng cứ ngủ lại một đêm trên tàu: chiều tối tàu neo trong vụng vắng, sáng ra mặt vịnh phẳng như gương, đảo đá hiện lờ mờ trong sương rồi rõ dần. Chèo kayak luồn qua các hang thủng dưới chân đảo, bên kia thường là một vụng nước kín và bãi cát nhỏ chẳng ai tới. Đi nhanh một ngày cũng thấy vịnh, nhưng chỉ có qua đêm bạn mới thấy vịnh lúc không có ai.",
    facts: [
      "Được UNESCO công nhận là Di sản thiên nhiên thế giới năm 1994.",
      "Vịnh có khoảng 1.600 hòn đảo lớn nhỏ.",
      "'Hạ Long' nghĩa là 'rồng hạ xuống'.",
    ],
    travelTips: [
      "Chọn tour ngủ đêm trên tàu: bình minh và chiều tối trên vịnh là lúc đẹp và vắng nhất, tàu đi trong ngày không kịp thấy.",
      "Chèo kayak chui qua các hang thủng dưới chân đảo; phía trong thường có vụng kín và bãi cát nhỏ ít người.",
    ],
    bestTime: "Tháng 10–12, biển êm và trời trong",
    visitDuration: "1–2 ngày",
    ticket: "290.000đ",
    openingHours: "Cả ngày",
    badges: ["unesco", "popular", "verified"],
    tags: ["beach", "nature", "photography"],
    nearby: [],
    featured: true,
  },

  // ── Ninh Bình ─────────────────────────────────────────────
  {
    id: "trang-an",
    sourceUrl: "https://en.wikipedia.org/wiki/Tr%C3%A0ng_An_Scenic_Landscape_Complex",
    verifiedAt: "2026-08-06",
    slug: "trang-an",
    provinceSlug: "ninh-binh",
    name: "Tràng An",
    nameEn: "Trang An",
    type: "unesco",
    lng: 105.9167,
    lat: 20.25,
    summary:
      "Đò chèo tay đưa bạn qua các hang xuyên núi đá vôi và thung lũng nối nhau ở Ninh Bình; dân hay gọi là 'Hạ Long trên cạn'.",
    story:
      "Ở Tràng An bạn ngồi đò, người chèo đứng phía sau, mái chèo khua rất nhẹ. Đò đi theo sông len giữa núi đá vôi rồi chui vào hang: trong hang tối và mát, nhũ đá rủ sát đầu, có đoạn phải cúi; ra khỏi hang là một thung lũng khác hoàn toàn, nước lặng, cỏ lau và vách đá vây quanh. Cứ thế hết hang này tới thung kia, vài tiếng mà không thấy chán. Tiếng động duy nhất là chim và nước rỏ từ mái chèo, nhiều người lái đò còn kể chuyện kinh đô Hoa Lư xưa nằm quanh đây. Đi Tràng An nên để sức leo Hang Múa, từ trên đỉnh nhìn xuống mới thấy cả cái mê cung sông và núi mình vừa đi qua.",
    facts: [
      "Di sản hỗn hợp văn hóa và thiên nhiên thế giới được UNESCO công nhận năm 2014.",
      "Có hơn 30 hang động xuyên thủy.",
      "Từng là kinh đô Hoa Lư của nước Đại Cồ Việt thế kỷ 10.",
    ],
    travelTips: [
      "Mỗi tuyến đò kéo dài 2–3 giờ trên đò không mái; đội nón và mang nước.",
      "Ghé Hang Múa, leo 500 bậc lên đỉnh để nhìn toàn cảnh sông uốn giữa núi đá.",
    ],
    bestTime: "Tháng 1–3 hoặc mùa lúa chín tháng 5–6",
    visitDuration: "Nửa ngày",
    ticket: "250.000đ",
    openingHours: "07:00 – 17:00",
    badges: ["unesco", "verified"],
    tags: ["nature", "history", "photography"],
    nearby: [],
    featured: true,
  },

  // ── Hà Nội ────────────────────────────────────────────────
  {
    id: "hoan-kiem-lake",
    sourceUrl: "https://en.wikipedia.org/wiki/Ho%C3%A0n_Ki%E1%BA%BFm_Lake",
    verifiedAt: "2026-08-06",
    slug: "hoan-kiem-lake",
    provinceSlug: "ha-noi",
    name: "Hồ Hoàn Kiếm",
    nameEn: "Hoan Kiem Lake",
    type: "lake",
    lng: 105.8525,
    lat: 21.0287,
    summary:
      "Hồ giữa trung tâm Hà Nội với Tháp Rùa nhỏ giữa nước và cầu Thê Húc đỏ dẫn vào đền Ngọc Sơn; cuối tuần quanh hồ thành phố đi bộ.",
    story:
      "Hồ Hoàn Kiếm không lớn, đi bộ một vòng không lâu, nhưng đời sống Hà Nội dồn cả về đây. Sáng sớm người già tập thể dục, hàng liễu rủ xuống mặt nước, Tháp Rùa đứng một mình giữa hồ. Cầu Thê Húc sơn đỏ dẫn vào đền Ngọc Sơn trên hòn đảo nhỏ. Chuyện trả gươm thì ai ở Hà Nội cũng kể được: vua Lê Lợi đi thuyền trên hồ, rùa vàng nổi lên đòi lại gươm thần, nên hồ mang tên Hoàn Kiếm, nghĩa là trả gươm. Tối thứ Sáu tới Chủ nhật các phố quanh hồ cấm xe, trẻ con đạp xe điện, nhóm nhạc đường phố dựng loa, hàng kem Tràng Tiền gần đó bán không kịp.",
    facts: [
      "Tên cũ là hồ Lục Thủy vì nước có màu xanh quanh năm.",
      "Cầu Thê Húc nghĩa là 'nơi đậu ánh sáng ban mai'.",
      "Đền Ngọc Sơn thờ Hưng Đạo Đại Vương Trần Quốc Tuấn.",
    ],
    travelTips: [
      "Ra hồ tối thứ Sáu đến Chủ nhật, khi các phố quanh hồ thành phố đi bộ.",
      "Ghé quán cà phê trứng gần hồ và kem Tràng Tiền ngay sát đó; cả hai đều trong tầm đi bộ.",
    ],
    bestTime: "Mùa thu (tháng 9–11), tiết trời mát dịu",
    visitDuration: "1–2 giờ",
    ticket: "",
    openingHours: "Cả ngày",
    badges: ["popular", "verified"],
    tags: ["history", "culture", "city"],
    nearby: ["old-quarter-hanoi"],
    featured: true,
  },
  {
    id: "old-quarter-hanoi",
    slug: "old-quarter-hanoi",
    provinceSlug: "ha-noi",
    name: "Phố cổ Hà Nội",
    nameEn: "Hanoi Old Quarter",
    type: "city",
    lng: 105.8497,
    lat: 21.0333,
    summary:
      "Khu 36 phố phường cạnh hồ Hoàn Kiếm, tên phố còn mang chữ 'Hàng' theo nghề xưa; đi bộ là cách duy nhất hiểu được chỗ này.",
    story:
      "Phố cổ Hà Nội là một mạng phố hẹp, ngõ thông nhau, dễ lạc mà lạc cũng không sao vì đi một lúc lại gặp hồ. Tên phố giữ nghề cũ: Hàng Bạc, Hàng Mã, Hàng Gai, dù giờ nhiều phố đã bán thứ khác; Hàng Mã vẫn bán đồ giấy, trước Trung thu và Tết thì rực cả phố. Sáng, mùi phở bốc từ các quán vỉa hè, xe máy chen giữa người đi bộ, tiếng rao hàng rong xen vào. Nhà ống sâu hun hút, mặt tiền hẹp vài mét, mái ngói bám rêu. Chiều tối ngồi ghế nhựa ở góc phố uống bia hơi, nhìn phố đổi từ chợ búa sang ăn chơi trong vòng một tiếng, bạn sẽ hiểu cái vừa vội vừa thong thả của Hà Nội.",
    facts: [
      "Khu phố cổ có 36 phố nghề hình thành từ thế kỷ 15.",
      "Mỗi phố 'Hàng' từng chuyên bán một mặt hàng riêng.",
      "Phở, bún chả và cà phê trứng đều có quán nổi tiếng trong khu phố cổ.",
    ],
    travelTips: [
      "Đi bộ là tốt nhất; muốn nghỉ chân thì thuê xích lô một vòng, thỏa thuận giá trước khi lên.",
      "Phở ăn sáng, bún chả ăn trưa: quán phở ngon thường chỉ bán buổi sáng, quán bún chả bán buổi trưa.",
    ],
    bestTime: "Mùa thu Hà Nội",
    visitDuration: "Nửa ngày",
    ticket: "",
    openingHours: "Cả ngày",
    badges: ["popular"],
    tags: ["city", "food", "culture"],
    nearby: ["hoan-kiem-lake"],
  },

  // ── Thừa Thiên Huế ────────────────────────────────────────
  {
    id: "hue-imperial-city",
    slug: "hue-imperial-city",
    provinceSlug: "thua-thien-hue",
    name: "Đại Nội Huế",
    nameEn: "Hue Imperial City",
    type: "unesco",
    lng: 107.5776,
    lat: 16.4698,
    summary:
      "Kinh thành của 13 vua Nguyễn bên sông Hương, tường gạch rêu phủ, điện và sân chầu còn lại sau chiến tranh; đi bộ trong Đại Nội mất cả buổi.",
    story:
      "Qua Ngọ Môn là vào Đại Nội, nắng Huế đổ xuống sân chầu lát đá, điện Thái Hòa với hàng cột sơn son phía trước. Đi sâu vào trong, nhiều khu chỉ còn nền và tường gạch phủ rêu vì chiến tranh phá mất gần hết; vài điện đã được dựng lại, mấy chỗ khác để nguyên cỏ mọc, và chính những khoảng trống đó kể chuyện vương triều rõ hơn các điện mới sơn. Huế đi chậm: chiều muộn ra bờ sông Hương, nghe chuông chùa Thiên Mụ vọng từ phía trên, tối lên thuyền nghe ca Huế, điệu Nam ai kéo dài buồn buồn. Thành phố này không ồn, nên nếu bạn vừa từ Đà Nẵng tới, phải mất nửa ngày mới quen nhịp.",
    facts: [
      "Quần thể di tích Cố đô Huế được UNESCO công nhận năm 1993.",
      "Là kinh đô Việt Nam thời nhà Nguyễn (1802–1945).",
      "Kinh thành được xây theo nguyên tắc phong thủy với sông Hương làm minh đường.",
    ],
    travelTips: [
      "Tối lên thuyền rồng trên sông Hương nghe ca Huế; mua vé ở bến thuyền hoặc nhờ khách sạn đặt.",
      "Thử bún bò Huế buổi sáng, bánh bèo buổi chiều và chè Huế buổi tối; người Huế ăn mỗi món một giờ khác nhau.",
    ],
    bestTime: "Tháng 1–4, tránh mùa mưa cuối năm",
    visitDuration: "Nửa ngày",
    ticket: "200.000đ",
    openingHours: "07:00 – 17:30",
    badges: ["unesco", "verified"],
    tags: ["history", "culture", "temple"],
    nearby: [],
    featured: true,
  },

  // ── Đà Nẵng ───────────────────────────────────────────────
  {
    id: "golden-bridge",
    sourceUrl: "https://www.wikidata.org/wiki/Q55954790",
    verifiedAt: "2026-08-06",
    slug: "golden-bridge",
    provinceSlug: "da-nang",
    name: "Cầu Vàng",
    nameEn: "Golden Bridge",
    type: "bridge",
    lng: 107.9883,
    lat: 15.9953,
    summary:
      "Cầu đi bộ trên núi Bà Nà được hai bàn tay đá khổng lồ đỡ, ở độ cao khoảng 1.400m; lên bằng cáp treo trong khu du lịch Bà Nà.",
    story:
      "Cầu Vàng dài gần 150m, uốn một vòng cung bám sườn núi Bà Nà, hai bàn tay đá to như căn nhà đỡ bên dưới, bề mặt làm cho rêu bám như đã ở đó trăm năm dù cầu mới xây năm 2018. Lên đến đây bằng cáp treo, bước khỏi khoang là lạnh hơn Đà Nẵng dưới chân núi hẳn, có lúc mây kéo qua cầu, nhìn nhau còn mờ. Trời quang thì nhìn xuống cả vùng đồi và xa xa là biển. Ảnh cầu lan khắp thế giới từ hè 2018, nên giờ cầu lúc nào cũng đông; đi chuyến cáp sớm nhất bạn mới có vài phút cầu còn thưa người để chụp. Vé Bà Nà bao trọn cáp treo, Làng Pháp và các khu còn lại, nên dành cả ngày trên đó mới đáng tiền.",
    facts: [
      "Khánh thành năm 2018, dài gần 150m.",
      "Nằm ở độ cao khoảng 1.400m trên núi Bà Nà.",
      "Ảnh cây cầu lan khắp báo và mạng xã hội thế giới ngay khi vừa mở cửa.",
    ],
    travelTips: [
      "Đi chuyến cáp treo sớm nhất: cầu còn thưa người và mây chưa kéo lên; từ trưa trở đi hay mù.",
      "Vé đã bao cả khu Bà Nà, nên ghé thêm Làng Pháp và vườn hoa Le Jardin thay vì chỉ lên chụp cầu rồi về.",
    ],
    bestTime: "Tháng 3–8, trời nắng đẹp",
    visitDuration: "1 ngày",
    ticket: "900.000đ (vé Bà Nà)",
    openingHours: "08:00 – 22:00",
    badges: ["trending", "popular"],
    tags: ["mountain", "photography", "bridge"],
    nearby: [],
    featured: true,
  },

  // ── Quảng Nam (Hội An) ────────────────────────────────────
  {
    id: "hoi-an-ancient-town",
    sourceUrl: "https://vi.wikipedia.org/wiki/Ph%E1%BB%91_c%E1%BB%95_H%E1%BB%99i_An",
    verifiedAt: "2026-08-06",
    slug: "hoi-an-ancient-town",
    provinceSlug: "quang-nam",
    name: "Phố cổ Hội An",
    nameEn: "Hoi An Ancient Town",
    type: "unesco",
    lng: 108.3266,
    lat: 15.8801,
    summary:
      "Thương cảng cũ bên sông Hoài với nhà gỗ, hội quán người Hoa và Chùa Cầu; tối đèn lồng thắp khắp phố, đông nhưng vẫn đáng.",
    story:
      "Hội An ban ngày là phố nhà gỗ hai tầng tường vàng, hội quán người Hoa, Chùa Cầu của thương nhân Nhật xây từ thời thương cảng còn tấp nập thế kỷ 16–17. Nắng gắt, phố đông, nhiều người thấy hơi thương mại. Nhưng tầm 18:30, đèn lồng trong các nhà và trên phố bật lên cùng lúc, ánh đèn soi xuống sông Hoài, người chèo thuyền mời khách thả đèn hoa đăng, và cái phố vừa chen chúc bỗng đẹp đến mức bạn quên mất mình đang đứng cạnh hàng trăm người khác. Phố cổ cấm xe nên đi bộ thoải mái; mua vé tham quan vào được mấy nhà cổ và hội quán. Ăn cao lầu và bánh mì ở đây rồi hãy đi, hai món này ra khỏi Hội An là khác vị.",
    facts: [
      "Được UNESCO công nhận Di sản văn hóa thế giới năm 1999.",
      "Từng là thương cảng sầm uất thế kỷ 16–17.",
      "Chùa Cầu là biểu tượng của phố, do thương nhân Nhật Bản xây dựng.",
    ],
    travelTips: [
      "Vào phố tầm 17:30–18:30 để xem đèn lồng bật lên cùng lúc; đến sớm hơn thì kiếm chỗ ngồi ven sông trước.",
      "Thử cao lầu và bánh mì Hội An ngay trong phố cổ; hai món này ra khỏi Hội An là khác vị.",
    ],
    bestTime: "Tháng 2–4, khô ráo dễ chịu",
    visitDuration: "Nửa ngày đến 1 ngày",
    ticket: "120.000đ",
    openingHours: "Cả ngày",
    badges: ["unesco", "popular", "verified"],
    tags: ["culture", "history", "food", "photography"],
    nearby: [],
    featured: true,
  },

  // ── Lâm Đồng (Đà Lạt) ─────────────────────────────────────
  {
    id: "da-lat-city",
    sourceUrl: "https://vi.wikipedia.org/wiki/%C4%90%C3%A0_L%E1%BA%A1t",
    verifiedAt: "2026-08-06",
    slug: "da-lat-city",
    provinceSlug: "lam-dong",
    name: "Đà Lạt",
    nameEn: "Da Lat",
    type: "city",
    lng: 108.4583,
    lat: 11.9404,
    summary:
      "Thành phố trên cao nguyên khoảng 1.500m, lạnh quanh năm, rừng thông, hồ Xuân Hương và vườn hoa; sáng sớm lên các đồi quanh thành phố xem mây.",
    story:
      "Đà Lạt làm bạn mặc áo khoác ngay khi xuống xe, dù ban trưa có thể nắng ấm. Thành phố nằm giữa rừng thông, hồ Xuân Hương ở chính giữa, biệt thự Pháp cũ rải trên các đồi từ hồi người Pháp quy hoạch chỗ này làm nơi nghỉ mát. Hoa trồng khắp nơi, vườn rau, vườn dâu bọc kín quanh thành phố. Sáng tinh mơ, người ta chạy xe lên Cầu Đất hay đồi Đa Phú để 'săn mây': từ trên nhìn xuống, mây đọng đầy thung lũng rồi tan dần khi mặt trời lên. Ngồi quán cà phê bên hồ lúc trời còn lạnh, ly cà phê nóng trên tay, đủ để hiểu vì sao người Sài Gòn cứ cuối tuần là chạy lên đây.",
    facts: [
      "Nằm ở độ cao khoảng 1.500m, khí hậu mát quanh năm.",
      "Được người Pháp quy hoạch thành nơi nghỉ dưỡng đầu thế kỷ 20.",
      "Nổi tiếng với hoa, cà phê, dâu tây và atisô.",
    ],
    travelTips: [
      "Dậy trước bình minh, chạy xe lên Cầu Đất hoặc đồi Đa Phú; mây tan nhanh sau khi mặt trời lên.",
      "Mang áo khoác kể cả mùa hè: đêm và sáng sớm Đà Lạt lạnh thật, không chỉ se se.",
    ],
    bestTime: "Quanh năm; đẹp nhất tháng 10–12 mùa dã quỳ",
    visitDuration: "2–3 ngày",
    ticket: "",
    openingHours: "Cả ngày",
    badges: ["popular", "verified"],
    tags: ["mountain", "nature", "food", "photography"],
    nearby: [],
    featured: true,
  },

  // ── TP. Hồ Chí Minh ───────────────────────────────────────
  {
    id: "ben-thanh-market",
    sourceUrl: "https://vi.wikipedia.org/wiki/Ch%E1%BB%A3_B%E1%BA%BFn_Th%C3%A0nh",
    verifiedAt: "2026-08-06",
    slug: "ben-thanh-market",
    provinceSlug: "ho-chi-minh",
    name: "Chợ Bến Thành",
    nameEn: "Ben Thanh Market",
    type: "market",
    lng: 106.698,
    lat: 10.7721,
    summary:
      "Chợ trung tâm Sài Gòn xây năm 1914 với tháp đồng hồ cửa Nam; trong bán vải vóc, đặc sản, đồ ăn, tối hàng quán dọn ra ngoài thành chợ đêm.",
    story:
      "Chợ Bến Thành đứng giữa quận 1, tháp đồng hồ cửa Nam là cái mốc ai ở Sài Gòn cũng biết. Trong chợ chật, nóng và ồn: sạp vải, sạp giày, khô mực, cà phê, trái cây sấy, người bán gọi khách bằng đủ thứ tiếng. Giá nói ra thường cao hơn giá bán, trả xuống là chuyện bình thường, không ai giận. Khu ăn uống giữa chợ có bún, bánh xèo, chè, ngồi ghế thấp ăn nhanh. Tầm bảy giờ tối các sạp trong chợ đóng, hàng quán dọn ra hai đường bên hông thành chợ đêm, bán hải sản nướng, gỏi cuốn, chè ba màu đến khuya. Sài Gòn thật ra có chợ rẻ hơn và ngon hơn, nhưng Bến Thành là nơi dễ nhất để bạn thấy một lúc cả cách buôn bán, ăn uống và chuyện trò của người thành phố này.",
    facts: [
      "Chợ hiện tại được xây dựng năm 1914 thời Pháp thuộc.",
      "Tháp đồng hồ cửa Nam là biểu tượng quen thuộc của thành phố.",
      "Là chợ mà khách tới Sài Gòn ghé ăn uống và mua sắm nhiều nhất.",
    ],
    travelTips: [
      "Trả giá thẳng tay, nhất là quần áo và đồ lưu niệm; hỏi vài sạp trước khi mua.",
      "Ghé chợ đêm sau 19:00 ở hai bên hông chợ; lúc đó mới có hải sản nướng và các món ăn vặt.",
    ],
    bestTime: "Quanh năm; mùa khô tháng 12–4 dễ chịu nhất",
    visitDuration: "1–2 giờ",
    ticket: "",
    openingHours: "06:00 – 24:00 (chợ đêm)",
    badges: ["popular"],
    tags: ["city", "food", "market"],
    nearby: [],
  },

  // ── Quảng Bình ────────────────────────────────────────────
  {
    id: "phong-nha-cave",
    sourceUrl: "https://vi.wikipedia.org/wiki/%C4%90%E1%BB%99ng_Phong_Nha",
    verifiedAt: "2026-08-06",
    slug: "phong-nha-cave",
    provinceSlug: "quang-binh",
    name: "Động Phong Nha",
    nameEn: "Phong Nha Cave",
    type: "cave",
    lng: 106.2833,
    lat: 17.5833,
    summary:
      "Hang có sông ngầm trong Phong Nha - Kẻ Bàng, đi thuyền từ sông Son vào thẳng lòng hang, nhũ đá được chiếu đèn suốt đoạn dài hơn cây số.",
    story:
      "Đến Phong Nha bạn lên thuyền ở bến ngay thị trấn, thuyền chạy máy ngược sông Son một đoạn, núi đá vôi hai bên, rồi cửa hang hiện ra như một cái miệng đen sát mặt nước. Vào cửa thì tắt máy, người lái chèo tay, phía sau ánh sáng ngoài hẹp dần rồi mất hẳn. Trong hang lạnh, trần vòm cao, nhũ đá rủ xuống được chiếu đèn màu, giọt nước rơi nghe rõ từng tiếng, có khối đá giống hình gì thì người lái chỉ cho. Thuyền đi sâu vào trong rồi quay ra, có đoạn cập bờ cát cho bạn đi bộ một vòng. Hang dễ đi, không cần sức, hợp với người không muốn thám hiểm nhưng vẫn muốn một lần ngồi thuyền trong lòng núi.",
    facts: [
      "Thuộc Vườn quốc gia Phong Nha - Kẻ Bàng, Di sản thiên nhiên thế giới UNESCO (2003).",
      "Sông ngầm trong động dài khoảng 1.500m có thể đi thuyền tham quan.",
      "Khu vực này có hệ thống hang động đá vôi karst hơn 400 triệu năm tuổi.",
    ],
    travelTips: [
      "Mua vé thuyền ở bến trung tâm Phong Nha, thuyền chạy sông Son vào tận cửa hang; đoạn sông ngắm núi hai bên cũng đáng.",
      "Mang giày đế bám: nền hang ẩm và đoạn đi bộ trên bờ cát trong hang khá trơn.",
    ],
    bestTime: "Tháng 2–8, mùa khô ráo, nước sông trong",
    visitDuration: "Nửa ngày",
    ticket: "150.000đ",
    openingHours: "07:30 – 16:30",
    badges: ["unesco", "popular", "verified"],
    tags: ["nature", "history", "photography"],
    nearby: ["son-doong-cave"],
    featured: true,
  },
  {
    id: "son-doong-cave",
    sourceUrl: "https://vi.wikipedia.org/wiki/Hang_S%C6%A1n_%C4%90o%C3%B2ng",
    verifiedAt: "2026-08-06",
    slug: "son-doong-cave",
    provinceSlug: "quang-binh",
    name: "Hang Sơn Đoòng",
    nameEn: "Son Doong Cave",
    type: "cave",
    lng: 106.2872,
    lat: 17.4475,
    summary:
      "Hang lớn nhất thế giới, trong có rừng, có sông, có mây; chỉ vào được qua tour thám hiểm nhiều ngày, đặt trước rất lâu.",
    story:
      "Sơn Đoòng không phải nơi bạn ghé qua. Vào hang là một chuyến đi mấy ngày trong rừng Kẻ Bàng, lội suối, treo dây xuống cửa hang, rồi cắm trại trong lòng núi. Hang lớn tới mức có chỗ vòm cao gần 200m, giếng trời trên trần cho nắng rọi xuống nuôi cả một khu rừng trong hang, cây mọc cao, chim bay vào ra. Hơi ẩm bốc lên gặp không khí lạnh thành mây lững lờ ngay dưới trần; nhìn người đi trước chỉ còn là chấm đèn pin nhỏ trên nền đá. Người địa phương tìm ra cửa hang năm 1990, các nhà thám hiểm hang động khảo sát năm 2009, và tới giờ mỗi năm chỉ một số ít người được vào. Đắt và mệt, nhưng ai đã đi về đều nói đáng từng đồng.",
    facts: [
      "Là hang động tự nhiên lớn nhất thế giới, được phát hiện năm 1990 và khảo sát năm 2009.",
      "Vòm hang có chỗ cao gần 200m, đủ chứa cả một tòa nhà chọc trời.",
      "Bên trong có rừng nguyên sinh và hệ sinh thái riêng biệt.",
    ],
    travelTips: [
      "Chỉ vào được qua tour thám hiểm có phép, mỗi năm số chỗ rất ít; đặt trước nhiều tháng, mùa mưa không mở.",
      "Cần sức khỏe tốt: nhiều ngày đi rừng, lội suối, leo dây; tập trước vài tuần nếu lâu không vận động.",
    ],
    bestTime: "Tháng 1–8, ngoài mùa mưa lũ",
    visitDuration: "Tour 4 ngày 3 đêm",
    ticket: "Tour từ 70 triệu đồng",
    openingHours: "Theo lịch tour",
    badges: ["hidden-gem", "trending", "verified"],
    tags: ["nature", "mountain", "photography"],
    nearby: ["phong-nha-cave"],
  },

  // ── Khánh Hòa (Nha Trang) ─────────────────────────────────
  {
    id: "nha-trang-beach",
    slug: "nha-trang-beach",
    provinceSlug: "khanh-hoa",
    name: "Biển Nha Trang",
    nameEn: "Nha Trang Beach",
    type: "beach",
    lng: 109.1967,
    lat: 12.2388,
    summary:
      "Bãi cát dài khoảng 6km ôm vịnh ngay trước thành phố, đường ven biển hàng dừa, sáng sớm dân ra tắm; tàu ra các đảo lặn san hô đi từ đây.",
    story:
      "Nha Trang là thành phố mà biển nằm ngay cuối phố: qua đường ven biển là cát, bãi dài ôm theo vịnh, nước xanh và trong đủ để thấy chân. Trước khi nắng lên, người thành phố ra tắm đông hơn khách, mặt trời lên từ phía các đảo ngoài vịnh nhuộm hồng cả bãi, thuyền thúng dập dềnh gần bờ. Ban ngày biển đông, ghế dù san sát; chiều muộn mát hơn và dễ chịu hơn. Từ bến tàu đi ra Hòn Mun và các đảo quanh vịnh không xa, lặn ống thở là thấy san hô. Về phố, hải sản tươi bán theo cân, bún cá sáng sớm là món dân ăn. Nha Trang là nơi nghỉ biển đúng nghĩa, không hoang sơ, nhưng cái gì cũng tiện và sát nhau.",
    facts: [
      "Vịnh Nha Trang là thành viên Câu lạc bộ các vịnh đẹp nhất thế giới.",
      "Bãi biển trải dài khoảng 6km dọc thành phố.",
      "Vùng biển có nhiều rạn san hô đa dạng để lặn ngắm.",
    ],
    travelTips: [
      "Mua tour 4 đảo ở bến tàu hoặc qua khách sạn: đi trong ngày, có lặn ống thở ngắm san hô và tắm biển trên đảo.",
      "Ăn hải sản ở các quán bán theo cân, hỏi giá trước; sáng thì bún cá Nha Trang, món dân địa phương ăn hằng ngày.",
    ],
    bestTime: "Tháng 3–9, biển êm và nắng đẹp",
    visitDuration: "1–2 ngày",
    ticket: "",
    openingHours: "Cả ngày",
    badges: ["popular", "verified"],
    tags: ["beach", "nature", "food"],
    nearby: ["hon-mun-island"],
    featured: true,
  },
  {
    id: "hon-mun-island",
    slug: "hon-mun-island",
    provinceSlug: "khanh-hoa",
    name: "Đảo Hòn Mun",
    nameEn: "Hon Mun Island",
    type: "island",
    lng: 109.2833,
    lat: 12.1667,
    summary:
      "Khu bảo tồn biển đầu tiên của Việt Nam ngoài vịnh Nha Trang, nước trong, san hô dày ngay sát bờ đá; lặn ống thở là thấy.",
    story:
      "Hòn Mun lấy tên từ loại đá đen như gỗ mun ven đảo, nhưng người ta ra đây để nhìn xuống nước. Tàu thả neo cách bờ đá một đoạn, bạn đeo kính lặn nhảy xuống là san hô hiện ngay bên dưới: mảng đỏ, mảng vàng, mảng tím, đàn cá nhỏ chạy quanh chân. Nước trong tới mức chỉ nổi trên mặt cũng thấy đáy. Đây là khu bảo tồn biển lập từ năm 2001 nên không được câu, không được lấy gì lên; so với các bãi lặn khác quanh Nha Trang, san hô ở đây còn dày hơn rõ. Đi sáng, nước phẳng và còn vắng; chiều gió lên, tàu đông và nước đục hơn. Nửa ngày ngoài đảo là đủ, về còn kịp ăn trưa trong phố.",
    facts: [
      "Là khu bảo tồn biển đầu tiên của Việt Nam, thành lập năm 2001.",
      "Có khoảng 350 loài san hô và đa dạng sinh vật biển.",
      "Tên 'Hòn Mun' bắt nguồn từ loại đá đen như gỗ mun ven đảo.",
    ],
    travelTips: [
      "Mang kính lặn và ống thở, hoặc thuê ngay ở bến; nước trong nên không cần lặn sâu vẫn thấy san hô.",
      "Đi chuyến tàu sớm: sáng nước phẳng, trong và ít tàu; từ trưa khách đổ ra đông.",
    ],
    bestTime: "Tháng 3–9, biển lặng nước trong",
    visitDuration: "Nửa ngày",
    ticket: "22.000đ (phí tham quan)",
    openingHours: "07:00 – 17:00",
    badges: ["hidden-gem", "verified"],
    tags: ["island", "beach", "nature"],
    nearby: ["nha-trang-beach"],
  },

  // ── Kiên Giang (Phú Quốc) ─────────────────────────────────
  {
    id: "phu-quoc-island",
    sourceUrl: "https://vi.wikipedia.org/wiki/Ph%C3%BA_Qu%E1%BB%91c",
    verifiedAt: "2026-08-06",
    slug: "phu-quoc-island",
    provinceSlug: "kien-giang",
    name: "Đảo Phú Quốc",
    nameEn: "Phu Quoc Island",
    type: "island",
    lng: 103.9667,
    lat: 10.2167,
    summary:
      "Đảo lớn nhất Việt Nam ngoài khơi Tây Nam, bãi cát dài phía tây đón hoàng hôn, rừng nguyên sinh giữa đảo, làng chài làm nước mắm ở phía nam.",
    story:
      "Phú Quốc lớn, đi một ngày không hết; thuê xe máy hay ô tô mới đi được. Bờ tây là Bãi Trường, cát vàng chạy dài, chiều nào cũng có người ngồi chờ mặt trời rơi xuống biển, trời cam rực một lúc rồi tắt. Giữa đảo là rừng, đường xuyên qua mát và vắng. Phía nam có làng chài và các nhà thùng nước mắm, mùi cá cơm ủ bay cả đoạn đường, và từ đó có cáp treo vượt biển dài hơn 7,8km ra Hòn Thơm, nhìn xuống thấy từng chiếc tàu cá dưới chân. Đảo giờ phát triển nhanh, resort và khu vui chơi mọc liên tục, nhưng chỉ cần chạy xe thêm vài cây số vẫn ra được những bãi gần như không có ai.",
    facts: [
      "Là đảo lớn nhất Việt Nam với diện tích khoảng 574km².",
      "Cáp treo Hòn Thơm dài hơn 7,8km, từng là cáp treo vượt biển dài nhất thế giới.",
      "Nổi tiếng với nước mắm Phú Quốc và hồ tiêu thơm nồng.",
    ],
    travelTips: [
      "Ngắm hoàng hôn ở Bãi Trường hoặc Dinh Cậu; tới trước lúc mặt trời lặn một lúc để chọn chỗ.",
      "Ghé nhà thùng xem làm nước mắm, ăn hải sản ở chợ đêm, và dành một buổi đi cáp treo Hòn Thơm vào ngày trời quang.",
    ],
    bestTime: "Tháng 11–4, mùa khô biển đẹp",
    visitDuration: "2–3 ngày",
    ticket: "",
    openingHours: "Cả ngày",
    badges: ["popular", "verified", "trending"],
    tags: ["island", "beach", "nature", "food"],
    nearby: ["bai-sao-beach"],
    featured: true,
  },
  {
    id: "bai-sao-beach",
    sourceUrl: "https://vi.wikipedia.org/wiki/B%C3%A3i_Sao",
    verifiedAt: "2026-08-06",
    slug: "bai-sao-beach",
    provinceSlug: "kien-giang",
    name: "Bãi Sao",
    nameEn: "Sao Beach",
    type: "beach",
    lng: 104.0306,
    lat: 10.0461,
    summary:
      "Bãi biển ở phía nam Phú Quốc gần An Thới, cát trắng mịn như bột, vịnh kín nên sóng nhỏ; dân đảo và khách đều coi là bãi đẹp nhất đảo.",
    story:
      "Ai ở Phú Quốc cũng bảo Bãi Sao đẹp nhất đảo, và đứng trên bãi là hiểu: cát trắng, mịn tới mức bước xuống lún nhẹ như bột, bãi cong ôm một vịnh kín, nước xanh ngọc và êm, sóng chỉ liếm vào chân. Hàng dừa ngả ra biển, các quán dựng xích đu gỗ ngay mép nước cho khách ngồi chụp. Tên bãi, dân kể, là vì xưa sao biển dạt lên bờ rất nhiều. Buổi sáng bãi vắng, nước trong nhất; từ trưa xe tour đổ xuống, bãi ồn hẳn. Nằm trên cát nghe sóng, ăn đĩa hải sản nướng ở quán ven bãi, một buổi ở đây là đủ, nhưng là một buổi bạn sẽ nhớ.",
    facts: [
      "Tên 'Bãi Sao' tương truyền vì xưa sao biển dạt vào bờ rất nhiều.",
      "Cát trắng mịn và nước biển trong vào loại đẹp nhất đảo.",
      "Nằm ở phía Nam đảo Phú Quốc, gần thị trấn An Thới.",
    ],
    travelTips: [
      "Đến buổi sáng: bãi vắng, nước lặng và trong; từ trưa khách tour kéo xuống đông.",
      "Thuê xích đu, ghế gỗ của các quán ven bãi, giá thường tính kèm đồ uống; hải sản nướng tại bãi hỏi giá trước.",
    ],
    bestTime: "Tháng 11–4, mùa khô nước trong",
    visitDuration: "Nửa ngày",
    ticket: "",
    openingHours: "Cả ngày",
    badges: ["popular", "hidden-gem"],
    tags: ["beach", "island", "photography"],
    nearby: ["phu-quoc-island"],
  },

  // ── An Giang ──────────────────────────────────────────────
  {
    id: "tra-su-forest",
    sourceUrl: "https://www.wikidata.org/wiki/Q16480259",
    verifiedAt: "2026-08-06",
    slug: "tra-su-forest",
    provinceSlug: "an-giang",
    name: "Rừng tràm Trà Sư",
    nameEn: "Tra Su Cajuput Forest",
    type: "park",
    lng: 105.0500,
    lat: 10.5833,
    summary:
      "Rừng tràm ngập nước gần Châu Đốc, mùa nước nổi bèo phủ kín mặt nước xanh một màu; đi xuồng máy rồi xuồng chèo tay vào trong, cò và chim nước bay sát đầu.",
    story:
      "Trà Sư là chỗ bạn ngồi xuồng ba lá đi trên một mặt nước không thấy nước: bèo tấm phủ kín, xanh non như một lớp thảm, xuồng rẽ qua để lại vệt rồi bèo khép lại ngay. Hai bên là tràm, thân trắng mốc, tán giao nhau trên đầu nên trong rừng mát và tối hơn ngoài. Cò trắng đậu đầy cành, xuồng tới gần mới bay, chim nước kêu khắp xung quanh. Đoạn đầu đi xuồng máy, vào sâu chuyển sang xuồng chèo tay, lúc đó mới nghe được tiếng rừng. Lên đài quan sát nhìn xuống, tràm trải xanh tới tận chân trời. Mùa nước nổi tháng 9–11 là lúc bèo kín và chim nhiều nhất; mùa khô bèo thưa, cảnh kém hẳn.",
    facts: [
      "Rừng tràm rộng khoảng 845ha, là khu bảo tồn thiên nhiên đất ngập nước.",
      "Là nơi cư trú của nhiều loài chim nước quý hiếm.",
      "Đẹp nhất vào mùa nước nổi tháng 9–11 khi bèo xanh phủ kín mặt nước.",
    ],
    travelTips: [
      "Mua vé đi trọn tuyến: xuồng máy chạy đoạn ngoài, rồi đổi sang xuồng chèo tay vào sâu rừng; đoạn này mới đáng.",
      "Leo đài quan sát để nhìn cả rừng tràm từ trên cao; sáng sớm hoặc chiều muộn chim về nhiều, trưa nắng vắng chim.",
    ],
    bestTime: "Tháng 9–11, mùa nước nổi",
    visitDuration: "Nửa ngày",
    ticket: "100.000đ",
    openingHours: "07:00 – 17:00",
    badges: ["hidden-gem", "verified"],
    tags: ["nature", "photography"],
    nearby: ["mieu-ba-chua-xu"],
    featured: true,
  },
  {
    id: "mieu-ba-chua-xu",
    sourceUrl: "https://www.wikidata.org/wiki/Q32208850",
    verifiedAt: "2026-08-06",
    slug: "mieu-ba-chua-xu",
    provinceSlug: "an-giang",
    name: "Miếu Bà Chúa Xứ Núi Sam",
    nameEn: "Ba Chua Xu Temple",
    type: "temple",
    lng: 105.0747,
    lat: 10.6792,
    summary:
      "Miếu thờ Bà Chúa Xứ dưới chân Núi Sam ở Châu Đốc, điểm hành hương lớn nhất miền Tây; tháng 4 âm lịch lễ Vía Bà, người về đông nghẹt.",
    story:
      "Miếu Bà Chúa Xứ nằm ngay chân Núi Sam, mái cong nhiều lớp, sơn son thiếp vàng sáng cả một khoảng. Lúc nào cũng có người: khói nhang dày đặc, người quỳ cầu bình an, cầu buôn bán, mang heo quay và trái cây vào lễ rồi xin lộc mang về. Tháng 4 âm lịch là lễ Vía Bà, người từ khắp miền Nam đổ về Châu Đốc, đường vào miếu kín người từ đêm. Bạn không cần theo đạo mới nên ghé: đứng một lúc ở sân miếu là thấy cách người miền Tây tin và sống, và quanh đây người Kinh, Khmer, Chăm, Hoa ở lẫn với nhau từ lâu, nên chợ, quán, chùa, thánh đường xen kẽ chỉ trong vài cây số.",
    facts: [
      "Lễ hội Vía Bà Chúa Xứ Núi Sam là Di sản văn hóa phi vật thể quốc gia.",
      "Thu hút hàng triệu lượt khách hành hương mỗi năm.",
      "Nằm dưới chân Núi Sam, gần thành phố Châu Đốc.",
    ],
    travelTips: [
      "Đi dịp lễ Vía Bà tháng 4 âm lịch nếu muốn thấy lễ hội thật, nhưng chuẩn bị tinh thần đông và nóng; ngày thường vắng hơn, lễ thong thả.",
      "Mặc kín đáo khi vào miếu; nơi đông người nên giữ túi phía trước, và từ chối khéo người chèo kéo bán nhang đèn ở cổng.",
    ],
    bestTime: "Tháng 4 âm lịch (mùa lễ hội)",
    visitDuration: "1–2 giờ",
    ticket: "",
    openingHours: "Cả ngày",
    badges: ["festival", "popular"],
    tags: ["temple", "culture", "history"],
    nearby: ["tra-su-forest"],
  },

  // ── Đắk Lắk ───────────────────────────────────────────────
  {
    id: "buon-don",
    slug: "buon-don",
    provinceSlug: "dak-lak",
    name: "Buôn Đôn",
    nameEn: "Buon Don",
    type: "village",
    lng: 107.71625,
    lat: 12.87916,
    summary:
      "Vùng buôn người Ê Đê, M'Nông bên sông Sêrêpốk, xưa là đất săn và thuần voi; cầu treo tre nối các đảo giữa sông, tối có cồng chiêng và rượu cần.",
    story:
      "Buôn Đôn nằm bên sông Sêrêpốk, con sông hiếm hoi chảy ngược về hướng Tây. Đây từng là đất của những người săn và thuần voi rừng; nghề đó giờ không còn, nhưng dấu của nó vẫn ở đây trong mấy con voi nhà già được chăm cho khách ngắm và trong chuyện kể của người trong buôn. Cầu treo đan tre nứa đung đưa nối ra các đảo nhỏ giữa sông, dưới chân nước chảy xiết qua đá. Nhà dài của người Ê Đê, M'Nông đứng dưới tán cây to, bậc thang lên nhà đẽo từ một khúc gỗ. Nếu ở lại tối, có đêm cồng chiêng bên bếp lửa, rượu cần uống chung một ché qua cần tre, người buôn kể chuyện rừng, chuyện voi, kể say sưa cho tới khi lửa tàn.",
    facts: [
      "Nổi tiếng với nghề săn và thuần dưỡng voi rừng truyền thống.",
      "Nằm bên dòng sông Sêrêpốk chảy ngược về hướng Tây.",
      "Là nơi sinh sống của người Ê Đê, M'Nông, Lào với văn hóa cồng chiêng.",
    ],
    travelTips: [
      "Ở lại tối để dự đêm cồng chiêng và uống rượu cần; thường tổ chức theo nhóm nên hỏi khu du lịch trước.",
      "Đi cầu treo tre qua sông cẩn thận lúc đông người và lúc mưa; vào nhà dài hỏi chủ nhà trước rồi hãy lên.",
    ],
    bestTime: "Tháng 11–4, mùa khô Tây Nguyên",
    visitDuration: "Nửa ngày",
    ticket: "20.000đ",
    openingHours: "07:00 – 17:00",
    badges: ["hidden-gem", "verified"],
    tags: ["village", "culture", "nature"],
    nearby: ["dray-nur-waterfall"],
  },
  {
    id: "dray-nur-waterfall",
    slug: "dray-nur-waterfall",
    provinceSlug: "dak-lak",
    name: "Thác Dray Nur",
    nameEn: "Dray Nur Waterfall",
    type: "waterfall",
    lng: 107.89052,
    lat: 12.54081,
    summary:
      "Thác rộng nhất Tây Nguyên trên sông Sêrêpốk, nước đổ thành một bức tường rộng khoảng 250m; mùa khô có thể đi vào hang phía sau màn nước.",
    story:
      "Dray Nur nghe trước khi thấy: tiếng nước đổ vang từ ngoài bãi xe. Tới sát, thác hiện ra như một bức tường nước, không cao lắm nhưng rộng tới mức phải quay đầu mới nhìn hết, bọt trắng xóa và hơi nước bay lên làm ướt áo dù đứng xa. Tiếng Ê Đê 'Dray Nur' là 'thác cái', và người Ê Đê gắn thác với một chuyện tình buồn. Phía sau màn nước là hang rộng, mùa khô nước ít thì đi vào được, đứng trong hang nhìn ra qua màn nước là góc nhìn lạ nhất ở đây. Mùa mưa thác đổ dữ hơn nhiều nhưng không vào hang được; rừng quanh thác xanh rậm, dây leo chằng chịt, đường đi lúc nào cũng trơn.",
    facts: [
      "Là thác nước rộng nhất Tây Nguyên, rộng khoảng 250m.",
      "Tên 'Dray Nur' theo tiếng Ê Đê nghĩa là 'thác cái'.",
      "Phía sau thác có hang động lớn gắn với truyền thuyết của người Ê Đê.",
    ],
    travelTips: [
      "Đi dép hoặc giày đế bám; đường đá quanh thác ướt và trơn quanh năm.",
      "Mùa khô nước cạn mới vào được hang sau màn nước; mùa mưa thác đẹp hơn nhưng chỉ đứng ngoài nhìn.",
    ],
    bestTime: "Tháng 6–11, mùa mưa thác cuộn nước",
    visitDuration: "2–3 giờ",
    ticket: "30.000đ",
    openingHours: "07:00 – 17:00",
    badges: ["hidden-gem"],
    tags: ["nature", "photography"],
    nearby: ["buon-don"],
  },

  // ── Sơn La (Mộc Châu) ─────────────────────────────────────
  {
    id: "moc-chau-plateau",
    sourceUrl: "https://vi.wikipedia.org/wiki/Cao_nguy%C3%AAn_M%E1%BB%99c_Ch%C3%A2u",
    verifiedAt: "2026-08-06",
    slug: "moc-chau-plateau",
    provinceSlug: "son-la",
    name: "Cao nguyên Mộc Châu",
    nameEn: "Moc Chau Plateau",
    type: "mountain",
    lng: 104.6833,
    lat: 20.8333,
    summary:
      "Cao nguyên ở Sơn La cao hơn 1.000m, đồi chè, trại bò sữa, rừng mận; tháng 11–2 hoa mận, hoa cải nở trắng đồi.",
    story:
      "Mộc Châu bắt đầu từ lúc xe lên hết dốc và trời mát hẳn: đồng cỏ, đồi chè uốn thành từng vòng, bò sữa đứng gặm cỏ bên đường. Mùa hoa, các triền đồi quanh thị trấn trắng hoa mận và hoa cải, đi vào Nà Ka là cả một thung lũng mận nở; cuối năm có thêm dã quỳ vàng hai bên đường. Bản người Mông, người Thái nằm rải quanh cao nguyên, nhà sàn, ruộng và mận trồng lẫn. Sáng sớm sương giăng kín đồi chè, đến giữa buổi mới tan, lúc đó mua một ly sữa tươi nóng ở trại bò uống cho ấm là đúng kiểu ở đây. Mộc Châu không có gì phải vội, hai ngày chạy xe lòng vòng là vừa.",
    facts: [
      "Cao nguyên ở độ cao trung bình khoảng 1.050m, khí hậu mát quanh năm.",
      "Nổi tiếng với đồi chè trái tim, rừng mận Nà Ka và bò sữa Mộc Châu.",
      "Mùa hoa mận, hoa cải trắng đẹp nhất vào tháng 11–2.",
    ],
    travelTips: [
      "Ghé đồi chè trái tim lúc sáng sớm còn sương, rồi ra thác Dải Yếm; cả hai đều gần thị trấn.",
      "Thử bê chao, sữa tươi và bắp cải mèo; sữa tươi mua ở trại bò hoặc quán quanh thị trấn, uống nóng.",
    ],
    bestTime: "Tháng 11–2 (mùa hoa) và tháng 9 (hoa cải)",
    visitDuration: "2 ngày",
    ticket: "",
    openingHours: "Cả ngày",
    badges: ["popular", "verified", "trending"],
    tags: ["mountain", "nature", "photography"],
    nearby: [],
    featured: true,
  },

  // ── Bình Thuận (Mũi Né) ───────────────────────────────────
  {
    id: "mui-ne-sand-dunes",
    slug: "mui-ne-sand-dunes",
    provinceSlug: "binh-thuan",
    name: "Đồi cát Mũi Né",
    nameEn: "Mui Ne Sand Dunes",
    type: "beach",
    lng: 108.2917,
    lat: 10.9472,
    summary:
      "Hai khu đồi cát, cát vàng và cát đỏ, ngay sát biển Mũi Né; đi lúc bình minh hoặc chiều muộn, nắng xiên làm cát đổi màu, và trượt cát từ đỉnh xuống.",
    story:
      "Đồi cát Mũi Né là một mảnh sa mạc nằm ngay bên đường ven biển: lên khỏi bãi xe vài bước là cát trải tới chân trời, Đồi cát Bay màu vàng, Đồi cát Hồng màu đỏ gạch, gió biển thổi liên tục nên gợn cát và cả hình đồi đổi theo từng ngày. Giữa trưa cát nóng rẫy không đi được; người ta đi lúc trời vừa sáng hoặc chiều muộn, nắng xiên làm cát ngả cam, bóng đổ dài theo gợn, chụp ảnh không cần chỉnh. Trẻ con địa phương cho thuê ván nhựa để trượt từ đỉnh đồi xuống, ngã lăn ra cát cũng không sao. Đứng trên đỉnh nhìn một bên là cát, một bên là biển xa xa, đúng là chỗ lạ nhất bạn gặp ở Việt Nam.",
    facts: [
      "Gồm hai khu nổi tiếng: Đồi cát Bay (cát vàng) và Đồi cát Hồng (cát đỏ).",
      "Hình dạng đụn cát thay đổi liên tục theo hướng gió.",
      "Là điểm chụp ảnh bình minh và hoàng hôn nổi tiếng của Bình Thuận.",
    ],
    travelTips: [
      "Đi lúc mới sáng hoặc chiều muộn: trưa cát nóng không đứng được và ánh sáng bệt, chụp không đẹp.",
      "Thuê ván trượt của trẻ con bán ở bãi, thỏa thuận giá trước; mang nước uống, kính và khăn che vì gió thốc cát.",
    ],
    bestTime: "Tháng 11–4, mùa khô ít mưa",
    visitDuration: "2–3 giờ",
    ticket: "",
    openingHours: "Cả ngày",
    badges: ["popular", "verified"],
    tags: ["beach", "nature", "photography"],
    nearby: [],
    featured: true,
  },

  // ── Cần Thơ ───────────────────────────────────────────────
  {
    id: "cai-rang-floating-market",
    sourceUrl: "https://en.wikipedia.org/wiki/C%C3%A1i_R%C4%83ng_Floating_Market",
    verifiedAt: "2026-08-06",
    slug: "cai-rang-floating-market",
    provinceSlug: "can-tho",
    name: "Chợ nổi Cái Răng",
    nameEn: "Cai Rang Floating Market",
    type: "market",
    lng: 105.7639,
    lat: 10.0086,
    summary:
      "Chợ nổi lớn nhất miền Tây trên sông Hậu, ghe treo hàng lên 'cây bẹo' để rao; họp từ tờ mờ sáng, qua 7 giờ đã vãn.",
    story:
      "Muốn thấy Cái Răng phải dậy từ lúc trời còn tối, ghe đưa bạn từ bến ở trung tâm Cần Thơ xuôi sông Hậu, tới nơi chợ đã nhóm. Hàng trăm ghe đậu san sát giữa sông, mỗi ghe cắm một cây sào cao treo thứ mình bán: khóm, dưa hấu, khoai, bí; nhìn 'cây bẹo' là biết ghe nào bán gì, khỏi phải hỏi. Ghe lớn bán sỉ cho ghe nhỏ, ghe nhỏ bán lẻ, ghe cà phê và hủ tiếu len giữa các ghe hàng, cập sát mạn bán tận tay. Bạn ăn tô hủ tiếu nóng ngay trên ghe, uống ly cà phê sữa trong lúc ghe dập dềnh, nghe người bán nói chuyện qua mặt nước. Chợ giờ bớt đông hơn xưa vì đường bộ tiện, nhưng sáng sớm vẫn là một miền Tây thật, không dàn dựng.",
    facts: [
      "Là chợ nổi lớn và sầm uất nhất Đồng bằng sông Cửu Long.",
      "Người bán treo hàng lên 'cây bẹo' để khách từ xa biết bán gì.",
      "Văn hóa chợ nổi Cái Răng là Di sản văn hóa phi vật thể quốc gia.",
    ],
    travelTips: [
      "Đi từ 5 đến 7 giờ sáng, lúc chợ đông nhất; tới sau 8 giờ nhiều ghe đã tan.",
      "Ăn sáng ngay trên ghe: hủ tiếu, bún và cà phê bán từ ghe nhỏ cập mạn, gọi là họ chèo tới.",
    ],
    bestTime: "Quanh năm; sáng sớm là đẹp nhất",
    visitDuration: "Nửa ngày",
    ticket: "",
    openingHours: "05:00 – 09:00",
    badges: ["popular", "verified"],
    tags: ["market", "culture", "food"],
    nearby: [],
    featured: true,
  },

  // ── Điện Biên ─────────────────────────────────────────────
  {
    id: "dien-bien-phu-battlefield",
    slug: "dien-bien-phu-battlefield",
    provinceSlug: "dien-bien",
    name: "Di tích Chiến trường Điện Biên Phủ",
    nameEn: "Dien Bien Phu Battlefield",
    type: "museum",
    lng: 103.0167,
    lat: 21.3833,
    summary:
      "Cụm di tích trận Điện Biên Phủ 1954 nằm trong lòng thành phố: Đồi A1, hầm De Castries, bảo tàng chiến thắng; đi hết cần một ngày.",
    story:
      "Các điểm di tích Điện Biên Phủ nằm rải trong thành phố, giữa nhà dân và quán ăn, nên bạn vừa đi chơi vừa đi qua lịch sử. Đồi A1 còn chiến hào, lô cốt và cái hố bộc phá lớn, nơi đánh ác liệt nhất; đứng trên đồi nhìn xuống thấy cả lòng chảo Mường Thanh xanh lúa. Hầm De Castries, sở chỉ huy của Pháp, mái thấp, bên trong lạnh và tối, ít đồ nhưng đứng trong đó một lúc là đủ hình dung. Bảo tàng Chiến thắng kể 56 ngày đêm 'khoét núi, ngủ hầm' bằng hiện vật và hình ảnh, nên đi bảo tàng trước rồi hãy ra đồi, nhìn sẽ hiểu hơn. Thành phố nhỏ và yên, chiều ra ngoài lòng chảo nhìn ruộng là xong một ngày, và ít nơi nào ở Việt Nam làm bạn nghĩ về hòa bình rõ như ở đây.",
    facts: [
      "Chiến thắng Điện Biên Phủ ngày 7/5/1954 'lừng lẫy năm châu, chấn động địa cầu'.",
      "Đồi A1 là điểm cao chiến lược với trận đánh khốc liệt nhất chiến dịch.",
      "Tượng đài Chiến thắng Điện Biên Phủ là tượng đài bằng đồng lớn nhất Việt Nam.",
    ],
    travelTips: [
      "Đi bảo tàng trước, rồi lên Đồi A1 và vào hầm De Castries; xem bảo tàng trước thì ra hiện trường hiểu hơn.",
      "Dịp 7/5 có lễ kỷ niệm, thành phố đông và khách sạn kín; muốn đi dịp đó phải đặt phòng sớm.",
    ],
    bestTime: "Tháng 3–5; dịp 7/5 lễ kỷ niệm",
    visitDuration: "1 ngày",
    ticket: "100.000đ",
    openingHours: "07:00 – 17:00",
    badges: ["verified", "popular"],
    tags: ["history", "culture", "museum"],
    nearby: [],
    featured: true,
  },
  ...northMountainsDestinations,
  ...redRiverDeltaDestinations,
  ...northCentralDestinations,
  ...southCentralHighlandsDestinations,
  ...southeastDestinations,
  ...mekongDestinations,
  // Depth pass (tasks/033): brings every province to ≥3 destinations.
  ...northeastDepthDestinations,
  ...redRiverDeltaDepthDestinations,
  ...mekongDeltaDepthDestinations,
  ...southCentralCoastDepthDestinations,
  ...southeastDepthDestinations,
  ...centralHighlandsDepthDestinations,
  ...northwestDepthDestinations,
  ...northCentralCoastDepthDestinations,
  // Hub depth (tasks/038), wave 1: the Đà Nẵng – Hội An corridor.
  ...daNangCoreDestinations,
  ...daNangOuterDestinations,
  ...hoiAnOldTownDestinations,
  ...hoiAnAroundDestinations,
  // Hub depth (tasks/038), wave 2.
  ...hanoiOldQuarterDestinations,
  ...hanoiCitadelDestinations,
  ...hanoiOuterDestinations,
  ...hcmCenterDestinations,
  ...hcmOuterDestinations,
  ...hueRoyalDestinations,
  ...hueAroundDestinations,
  ...daLatCityDestinations,
  ...daLatAroundDestinations,
  // Hub depth (tasks/038), wave 3.
  ...nhaTrangDestinations,
  ...phuQuocDestinations,
  ...sapaDestinations,
  ...haLongDestinations,
  ...ninhBinhDestinations,
  ...hanoiTourDestinations,
  ...hcmTourDestinations,
  ...daLatTourDestinations,
  ...phuQuocTourDestinations,
  ...centralTourDestinations,
];

export const destinationById = new Map(destinations.map((d) => [d.id, d]));
