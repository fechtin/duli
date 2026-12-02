// Đưa ảnh minh hoạ do AI sinh vào atlas cho những món KHÔNG có ảnh chụp tự do nào (050).
//
//   node --experimental-strip-types scripts/add-ai-dish-images.mjs <thư-mục-ảnh-đã-duyệt> [model]
//   rồi: npm run images:thumbs && npm run check:photos
//
// Thư mục chứa `<dish-id>.png|jpg|webp`. Mỗi file phải ĐÃ được người xem và giữ lại: script này
// không phán ảnh đúng hay sai. Ảnh AI vẽ đúng thứ prompt mô tả, kể cả khi mô tả sai, và vẫn trông
// như ảnh chụp, nên chỉ mắt người mới là trọng tài.
//
// Vì sao một đường riêng, không đi chung fetch-dish-images: ảnh chụp có tác giả và giấy phép, ảnh
// AI thì không có cả hai. Manifest ghi `ai: "<model>"` thay cho `credit`/`license`, và mọi bề mặt
// (ô ảnh, lightbox, trang cho crawler) đọc trường đó để nói thẳng đây là ảnh minh hoạ. File webp
// còn mang IPTC DigitalSourceType = trainedAlgorithmicMedia để máy tìm kiếm cũng biết.
//
// Không bao giờ ghi đè ảnh chụp thật: món nào đã có ảnh (không phải AI) thì bị bỏ qua.

import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve, join, extname, basename } from "node:path";
import sharp from "sharp";
import { ATLAS_CONTENT } from "../src/data/atlases.ts";
import { COUNTRY_ORDER } from "../src/lib/country/names.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const MANIFEST = join(root, "src/data/generated/image-manifest.json");
const OUT_DIR = join(root, "public/img/dishes");

const [inDir, model = "Gemini"] = process.argv.slice(2);
if (!inDir) {
  console.error("usage: add-ai-dish-images.mjs <dir> [model]");
  process.exit(1);
}

const XMP = `<x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"><rdf:Description rdf:about="" xmlns:Iptc4xmpExt="http://iptc.org/std/Iptc4xmpExt/2008-02-29/"><Iptc4xmpExt:DigitalSourceType>http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia</Iptc4xmpExt:DigitalSourceType></rdf:Description></rdf:RDF></x:xmpmeta>`;

const dishIds = new Set(COUNTRY_ORDER.flatMap((cc) => ATLAS_CONTENT[cc].dishes).map((d) => d.id));
const manifest = JSON.parse(readFileSync(MANIFEST, "utf8"));
mkdirSync(OUT_DIR, { recursive: true });

let added = 0;
for (const file of readdirSync(inDir).sort()) {
  if (!/\.(png|jpe?g|webp)$/i.test(file)) continue;
  const id = basename(file, extname(file));
  const seed = `dish-${id}`;
  if (!dishIds.has(id)) {
    console.warn(`  ! ${file}: không có món nào mang id "${id}" — bỏ qua`);
    continue;
  }
  if (manifest[seed] && !manifest[seed].ai) {
    console.warn(`  ! ${id}: đã có ảnh chụp thật — không ghi đè bằng ảnh AI`);
    continue;
  }
  await sharp(join(inDir, file))
    .resize({ width: 1280, withoutEnlargement: true })
    .withXmp(XMP)
    .webp({ quality: 74 })
    .toFile(join(OUT_DIR, `${id}.webp`));
  manifest[seed] = { src: `/img/dishes/${id}.webp`, ai: model };
  added++;
}

writeFileSync(MANIFEST, JSON.stringify(manifest));
console.log(`${added} ảnh AI đã vào manifest — giờ chạy: npm run images:thumbs && npm run check:photos`);
