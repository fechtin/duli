// Duyệt ảnh món ăn người dùng gửi (050). Chạy cục bộ, dùng `wrangler` với tài khoản Cloudflare
// của bạn — đọc/ghi D1 và R2 THẬT trên production.
//
//   node --experimental-strip-types scripts/dish-contributions.mjs list
//   node --experimental-strip-types scripts/dish-contributions.mjs pull      → tasks/contributions/
//   node --experimental-strip-types scripts/dish-contributions.mjs approve <id>
//   node --experimental-strip-types scripts/dish-contributions.mjs reject <id>
//   rồi: npm run images:thumbs && npm run check:photos && git push
//
// `pull` chỉ tải về để XEM. Ảnh chưa duyệt không bao giờ vào repo (tasks/contributions/ bị
// gitignore) và không bao giờ được phục vụ công khai (worker chặn prefix `contributions/`).
//
// `approve` thay ảnh AI (hoặc ô trống) bằng ảnh thật, ghi tên người gửi + giấy phép họ đã cấp.
// sharp bỏ toàn bộ metadata khi chuyển sang webp — quan trọng, vì ảnh điện thoại thường mang
// toạ độ GPS nơi người gửi đứng. Không bao giờ ghi đè một ảnh thật đã có mà không có FORCE=1.

import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, resolve, join } from "node:path";
import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const MANIFEST = join(root, "src/data/generated/image-manifest.json");
const PULL_DIR = join(root, "tasks/contributions");
const DB = "atlas_db";
const BUCKET = "atlas-uploads";

const wrangler = (...args) =>
  execFileSync("npx", ["wrangler", ...args], { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] });

const sql = (q) => JSON.parse(wrangler("d1", "execute", DB, "--remote", "--json", "--command", q))[0].results;
const quote = (s) => `'${String(s).replace(/'/g, "''")}'`;

function row(id) {
  const [r] = sql(`SELECT * FROM photo_contributions WHERE id = ${quote(id)}`);
  if (!r) throw new Error(`không có đóng góp ${id}`);
  return r;
}

const localFile = (r) => join(PULL_DIR, `${r.dish_id}__${r.id}.${r.r2_key.split(".").pop()}`);

const [cmd, id] = process.argv.slice(2);

if (cmd === "list" || cmd === "pull") {
  const rows = sql(
    "SELECT id, dish_id, credit, license, r2_key, created_at FROM photo_contributions WHERE status = 'pending' ORDER BY created_at",
  );
  if (!rows.length) console.log("Không có ảnh nào đang chờ duyệt.");
  mkdirSync(PULL_DIR, { recursive: true });
  for (const r of rows) {
    const when = new Date(r.created_at).toISOString().slice(0, 16).replace("T", " ");
    console.log(`${r.id}  ${r.dish_id.padEnd(28)} © ${r.credit}  (${when})`);
    if (cmd === "pull" && !existsSync(localFile(r))) {
      wrangler("r2", "object", "get", `${BUCKET}/${r.r2_key}`, "--remote", "--file", localFile(r));
    }
  }
  if (cmd === "pull") console.log(`\nẢnh ở ${PULL_DIR} — xem bằng mắt rồi approve/reject từng id.`);
} else if (cmd === "approve" && id) {
  const r = row(id);
  const file = localFile(r);
  if (!existsSync(file)) throw new Error(`chưa pull ${id} — chạy "pull" và xem ảnh trước khi duyệt`);
  const seed = `dish-${r.dish_id}`;
  const manifest = JSON.parse(readFileSync(MANIFEST, "utf8"));
  const prev = manifest[seed];
  if (prev && !prev.ai && process.env.FORCE !== "1") {
    throw new Error(`${seed} đã có ảnh thật (© ${prev.credit}) — FORCE=1 nếu muốn thay`);
  }

  const { width = 0 } = await sharp(file).metadata();
  const base = sharp(file).rotate(); // áp hướng EXIF trước khi metadata bị bỏ
  await base.clone().resize({ width: 1280, withoutEnlargement: true }).webp({ quality: 74 })
    .toFile(join(root, `public/img/dishes/${r.dish_id}.webp`));
  const lg = width >= 1600;
  const lgFile = join(root, `public/img/lg/${seed}.webp`);
  if (lg) await base.clone().resize({ width: 2048, withoutEnlargement: true }).webp({ quality: 78 }).toFile(lgFile);
  else if (existsSync(lgFile)) rmSync(lgFile);

  manifest[seed] = {
    src: `/img/dishes/${r.dish_id}.webp`,
    credit: r.credit,
    license: r.license,
    via: "contribution",
    ...(lg ? { lg: true } : {}),
  };
  writeFileSync(MANIFEST, JSON.stringify(manifest));
  // Thumbnail cũ là crop của ảnh AI — xoá để images:thumbs dựng lại từ ảnh thật.
  rmSync(join(root, `public/img/thumb/${seed}.webp`), { force: true });

  sql(`UPDATE photo_contributions SET status = 'approved' WHERE id = ${quote(id)}`);
  console.log(`✓ ${seed} giờ là ảnh thật © ${r.credit} (${r.license}${lg ? ", có bản lg" : ""})`);
  console.log("  tiếp: npm run images:thumbs && npm run check:photos && git push");
} else if (cmd === "reject" && id) {
  const r = row(id);
  sql(`UPDATE photo_contributions SET status = 'rejected' WHERE id = ${quote(id)}`);
  wrangler("r2", "object", "delete", `${BUCKET}/${r.r2_key}`, "--remote");
  rmSync(localFile(r), { force: true });
  console.log(`✗ đã từ chối và xoá ${id} (${r.dish_id})`);
} else {
  console.error("usage: dish-contributions.mjs list | pull | approve <id> | reject <id>");
  process.exit(1);
}
