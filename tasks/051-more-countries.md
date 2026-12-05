# 051 — Thêm Nhật Bản, Trung Quốc và các quốc gia tiếp theo

Yêu cầu (2026-12-03): lên kế hoạch thêm JP + CN, và danh sách các nước ngoài VN/KR.
Trạng thái: **Phase 0 đã lên main (4fe9a80, 2026-12-03)**. Phase 1 (JP) đang làm.

Quyết định đã chốt (2026-12-03, user "đồng ý cả 4 đề xuất"):
1. CN = 31 đơn vị đại lục + Hồng Kông + Ma Cao; **không có Đài Loan**.
2. Độ sâu khi ra mắt: **cỡ KR, ~150 điểm** (user chốt 2026-12-03 khi vào Phase 1).
3. Thứ tự: Phase 0 → JP → CN.
4. Thái Lan vào kế hoạch năm nay (sau CN).

## Hiện trạng (đã đọc code)

Comment trong `src/lib/country/index.ts` nói "thêm nước = registry + build + một entry". Code thì
không như vậy: chiều "country" đang là **nhị phân VN/KR**, có 31 nhánh `=== "kr"`/`=== "vn"` trải
trên 17 file. Đáng sợ nhất là các nhánh **lặng lẽ rơi về VN** — với `jp` chúng không báo lỗi mà
trả nội dung Việt Nam:

| File | Nhánh nhị phân |
|---|---|
| `worker/index.ts:121,221,353,388,398` | `q === "kr" ? "kr" : "vn"` — `?country=jp` → VN; SPA fallback chỉ biết vn/kr |
| `worker/meta.ts:93` | OG/meta chỉ nhận segment vn/kr |
| `src/lib/living/livingCards.ts`, `briefGenerator.ts` | lịch mùa/lễ hội + **giờ địa phương `+9 : +7`** |
| `src/components/today/FestivalList.tsx` | `krFestivals` hay lịch VN |
| `src/components/today/TodayPage.tsx:22` | `TIME_ZONE = { vn, kr }` |
| `src/lib/maps/links.ts:76` | Naver chỉ cho KR |
| `scripts/build-map.mjs`, `fetch-images.mjs`, `audit-images.mjs`, `resolve-google-places.mjs` | chọn i18n/từ khoá/places theo vn-hay-kr |
| `MapEngine.tsx`, `MapLayerFilter.tsx`, `MergerNote.tsx` | sáp nhập 2025 — đúng là chỉ VN, nhưng nên là cờ `hasEra` |

Cái đã chung sẵn: `CountryCode`, `COUNTRIES`, `COUNTRY_LABELS`, D1 cột `country` (TEXT, không cần
migration), sitemap/hreflang/SEO body sinh từ `COUNTRY_LABELS`, `build-d1-seed` ném lỗi khi id trùng.

**Chi phí thật nằm ở nội dung, không ở code.** KR cần: 17 tỉnh, 189 điểm đến (20 module), 46 món,
12 nhà hàng, 74 file i18n, nguồn + ngày xác minh cho cả 189 điểm (**~60% dữ liệu viết từ trí nhớ
model bị sai** — xem memory vivel-provenance), audit ảnh từng tấm, Naver place id, lễ hội có nguồn.

## Phase 0 — Gỡ nhị phân (làm một lần, trước mọi nước mới)

1. Mở rộng `CountryConfig` thành nơi DUY NHẤT trả lời mọi câu "nước này khác gì":
   `timeZone`, `mapProviders` (google | naver | amap…), `living` (module lịch mùa + lễ hội),
   `hasEra2025`, `idPrefix`, `imageSearch` (tên nước + ngôn ngữ wiki cho fetch-images).
   Tách config thuần dữ liệu (worker/scripts đọc được, không kéo geo-meta) khỏi phần bundle geo.
2. Thay 31 nhánh bằng tra config. Worker: `isCountryCode(q) ? q : 404/400` —
   **không bao giờ fallback im lặng về VN** (cùng loại lỗi với "fallback im lặng là gốc rễ" ở 045).
