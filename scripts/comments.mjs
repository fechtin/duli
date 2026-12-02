// Moderate user comments. Runs locally through `wrangler` against the REAL production D1.
//
//   npm run comments                  latest 30 comments, hidden ones marked
//   npm run comments -- reported      every comment with at least one report, most reported first
//   npm run comments -- hide <id>     hide (also what HIDE_AT reports do automatically)
//   npm run comments -- unhide <id>   show again and clear its reports
//   npm run comments -- delete <id>   delete for good, with its votes and reports

import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const wrangler = (...args) =>
  execFileSync("npx", ["wrangler", ...args], { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] });
const sql = (q) => JSON.parse(wrangler("d1", "execute", "atlas_db", "--remote", "--json", "--command", q))[0].results;
const quote = (s) => `'${String(s).replace(/'/g, "''")}'`;

const COLS = "id, target_kind, target_id, author_name, body, created_at, hidden, report_count, likes, dislikes";

function print(rows) {
  if (!rows.length) return console.log("(none)");
  for (const r of rows) {
    const when = new Date(r.created_at).toISOString().slice(0, 16).replace("T", " ");
    const flags = [r.hidden ? "HIDDEN" : "", r.report_count ? `${r.report_count} reports` : ""].filter(Boolean).join(", ");
    console.log(`${r.id}  ${when}  ${r.target_kind}/${r.target_id}  ${r.author_name}  +${r.likes}/-${r.dislikes}${flags ? `  [${flags}]` : ""}`);
    console.log(`    ${r.body.replace(/\n/g, "\n    ")}\n`);
  }
}

const [cmd = "list", id] = process.argv.slice(2);
const one = () => {
  if (!id) throw new Error(`usage: npm run comments -- ${cmd} <id>`);
  if (!sql(`SELECT id FROM comments WHERE id = ${quote(id)}`).length) throw new Error(`no comment ${id}`);
};

if (cmd === "list") {
  print(sql(`SELECT ${COLS} FROM comments ORDER BY created_at DESC LIMIT 30`));
} else if (cmd === "reported") {
  print(sql(`SELECT ${COLS} FROM comments WHERE report_count > 0 ORDER BY report_count DESC, created_at DESC`));
} else if (cmd === "hide") {
  one();
  sql(`UPDATE comments SET hidden = 1 WHERE id = ${quote(id)}`);
  console.log(`hidden ${id}`);
} else if (cmd === "unhide") {
  one();
  sql(`DELETE FROM comment_reports WHERE comment_id = ${quote(id)}`);
  sql(`UPDATE comments SET hidden = 0, report_count = 0 WHERE id = ${quote(id)}`);
  console.log(`visible again, reports cleared: ${id}`);
} else if (cmd === "delete") {
  one();
  for (const t of ["comment_votes", "comment_reports"]) sql(`DELETE FROM ${t} WHERE comment_id = ${quote(id)}`);
  sql(`DELETE FROM comments WHERE id = ${quote(id)}`);
  console.log(`deleted ${id}`);
} else {
  console.error("usage: npm run comments -- [list|reported|hide <id>|unhide <id>|delete <id>]");
  process.exit(1);
}
