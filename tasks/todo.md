# 049 — Trang "Hôm nay" làm trang chủ, bản đồ thành tab

Yêu cầu (2026-11-29): bản đồ làm trang chính thì người quay lại thấy chán; trang chủ nên là
thông tin cập nhật mỗi ngày, bản đồ thành một tab. Bố cục đã duyệt trên canvas
https://claude.ai/artifact/NLFqSAzXGMxGToQVV7kdfj (Mobile · Hôm nay, Desktop · Hôm nay,
Mobile · Tab Lịch trình, thanh điều hướng nổi có icon).

## Hiện trạng (đã đọc code)

- App = bản đồ. `App.tsx` luôn mount `MapEngine` + `LeftSidebar` (feed ngày đang nằm ở đây:
  HeroBanner, Highlights, AIRecommendation, HiddenGem, FoodExplorer, Festival).
- URL: `/{cc}` = bản đồ, `/{cc}/{province}/{dest}`, `/{cc}/food[/{dish}]`, `?trip=` đi kèm mọi
  path. `useUrlSync` là trọng tài; `FOOD_SEGMENT` là segment-section duy nhất.
- `BottomNav` (mobile): Khám phá (mở drawer sidebar) · Tìm · AI · Hộ chiếu — toàn `<button>`.
- `TopBar` (desktop): ô tìm + AI + Hộ chiếu + login + ngôn ngữ + theme.
- Lịch trình chỉ mở được từ một tỉnh (`openForm(originProvince)`); không lưu chuyến nào.
- Dữ liệu "sống": seasonal/flower/festival calendar (lễ hội chỉ có THÁNG, không có ngày),
  weather Open-Meteo (1 thành phố), `AI_PICK_POOL` 10 điểm, `MOCK_COMMUNITY` là số giả.

## Quyết định đã chốt (2026-11-29)

1. **URL:** `/{cc}` = Hôm nay; `/{cc}/map` = bản đồ trống; `/{cc}/trips` = tab Lịch trình.
   Mọi URL tỉnh/điểm đến/món ăn GIỮ NGUYÊN và tự hiện ở tab Bản đồ / Ẩm thực.
2. **Bỏ hẳn LeftSidebar** (desktop lẫn drawer mobile). Mọi mục của `SidebarNav` đã có chỗ mới:
   Hôm nay/Lễ hội/Hidden gem → trang Hôm nay; Khám phá → tab Bản đồ; Ẩm thực → tab; AI → nút
   "Hỏi AI"; Đã lưu → Cá nhân; Cài đặt → Cá nhân. Phụ thuộc cần gỡ: `App.tsx`, `TopBar.tsx`
   (padding theo `SIDEBAR_*`), `BottomNav.tsx`, `FoodExplorerSection.tsx`, `useUIStore`
   (`sidebarCollapsed`, `sidebarMobileOpen` — kể cả giá trị persisted cũ).
3. **Ngày lễ hội có nguồn:** thêm `occurrences: [{start,end,sourceUrl}]` cho 2026–2027; lễ hội
   chưa có nguồn thì hiện "Tháng 11–12" thay vì số ngày. Không tự điền ngày từ trí nhớ.

## Kế hoạch (mỗi giai đoạn ship được riêng)

### GĐ1 — Nền định tuyến: khái niệm "tab" do URL quyết định
- [x] `urls.ts`: `MAP_SEGMENT`, `TRIPS_SEGMENT`, `SECTION_SEGMENTS`, `mapPath()`, `tripsPath()`,
      `sectionOfSegment()`. Tab nhớ ở `useSectionStore` (`today|map|trips`); `tabOf()` gộp mọi lớp.
      `selectProvince/selectDestination` tự đặt section = map (đóng panel → `/{cc}/map`).
- [x] `useUrlSync`: parse + write-back + `currentUrlDepth` nhận hai segment mới TRƯỚC lookup
      tỉnh (bài học `food`); Hôm nay → tab khác = push, để Back quay về Hôm nay.
