# 048 — Viết lại bản zh (Giản thể, giọng đại lục) và ja (です・ます, giọng guidebook)

Yêu cầu: "review các bài tiếng Trung và tiếng Nhật, viết lại theo đúng ngôn ngữ du lịch của
từng nước" (2026-11-14, phiên vivel-55).

## Khảo sát

103 file, 1 892 entry, 12 534 chuỗi zh+ja (VN `src/data/i18n/**`, KR `src/data/kr/i18n/*`).
- **zh**: lớp gốc (6 regions, food, living) dịch sát tờ gấp VI cũ (瑰宝/明珠/绝美); lớp KR viết
  kiểu Đài Loan rồi chỉ chuyển glyph: 272 chữ 著 dùng làm 着, 213 ngoặc 「」, 捷运/公车/计程车.
- **ja**: lớp gốc です・ます + 47 「ましょう」/file, nội dung tờ gấp; lớp mới (hubs/tours/KR, KR
  dishes) viết である調 — hai văn phong trong cùng app. Chốt: summary 体言止め, story/tips
  です・ます, facts 体言止め.
- 27 destination VI nội tuyến trong `src/data/destinations.ts` vẫn giọng tờ gấp (047 bỏ sót).

## Ràng buộc

- Frozen: `name`, `visitDuration`, `ticket`, `openingHours`, `specialties[]`, `ingredients[]`,
  `address`; độ dài/thứ tự mọi mảng; không thêm số liệu/tên riêng; fact nghi sai → báo, không sửa.
- Không đụng `src/data/kr/living-i18n.ts` (peer đang sửa, chưa commit) và `src/lib/ai/*`.
- Guard: scratchpad `compare-structure.mjs` (HEAD vs working tree, 103 file); brief `zh-style-brief.md`,
  `ja-style-brief.md`.

## Kế hoạch

- [x] Khảo sát, đo hiện trạng, viết brief + guard
- [x] Đợt 1 (13 agent): lớp gốc zh (6) + ja (6) + restaurants zh/ja/kr
- [x] Đợt 2 (16 agent): hubs/depth/tours + KR zh (toàn bộ), KR ja (14/17 file)
- [x] Món VN (149): zh + ja tự viết lại 22-11 (scratchpad bị dọn, mất bản agent chuẩn bị → viết lại từ VI)
- [x] Kiểm: guard cấu trúc, check:zh, check:content, check:i18n, typecheck, 364 test xanh
- [x] Tổng kết: `tasks/048-zhja-review-facts.md`; lessons 048; memory `vivel-zhja-copy-review`
- [x] 27 destination VI nội tuyến trong `src/data/destinations.ts` (047 bỏ sót) viết lại 23-11: 115 chuỗi,
  guard HEAD vs working tree 0 lỗi, facts giữ nguyên số liệu, sáo ngữ về 0 (chưa commit)
- [ ] Còn lại: `kr/i18n/{gangwon,gyeongnam,jeju}.ja.ts` (である調, 88 câu)

## Review

- 103 file; đợt agent: 967/1892 entry, 3 815 chuỗi; món VN: 149/149, zh 551 + ja 504 chuỗi.
- Guard: 5 hit FROZEN đều chỉ đổi glyph (著→着, 「」→“ ”) trong ticket/openingHours/name zh — chấp nhận.
- Món VN sau viết lại: zh 「」0, 著0, từ Đài Loan 0, sáo ngữ tờ gấp 0; ja ましょう0, である0, số full-width 0.
- `check:content` đỏ 1 lần vì `twigim-soboro` (tên món romanize trong KR zh) → thêm ALLOWED, đúng mẫu sẵn có.
- Chưa commit; `src/lib/ai/*`, `.env.example` là thay đổi của phiên khác. Sau merge: `db:seed:build` + reseed D1.

# 047 — Biên tập toàn bộ văn bản tiếng Việt cho tự nhiên như người bản xứ kể về du lịch

