// Người dùng gửi ảnh thật cho một món ăn (050).
//
// Ảnh vào thẳng hàng chờ duyệt, không bao giờ vào app: R2 `contributions/…` (bị chặn khỏi route
// /uploads công khai) + một dòng `photo_contributions`. Người duyệt kéo về bằng
// `scripts/dish-contributions.mjs`, xem bằng mắt, và chỉ khi duyệt thì ảnh mới vào image-manifest
// — cùng con đường mọi ảnh khác đi qua, nên check:photos vẫn là trọng tài.
//
// Phải đăng nhập: một ảnh đóng góp mang tên người chụp và một giấy phép họ tự cấp, nên phải có
// một người cụ thể đứng sau lời cam kết đó, và đó cũng là thứ chặn spam rẻ nhất.

import type { Hono } from "hono";
import { ok, fail } from "./respond";
import type { D1Like } from "./db";

/** Giấy phép người gửi đồng ý cấp. Đổi ở đây là đổi lời cam kết hiện trên form — sửa cả i18n. */
export const CONTRIBUTION_LICENSE = "CC BY-SA 4.0";
/** Prefix R2 của hàng chờ. `/uploads/*` từ chối phục vụ mọi key bắt đầu bằng nó. */
export const CONTRIBUTION_PREFIX = "contributions/";

const MAX_BYTES = 15 * 1024 * 1024;
const MAX_PER_DAY = 10;
const TYPES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

interface Env {
  DB: D1Like;
  UPLOADS: R2Bucket;
}

// The worker's own Env is wider than the slice this module needs; the verifier only reads the
// Authorization header and FIREBASE_PROJECT_ID, so it takes the request context as-is.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type RequireAuth = (c: any) => Promise<string | null>;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function registerContributionRoutes(api: Hono<any, any, any>, requireAuth: RequireAuth) {
  api.post("/dishes/:id/photos", async (c) => {
    const env = c.env as Env;
    const uid = await requireAuth(c);
    if (!uid) return fail(c, "unauthorized", "Login required", 401);

    const dishId = c.req.param("id");
    const known = await env.DB.prepare("SELECT 1 AS x FROM dishes WHERE id = ?").bind(dishId).first();
    if (!known) return fail(c, "not_found", "Unknown dish", 404);

    const form = await c.req.formData();
    const file = form.get("file");
    const credit = String(form.get("credit") ?? "").trim().slice(0, 80);
    if (!(file instanceof File)) return fail(c, "bad_request", "No file", 400);
    if (form.get("consent") !== "yes") return fail(c, "bad_request", "Licence not accepted", 400);
    if (!credit) return fail(c, "bad_request", "Missing credit name", 400);
    const ext = TYPES[file.type];
    if (!ext) return fail(c, "bad_request", "Unsupported file type", 400);
    if (file.size > MAX_BYTES) return fail(c, "bad_request", "File too large (max 15 MB)", 400);

    const since = Date.now() - 24 * 3600 * 1000;
    const recent = await env.DB.prepare(
      "SELECT COUNT(*) AS n FROM photo_contributions WHERE uid = ? AND created_at > ?",
    )
      .bind(uid, since)
      .first<{ n: number }>();
    if ((recent?.n ?? 0) >= MAX_PER_DAY) return fail(c, "rate_limited", "Daily limit reached", 429);

    const id = crypto.randomUUID();
    const key = `${CONTRIBUTION_PREFIX}dishes/${dishId}/${id}.${ext}`;
    await env.UPLOADS.put(key, file.stream(), { httpMetadata: { contentType: file.type } });
    await env.DB.prepare(
      `INSERT INTO photo_contributions (id, uid, dish_id, r2_key, credit, license, status, created_at)
       VALUES (?, ?, ?, ?, ?, ?, 'pending', ?)`,
    )
      .bind(id, uid, dishId, key, credit, CONTRIBUTION_LICENSE, Date.now())
      .all();
    return ok(c, { id, status: "pending" }, 0);
  });
}
