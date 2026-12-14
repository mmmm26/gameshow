[README (1).md](https://github.com/user-attachments/files/36306535/README.1.md)
# 🔔 Gameshow lớp học – Inventions for the Classroom

Web gameshow tương tác (bấm chuông thời gian thực) cho tiết project tiếng Anh lớp 10. Không cần build, chỉ là HTML/CSS/JS tĩnh.

## Cấu trúc
Chỉ **một file `index.html`** (HTML + CSS + JS), không cần build.

## Cách chơi
- **Admin / MC** (máy chiếu): mở trang, nhập mã phòng, chọn *Admin*.
- **Người chơi** (điện thoại): mở cùng trang, nhập cùng mã phòng, chọn *Người chơi*, rồi nhập mã tổ: `111` = Tổ 1, `112` = Tổ 2, `114` = Tổ 4.
- Phím tắt Admin: `Space` = câu mới (mở chuông cho tất cả), `1`/`2`/`3` = bấm chuông thay Tổ 1/2/4.

## Kết nối qua mạng (Firebase miễn phí)
1. Vào [console.firebase.google.com](https://console.firebase.google.com) → tạo project (tắt Analytics).
2. **Build → Realtime Database → Create database** → *Start in test mode*.
3. Tab **Rules**, dán rồi **Publish**:
   ```json
   {"rules":{"rooms":{"$room":{".read":true,".write":true}}}}
   ```
4. **Project settings → Your apps → Web (`</>`)** → copy `firebaseConfig` (cần có `databaseURL`).
5. Mở `index.html`, tìm dòng `const FIREBASE_CONFIG = null;` và thay bằng `const FIREBASE_CONFIG = { ...dán config... };`.

Nếu chưa dán config (hoặc config lỗi) thì chạy chế độ offline (chỉ đồng bộ giữa các tab cùng trình duyệt).

## Đưa lên GitHub Pages
1. Tạo repository **Public**, upload file `index.html` (giữ nguyên tên).
2. **Settings → Pages** → Branch `main`, thư mục `/ (root)` → Save.
3. Link: `https://<tên-bạn>.github.io/<tên-repo>/`

## Tùy chỉnh (trong `index.html`, phần `<script>`)
- `DEF` – ngân hàng câu hỏi (r1: trắc nghiệm, r2: 8 hàng từ khóa, r3: 3 mức độ khó).
- `TEAMS` – mã vào phòng và tên tổ.
- `SHOP` – món quà và giá trong tab *Tổng kết*.
- `W1` – các ô của vòng quay may mắn; `PUN` – các hình phạt.

## Lưu ý
- Luật Firebase ở trên mở cho mọi người trong phòng, phù hợp lớp học. Nên xóa project sau khi dùng xong.
- Mỗi buổi dùng một mã phòng mới để điểm không bị lẫn.
