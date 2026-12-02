// Lưu MỘT ảnh đã chọn cho một điểm đến — đường duy nhất ảnh điểm đến đi vào public/img + manifest.
//
// Có hai bên chọn ảnh: người duyệt (scripts/review-server.mjs) và đường tự động
// (scripts/fetch-images.mjs). Trước 051 mỗi bên tự ghi, và đường tự động vẫn ghi theo mô hình
// trước 045: không `dest`/`order`, không thumb, không bản lớn. `photoIndex` chỉ nhận ảnh có
// `dest`, nên mọi tấm nó tải về sẽ nằm trên đĩa mà không bao giờ hiện ra. Một hàm, một bộ tài sản.

import { existsSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { forbidsDerivatives, downloadWebp } from "./image-sources.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const r = (p) => resolve(root, p);

export const MANIFEST = r("src/data/generated/image-manifest.json");
export const THUMB_DIR = r("public/img/thumb");
export const LG_DIR = r("public/img/lg");
/** Nơi tấm vừa chọn được tải về trước khi cắt ra các bản. Xoá ngay sau đó. */
const TMP_DIR = r("public/img/_tmp");

/** Trần ảnh mỗi điểm đến — giữ khớp với MAX_TILES trong src/lib/media/gallery.ts. */
export const MAX_TILES = 10;
/** Bản hiển thị: đủ cho ô gallery và ảnh bìa, không hơn — đây là bản MỌI người tải. */
const DISPLAY_W = 1280;
/** Bản cho lightbox: chỉ tải khi người dùng mở phóng to. */
const LG_W = 2048;
/** Dưới ngưỡng này thì bản lớn không nét hơn bản thường, đừng tốn byte. */
const LG_MIN_SRC = 1600;

/**
 * Seed cho một ảnh mới. Seed KHÔNG còn là chỗ đặt trước khai báo sẵn trong dữ liệu điểm đến —
 * nó chỉ là khoá trong manifest và là tên file. Vậy nên sinh ra lúc cần, không đăng ký trước.
 */
export function nextSeed(manifest, destId) {
  for (let n = 1; n <= 99; n++) {
    const seed = `${destId}-${n}`;
    if (!manifest[seed]) return seed;
  }
  throw new Error(`${destId}: hết chỗ đặt tên seed`);
}

/** Ảnh của một điểm đến trong manifest, đã sắp theo `order`. */
export function photosOf(manifest, destId) {
  return Object.entries(manifest)
    .filter(([, v]) => v.dest === destId)
    .sort((a, b) => (a[1].order ?? 0) - (b[1].order ?? 0));
}

/**
 * Tải `cand` về, cắt bản hiển thị + bản lớn + thumb, rồi ghi bản ghi vào `manifest` (sửa tại chỗ;
 * người gọi tự ghi file). `reviewed` = một người đã nhìn tấm này — chỉ khi đó mới có `reviewedAt`,
 * nên ảnh đường tự động luôn phân biệt được với ảnh đã duyệt.
 *
 * `replace` = seed có sẵn của chính điểm đến này cần thay ảnh (REFETCH sau audit-images): giữ
 * nguyên seed và vị trí, bỏ bản lớn/thumb cũ để không còn tài sản của tấm đã thay.
 */
export async function storePhoto(manifest, destId, cand, { reviewed = false, replace } = {}) {
  if (replace && manifest[replace]?.dest !== destId) throw new Error(`${replace} không phải ảnh của ${destId}`);
  const seed = replace ?? nextSeed(manifest, destId);

  mkdirSync(TMP_DIR, { recursive: true });
  const srcFile = `${TMP_DIR}/${seed}.webp`;
  await downloadWebp(cand.url, srcFile, { width: LG_W, quality: 80 });
  try {
    if (replace) for (const f of [`${LG_DIR}/${seed}.webp`, `${THUMB_DIR}/${seed}.webp`]) if (existsSync(f)) rmSync(f);
    // Một BUFFER, không phải đường dẫn: libvips cache ảnh đầu vào theo tên file, mà tên tạm là
    // tên seed — gỡ `x-2` rồi duyệt tấm khác trong cùng phiên server (hay REFETCH) thì seed `x-2`
    // quay lại, và mọi bản cắt ra từ đường dẫn đó là ẢNH CŨ. Đã tái hiện được trước khi sửa.
    const src = readFileSync(srcFile);
    const meta = await sharp(src).metadata();

    mkdirSync(r("public/img"), { recursive: true });
    await sharp(src).resize({ width: DISPLAY_W, withoutEnlargement: true }).webp({ quality: 74 })
      .toFile(r(`public/img/${seed}.webp`));

    // Bản lớn chỉ tạo khi nguồn thật sự lớn hơn bản hiển thị — nếu không thì nó chỉ là cùng một
    // ảnh nặng gấp đôi, và chi phí đó rơi vào người mở lightbox mà chẳng nét thêm.
    let hasLg = false;
    if ((meta.width ?? 0) >= LG_MIN_SRC) {
      mkdirSync(LG_DIR, { recursive: true });
      await sharp(src).resize({ width: LG_W, withoutEnlargement: true }).webp({ quality: 78 })
        .toFile(`${LG_DIR}/${seed}.webp`);
      hasLg = true;
    }

    // Thumb marker dựng TRƯỚC khi ghi manifest — trừ ảnh ND, thứ không được phép cắt cúp.
    // Thứ tự này quan trọng: chết giữa chừng thì để lại file thừa (vô hại, build-thumbs dọn
    // được) chứ không để lại một bản ghi manifest trỏ vào bộ tài sản còn thiếu. Đã xảy ra thật với
    // phong-nha-cave-2 ngày 17/08.
    if (!forbidsDerivatives(cand.license || "")) {
      mkdirSync(THUMB_DIR, { recursive: true });
      await sharp(src).resize(96, 96, { fit: "cover", position: "attention" }).webp({ quality: 70 })
        .toFile(`${THUMB_DIR}/${seed}.webp`);
    }

    // `dest` + `order` là thứ để photoIndex dựng lại gallery từ manifest. Không có chúng thì ảnh
    // vẫn tải về nhưng không bao giờ xuất hiện trong thư viện của điểm đến.
    const siblings = photosOf(manifest, destId).filter(([k]) => k !== seed);
    const order = replace
      ? manifest[seed].order ?? 0
      : siblings.length ? Math.max(...siblings.map(([, v]) => v.order ?? 0)) + 1 : 0;
    manifest[seed] = {
      src: `/img/${seed}.webp`,
      dest: destId,
      order,
      credit: cand.credit ?? "",
      license: cand.license || "Wikimedia Commons",
      sourceTitle: cand.sourceTitle ?? "",
      sourceUrl: cand.sourceUrl ?? "",
      via: cand.via,
      // `width` = kích thước ẢNH GỐC ở nguồn, không phải bản ta lưu: nó cho biết sau này còn
      // phóng to được nữa hay không.
      width: cand.srcWidth ?? cand.width ?? meta.width ?? 0,
      ...(hasLg ? { lg: true } : {}),
      // Ngày địa phương. toISOString() trả về UTC, và ở +07/+09 thì trước trưa nó lùi mất một ngày.
      ...(reviewed ? { reviewedAt: new Date().toLocaleDateString("sv-SE") } : {}),
    };
    return { seed, hasLg };
  } finally {
    if (existsSync(srcFile)) rmSync(srcFile);
  }
}