3. `briefGenerator` dùng `Intl` + `timeZone` thay cho offset cộng tay.
4. Nhập i18n/living theo nước qua một index sinh tự động (`src/data/<cc>/…`), bỏ `cc === "kr" ? import…`.
5. Bộ chọn nước: TodayPage đang là các pill ngang — 4 nước vẫn vừa, ≥5 nước cần sheet/list.
6. Guardrail mới `check:countries`: mọi `CountryCode` có đủ label 5 locale, geo, timeZone,
   living module, ≥1 map provider; grep cấm `=== "kr"`/`=== "vn"` ngoài `src/lib/country/`.
7. Kiểm: `npm test`, typecheck, chạy app VN + KR không đổi hành vi (A/B URL sâu, sitemap diff = 0).

Ước lượng: 1–2 phiên. Không đụng nội dung.

## Phase 1 — Nhật Bản (`jp`)

- **Hành chính:** 47 tỉnh (都道府県) / 8 vùng: Hokkaidō, Tōhoku, Kantō, Chūbu, Kansai, Chūgoku,
  Shikoku, Kyūshū–Okinawa. Hình: geoBoundaries JPN ADM1 (Natural Earth, PD) như KR.
- **Bẫy bản đồ:** `NEAR_GAP_KM = 250` (`src/lib/map/nearParts.ts`) sẽ cắt Okinawa/Ogasawara khỏi
  khung tỉnh — đúng cho Ogasawara (camera), nhưng khung *cả nước* phải chứa Okinawa → cần
  inset/khung riêng; quyết khi dựng. Hokkaidō–Okinawa dài ~3.000 km: kiểm nhãn có vừa `coveredInsets`.
- **Ngôn ngữ:** `ja` là locale có sẵn → tên gốc Nhật dùng trực tiếp cho map link/tra cứu.
- **Map link:** Google Maps dùng tốt ở Nhật — không cần provider thứ hai.
- **Nội dung mục tiêu:** ~120–150 điểm đến (ưu tiên Kantō, Kansai, Hokkaidō, Kyūshū, Okinawa,
  tuyến Golden Route), ~40 món, ~12 nhà hàng, lịch mùa (hoa anh đào/lá đỏ theo vĩ độ — dữ liệu rất hợp
  với lớp "living"), lễ hội có nguồn.
- **Rủi ro dữ liệu:** giá vé Nhật tăng mạnh và một số nơi đã/đang áp **giá hai tầng** (người địa phương vs
  khách) — chưa xác minh danh sách cụ thể → mọi giá vé phải qua `apply-verified`, nguồn chính thức, có `verifiedAt`.

## Phase 2 — Trung Quốc (`cn`)

- **Hành chính:** 31 đơn vị cấp tỉnh đại lục (22 tỉnh, 5 khu tự trị, 4 thành phố trực thuộc) +
  Hồng Kông, Ma Cao (đặc khu) — xem quyết định #1. Vùng: Hoa Bắc, Đông Bắc, Hoa Đông, Hoa Trung,
  Hoa Nam, Tây Nam, Tây Bắc (7 vùng truyền thống).
- **🚨 Ràng buộc chủ quyền (cứng, có test):** app phục vụ người Việt và đang vẽ Hoàng Sa/Trường Sa
  thuộc VN. Dữ liệu ADM1 của Trung Quốc thường gán Hoàng Sa/Trường Sa vào Hải Nam và có thể kèm
  "đường chín đoạn". Ở Việt Nam, sản phẩm có bản đồ như vậy đã bị cấm/phạt. Nên:
  cắt hình học Hải Nam về đảo Hải Nam; **test hồi quy**: không polygon `cn` nào giao bbox Biển Đông
  ngoài đảo Hải Nam; không vẽ đường chín đoạn. Không ship CN nếu test này chưa có.
- **Map link:** Google Maps bị chặn ở Trung Quốc **và** bản đồ ở đó dùng toạ độ GCJ‑02 (lệch
  100–700 m so với WGS84 của ta). Thêm provider **Amap (高德)**, đổi WGS84→GCJ‑02 khi tạo link,
  có unit test. Google giữ làm phụ.
