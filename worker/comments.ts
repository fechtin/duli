// User comments under a destination or a dish, with likes/dislikes.
//
// Published at once — unlike contributed photos there is no review queue, because a comment is
// cheap to undo and a queue would make the thread feel dead. What keeps it civil instead:
// - sign-in is required, and the author's name/photo come from the VERIFIED token, never the body;
// - MAX_PER_DAY per person;
// - the author can delete their own;
// - HIDE_AT distinct reports hide a comment until a moderator looks (`npm run comments`).
// The author's uid never leaves the Worker: clients get `mine`, not the uid.

import type { Hono } from "hono";
import { ok, fail } from "./respond";
import type { D1Like } from "./db";

export type CommentKind = "destination" | "dish";
export const MAX_BODY = 1000;
export const MAX_PER_DAY = 20;
export const HIDE_AT = 3;
export const PAGE = 20;

export interface CommentUser {
  uid: string;
  name: string;
  picture: string;
}

export interface CommentView {
  id: string;
  authorName: string;
  authorPhoto: string;
  body: string;
  createdAt: number;
  likes: number;
  dislikes: number;
  /** The viewer's own vote: 1, -1 or 0. */
  myVote: number;
  mine: boolean;
}

const TARGET_TABLE: Record<CommentKind, string> = { destination: "destinations", dish: "dishes" };

export const isKind = (k: unknown): k is CommentKind => k === "destination" || k === "dish";

/** Trim, cap runs of blank lines, and refuse empty or oversized text. Null = refused. */
export function cleanBody(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const body = raw.replace(/\r\n?/g, "\n").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  if (!body || body.length > MAX_BODY) return null;
  return body;
}

interface Row {
  id: string;
  uid: string;
  author_name: string;
  author_photo: string;
  body: string;
  created_at: number;
  likes: number;
  dislikes: number;
  my_vote: number | null;
}

const view = (r: Row, viewer: string | null): CommentView => ({
  id: r.id,
  authorName: r.author_name,
  authorPhoto: r.author_photo,
  body: r.body,
  createdAt: r.created_at,
  likes: r.likes,
  dislikes: r.dislikes,
  myVote: r.my_vote ?? 0,
  mine: viewer !== null && r.uid === viewer,
});

export async function listComments(
  db: D1Like, kind: CommentKind, targetId: string, viewer: string | null, before = Number.MAX_SAFE_INTEGER,
): Promise<{ items: CommentView[]; hasMore: boolean; total: number }> {
  const { results } = await db
    .prepare(
      `SELECT c.id, c.uid, c.author_name, c.author_photo, c.body, c.created_at, c.likes, c.dislikes,
              v.value AS my_vote
         FROM comments c
         LEFT JOIN comment_votes v ON v.comment_id = c.id AND v.uid = ?
        WHERE c.target_kind = ? AND c.target_id = ? AND c.hidden = 0 AND c.created_at < ?
        ORDER BY c.created_at DESC
        LIMIT ?`,
    )
    .bind(viewer ?? "", kind, targetId, before, PAGE + 1)
    .all<Row>();
  const count = await db
    .prepare("SELECT COUNT(*) AS n FROM comments WHERE target_kind = ? AND target_id = ? AND hidden = 0")
    .bind(kind, targetId)
    .first<{ n: number }>();
  return {
    items: results.slice(0, PAGE).map((r) => view(r, viewer)),
    hasMore: results.length > PAGE,
    total: count?.n ?? 0,
  };
}

export type PostResult = CommentView | "not_found" | "rate_limited";

