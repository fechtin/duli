// Turn a Commons `Artist` field into the name a reader should see after "©".
//
// `Artist` is HTML rendered from wikitext, and stripping tags is not enough: what is left often
// still carries the wikitext's own furniture. The manifest held, verbatim and painted over photos:
//   "[//commons.wikimedia.org/wiki/User:Trantuonglam Trantuonglam]"   external-link syntax
//   "[Tycho]  talk , http://shansov.net"                               user + talk link + homepage
//   "http://blog.daum.net/wjlee4284 사이팔사]"                          link with its "[" eaten
//   "Marco Schmidt [1]"                                                 footnote marker
//   "Kien1980v (thảo luận)"                                             talk-page link text
//   "https://www.flickr.com/photos/pruzicka/"                           a bare URL, no name at all
//   "Neoalpha\n\n This photo was taken with Samsung Galaxy J5 (2015)"   a camera note after the name
//   "Handyhuy (thảo luận) 14:20, ngày 21 tháng 4 năm 2008 (UTC)"        a talk-page signature
//   "Rbtjd0201(talk / Contributions) at the Korean Wikipedia"
//   "No machine-readable author provided. Geomr~commonswiki assumed (…)"
// Each of those is a person's name wrapped in markup; this keeps the name.

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", nbsp: " " };
const LINK = /(?:https?:)?\/\/[^\s\]]+/g;
const TALK_PAREN = /\s*\([^)]*\b(?:talk|thảo luận|contrib\w*|discussion)\b[^)]*\)/gi;
const TALK_WORD = /(^|[\s,])(?:talk|thảo luận)(?=$|[\s,])/gi;

/** The last meaningful path segment of a URL (a Flickr or blog username), or "". */
function nameFromUrl(u) {
  try {
    const parts = new URL(u.startsWith("//") ? `https:${u}` : u).pathname.split("/").filter(Boolean);
    const last = parts.at(-1) ?? "";
    return /^(?:User:)?[\p{L}\p{N}_.-]{2,40}$/u.test(last) ? last.replace(/^User:/, "") : "";
  } catch {
    return "";
  }
}

export function cleanCredit(raw) {
  let s = String(raw ?? "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&(#39|[a-z]+);/g, (m, e) => ENTITIES[e] ?? m)
    // Anything after a blank line is a description ("This photo was taken with …"), not a name.
    .split(/\n\s*\n/)[0]
    .replace(/^No machine-readable author provided\.\s*(\S+?)(?:~\w+)?\s+assumed\b.*$/s, "$1");

  const urls = s.match(LINK) ?? [];
  s = s
    // [url Label] / url Label] → Label (the opening bracket is sometimes already gone)
    .replace(/\[?(?:https?:)?\/\/\S+\s+([^\]]+)\]/g, "$1")
    .replace(/\[\d+\]/g, "") // footnote markers
    .replace(/(^|\s)\[([^\]]+)\]/g, "$1$2") // [Name] as a whole token; keeps "凡人[ラナ]"
    .replace(LINK, "")
    .replace(/\s*\d{1,2}:\d{2},.*\(UTC\)/, "") // talk-page signature timestamp
    .replace(TALK_PAREN, "")
    .replace(TALK_WORD, "$1")
    .replace(/User:\s*\(WT-shared\)\s*(.+?)\s+at\s+wts wikivoyage/i, "$1")
    .replace(/\s+at the \S+ Wikipedia$/i, "")
    .replace(/\s+on flickr$/i, "")
    .replace(/^User:?\s+/i, "")
    .split(/\s+\|\s+/)[0] // "Name | Studio branding"
    .replace(/\s+/g, " ")
    .replace(/^[\s,;:·|\-–]+|[\s,;:·|\-–]+$/g, "")
    .trim();

  if (!s && urls.length) s = nameFromUrl(urls[0]);
  return s.slice(0, 80);
}

/**
 * True if a credit still shows markup a reader should never see. Balanced brackets inside a name
 * are allowed ("Bonjin/凡人[ラナ]" is a real username); a lone bracket is a broken link.
 */
export function creditLooksRaw(credit) {
  const s = String(credit ?? "");
  const unbalanced = (s.match(/\[/g) ?? []).length !== (s.match(/\]/g) ?? []).length;
  return unbalanced || /<|\n|\[(?:https?:)?\/\/|https?:\/\/|\[\d+\]|\btalk\b|thảo luận|\(UTC\)|machine-readable|photo was taken|^\[[^\]]*\]/i.test(s);
}