- [x] Chặn va chạm slug: test trong `urls.test.ts` đọc geo-meta VN + KR (script `check:provinces`
      không liên quan — nó kiểm tên tỉnh).
- [x] Worker `meta.ts` + `seo-body.ts` + `seo-jsonld.ts`: `/{cc}/map`, `/{cc}/trips` trả 200 với
      meta riêng (không rơi vào 404 tỉnh); `/x/map/y` = 404. Sitemap thêm `/{cc}/map` và
      `/vn/trips` (KR chưa có preset → không đưa vào). Body/meta của `/{cc}` CHƯA đổi → GĐ3.
- [x] Test: `sectionOfSegment`, `tabOf`, va chạm slug. Chrome thật qua `wrangler dev`
      (scratchpad `route-check.cjs`): 8/8 kịch bản load/deep link/đóng panel/Back + `verify:seo` 6/6.
      Worker được typecheck riêng (tsc -b không bao `worker/`).

### GĐ2–GĐ5 — xong 2026-11-29 (chưa commit)
- [x] Khung: `BottomNav` 5 tab (`AppLink`, z-40 nổi TRÊN bottom sheet), `TopBar` desktop có tab,
      `MobileTopBar` = ô tìm + AI, "Cá nhân" = `SettingsSheet` + login + hộ chiếu. Xoá cả
      `components/sidebar/`; `navHelpers` → `lib/living/livingCards.ts` (`livingTarget` path+action).
- [x] `MapEngine` lazy, mount lần đầu khi vào Bản đồ/Ẩm thực rồi giữ (ẩn bằng `invisible`); chunk
      được tải trước sau 2,5 s. Lệnh focus chờ sẵn vẫn được áp khi map mount muộn.
- [x] Lịch sử: chạm tab = PUSH (`useSectionStore.tabTaps`), luật cũ "nông hơn thì replace" chỉ
      còn cho việc đóng panel.
- [x] Trang Hôm nay (`components/today/`), logic thuần `lib/living/todayFeed.ts` + test.
      Điểm đến hôm nay = mọi điểm có ảnh thật, bước nguyên tố cùng nhau → không lặp trong N ngày.
      Thời tiết: 5 lệnh `fetchCityWeather` (cache 3 h), không gộp thành 1 request như dự tính.
- [x] Tab Lịch trình (`components/trips/`): chọn tỉnh, hợp mùa, 29 preset + lọc, "Gần đây".
      URL trip từ tab này: `/{cc}/trips?trip=…`; Back về tab.
- [x] Ngày lễ hội: 9 lễ hội có `occurrences` + nguồn (agent tra, scratchpad `festival-dates.json`);
      guard = `lib/living/festivalDates.test.ts` (không phải check:content — script đó chạy node
      thuần, không import được .ts).
- [x] Kiểm: typecheck, 401 test, check:i18n/zh/photos/content, Chrome thật: route 8/8, flows 6/6,
      verify:seo 6/6, 12 ảnh chụp (mobile/desktop, sáng/tối, vi/en, vn/kr), Safari simulator iOS.
- [ ] CHƯA: PWA standalone trên simulator (`idb` không có trên máy); body crawler của `/{cc}`
      vẫn là danh sách tỉnh + món (chưa có lễ hội/mùa); `HERO_PLACES`, `krHeroIds`,
      `krHiddenGemIds` giờ không ai dùng (chỉ check:photos đọc HERO_PLACES).
- [ ] Dữ liệu cần người xem: mô tả `kr-christmas-markets` ghi ngày chợ Ulsan/Gwanghwamun không
      khớp nguồn agent tìm được; Festival Hoa Đà Lạt 12/12 lấy từ bài báo nay trả 404.

## Ràng buộc
- Không đụng `src/lib/ai/*` (phiên khác đang làm, commit `ed0d5f5`).
- File ≤ 500 dòng; `useUrlSync` (233) không phình quá — tách `viewOf` ra `urls.ts`.
- Deploy = `git push` (GitHub Action); chỉ push khi anh bảo.

---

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
