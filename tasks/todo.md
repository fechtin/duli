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