export async function addComment(
  db: D1Like, user: CommentUser, kind: CommentKind, targetId: string, body: string, now = Date.now(),
): Promise<PostResult> {
  const known = await db.prepare(`SELECT 1 AS x FROM ${TARGET_TABLE[kind]} WHERE id = ?`).bind(targetId).first();
  if (!known) return "not_found";
  const recent = await db
    .prepare("SELECT COUNT(*) AS n FROM comments WHERE uid = ? AND created_at > ?")
    .bind(user.uid, now - 24 * 3600 * 1000)
    .first<{ n: number }>();
  if ((recent?.n ?? 0) >= MAX_PER_DAY) return "rate_limited";

  const id = crypto.randomUUID();
  const name = user.name.slice(0, 80);
  const photo = /^https:\/\//.test(user.picture) ? user.picture.slice(0, 500) : "";
  await db
    .prepare(
      `INSERT INTO comments (id, uid, target_kind, target_id, author_name, author_photo, body, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .bind(id, user.uid, kind, targetId, name, photo, body, now)
    .all();
  return { id, authorName: name, authorPhoto: photo, body, createdAt: now, likes: 0, dislikes: 0, myVote: 0, mine: true };
}

/** Delete one's own comment. False when it is not there or belongs to someone else. */
export async function deleteComment(db: D1Like, uid: string, id: string): Promise<boolean> {
  const own = await db.prepare("SELECT 1 AS x FROM comments WHERE id = ? AND uid = ?").bind(id, uid).first();
  if (!own) return false;
  await db.prepare("DELETE FROM comment_votes WHERE comment_id = ?").bind(id).all();
  await db.prepare("DELETE FROM comment_reports WHERE comment_id = ?").bind(id).all();
  await db.prepare("DELETE FROM comments WHERE id = ?").bind(id).all();
  return true;
}

type Target = { uid: string } | null;
const visible = (db: D1Like, id: string) =>
  db.prepare("SELECT uid FROM comments WHERE id = ? AND hidden = 0").bind(id).first<{ uid: string }>() as Promise<Target>;

export async function reportComment(db: D1Like, uid: string, id: string, now = Date.now()): Promise<"ok" | "not_found" | "own"> {
  const c = await visible(db, id);
  if (!c) return "not_found";
  if (c.uid === uid) return "own";
  await db.prepare("INSERT OR IGNORE INTO comment_reports (comment_id, uid, created_at) VALUES (?, ?, ?)").bind(id, uid, now).all();
  await db
    .prepare(
      `UPDATE comments
          SET report_count = (SELECT COUNT(*) FROM comment_reports WHERE comment_id = ?),
              hidden = CASE WHEN (SELECT COUNT(*) FROM comment_reports WHERE comment_id = ?) >= ? THEN 1 ELSE hidden END
        WHERE id = ?`,
    )
    .bind(id, id, HIDE_AT, id)
    .all();
  return "ok";
}

export type VoteResult = { likes: number; dislikes: number; myVote: number } | "not_found" | "own";

/** Set the viewer's vote: 1 like, -1 dislike, 0 withdraw. Counts are recomputed, never incremented. */
export async function voteComment(db: D1Like, uid: string, id: string, value: number, now = Date.now()): Promise<VoteResult> {
  const c = await visible(db, id);
  if (!c) return "not_found";
  if (c.uid === uid) return "own";
  if (value === 0) {
    await db.prepare("DELETE FROM comment_votes WHERE comment_id = ? AND uid = ?").bind(id, uid).all();
  } else {
    await db
      .prepare("INSERT OR REPLACE INTO comment_votes (comment_id, uid, value, created_at) VALUES (?, ?, ?, ?)")
      .bind(id, uid, value > 0 ? 1 : -1, now)
      .all();
  }
  await db
    .prepare(
      `UPDATE comments
          SET likes = (SELECT COUNT(*) FROM comment_votes WHERE comment_id = ? AND value = 1),
              dislikes = (SELECT COUNT(*) FROM comment_votes WHERE comment_id = ? AND value = -1)
        WHERE id = ?`,
    )
    .bind(id, id, id)
    .all();
  const r = await db.prepare("SELECT likes, dislikes FROM comments WHERE id = ?").bind(id).first<{ likes: number; dislikes: number }>();
  return { likes: r?.likes ?? 0, dislikes: r?.dislikes ?? 0, myVote: value === 0 ? 0 : value > 0 ? 1 : -1 };
}

// The worker's Env is wider than this module needs; the verifier only reads the Authorization
// header and FIREBASE_PROJECT_ID, so it takes the request context as-is.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type RequireUser = (c: any) => Promise<CommentUser | null>;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function registerCommentRoutes(api: Hono<any, any, any>, requireUser: RequireUser) {
  api.get("/comments", async (c) => {
    const kind = c.req.query("kind");
    const id = c.req.query("id");
    if (!isKind(kind) || !id) return fail(c, "bad_request", "kind and id required", 400);
    const before = Number(c.req.query("before")) || undefined;
    // Signing in is optional for reading; it only adds `mine` and `myVote`.
    const viewer = await requireUser(c);
    return ok(c, await listComments(c.env.DB, kind, id, viewer?.uid ?? null, before), "no-store");
  });

  api.post("/comments", async (c) => {
    const user = await requireUser(c);
    if (!user) return fail(c, "unauthorized", "Login required", 401);
    const input = await c.req.json<{ kind?: unknown; id?: unknown; body?: unknown }>().catch(() => ({}) as Record<string, unknown>);
    const body = cleanBody(input.body);
    if (!isKind(input.kind) || typeof input.id !== "string" || !body) return fail(c, "bad_request", "Invalid comment", 400);
    const res = await addComment(c.env.DB, user, input.kind, input.id, body);
    if (res === "not_found") return fail(c, "not_found", "Unknown target", 404);
    if (res === "rate_limited") return fail(c, "rate_limited", "Daily limit reached", 429);
    return ok(c, res, "no-store");
  });

  api.delete("/comments/:id", async (c) => {
    const user = await requireUser(c);
    if (!user) return fail(c, "unauthorized", "Login required", 401);
    if (!(await deleteComment(c.env.DB, user.uid, c.req.param("id")))) return fail(c, "not_found", "Not found", 404);
    return ok(c, { ok: true }, "no-store");
  });

  api.post("/comments/:id/report", async (c) => {
    const user = await requireUser(c);
    if (!user) return fail(c, "unauthorized", "Login required", 401);
    const res = await reportComment(c.env.DB, user.uid, c.req.param("id"));
    if (res === "not_found") return fail(c, "not_found", "Not found", 404);
    if (res === "own") return fail(c, "bad_request", "Cannot report your own comment", 400);
    return ok(c, { ok: true }, "no-store");
  });

  api.post("/comments/:id/vote", async (c) => {
    const user = await requireUser(c);
    if (!user) return fail(c, "unauthorized", "Login required", 401);
    const { value } = await c.req.json<{ value?: unknown }>().catch(() => ({ value: undefined }));
    if (value !== 1 && value !== -1 && value !== 0) return fail(c, "bad_request", "value must be 1, -1 or 0", 400);
    const res = await voteComment(c.env.DB, user.uid, c.req.param("id"), value);
    if (res === "not_found") return fail(c, "not_found", "Not found", 404);
    if (res === "own") return fail(c, "bad_request", "Cannot vote on your own comment", 400);
    return ok(c, res, "no-store");
  });
}
