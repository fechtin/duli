import { authHeader } from "./checkins";

// Comments under a destination or a dish, with likes/dislikes. See worker/comments.ts.

export type CommentKind = "destination" | "dish";

export interface Comment {
  id: string;
  authorName: string;
  authorPhoto: string;
  body: string;
  createdAt: number;
  likes: number;
  dislikes: number;
  myVote: number;
  mine: boolean;
}

export interface CommentPage {
  items: Comment[];
  hasMore: boolean;
  total: number;
}

/** Why a write was refused, as far as the UI needs to tell the person. */
export type CommentError = "auth" | "limit" | "failed";

const API = "/api/v1/comments";

async function send<T>(url: string, method: string, body?: unknown): Promise<T | CommentError> {
  try {
    const res = await fetch(url, {
      method,
      headers: { ...(await authHeader()), ...(body ? { "Content-Type": "application/json" } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (res.status === 401) return "auth";
    if (res.status === 429) return "limit";
    if (!res.ok) return "failed";
    return ((await res.json()) as { data: T }).data;
  } catch {
    return "failed";
  }
}

export const isError = (r: unknown): r is CommentError => typeof r === "string";

export async function fetchComments(kind: CommentKind, id: string, before?: number): Promise<CommentPage | null> {
  const q = new URLSearchParams({ kind, id });
  if (before) q.set("before", String(before));
  const r = await send<CommentPage>(`${API}?${q}`, "GET");
  return isError(r) ? null : r;
}

export const postComment = (kind: CommentKind, id: string, body: string) =>
  send<Comment>(API, "POST", { kind, id, body });

export const deleteComment = (id: string) => send<{ ok: true }>(`${API}/${encodeURIComponent(id)}`, "DELETE");

export const reportComment = (id: string) => send<{ ok: true }>(`${API}/${encodeURIComponent(id)}/report`, "POST");

export const voteComment = (id: string, value: 1 | -1 | 0) =>
  send<{ likes: number; dislikes: number; myVote: number }>(`${API}/${encodeURIComponent(id)}/vote`, "POST", { value });