- **Ngôn ngữ:** `zh` (giản thể, đại lục — đã chốt ở 048) là locale có sẵn → tên gốc dùng trực tiếp.
- **Nội dung mục tiêu:** ~150 điểm đến (Bắc Kinh, Thượng Hải, Tây An, Thành Đô–Trùng Khánh,
  Quế Lâm–Dương Sóc, Vân Nam, Trương Gia Giới, Hàng Châu–Tô Châu, Quảng Châu–Thâm Quyến,
  + các cửa khẩu gần VN: Nam Ninh, Côn Minh, Hà Khẩu — đi đường bộ là lợi thế riêng của người Việt),
  ~50 món (theo 8 trường phái ẩm thực), lễ hội (Tết, Trung thu, băng đăng Cáp Nhĩ Tân…).
- **Rủi ro:** nhiều điểm bắt **đặt vé trước bằng hộ chiếu/real-name** (Cố Cung, Bảo tàng QG) —
  phải là trường dữ liệu, không là giá vé đơn thuần. Wikipedia/Commons phủ ảnh tốt; vẫn audit từng tấm.

## Danh sách quốc gia tiếp theo (xếp hạng)

Tiêu chí: lượng khách Việt thực tế · khớp mô hình nước→vùng→tỉnh · locale sẵn có · chi phí
xác minh · độ nhạy chính trị.

| # | Nước | Lý do | Khớp mô hình | Ghi chú |
|---|---|---|---|---|
| 1 | 🇯🇵 Nhật Bản | top 3 điểm đến của người Việt (TH+KR+JP ≈ 32% khách đi nước ngoài, 2024) | 47 tỉnh / 8 vùng, rất khớp | locale `ja` sẵn |
| 2 | 🇨🇳 Trung Quốc | "newcomer" vào top 5 năm 2025; đi đường bộ được | 34 đơn vị / 7 vùng | ràng buộc Biển Đông, Amap/GCJ‑02 |
| 3 | 🇹🇭 Thái Lan | **điểm đến số 1** của người Việt (~370k khách nửa đầu 2025) | 77 tỉnh / 6 vùng, khớp | không có locale `th` — map link cần tên Thái |
| 4 | 🇹🇼 Đài Loan | ~114k khách Việt trong 4 tháng đầu 2025 | 22 đơn vị | **nhạy cảm**: không đặt ngang hàng "quốc gia" — xem quyết định #1 |
| 5 | 🇸🇬🇲🇾 Singapore + Malaysia | ngắn ngày, phổ biến | MY 13 bang + 3 lãnh thổ khớp; SG là thành phố-quốc gia, không có "tỉnh" | gộp SG vào atlas MY như một đơn vị, hoặc để sau |
| 6 | 🇮🇩 Indonesia | Bali | 38 tỉnh, nhưng khách chỉ tới vài tỉnh | làm nhẹ (hub Bali, Jakarta, Yogyakarta) |
| 7 | 🇱🇦🇰🇭 Lào, Campuchia | giáp VN, đi đường bộ, rẻ | khớp, ít tỉnh | xác minh khó (ít nguồn chính thức) |
| 8 | 🇵🇭 Philippines | biển đảo | 17 vùng | cũng có tranh chấp Biển Đông, nhưng không chồng bản đồ VN |
| — | Úc, châu Âu | xa, chi phí xác minh cao | khớp | ngoài phạm vi năm nay |

Đề xuất thứ tự: **Phase 0 → JP → CN → TH**, rồi đánh giá lại theo số dùng thực tế (analytics
theo `/{cc}`) trước khi cam kết nước thứ 5.

## Quy trình cho MỖI nước (checklist tái dùng)

1. `data/registry/<cc>.mjs` + geojson → `npm run data:build -- <cc>` → kiểm khung/nhãn bằng ảnh chụp.
2. `COUNTRY_LABELS` + `CountryConfig` → `check:countries` xanh.
3. Nội dung theo module tỉnh (<500 LOC/file), id có tiền tố `<cc>-`, i18n 5 locale theo tỉnh.
4. Mỗi điểm: `sourceUrl` + `verifiedAt` qua `apply-verified` — không ship giá/giờ từ trí nhớ.
5. Ảnh: `fetch-images <cc>` → `images:propose` + `npm run review` (mắt người) → `check:photos`.
6. Món ăn: ảnh thật trước, AI (`gemini_ent`, nhãn AI) chỉ khi không có ảnh thật.
7. Place id (Google; Naver/Amap tuỳ nước), living/lễ hội có nguồn, trip patterns.
8. D1 seed rebuild, sitemap/hreflang, `check:content`, `check:i18n`, test, ảnh chụp mobile + desktop.
9. Deploy = `git push` (Action). Seed D1 thủ công.

