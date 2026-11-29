import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Camera, Check, Loader2, X } from "lucide-react";
import { useUIStore } from "@/lib/store/useUIStore";
import { useFoodStore } from "@/lib/store/useFoodStore";
import { useAuthStore } from "@/lib/store/useAuthStore";
import { useT } from "@/lib/i18n";
import { submitDishPhoto, type ContributeError } from "@/lib/api/contributions";
import { Button } from "@/components/ui/Button";
import { panelTransition, springSoft } from "@/design/motion";
import { cn } from "@/lib/utils/cn";

const LICENSE_URL = "https://creativecommons.org/licenses/by-sa/4.0/deed";

/**
 * "Send a real photo of this dish" (050). Dishes with no free photo anywhere show an AI
 * illustration and invite the reader to replace it. What is sent goes to a review queue —
 * nothing here publishes — so the success state says "received", never "live".
 *
 * Sign-in is required: the photo carries the sender's name and a licence they grant, and that
 * promise needs someone behind it.
 */
export function ContributePhotoSheet() {
  const t = useT();
  const dishId = useUIStore((s) => s.contributeDishId);
  const close = useUIStore((s) => s.closeContribute);
  const dish = useFoodStore((s) => s.dish);
  const user = useAuthStore((s) => s.user);
  const signIn = useAuthStore((s) => s.signIn);

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [credit, setCredit] = useState("");
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<ContributeError | null>(null);
  const [sent, setSent] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!dishId) return;
    setFile(null);
    setPreview(null);
    setConsent(false);
    setError(null);
    setSent(false);
  }, [dishId]);

  useEffect(() => {
    if (user && !credit) setCredit(user.displayName ?? "");
  }, [user, credit]);

  useEffect(() => () => void (preview && URL.revokeObjectURL(preview)), [preview]);

  const name = dish && dish.id === dishId ? dish.name : "";

  const pick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setError(null);
  };

  const send = async () => {
    if (!dishId || !file) return;
    setBusy(true);
    const err = await submitDishPhoto(dishId, file, credit.trim());
    setBusy(false);
    if (err) setError(err);
    else setSent(true);
  };

  const canSend = Boolean(file && consent && credit.trim() && !busy);

  return (
    <AnimatePresence>
      {dishId && (
        <div className="absolute inset-0 z-[60] flex items-end justify-center md:items-center">
          <motion.div
            className="absolute inset-0 bg-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />
          <motion.div
            role="dialog"
            aria-label={t("contribute.title", { name })}
            initial={{ y: "100%", opacity: 0.6 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={panelTransition}
            className="relative z-10 flex w-full max-w-md flex-col rounded-t-[var(--radius-sheet)] border border-border bg-surface pb-safe shadow-[var(--shadow-e3)] md:rounded-[var(--radius-panel)]"
          >
            <div className="flex items-center gap-3 border-b border-border px-5 py-3.5">
              <p className="flex-1 text-sm font-semibold text-foreground">{t("contribute.title", { name })}</p>
              <button onClick={close} aria-label={t("panel.close")} className="text-muted hover:text-foreground">
                <X size={18} />
              </button>
            </div>

            <div className="p-5">
              {sent ? (
                <motion.div initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={springSoft} className="text-center">
                  <div className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-full bg-success/15 text-success">
                    <Check size={28} />
                  </div>
                  <p className="font-display text-lg font-semibold text-foreground">{t("contribute.thanks")}</p>
                  <p className="mt-1 text-sm text-muted">{t("contribute.pending")}</p>
                  <Button className="mt-5 w-full" onClick={close}>
                    {t("panel.close")}
                  </Button>
                </motion.div>
              ) : !user ? (
                <div className="text-center">
                  <p className="text-sm text-muted">{t("contribute.signInNeeded")}</p>
                  <Button className="mt-4 w-full" onClick={() => void signIn()}>
                    {t("auth.signIn")}
                  </Button>
                </div>
              ) : (
                <div>
                  <p className="mb-3 text-sm text-muted">{t("contribute.intro")}</p>
                  <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={pick} />
                  <button
                    onClick={() => fileRef.current?.click()}
                    className={cn(
                      "flex w-full items-center gap-2.5 rounded-[var(--radius-md)] border-2 border-dashed px-4 py-3 text-sm transition",
                      preview
                        ? "border-primary/60 bg-primary/5 text-primary"
                        : "border-border text-muted hover:border-primary/50 hover:text-foreground",
                    )}
                  >
                    <Camera size={16} className="shrink-0" />
                    <span className="truncate">{preview ? t("contribute.change") : t("contribute.pick")}</span>
                    {preview && <img src={preview} alt="" className="ml-auto h-10 w-10 shrink-0 rounded object-cover" />}
                  </button>

                  <label className="mt-4 block text-xs font-medium text-muted">
                    {t("contribute.creditLabel")}
                    <input
                      value={credit}
                      onChange={(e) => setCredit(e.target.value)}
                      maxLength={80}
                      className="mt-1 w-full rounded-[var(--radius-md)] border border-border bg-surface-2 px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
                    />
                  </label>

                  <label className="mt-4 flex items-start gap-2.5 text-xs leading-relaxed text-foreground/85">
                    <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 shrink-0" />
                    <span>
                      {t("contribute.consent")}{" "}
                      <a href={LICENSE_URL} target="_blank" rel="noreferrer" className="text-primary underline underline-offset-2">
                        CC BY-SA 4.0
                      </a>
                    </span>
                  </label>

                  {error && <p className="mt-3 text-xs text-danger">{t(`contribute.error.${error}`)}</p>}

                  <Button className="mt-5 w-full" onClick={send} disabled={!canSend}>
                    {busy ? <Loader2 size={16} className="animate-spin" /> : null}
                    {busy ? t("contribute.sending") : t("contribute.send")}
                  </Button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
