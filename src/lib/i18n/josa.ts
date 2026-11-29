/**
 * Korean particles that depend on the word before them (josa).
 *
 * Korean templates are written with both forms, e.g. "{a}와(과) {b}을(를)", because the name that
 * fills the slot is only known at runtime. Left as-is the reader sees the raw pair, which reads as
 * a machine template. After interpolation we pick the right form from the last Hangul syllable:
 * a final consonant (batchim) takes 과/을/이/은/으로, none takes 와/를/가/는/로 (and a final ㄹ
 * takes 로). When the preceding text has no Hangul syllable to judge by, the pair is left alone.
 */
const PAIRS: Record<string, [withBatchim: string, without: string]> = {
  "와(과)": ["과", "와"],
  "과(와)": ["과", "와"],
  "을(를)": ["을", "를"],
  "를(을)": ["을", "를"],
  "이(가)": ["이", "가"],
  "가(이)": ["이", "가"],
  "은(는)": ["은", "는"],
  "는(은)": ["은", "는"],
  "(으)로": ["으로", "로"],
};

const PATTERN = /와\(과\)|과\(와\)|을\(를\)|를\(을\)|이\(가\)|가\(이\)|은\(는\)|는\(은\)|\(으\)로/g;
const HANGUL_FIRST = 0xac00;
const HANGUL_LAST = 0xd7a3;
const RIEUL = 8; // index of the final consonant ㄹ

/** The final-consonant index of the last Hangul syllable in `text` (0 = none), or null if no syllable. */
function lastBatchim(text: string): number | null {
  for (let i = text.length - 1; i >= 0; i--) {
    const code = text.charCodeAt(i);
    if (code >= HANGUL_FIRST && code <= HANGUL_LAST) return (code - HANGUL_FIRST) % 28;
    // Skip what commonly trails a name: spaces, closing brackets and quotes.
    if (!/[\s)\]"'’”」』]/.test(text[i])) return null;
  }
  return null;
}

export function resolveJosa(text: string): string {
  if (!text.includes("(")) return text;
  return text.replace(PATTERN, (pair, offset: number) => {
    const batchim = lastBatchim(text.slice(0, offset));
    if (batchim === null) return pair;
    const [withB, without] = PAIRS[pair];
    if (pair === "(으)로" && batchim === RIEUL) return without;
    return batchim > 0 ? withB : without;
  });
}