Ước lượng mỗi nước cỡ KR: Phase 1 code ~1 phiên, nội dung + xác minh + ảnh ~4–6 phiên.

## Quyết định cần user chốt

1. **Trung Quốc gồm những gì?** (a) 31 đại lục + HK + Macau, Đài Loan không có (khuyên dùng);
   (b) chỉ 31 đại lục; (c) Đài Loan thành atlas riêng nhãn "Đài Loan" (không gọi là quốc gia).
2. **Độ sâu khi ra mắt:** cỡ KR (~150 điểm) hay bản gọn (~60–80 điểm, chỉ các hub) rồi bổ sung?
3. **Thứ tự:** JP trước CN (đề xuất — rủi ro thấp hơn, locale sẵn có) hay ngược lại?
4. **Nước thứ 3:** Thái Lan (khách đông nhất) có vào kế hoạch năm nay không?

## Nguồn số liệu

- https://e.vnexpress.net/news/travel/vietnamese-tourists-flock-to-thailand-northeast-asia-4838491.html
- https://english.vov.vn/en/travel/vietnamese-travellers-eager-to-explore-world-as-outbound-tourism-surges-post1213728.vov
- https://vietnamnet.vn/en/vietnamese-travelers-embrace-global-adventures-2420273.html

## Phase 0 — checklist thực thi (worktree `../vivel-051`, nhánh `051-phase0`)

Nguyên tắc: bảng `Record<CountryCode, …>` là ĐÚNG (TS bắt thiếu `jp`); thứ phải bỏ là ternary
hai nhánh và fallback im lặng về VN.

- [x] A. `src/lib/country/profile.ts` (nhẹ, Worker đọc được): timeZone, nativeLocale, localMap,
      borderEras, islandFlags. `names.ts`: `parseCountry()`.
- [x] B. `src/data/atlases.ts`: nội dung soạn thảo theo nước (thay các import `…Kr` trong scripts).
- [x] C. `src/lib/living/atlases.ts`: LivingAtlas theo nước; KR = factory "id thật" tái dùng cho JP/CN/TH.
- [x] D. Giờ: `atlasDate`/brief/TodayPage dùng `timeZone` (bỏ 3 bản sao offset).
- [x] E. Map links theo `localMap`.
- [x] F. Era 2025 + cờ Hoàng Sa/Trường Sa theo profile.
- [x] G. API client so với `DEFAULT_COUNTRY`.
- [x] H. Worker: `?country=` lạ → 400; body/SPA fallback/meta dùng `parseCountry`.
- [x] I. Scripts đọc registry: build-map, build-d1-seed, build-sitemap, check-photos, audit-images,
      fetch-images, verify-content, sweep-itineraries, resolve-google-places; `data:build` lặp mọi nước.
- [x] J. Guard `src/lib/country/countries.test.ts`.
- [x] K. Kiểm: typecheck, test, check:*, seed.sql / sitemap / geo diff = 0, A/B trên trình duyệt.

### Review Phase 0 (2026-12-03)

- 31 nhánh nhị phân → 0 (test `countries.test.ts` chặn tái phát; đã thử cấy vi phạm → test đỏ).
- Đầu ra giữ nguyên: `db/seed.sql` y hệt; geo vn/kr y hệt; sitemap y hệt bản script gốc
  (`public/sitemap.xml` trong repo vốn đã cũ — không đụng). 603/603 test, typecheck sạch, check:* xanh.
- Worker (wrangler riêng, D1 riêng ở scratchpad, cổng 8811): `?country=jp|toString` → 400
  `unknown_country`; body AI/check-in `country:"jp"` → 400; /vn /kr /quang-nam→301 /kr?dish→301 giữ nguyên.