Yêu cầu: "review lại tất cả các bài ngôn ngữ tiếng Việt, điều chỉnh lại cho tự nhiên như người
bản xứ trình bày về du lịch" (2026-11-14).

## Khảo sát

Tiếng Việt là ngôn ngữ nguồn; ~1,4 MB chữ trong 75 file dữ liệu: 567 destination (VN + KR),
195 món, ~80 tỉnh, 38 quán, 3 lịch sống. Hai lớp chất lượng rõ rệt:

- **Lớp gốc** (`regions/{mekong,northMountains,redRiverDelta,northCentral,southCentralHighlands,southeast}.ts`,
  `provinceContent.ts`, `food/dishes-*.ts`, `food/specialties-*.ts`, `restaurants.ts`, `living/*.json`):
  giọng tờ gấp quảng cáo. "Viên ngọc xanh", "đắm say lòng người", "điểm đến hấp dẫn", câu mở
  "X là tỉnh ... nổi bật với A, B, C", tips kiểu "Đi thuyền tham quan đền". Cần viết lại thật.
- **Lớp mới** (hubs 038, tours 039, depth 033, toàn bộ KR): đã đúng giọng người kể; chỉ rà
  câu cứng, lặp tính từ, tip rỗng.

## Ràng buộc (brief đầy đủ: scratchpad `vi-style-brief.md`)

- Chỉ sửa chuỗi văn bản; không đổi id/name/nameEn/tags/specialties/coords/sourceUrl.
- **Không đổi** `visitDuration`, `openingHours`, `openHours`, `ticket` — trip engine parse.
- **Giữ nguyên độ dài và thứ tự** `facts[]`, `travelTips[]`, `reasons[]` — bản dịch căn theo index.
- Không bịa số liệu/tên riêng mới; nghi fact sai thì báo, không sửa.
- Không đụng `src/data/kr/living*.ts`, `src/lib/ai/*` (phiên vivel-1d đang sửa, mtime 19:26).

## Kế hoạch

- [x] Khảo sát phạm vi, tìm field bị parse, kiểm tra phiên song song
- [x] Viết brief phong cách + ví dụ hiệu chỉnh
- [x] Đợt 1 (10 agent): 6 file regions gốc, provinceContent + living, food (3 nhóm), depth (2 nhóm)
- [x] Đợt 2 (10 agent): depth còn lại + tours, hubs (4 nhóm), kr/regions (5 nhóm) + kr/food
- [x] Kiểm: typecheck sạch, 363/363 test, 5 guard xanh; `compare-structure.mjs`: 74 file,
  443/873 entry chỉnh, 1 278/6 158 chuỗi, 0 lỗi cấu trúc; đọc mẫu Đồng Lộc, phở, Hồ Hòa Bình, quán
- [x] Tổng kết: fact nghi sai → `tasks/047-vi-review-facts.md`; lessons 047; memory `vivel-vi-copy-review`

## Review

Sáo ngữ trước → sau: hùng vĩ/kỳ vĩ 53→0, trứ danh/nức tiếng 45→0, du khách 70→2, thơ mộng 21→2,
được ví như 18→4 (4 chỗ còn lại là tên gọi thật của dân địa phương). Lớp mới chỉ cần 3–12 chỉnh/nhóm.
Chưa commit (người dùng chưa yêu cầu); phiên vivel-1d còn thay đổi chưa commit ở `kr/living*.ts`,
`src/lib/ai/*`. Sau khi merge: `db:seed:build` + reseed thủ công vì nội dung nằm trong D1.
`mekong.ts` (721) và `northMountains.ts` (687) vượt 500 LOC từ trước, đợt này không đổi số dòng.

## Ngoài phạm vi (nêu trong báo cáo)

- Từ điển UI `src/lib/i18n/locales/vi.ts` (chuỗi giao diện, không phải "bài").
- Bản dịch en/ko/ja/zh: nghĩa không đổi nên vẫn đúng; không dịch lại.
- D1: nội dung nằm trong D1 → cần `db:seed:build` + reseed thủ công sau khi merge.
