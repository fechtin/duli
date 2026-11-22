# 048 — Điều cần người đối chiếu sau đợt viết lại zh/ja (GIỮ NGUYÊN trong dữ liệu)

Thu từ báo cáo của ~30 agent (2026-11-14 → 11-22) và từ lượt tự viết lại 149 món VN (22-11).
Fact nghi sai KHÔNG được sửa; lỗi dịch rõ ràng đã sửa trong văn xuôi và liệt kê để biết.

## Lỗi dịch cũ đã sửa trong văn xuôi (chỉ zh/ja, không đụng VI)
- "bàn xoay gốm" dịch 辘轳 (ròng rọc giếng) → 陶轮.
- "cá chiên" (loài cá sông Hồng) dịch 鲣鱼 (cá ngừ vằn) → 大鲇鱼.
- "mực nhảy" Hà Tiên dịch 跳虾 → 跳墨鱼.
- Bánh omegi Jeju dịch nhầm nguyên liệu → 五味子糕 (theo VI "ngũ vị tử").
- Hoa mimosa Đà Lạt dịch 含羞草 (trinh nữ) → 金合欢.
- Hoa loa kèn dịch 马蹄莲 (calla) → 百合.
- "gỗ sưa" dịch 花梨 (hương) → bỏ tên loài, giữ "gỗ quý".
- `banh-trang-nuong-da-lat.name` zh: 「大叻披萨」→ “大叻披萨” (glyph, trường frozen — chấp nhận).

## Tên riêng zh gây hiểu nhầm cho người đọc Trung Quốc (đã né trong văn xuôi, tên frozen chưa đổi)
- Tân Cương (Thái Nguyên) = 新疆 Hán-Việt đúng nhưng trùng Tân Cương/Xinjiang → văn xuôi dùng "Tân Cương茶";
  `tra-thai-nguyen.name` zh vẫn có thể còn 新疆, cần quyết một cách viết (đề nghị: "新纲" hoặc giữ Latin).
- Côn Minh (Na Rì, Bắc Kạn) = 昆明 trùng Kunming → văn xuôi dùng "Côn Minh乡".
- 4 chữ Nôm Ext-B trong `name` zh (㙴𥑉, 𡎏牢, 𫚉…) — font Android/iOS phổ thông không có glyph, hiện ô vuông.
- Cùng một địa danh viết hai kiểu giữa `name` (frozen) và văn xuôi/file khác: 东披郎/东皮廊 (Đông Pha Lang?),
  霞那开/霞娜盖 (Hà Nhì Cải?) — cần chốt một bảng phiên âm rồi đồng bộ.
- "màu cánh gián" VI dịch sát 蟑螂翅 (gớm với người Hoa) → 深酱红色; nên tránh dịch sát thành ngữ màu.

## Fact nghi sai phát hiện thêm (ngoài danh sách 047)
- `chua-keo` (Thái Bình): story gắn Dương Không Lộ, chỗ khác gắn Minh Không — hai thiền sư khác nhau.
- `bun-ca-nha-trang`: "cá dầm" là tên địa phương, agent và tôi đều đoán (鲣鱼/カツオ) — cần người Nha Trang xác nhận loài.
- `cha-ca`: `ingredients` zh ghi 鲿鱼, văn xuôi mới ghi 鲶鱼 cho "cá lăng" (Hemibagrus) — chọn một.
- Lịch sống vs lịch lễ hội lệch tháng (Festival Hoa Đà Lạt 8 vs 11–12; pháo hoa Đà Nẵng 4 vs 6–7; tam giác mạch
  tháng 3) — đã có trong 047, nhắc lại vì bản zh/ja cũ đã "dịch theo" số sai; bản mới dịch đúng theo VI hiện tại.
- Cheongsando & phim "Xuân Hạ Thu Đông", Metasequoia, Ulleungdo 290 km — như 047, bản zh/ja mới vẫn theo VI.

## Việc còn lại ngoài phạm vi "món ăn VN"
- `src/data/kr/i18n/{gangwon,gyeongnam,jeju}.ja.ts` còn である調 (32/28/28 câu), chưa chuyển です・ます.
- ~~27 destination VI nội tuyến trong `src/data/destinations.ts` còn giọng tờ gấp~~ → đã viết lại 23-11 (chỉ VI;
  bản en/ko/ja/zh của 27 entry này vẫn dịch từ bản tờ gấp cũ, nghĩa không đổi nên vẫn đúng, nhưng giọng kém hơn VI mới).
- `moc-chau-plateau.bestTime` ghi hoa cải cả "tháng 11–2" lẫn "tháng 9" — mâu thuẫn nội bộ, giữ nguyên chờ người đối chiếu.
- `scripts/check-content-locales.mjs`: thêm `twigim-soboro` vào ALLOWED (tên món romanize, VI cũng viết vậy).