- Trình duyệt (playwright): Hôm nay vn/kr hiển thị đủ; Naver chỉ ở KR; nút 63/34 tỉnh chỉ ở VN; 0 lỗi console.
- Bug tiềm ẩn đã sửa: `isCountryCode("toString")` từng là true (`in` thấy prototype).
- Patch áp sạch lên `main` mới (c9e7117 bình luận) — kể cả worker/index.ts.

**Để lại (ngoài phạm vi, ghi rõ):**
- `scripts/sweep-itineraries.mjs` vẫn liệt kê vn/kr bằng tay (KR `meals: []` có chủ ý?) — nước mới sẽ bị bỏ qua.
- 🐞 Bug có sẵn: `images:fetch`/`images:propose` chọn **0 điểm** ở cả hai nước — lọc `d.gallery`, trường đã
  xoá ở 045. Phải sửa TRƯỚC khi lấy ảnh JP (việc đầu tiên của Phase 1).
- `krHeroIds`/`krHiddenGemIds` trong `src/data/kr/living.ts` không còn ai dùng từ 049.
- Câu hỏi #2 (độ sâu nội dung JP) — đã chốt: cỡ KR (~150 điểm).

## Phase 1 — checklist thực thi (JP, ~150 điểm)

- [x] 1. Sửa đường ảnh (chặn ảnh JP): `scripts/lib/photo-store.mjs` = đường DUY NHẤT lưu ảnh điểm đến
      (review-server + fetch-images); fetch-images bỏ `d.gallery` → bù tới `TILES` (mặc định 3);
      `REFETCH` thay tại chỗ (giữ seed/order); bỏ `FORCE`. audit-images, audit-images-export (giờ nhận
      `<cc>`), verify-content, prep-i18n-batches hết đọc `d.gallery`; xoá `kr-image-report.mjs`.
      **Bug thứ hai tìm được khi test:** libvips cache ảnh đầu vào theo đường dẫn → thay ảnh/duyệt lại
      cùng seed cắt ra từ ẢNH CŨ. Đọc buffer; `photo-store.test.mjs` (đã thử bỏ fix → đỏ).
- [x] 2. Hình học (worktree `../vivel-jp`, nhánh `051-jp`, CHƯA commit): Natural Earth 10m (PD — user chọn,
      không dùng OSM/ODbL của geoBoundaries); `data/geo/jp-raw.geojson` (trích NE) → `scripts/build-jp-geo.mjs`
      (sửa đảo + giản lược 25%, 70 KB). **NE gán sai 6 đảo Amami cho Okinawa** → `partFixes` chuyển về
      Kagoshima, kèm số lượng mong đợi. 9 vùng JNTO (Okinawa tách khỏi Kyushu, như Jeju). Vùng tranh chấp
      **theo bên đang quản lý** (user chốt): không Dokdo, không Nam Kuril; Senkaku mất khi giản lược.
      `territory.test.ts`: test chung `foreignAdministered` (CN dùng lại cho luật Hải Nam) — đã cấy Dokdo → đỏ.
- [x] 3. `jp` vào `CountryCode`; profile Asia/Tokyo/ja; tên 47 tỉnh + 9 vùng ở `locales/places/jp.ts`
      (ja = NE `name_ja`; ko/zh khớp Wikidata theo ISO P300 141/141); khung nội dung rỗng `src/data/jp/`.
      Ảnh chụp: tổng quan + Okinawa (Yaeyama trong khung) + Tokyo (Ogasawara ngoài khung) đúng.
      `countries.test.ts` đỏ ĐÚNG 1 chỗ (jp 0 điểm) = chốt chặn merge. Worker trả 404 cho `/jp` khi chưa có nội dung.
      Đã thử phạt nhãn vùng rời đất của mình (`onOwnLand`) → không đổi kết quả nào → HOÀN TÁC.
