-- User comments under a destination or a dish. Published at once, no review queue:
-- sign-in is required, there is a daily cap per person, the author can delete their own, and
-- enough distinct reports hide a comment until a human looks (`npm run comments`).
CREATE TABLE IF NOT EXISTS comments (
  id            TEXT PRIMARY KEY,
  uid           TEXT NOT NULL,              -- Firebase UID of the author (never sent to clients)
  target_kind   TEXT NOT NULL,              -- 'destination' | 'dish'
  target_id     TEXT NOT NULL,
  author_name   TEXT NOT NULL DEFAULT '',   -- from the verified token, not the request body
  author_photo  TEXT NOT NULL DEFAULT '',
  body          TEXT NOT NULL,
  created_at    INTEGER NOT NULL,
  hidden        INTEGER NOT NULL DEFAULT 0, -- 1 = hidden by reports or by a moderator
  report_count  INTEGER NOT NULL DEFAULT 0,
  likes         INTEGER NOT NULL DEFAULT 0, -- denormalised from comment_votes
  dislikes      INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS comments_target ON comments(target_kind, target_id, hidden, created_at DESC);
CREATE INDEX IF NOT EXISTS comments_uid ON comments(uid, created_at);

-- One report per person per comment, so one angry reader cannot hide a comment alone.
CREATE TABLE IF NOT EXISTS comment_reports (
  comment_id  TEXT NOT NULL,
  uid         TEXT NOT NULL,
  created_at  INTEGER NOT NULL,
  PRIMARY KEY (comment_id, uid)
);

-- One vote per person per comment: +1 like, -1 dislike. Removing a vote deletes the row.
CREATE TABLE IF NOT EXISTS comment_votes (
  comment_id  TEXT NOT NULL,
  uid         TEXT NOT NULL,
  value       INTEGER NOT NULL,
  created_at  INTEGER NOT NULL,
  PRIMARY KEY (comment_id, uid)
);
