import type { ProvinceContent } from "@/lib/types";
import { northMountainsProvinces } from "./regions/northMountains.ts";
import { redRiverDeltaProvinces } from "./regions/redRiverDelta.ts";
import { northCentralProvinces } from "./regions/northCentral.ts";
import { southCentralHighlandsProvinces } from "./regions/southCentralHighlands.ts";
import { southeastProvinces } from "./regions/southeast.ts";
import { mekongProvinces } from "./regions/mekong.ts";

// Province-level editorial content. destinationIds are derived at runtime from the
// destinations dataset, so they are omitted here.
type ProvinceEditorial = Omit<ProvinceContent, "destinationIds">;

export const provinceContent: Record<string, ProvinceEditorial> = {
  ...northMountainsProvinces,
  ...redRiverDeltaProvinces,
  ...northCentralProvinces,
  ...southCentralHighlandsProvinces,
  ...southeastProvinces,
  ...mekongProvinces,
  "ha-giang": {
    slug: "ha-giang",
    summary: "Tận cùng phía Bắc, nơi đường đèo uốn giữa núi đá tai mèo và mùa thu hoa tam giác mạch phủ hồng các triền đồi.",
    story:
      "Hà Giang là tỉnh xa nhất về phía Bắc, và phần đáng đi là cao nguyên đá Đồng Văn — công viên địa chất toàn cầu, nơi núi đá tai mèo xếp lớp đến tận chân trời. Người ta lên đây để chạy xe trên những con đèo mà cứ qua một khúc cua lại muốn dừng. Tháng 9 lúa chín vàng trên ruộng bậc thang; tháng 10 đến 12 hoa tam giác mạch nở hồng khắp triền đồi. Đường xa và dốc, nhưng dân bản mộc mạc, dễ bắt chuyện; ngủ lại bản, ăn cơm cùng chủ nhà là chuyện thường.",
    bestTime: "Tháng 9 (lúa chín) và tháng 10–12 (hoa tam giác mạch)",
    specialties: ["Thắng cố", "Cháo ấu tẩu", "Rượu ngô", "Bánh tam giác mạch"],
  },
  "lao-cai": {
    slug: "lao-cai",
    summary: "Quê của Sa Pa trong sương và Fansipan, nóc nhà Đông Dương; ruộng bậc thang ở đây được xếp vào hàng đẹp nhất thế giới.",
    story:
      "Lào Cai là tỉnh của Sa Pa — thị trấn trên núi mà sáng mở cửa ra có khi chỉ thấy mây — và của Fansipan, đỉnh cao nhất Đông Dương ngay sau lưng thị trấn, trên dãy Hoàng Liên Sơn. Ruộng bậc thang quanh đây được xếp vào hàng đẹp nhất thế giới, đẹp nhất vào tháng 9 khi lúa chín. Dưới các thửa ruộng là bản của người Mông, Dao, Tày; đi bộ xuống bản một ngày thú hơn nhiều so với đứng ở điểm ngắm. Sa Pa đông và nhiều dịch vụ; muốn yên thì đi xa thị trấn một chút.",
    bestTime: "Tháng 9 (lúa chín) và tháng 3–5 (trời trong)",
    specialties: ["Thắng cố", "Cá hồi Sa Pa", "Đồ nướng", "Rượu táo mèo"],
  },
  "quang-ninh": {
    slug: "quang-ninh",
    summary: "Vịnh Hạ Long với hàng nghìn đảo đá vôi, cộng thêm Bái Tử Long vắng hơn và đảo Cô Tô cát trắng.",
    story:
      "Quảng Ninh gần như đồng nghĩa với Hạ Long: hàng nghìn đảo đá vôi mọc thẳng từ mặt nước, kỳ quan mà cả nước đem ra tự hào, và cũng rất đông khách. Nếu muốn cũng cảnh ấy mà vắng hơn thì sang vịnh Bái Tử Long ngay cạnh; muốn tắm biển thì đi tiếp ra Cô Tô, cát trắng và nước trong hơn hẳn. Đây còn là đất vùng mỏ, nên thành phố mang vẻ công nghiệp hơn người ta tưởng.",
    bestTime: "Tháng 10–12, biển êm và trời trong",
    specialties: ["Chả mực Hạ Long", "Sá sùng", "Ngán", "Bánh gật gù"],
  },
  "ninh-binh": {
    slug: "ninh-binh",
    summary: "Núi đá vôi soi bóng xuống sông, thuyền chèo len qua hang; cố đô Hoa Lư, kinh đô đầu tiên của Đại Cồ Việt, cũng ở đây.",
    story:
      "Ninh Bình là nơi núi đá vôi mọc giữa đồng lúa và sông thì len lỏi qua chân núi, xuyên cả hang. Cách đi là ngồi thuyền chèo tay ở Tràng An hoặc Tam Cốc, để người chèo đưa qua từng hang tối rồi ra một thung lũng khác; leo lên Hang Múa thì thấy toàn cảnh từ trên cao. Đây cũng là Hoa Lư, kinh đô đầu tiên của nước Đại Cồ Việt, nên giữa cảnh ấy còn có đền cũ, thành cũ. Tháng 5–6 lúa chín vàng dưới chân núi là lúc đẹp nhất.",
    bestTime: "Tháng 1–3 và mùa lúa chín tháng 5–6",
    specialties: ["Thịt dê núi", "Cơm cháy", "Ốc núi", "Rượu Kim Sơn"],
  },
  "ha-noi": {
    slug: "ha-noi",
    summary: "Thủ đô nghìn năm: phố cổ chật và ồn, hồ Hoàn Kiếm giữa lòng, và những bữa sáng đáng dậy sớm vì nó.",
    story:
      "Hà Nội không vội. Phố cổ vẫn là những dãy nhà ống chật, vỉa hè kê ghế nhựa, buổi sáng người ta ngồi ăn phở rồi uống cà phê cả tiếng. Hồ Hoàn Kiếm ở giữa, hàng cây cổ thụ hai bên đường, và mùa thu cả thành phố thơm mùi hoa sữa — có người mê, có người ghét. Ăn ở Hà Nội là việc chính: phở, bún chả, cà phê trứng, mỗi món có quán được người ta chỉ nhau. Thành phố này không có một thứ để xem, mà có rất nhiều góc để ngồi.",
    bestTime: "Mùa thu (tháng 9–11), tiết trời mát dịu",
    specialties: ["Phở", "Bún chả", "Cà phê trứng", "Bánh cuốn", "Chả cá Lã Vọng"],
  },
  "thua-thien-hue": {
    slug: "thua-thien-hue",
    summary: "Cố đô bên sông Hương: thành nội, lăng vua, chùa Thiên Mụ, và một lối ăn cầu kỳ đến từng cái bánh nhỏ.",
    story:
      "Huế chậm và lặng, hợp với người thích đi bộ và ngồi lâu. Thành nội và các lăng vua triều Nguyễn rải quanh thành phố, mỗi lăng một kiểu, đi hết phải mất mấy ngày; chùa Thiên Mụ đứng trên đồi nhìn xuống sông Hương là chỗ nên tới lúc chiều. Người Huế nói nhỏ, giọng kéo dài, và ăn uống cầu kỳ đến mức một đĩa bánh bèo cũng có quy củ của nó. Trời Huế mưa dai, nhất là cuối năm; đi tháng 1 đến 4 là yên tâm nhất.",
    bestTime: "Tháng 1–4, tránh mùa mưa cuối năm",
    specialties: ["Bún bò Huế", "Cơm hến", "Bánh bèo, nậm, lọc", "Chè Huế"],
  },
  "da-nang": {
    slug: "da-nang",
    summary: "Thành phố biển dễ sống: bãi Mỹ Khê ngay trong phố, bán đảo Sơn Trà xanh một bên, Bà Nà Hills trên mây một bên.",
    story:
      "Đà Nẵng là thành phố mà người ở nơi khác hay bảo 'giá được sống ở đó': sạch, đường rộng, biển ngay trong phố. Sáng tắm Mỹ Khê, chiều chạy xe lên Sơn Trà nhìn về thành phố, cuối tuần ra bờ sông xem cầu Rồng phun lửa. Bà Nà Hills với Cầu Vàng nổi tiếng thế giới nằm ở ngoại thành, đông nhưng đáng đi một lần. Từ đây đi các nơi khác ở miền Trung đều tiện, nên nhiều người lấy Đà Nẵng làm chỗ ở rồi tỏa đi.",
    bestTime: "Tháng 3–8, biển đẹp và ít mưa",
    specialties: ["Mì Quảng", "Bánh tráng cuốn thịt heo", "Bún chả cá", "Hải sản"],
  },
  "quang-nam": {
    slug: "quang-nam",
    summary: "Phố cổ Hội An đèn lồng và thánh địa Mỹ Sơn của người Chăm — hai di sản thế giới trong một tỉnh, cộng bãi An Bàng để nghỉ.",
    story:
      "Quảng Nam có hai di sản thế giới rất khác nhau. Hội An là phố cổ còn nguyên nhà gỗ, tường vàng, ban đêm thắp đèn lồng — đẹp thật nhưng cũng đông thật. Mỹ Sơn là cụm tháp gạch của vương quốc Chăm Pa nằm trong một thung lũng, vắng hơn nhiều, nên đi buổi sáng sớm trước khi nóng. Giữa hai nơi là làng nghề, đồng lúa và bãi An Bàng, nơi người ở Hội An ra tắm biển. Ở lại Hội An vài ngày, dành một buổi cho Mỹ Sơn là vừa.",
    bestTime: "Tháng 2–4, khô ráo dễ chịu",
    specialties: ["Cao lầu", "Mì Quảng", "Bánh mì Hội An", "Cơm gà"],
  },
  "lam-dong": {
    slug: "lam-dong",
    summary: "Đà Lạt trên cao nguyên: mát quanh năm, rừng thông, vườn hoa, và sáng nào cũng có sương.",
    story:
      "Lâm Đồng gần như là Đà Lạt — thành phố trên cao nguyên Lang Biang mà người miền Nam chạy lên trốn nóng. Trời mát quanh năm, sáng sương, tối lạnh phải mặc áo; nhà cửa nằm giữa rừng thông, quanh thành phố là đồi chè, vườn dâu, thác nước và mấy cái hồ. Đà Lạt bị gắn mác lãng mạn và đúng là nhiều đôi, nhưng đi xa trung tâm một chút đã yên; mùa dã quỳ tháng 10–12 các con đường vào đồi vàng rực.",
    bestTime: "Quanh năm; đẹp nhất tháng 10–12 mùa dã quỳ",
    specialties: ["Bánh tráng nướng", "Lẩu gà lá é", "Dâu tây", "Cà phê", "Atisô"],
  },
  "ho-chi-minh": {
    slug: "ho-chi-minh",
    summary: "Thành phố lớn nhất nước, ồn và nóng, nhưng cà phê hẻm, quán vỉa hè và người Sài Gòn khiến ai cũng muốn ở lại thêm.",
    story:
      "Sài Gòn — TP. Hồ Chí Minh — chạy từ sáng sớm tới khuya. Cao ốc mọc sát hẻm nhỏ, chợ Bến Thành đông khách du lịch còn chợ trong hẻm đông người bản xứ, và bữa nào cũng có thể ăn ngoài đường. Người Sài Gòn dễ gần, hào sảng, hỏi đường là chỉ tận nơi. Thành phố này không nhiều di tích để tham quan; cái hay nằm ở nhịp sống: ngồi cà phê hẻm, ăn cơm tấm sáng, chạy xe trong dòng xe máy. Người ta đến đây để kiếm sống, và không ít người ở lại luôn.",
    bestTime: "Mùa khô tháng 12–4",
    specialties: ["Cơm tấm", "Hủ tiếu", "Bánh mì", "Phá lấu", "Cà phê sữa đá"],
  },
  "quang-binh": {
    slug: "quang-binh",
    summary: "Vương quốc hang động: Phong Nha - Kẻ Bàng với hàng trăm hang đá vôi, trong đó Sơn Đoòng lớn nhất thế giới.",
    story:
      "Quảng Bình là đất của hang. Dưới dãy núi đá vôi Phong Nha - Kẻ Bàng có hàng trăm hang động, từ hang ngồi thuyền vào được đến hang phải đi bộ xuyên rừng; Sơn Đoòng, hang lớn nhất hành tinh, nằm ở đây. Mặt đất phía trên cũng đáng: sông Son xanh chạy qua làng, bãi Nhật Lệ cát trắng ngay thành phố. Đất này nắng gió khắc nghiệt, người dân quen chịu khó và quý khách. Đi mùa khô tháng 2 đến 8.",
    bestTime: "Tháng 2–8, mùa khô ráo",
    specialties: ["Cháo canh", "Bánh bột lọc", "Khoai deo", "Hải sản Nhật Lệ"],
  },
  "khanh-hoa": {
    slug: "khanh-hoa",
    summary: "Nha Trang và dải bờ biển dài: nước xanh ngọc, đảo, san hô để lặn, và tháp Bà Ponagar của người Chăm trên đồi.",
    story:
      "Khánh Hòa có bờ biển dài và vịnh Nha Trang, một trong những vịnh được xếp vào hàng đẹp nhất thế giới, nước xanh ngọc nhìn xuống thấy cát. Người ta đến đây để nằm bãi, ra đảo, lặn xem san hô. Trong thành phố có tháp Bà Ponagar của người Chăm trên đồi, suối khoáng nóng để ngâm, và hải sản tối nào cũng đầy quán. Tháng 3 đến 9 biển êm, nắng đẹp.",
    bestTime: "Tháng 3–9, biển êm và nắng đẹp",
    specialties: ["Bún cá", "Bún sứa", "Nem nướng Ninh Hòa", "Yến sào", "Hải sản"],
  },
  "kien-giang": {
    slug: "kien-giang",
    summary: "Biển đảo Tây Nam: Phú Quốc lớn nhất nước, Nam Du còn vắng, Hà Tiên bên bờ biển, và nước mắm thì cả nước biết tên.",
    story:
      "Kiên Giang có nhiều đảo nhất miền Tây. Phú Quốc là đảo lớn nhất Việt Nam, giờ đã đông khách, nhưng vẫn còn rừng nguyên sinh, những bãi biển đẹp, và nước mắm Phú Quốc thì cả nước gọi tên. Ai muốn đảo vắng thì đi tiếp ra Nam Du, mấy hòn nhỏ còn hoang sơ. Trên bờ, Hà Tiên là thành phố nhỏ bên biển với 'Hà Tiên thập cảnh' người xưa đặt tên. Đất này có người Kinh, Khmer, Hoa sống chung lâu đời, thấy rõ trong chùa chiền và đồ ăn.",
    bestTime: "Tháng 11–4, mùa khô biển đẹp",
    specialties: ["Nước mắm Phú Quốc", "Hồ tiêu", "Bún cá Kiên Giang", "Hải sản", "Gỏi cá trích"],
  },
  "an-giang": {
    slug: "an-giang",
    summary: "Đầu nguồn Cửu Long với vùng Bảy Núi, rừng tràm Trà Sư mùa nước nổi và miếu Bà Chúa Xứ đông người hành hương.",
    story:
      "An Giang là nơi sông Cửu Long chảy vào Việt Nam, đồng lúa mênh mông, và lạ là giữa đồng lại nổi lên vùng Bảy Núi mà dân gọi là Thất Sơn, nhiều chuyện huyền bí. Mùa nước nổi tháng 9 đến 11 là lúc nên đi: ngồi xuồng len trong rừng tràm Trà Sư ngập nước, xanh mướt từ trên xuống dưới. Miếu Bà Chúa Xứ ở Núi Sam đón hàng triệu khách hành hương mỗi năm. Người Kinh, Khmer, Chăm, Hoa sống lẫn ở đây, nên chùa chiền, lễ hội mỗi cộng đồng một kiểu, đi đúng dịp là gặp.",
    bestTime: "Tháng 9–11, mùa nước nổi",
    specialties: ["Bún cá Châu Đốc", "Mắm Châu Đốc", "Bò bảy món Núi Sam", "Đường thốt nốt", "Bánh bò thốt nốt"],
  },
  "dak-lak": {
    slug: "dak-lak",
    summary: "Thủ phủ cà phê trên đất đỏ bazan: đồi cà phê, thác Dray Nur và Dray Sáp, buôn Ê Đê nhà dài và tiếng cồng chiêng.",
    story:
      "Đắk Lắk là đất đỏ bazan và cà phê — cà phê trồng khắp các sườn đồi, và Buôn Ma Thuột là chỗ uống cà phê đúng gốc. Ra khỏi thành phố là thác Dray Nur, Dray Sáp đổ ầm giữa rừng, là buôn người Ê Đê, M'Nông với những ngôi nhà sàn dài nơi cả dòng họ ở chung, là Buôn Đôn. Nếu may gặp một đêm có cồng chiêng — thứ UNESCO đã ghi là di sản của nhân loại — thì ngồi lại uống rượu cần; người Tây Nguyên hào sảng thật.",
    bestTime: "Tháng 11–4, mùa khô Tây Nguyên",
    specialties: ["Cà phê Buôn Ma Thuột", "Bún đỏ", "Gà nướng cơm lam", "Rượu cần", "Bơ sáp"],
  },
  "son-la": {
    slug: "son-la",
    summary: "Cao nguyên Mộc Châu: đồi chè xanh, rừng mận, và mùa hoa nối nhau từ cuối năm sang Tết.",
    story:
      "Sơn La rộng, nhưng chỗ người ta đến là Mộc Châu — cao nguyên mát lạnh với đồi chè xếp vòng, bò sữa, rừng mận và những mùa hoa thay nhau: cải trắng cuối năm, mận trắng đầu năm. Bản người Thái, người Mông nằm rải trong các thung lũng; ngủ lại một đêm, ăn bê chao, uống sữa tươi tại trại là đúng kiểu. Tháng 11 đến tháng 2 là đẹp nhất, nhưng lạnh, mang áo ấm.",
    bestTime: "Tháng 11–2 (mùa hoa mận, hoa cải)",
    specialties: ["Bê chao Mộc Châu", "Sữa tươi", "Bắp cải mèo", "Cá hồi, cá tầm", "Thịt trâu gác bếp"],
  },
  "binh-thuan": {
    slug: "binh-thuan",
    summary: "Mũi Né nắng gió: đồi cát đỏ, đồi cát vàng, làng chài, biển dài và lướt ván diều mùa gió.",
    story:
      "Bình Thuận mưa ít, nắng quanh năm, gió mạnh — nên thành chỗ lướt ván diều, và cũng là nơi trồng thanh long, làm nước mắm Phan Thiết. Mũi Né có đồi cát vàng và đồi cát đỏ uốn như một sa mạc thu nhỏ; làng chài Mũi Né buổi sáng thuyền về đầy cá, màu sắc đáng chụp. Trên đồi gần Phan Thiết còn tháp Chăm Po Sah Inư. Tháng 11 đến 4 ít mưa, gió lên, là mùa đông khách nhất.",
    bestTime: "Tháng 11–4, mùa khô ít mưa",
    specialties: ["Nước mắm Phan Thiết", "Bánh canh chả cá", "Gỏi cá mai", "Mực một nắng", "Thanh long"],
  },
  "can-tho": {
    slug: "can-tho",
    summary: "Thủ phủ miền Tây: chợ nổi Cái Răng từ tinh mơ, bến Ninh Kiều buổi tối, vườn trái cây và đờn ca tài tử trong đêm.",
    story:
      "Cần Thơ là 'Tây Đô', thành phố lớn của Đồng bằng sông Cửu Long, và là nơi dễ thấy nhất đời sống trên sông. Chợ nổi Cái Răng họp từ lúc trời chưa sáng, ghe đậu san sát bán đủ thứ; đi muộn là chợ tan. Bến Ninh Kiều bên sông Hậu là chỗ dạo buổi tối, nhà cổ Bình Thủy trăm tuổi ở gần đó, và quanh thành phố là vườn trái cây vào ăn tại gốc. Người miền Tây nói chuyện là mời rượu; tối có đờn ca tài tử là ngồi lại được lâu.",
    bestTime: "Quanh năm; mùa nước nổi tháng 9–11 đẹp nhất",
    specialties: ["Bánh xèo", "Lẩu mắm", "Bánh cống", "Nem nướng Cái Răng", "Trái cây miệt vườn"],
  },
  "dien-bien": {
    slug: "dien-bien",
    summary: "Chiến trường Điện Biên Phủ 1954 — Đồi A1, hầm De Castries — giữa cánh đồng Mường Thanh, với đèo Pha Đin trên đường vào.",
    story:
      "Điện Biên là nơi diễn ra trận Điện Biên Phủ năm 1954, trận thắng mà sách sử gọi là 'lừng lẫy năm châu, chấn động địa cầu'. Các điểm di tích rải trong lòng chảo: Đồi A1, hầm De Castries, Bảo tàng Chiến thắng — nên có người thuyết minh, không thì chỉ thấy đồi và hầm. Quanh đó là cánh đồng Mường Thanh rộng, bản người Thái, người Mông, và đường vào qua đèo Pha Đin ngoằn ngoèo. Dịp 7/5 thành phố làm lễ kỷ niệm chiến thắng, rất đông.",
    bestTime: "Tháng 3–5; dịp 7/5 lễ kỷ niệm chiến thắng",
    specialties: ["Xôi nếp nương", "Gạo Điện Biên", "Pa pỉnh tộp (cá nướng)", "Thịt trâu gác bếp", "Rượu sâu chít"],
  },
};