- [ ] 4. Khung nội dung theo vùng (<500 LOC/file), ~150 điểm, nguồn + `verifiedAt`.
      **Đổi so với kế hoạch:** id/slug KHÔNG tiền tố `jp-` (URL `/jp/kyoto/jp-fushimi-inari` lặp chữ);
      va chạm giữa các atlas đã có `countries.test.ts` chặn.
      Khung: 16 module (`regions/<m>.ts` + `i18n/<m>.{en,ko,ja,zh}.ts`), mỗi module sở hữu tỉnh xuất
      `<x>Province` (null = tỉnh chưa có nội dung, index lọc bỏ). `tags.test` + `coverage.test` giờ quét
      mọi atlas qua `ATLAS_CONTENT`.
  - [x] 4a. Kanto (28) + Kansai (35) = 63 điểm, 14 tỉnh — brief chung cho 5 agent song song,
        giá/giờ tra trang chính thức từng điểm (2026-12-03). 620/620 test, check:* xanh, toạ độ
        đúng tỉnh (3 điểm ven biển rơi ra biển do giản lược 25%: enoshima, ine-funaya, meoto-iwa — dữ liệu đúng).
        CHƯA xác nhận được trên trang chính thức: fushimi-inari (miễn phí/24h), arashiyama-bamboo-grove (giờ),
        tsurugaoka-hachimangu (giờ lấy từ hiệp hội du lịch), golden-gai, kumano-hongu-taisha (không công bố giờ),
        umeda-sky-building (2.000 hay 2.400 tại quầy). Hết hạn sớm: Yoshino mở tượng bí 24/10–30/11/2026,
        Hakone ropeway bảo trì 7–24/12/2026, Enryaku-ji Konpon-chūdō đóng ~2 năm từ 1/2026,
        teamLab Planets Toyosu kết thúc cuối 2027, Nijō có thể tách giá cư dân từ FY2027.
  - [x] 4b. 90 điểm còn lại (2026-12-03), 8 agent: Hokkaido 12, Tohoku 13, Chubu 22, Chugoku 14,
        Shikoku 9, Kyushu 15, Okinawa 8 → **153 điểm, cả 47 tỉnh có editorial**. 620/620 test, check:* xanh.
        `zh-simplify` có danh sách `KEEP` cho tên riêng (五箇山 — OpenCC biến thành 五个山).
        **Giới hạn Natural Earth:** 17 điểm ven biển/đảo nằm ngoài đất trên bản đồ; NE 10m không có
        Taketomi, Zamami, Naoshima, Gunkanjima, Enoshima, và đặt Inuyama (Aichi) sang Gifu. Dữ liệu đúng,
        thành viên tỉnh theo `provinceSlug`. KR cũng có (Wolmido, Muuido…). Muốn vẽ đảo nhỏ → cần nguồn
        chi tiết hơn (cân nhắc ở bước 7).
        Mới/sắp đổi đáng nhớ: động đất Kumamoto 28/7/2026 (thành sập tường lại, mở lại 13/8); Aso đóng
        đường lên miệng núi lửa; Sakurajima cấp 3; Shuri mở chính điện 23/11/2026 (1.000 JPY, vé giờ);
        Asahiyama 1.400 JPY từ 29/4/2027; Sado 2.000 JPY từ 1/1/2027; Ginzan mùa đông chỉ shuttle đặt trước;
        Hirosaki tenshu không vào được đến ~FY2032; Chichu đóng 12/1–19/3/2027; Kanazawa 21st đóng 6/5/2027–3/2028.
- [x] 5. (2026-12-03) 54 món (`food/dishes-{north,south}.ts`, id `jp-`, `name` = ĐÚNG chuỗi `specialties`
      của tỉnh → 56/56 cặp món–tỉnh ghép qua `specialtyHasDish`), 16 nhà hàng (nguồn từng quán),
      lịch mùa 45 mục (sakura/lá đỏ theo chuẩn JMA 1991–2020) + 17 lễ hội, 5 có ngày + nguồn
      (White Illumination, Kasuga On-matsuri, Shōgatsu, Wakakusa Yamayaki, Sapporo Snow 4–11/2/2027).
      Vá guard: `festivalDates.test` quét cả jpFestivals; `zh-simplify` SCOPED thêm jp living-i18n + restaurants.
      Món viết từ kiến thức (không giá/giờ) — điểm đáng kiểm lại: mùa cua Echizen, kani-men 11–12,
      giờ Jingisukan Daruma (17:00–05:00 vs 23:00), toạ độ Kushikatsu Daruma (đặt tay).
