import { useEffect, useState } from "react";
import { Flag, Loader2, Send, ThumbsDown, ThumbsUp, Trash2 } from "lucide-react";
import { useAuthStore } from "@/lib/store/useAuthStore";
import { useI18n, useT } from "@/lib/i18n";
import {
  deleteComment, fetchComments, isError, postComment, reportComment, voteComment,
  type Comment, type CommentError, type CommentKind,
} from "@/lib/api/comments";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";
import { Section } from "./primitives";

const MAX = 1000;

/** Relative time in the reader's locale ("3 hours ago"), falling back to a date after a month. */
function when(ts: number, locale: string) {
  const s = Math.round((ts - Date.now()) / 1000);
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  const a = Math.abs(s);
  if (a < 60) return rtf.format(0, "second");
  if (a < 3600) return rtf.format(Math.round(s / 60), "minute");
  if (a < 86400) return rtf.format(Math.round(s / 3600), "hour");
  if (a < 30 * 86400) return rtf.format(Math.round(s / 86400), "day");
  return new Date(ts).toLocaleDateString(locale);
}

/**
 * Comments under a destination or a dish. Anyone can read; signing in lets a person
 * write, delete their own, like/dislike others' and report. Published at once — see
 * worker/comments.ts for what keeps it civil.
 */
export function Comments({ kind, targetId, index = 0 }: { kind: CommentKind; targetId: string; index?: number }) {
  const t = useT();
  const { locale } = useI18n();
  const user = useAuthStore((s) => s.user);
  const signIn = useAuthStore((s) => s.signIn);

  const [items, setItems] = useState<Comment[]>([]);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<CommentError | null>(null);
  const [reported, setReported] = useState<Set<string>>(new Set());

  // Refetch when the signed-in person changes: `mine` and `myVote` are per viewer.
  useEffect(() => {
    let live = true;
    setState("loading");
    fetchComments(kind, targetId).then((page) => {
      if (!live) return;
      if (!page) return setState("error");
      setItems(page.items);
      setTotal(page.total);
      setHasMore(page.hasMore);
      setState("ready");
    });
    return () => void (live = false);
  }, [kind, targetId, user?.uid]);

  const more = async () => {
    const page = await fetchComments(kind, targetId, items.at(-1)?.createdAt);
    if (!page) return;
    setItems((xs) => [...xs, ...page.items]);
    setHasMore(page.hasMore);
  };

  const submit = async () => {
    const body = draft.trim();
    if (!body || busy) return;
    setBusy(true);
    const r = await postComment(kind, targetId, body);
    setBusy(false);
    if (isError(r)) return setError(r);
    setError(null);
    setDraft("");
    setItems((xs) => [r, ...xs]);
    setTotal((n) => n + 1);
  };

  const remove = async (id: string) => {
    if (isError(await deleteComment(id))) return;
    setItems((xs) => xs.filter((c) => c.id !== id));
    setTotal((n) => n - 1);
  };

  const report = async (id: string) => {
    if (!user) return void signIn();
    if (!isError(await reportComment(id))) setReported((s) => new Set(s).add(id));
  };

  const vote = async (c: Comment, value: 1 | -1) => {
    if (!user) return void signIn();
    const r = await voteComment(c.id, c.myVote === value ? 0 : value);
    if (isError(r)) return;
    setItems((xs) => xs.map((x) => (x.id === c.id ? { ...x, ...r } : x)));
  };

  return (
    <Section index={index} title={total > 0 ? t("comments.titleCount", { n: total }) : t("comments.title")}>
      {user ? (
        <div>
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            maxLength={MAX}
            rows={2}
            placeholder={t("comments.placeholder")}
            className="w-full resize-y rounded-[var(--radius-md)] border border-border bg-surface-2 px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
          />
          <div className="mt-1.5 flex items-center gap-2">
            {error && <p className="flex-1 text-xs text-danger">{t(`comments.error.${error}`)}</p>}
            <span className="ml-auto text-[11px] text-faint">{draft.length > MAX - 100 ? `${draft.length}/${MAX}` : ""}</span>
            <Button size="sm" onClick={submit} disabled={!draft.trim() || busy}>
              {busy ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
              {t("comments.send")}
            </Button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => void signIn()}
          className="w-full rounded-[var(--radius-md)] border border-dashed border-border px-4 py-3 text-sm text-muted transition-colors hover:border-primary/50 hover:text-foreground"
        >
          {t("comments.signIn")}
        </button>
      )}

      <div className="mt-4 flex flex-col gap-4">
        {state === "loading" && <Loader2 size={16} className="mx-auto animate-spin text-muted" />}
        {state === "error" && <p className="text-sm text-muted">{t("comments.loadFailed")}</p>}
        {state === "ready" && items.length === 0 && <p className="text-sm text-muted">{t("comments.empty")}</p>}
        {items.map((c) => (
          <article key={c.id} className="flex gap-3">
            {c.authorPhoto ? (
              <img src={c.authorPhoto} alt="" referrerPolicy="no-referrer" className="h-8 w-8 shrink-0 rounded-full object-cover" />
            ) : (
              <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary-soft text-xs font-semibold text-primary">
                {(c.authorName || "?").charAt(0).toUpperCase()}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <p className="text-xs">
                <span className="font-semibold text-foreground">{c.authorName || t("comments.anonymous")}</span>
                <span className="text-faint"> · {when(c.createdAt, locale)}</span>
              </p>
              <p className="mt-0.5 whitespace-pre-line break-words text-sm leading-relaxed text-foreground/90">{c.body}</p>
              <div className="mt-1.5 flex items-center gap-3 text-xs text-muted">
                <VoteButton active={c.myVote === 1} disabled={c.mine} count={c.likes} label={t("comments.like")} onClick={() => vote(c, 1)}>
                  <ThumbsUp size={13} />
                </VoteButton>
                <VoteButton active={c.myVote === -1} disabled={c.mine} count={c.dislikes} label={t("comments.dislike")} onClick={() => vote(c, -1)}>
                  <ThumbsDown size={13} />
                </VoteButton>
                {c.mine ? (
                  <button onClick={() => remove(c.id)} className="ml-auto flex items-center gap-1 hover:text-danger">
                    <Trash2 size={12} /> {t("comments.delete")}
                  </button>
                ) : reported.has(c.id) ? (
                  <span className="ml-auto text-faint">{t("comments.reported")}</span>
                ) : (
                  <button onClick={() => report(c.id)} className="ml-auto flex items-center gap-1 hover:text-foreground">
                    <Flag size={12} /> {t("comments.report")}
                  </button>
                )}
              </div>
            </div>
          </article>
        ))}
        {hasMore && (
          <button onClick={more} className="self-center text-xs font-semibold text-primary hover:underline">
            {t("comments.more")}
          </button>
        )}
      </div>
    </Section>
  );
}

function VoteButton({ active, disabled, count, label, onClick, children }: {
  active: boolean; disabled: boolean; count: number; label: string; onClick: () => void; children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      aria-pressed={active}
      className={cn(
        "flex items-center gap-1 rounded-full px-1.5 py-0.5 transition-colors",
        active ? "bg-primary-soft text-primary" : "enabled:hover:text-foreground",
        disabled && "cursor-default opacity-70",
      )}
    >
      {children}
      {count > 0 && <span className="tabular-nums">{count}</span>}
    </button>
  );
}
