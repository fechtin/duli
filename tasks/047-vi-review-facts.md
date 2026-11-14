# 047 — Fact các agent biên tập nghi sai (GIỮ NGUYÊN trong dữ liệu, cần người đối chiếu)

Thu từ báo cáo của 20 agent trong đợt biên tập tiếng Việt 2026-11-14. Không entry nào bị sửa
nghĩa; đây là danh sách để kiểm riêng.

## Mâu thuẫn nội bộ giữa các file (chắc chắn có một bên sai)
- `living/seasonal-calendar.json` tháng 3 `ha-giang-loop` "tam giác mạch nở sớm" — flower-calendar nói 9–12.
- `seasonal` tháng 6 `da-lat-city` "dã quỳ" — dã quỳ nở 10–12 (`lam-dong.bestTime` cũng ghi vậy).
- `seasonal` tháng 8 `da-lat-city` "Festival Hoa" — festival-calendar `months: [11, 12]`.
- `seasonal` tháng 4 `da-nang-coast` "pháo hoa quốc tế" — festival-calendar `months: [6, 7]`.
- `flower` tháng 12 `sapa-terraces` "Hoa mận tuyết" — mận Sa Pa nở 1–2; cụm cũng tối nghĩa.
- `paju-book-city` fact "mở 24 giờ" vs `openingHours` chỉ khu 3 mở 24/24.
- `linh-phuoc-pagoda` story "cao nhất VN" vs facts "thuộc hàng cao nhất".
- `da-lat-railway-station` story "một trong hai tuyến răng cưa trên thế giới" vs facts "thuộc số rất ít".
- `xuan-son-national-park` summary "cực nam" vs facts "cực đông nam" dãy Hoàng Liên.
- `nem-lai-vung` summary "trăm năm" vs story "hơn 60 năm".
- `ech-om-phuong-tuong` summary (cũ) có nghệ, măng; `ingredients` không có → đã bỏ khỏi summary.
- `ba-khia-muoi` `originProvince: bac-lieu` nhưng nội dung nói Rạch Gốc (Cà Mau).

## Nghi sai so với kiến thức phổ biến
- `wando-cheongsando`: phim "Xuân, Hạ, Thu, Đông rồi lại Xuân" quay ở hồ Jusanji (Gyeongbuk), không phải Cheongsando.
- `damyang-bamboo`: "ngân hạnh Metasequoia" — Metasequoia là thủy sam; đã bỏ chữ "ngân hạnh", chưa thêm tên đúng.
- `taehwagang-bamboo`: "vườn quốc gia" — thực ra là National Garden (국가정원), không phải national park.
- `ulleungdo`: "cách đất liền ~290 km" ở 3 trường — từ Pohang ~217 km.
- `seomun-market` (Daegu) fact "jjolmyeon" — món gốc Incheon.
- `cheongnamdae`: "sáu đời tổng thống" 1983–2003 — đếm ra 5.
- `cheomseongdae`: "Quốc bảo số 31" — Hàn Quốc bỏ đánh số từ 2021.
- `jeondeungsa` fact "lưu giữ Đại tạng kinh trước khi về Haeinsa" — gắn với Seonwonsa, không phải Jeondeungsa.
- `songdo-central-park` fact "Tower Gongyeon (G-Tower)" — nghi lỗi romanize.
- `bongeunsa` story "tối thứ Năm" templelife — thường là chiều.
- `hyeopjae-beach` story "làng dân tộc Hallim" — là Hallim Park.
- `pha-din-pass`: "gần 1.500m" — đỉnh đèo ~1.648m.
- `kon-klor-bridge`: "cầu treo dây văng" — Kon Klor là cầu treo (suspension), không phải dây văng.
- `turtle-lake-hcm`: "vụ nổ 1978" — nhiều nguồn ghi 1976.
- `independence-palace` facts[4]: "T-54 và M41" — hai xe 30/4 là 843 (T-54) và 390 (Type 59).
- `trang-tien-bridge`: "hãng của Eiffel thi công" — tranh cãi (Schneider/Letellier).
- `phuong-hoang-cave`: "xã Võ Nhai" — Võ Nhai là huyện.
- `long-an-lang-sen`, `dong-thap-tram-chim`: "điên điển" trong danh sách chim — có lẽ là "điêng điểng".
- `banh-canh-he`: chả "cá cờ" — hiếm; thường cá thu/nhồng/mối.
- `goi-ca-bien-hoa`: "cá lăng" làm gỏi — thường cá trắm/mè.
- `ca-kho-vu-dai`: "nước cốt cua đồng" lạ với công thức thường biết.

## Xếp hạng/ danh hiệu không nguồn (giữ, đã làm mềm cách nói)
- `ba-be-lake` "top 20 hồ nước ngọt đẹp nhất thế giới"; `ban-gioc-waterfall` "thứ tư thế giới";
  `bdi-ky-co-eo-gio` "hoàng hôn đẹp nhất VN"; `con-dao` "đảo bí ẩn nhất thế giới";
  `nui-ba-den-tay-ninh` "tượng đồng cao nhất châu Á"; `vinh-long-cu-lao-an-binh` "homestay đầu tiên";
  `dong-thap-tram-chim` "Ramsar thứ tư"; `kr-fried-chicken` "nhiều cửa hàng hơn McDonald's".
