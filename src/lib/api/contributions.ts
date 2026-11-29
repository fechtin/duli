import { authHeader } from "./checkins";

/** Why a contribution was refused, as far as the form needs to tell the person. */
export type ContributeError = "auth" | "limit" | "type" | "size" | "failed";

/**
 * Send a real photo of a dish to the review queue (050). It is never shown until a reviewer
 * approves it, so success means "received", not "published".
 */
export async function submitDishPhoto(dishId: string, file: File, credit: string): Promise<ContributeError | null> {
  const form = new FormData();
  form.append("file", file);
  form.append("credit", credit);
  form.append("consent", "yes");
  try {
    const res = await fetch(`/api/v1/dishes/${encodeURIComponent(dishId)}/photos`, {
      method: "POST",
      headers: await authHeader(),
      body: form,
    });
    if (res.ok) return null;
    if (res.status === 401) return "auth";
    if (res.status === 429) return "limit";
    const body = (await res.json().catch(() => null)) as { error?: { message?: string } } | null;
    const msg = body?.error?.message ?? "";
    if (/type/i.test(msg)) return "type";
    if (/large/i.test(msg)) return "size";
    return "failed";
  } catch {
    return "failed";
  }
}