- [ ] 6. Ảnh (`images:propose jp` + review), place id Google (HỎI trước khi dùng key), trip patterns.
  - [x] Đề xuất ảnh điểm đến (WIKI_GAP_MS=2500, không 429): 151/153 điểm, 609 ứng viên trong
        `tasks/review-queue.json`. Không ứng viên: ine-funaya, akiyoshido.
  - [x] Duyệt ảnh điểm đến (23b388f): Claude duyệt bằng mắt qua contact sheet → 263 ảnh / 147 điểm
        (bỏ bản đồ, sơ đồ, tranh vẽ, người nhận diện được, sai chủ thể). Còn trong hàng chờ cho user
        (`npm run review`): oirase-gorge, naritasan-shinshoji, yakushima, ibusuki-sand-bath.
        Chưa có ảnh: 6 điểm này (ine-funaya, akiyoshido cần nguồn khác).
  - [x] 12 món còn lại = ảnh AI (807377c, proxy localhost:8788) → 54/54 món có ảnh.
  - [x] Ảnh món (feaff6a): 42/54, audit bằng mắt, 15 tấm sai đã REJECT. Sửa 3 bug CJK trong resolver
        (fold bỏ chữ không-Latin, truy vấn bản địa dùng tên tiếng Việt, ngưỡng 5 ký tự).
        Còn thiếu 12: tebasaki, masu-zushi, echizen-crab, kanazawa-oden, akashiyaki, matsuba-crab,
        fugu, taimeshi, mentaiko, kurobuta, goya-champuru, kiritanpo → Pexels (hỏi trước) hoặc AI (050).
  - [x] Engine nhiều base trong một tỉnh (7fa3cb2): Hokkaido 12 điểm ra trip 1 ngày → map phân ngày
        và id route theo slug tỉnh, chặng đầu ngày chuyển bị giới hạn day-trip, ngày chuyển 1 điểm bị
        cắt, approxKm không nhân cos(lat). Ăn trưa khi đến nơi. Sweep chạy mọi atlas (`… jp`).
        Ngày giao: VN 88→97%, KR 97→99%, JP 55→89%. ENGINE_VERSION "3".
  - [x] Trip patterns (1e89d22): 26 nhóm / 9 hub (`src/data/patterns/jp.ts`), ~75 lịch trình đọc
        2026-12-05. Cặp cùng ngày: 52% → 80%.
        → 24 điểm dưới đây ĐÃ THÊM (6ec761b, 153→177) và nối vào pattern (fb779d4, 26→45 nhóm,
        cặp cùng ngày 52%→72%). Chưa xác nhận trên trang nhà vận hành: giá Shibuya Sky (GoTokyo),
        giờ tiệm Komachi-dōri/Shinsaibashi/Kuromon (giờ thường lệ), vé chung 3 nơi Kōfuku-ji. Sắp đổi:
        tháp Kōfuku-ji trong nhà che đến ~FY2033; Hakone Open-Air Museum đóng gallery chính 6–11/12/2026;
        núi Tokachi tăng giám sát (16/11/2026) gần thác Shirahige.
        Ứng viên điểm đến (ghép mạnh nhưng chưa có trong atlas, nay đã thêm): Sannenzaka/Ninenzaka (8), Yasaka (6),
        Togetsukyo, Pontocho (6), Shinsaibashi (5), Kuromon, Hozenji; Harajuku/Takeshita (9), Tokyo
        Tower, Tochō observatory, Ginza (6), Shibuya Sky, Yoyogi; Hasedera, Komachi-dori, Hakone
        Open-Air Museum; Shikisai-no-oka, Shirahige Falls, Hakodate morning market; Kouri Island;
        Kofuku-ji, Naramachi; Meriken Park; Kokoen (cạnh Himeji).
        Hạn chế còn lại: engine chỉ đi đường bộ → đông Hokkaido (Kushiro/Shiretoko) không tới sau
        Hakodate; Okinawa 3 ngày chỉ ra 1; Hiroshima↔Matsuyama vượt biển không có notice waterCrossing.
  - [x] Place id Google — fd6f07c, 193/193 (170 sweep + 23 tay theo quy tắc vùng/alias), ~215 lượt gọi. Key nằm ở `../vivel/.env`, chạy bằng `node --env-file=../vivel/.env`.
- [ ] 7. Seed D1, sitemap, check:*, ảnh chụp mobile + desktop, deploy.
