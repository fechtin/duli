-- Ảnh món ăn do người dùng đóng góp (050). Ảnh nằm trong R2 dưới `contributions/` và KHÔNG được
-- phục vụ công khai cho tới khi người duyệt kéo về, kiểm tra và đưa vào image-manifest.
-- Bảng này là hàng chờ duyệt, không phải nơi app đọc ảnh — app chỉ đọc manifest.
CREATE TABLE IF NOT EXISTS photo_contributions (
  id          TEXT PRIMARY KEY,
  uid         TEXT NOT NULL,             -- Firebase UID người gửi
  dish_id     TEXT NOT NULL,
  r2_key      TEXT NOT NULL,
  credit      TEXT NOT NULL,             -- tên hiện trên ảnh nếu được duyệt
  license     TEXT NOT NULL,             -- giấy phép người gửi đã đồng ý cấp
  status      TEXT NOT NULL DEFAULT 'pending',  -- pending | approved | rejected
  created_at  INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS photo_contributions_status ON photo_contributions(status, created_at);
CREATE INDEX IF NOT EXISTS photo_contributions_uid ON photo_contributions(uid, created_at);
