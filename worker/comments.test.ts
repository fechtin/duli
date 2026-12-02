import { describe, it, expect, beforeEach } from "vitest";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import type { D1Like } from "./db";
import {
  addComment, cleanBody, deleteComment, listComments, reportComment, voteComment,
  HIDE_AT, MAX_BODY, MAX_PER_DAY, PAGE, type CommentView,
} from "./comments";

const MIGRATION = readFileSync(new URL("../migrations/0009_comments.sql", import.meta.url), "utf8");

function makeDb(): D1Like {
  const sqlite = new DatabaseSync(":memory:");
  sqlite.exec("CREATE TABLE destinations (id TEXT); CREATE TABLE dishes (id TEXT);");
  sqlite.exec("INSERT INTO destinations VALUES ('hoi-an'); INSERT INTO dishes VALUES ('pho-bo');");
  sqlite.exec(MIGRATION);
  return {
    prepare: (sql) => {
      const stmt = sqlite.prepare(sql);
      const run = (args: unknown[]) => ({ results: stmt.all(...(args as string[])) as never[] });
      return {
        bind: (...args) => ({ all: async () => run(args), first: async () => (run(args).results[0] ?? null) as never }),
        all: async () => run([]),
      };
    },
  };
}

const alice = { uid: "u-alice", name: "Nguyễn Thị A", picture: "https://lh3.googleusercontent.com/a" };
const bob = { uid: "u-bob", name: "Bob", picture: "javascript:alert(1)" };

let db: D1Like;
beforeEach(() => {
  db = makeDb();
});

const post = async (who = alice, body = "Đẹp lắm", now?: number) =>
  (await addComment(db, who, "destination", "hoi-an", body, now)) as CommentView;

describe("cleanBody", () => {
  it("trims, caps blank lines, refuses empty and oversized text", () => {
    expect(cleanBody("  hi \r\n\r\n\r\n\r\nthere ")).toBe("hi\n\nthere");
    expect(cleanBody("   ")).toBeNull();
    expect(cleanBody(42)).toBeNull();
    expect(cleanBody("x".repeat(MAX_BODY))).not.toBeNull();
    expect(cleanBody("x".repeat(MAX_BODY + 1))).toBeNull();
  });
});

describe("comments", () => {
  it("posts and lists newest first, with the author from the token and `mine` per viewer", async () => {
    await post(alice, "first", 1000);
    await post(bob, "second", 2000);
    const forAlice = await listComments(db, "destination", "hoi-an", alice.uid);
    expect(forAlice.items.map((c) => c.body)).toEqual(["second", "first"]);
    expect(forAlice.items.map((c) => c.mine)).toEqual([false, true]);
    expect(forAlice.items[1].authorName).toBe("Nguyễn Thị A");
    expect(forAlice.total).toBe(2);
    const anon = await listComments(db, "destination", "hoi-an", null);
    expect(anon.items.every((c) => !c.mine)).toBe(true);
  });

  it("never stores a non-https avatar and never returns the uid", async () => {
    const c = await post(bob);
    expect(c.authorPhoto).toBe("");
    const listed = (await listComments(db, "destination", "hoi-an", null)).items[0];
    expect(JSON.stringify(listed)).not.toContain("u-bob");
  });

  it("refuses an unknown target and keeps threads apart", async () => {
    expect(await addComment(db, alice, "destination", "nope", "x")).toBe("not_found");
    expect(await addComment(db, alice, "destination", "pho-bo", "x")).toBe("not_found");
    await addComment(db, alice, "dish", "pho-bo", "ngon");
    expect((await listComments(db, "destination", "hoi-an", null)).total).toBe(0);
    expect((await listComments(db, "dish", "pho-bo", null)).total).toBe(1);
  });

  it("caps comments per person per day", async () => {
    const now = 10_000_000_000;
    for (let i = 0; i < MAX_PER_DAY; i++) await post(alice, `c${i}`, now - i);
    expect(await addComment(db, alice, "destination", "hoi-an", "one more", now)).toBe("rate_limited");
    expect(await addComment(db, alice, "destination", "hoi-an", "tomorrow", now + 25 * 3600 * 1000)).not.toBe("rate_limited");
  });

  it("pages with a `before` cursor", async () => {
    for (let i = 0; i < PAGE + 3; i++) await post(i % 2 ? alice : bob, `c${i}`, 1000 + i);
    const first = await listComments(db, "destination", "hoi-an", null);
    expect(first.items).toHaveLength(PAGE);
    expect(first.hasMore).toBe(true);
    const rest = await listComments(db, "destination", "hoi-an", null, first.items.at(-1)!.createdAt);
    expect(rest.items).toHaveLength(3);
    expect(rest.hasMore).toBe(false);
  });

  it("lets only the author delete", async () => {
    const c = await post(alice);
    expect(await deleteComment(db, bob.uid, c.id)).toBe(false);
    expect(await deleteComment(db, alice.uid, c.id)).toBe(true);
    expect((await listComments(db, "destination", "hoi-an", null)).total).toBe(0);
  });

  it(`hides a comment after ${HIDE_AT} distinct reports, not after repeats by one person`, async () => {
    const c = await post(alice);
    expect(await reportComment(db, alice.uid, c.id)).toBe("own");
    for (let i = 0; i < 5; i++) await reportComment(db, bob.uid, c.id);
    expect((await listComments(db, "destination", "hoi-an", null)).total).toBe(1);
    for (let i = 2; i <= HIDE_AT; i++) await reportComment(db, `u-${i}`, c.id);
    expect((await listComments(db, "destination", "hoi-an", null)).total).toBe(0);
    expect(await voteComment(db, bob.uid, c.id, 1)).toBe("not_found");
  });
});

describe("votes", () => {
  it("one vote per person, switchable and withdrawable; counts are recomputed", async () => {
    const c = await post(alice);
    expect(await voteComment(db, alice.uid, c.id, 1)).toBe("own");
    expect(await voteComment(db, bob.uid, c.id, 1)).toEqual({ likes: 1, dislikes: 0, myVote: 1 });
    expect(await voteComment(db, bob.uid, c.id, 1)).toEqual({ likes: 1, dislikes: 0, myVote: 1 });
    expect(await voteComment(db, "u-carol", c.id, -1)).toEqual({ likes: 1, dislikes: 1, myVote: -1 });
    expect(await voteComment(db, bob.uid, c.id, -1)).toEqual({ likes: 0, dislikes: 2, myVote: -1 });
    expect(await voteComment(db, bob.uid, c.id, 0)).toEqual({ likes: 0, dislikes: 1, myVote: 0 });

    await voteComment(db, bob.uid, c.id, 1);
    const [forBob] = (await listComments(db, "destination", "hoi-an", bob.uid)).items;
    expect(forBob).toMatchObject({ likes: 1, dislikes: 1, myVote: 1 });
    const [forAnon] = (await listComments(db, "destination", "hoi-an", null)).items;
    expect(forAnon.myVote).toBe(0);
  });

  it("deleting a comment removes its votes", async () => {
    const c = await post(alice);
    await voteComment(db, bob.uid, c.id, 1);
    await deleteComment(db, alice.uid, c.id);
    expect(await voteComment(db, bob.uid, c.id, 1)).toBe("not_found");
  });
});
