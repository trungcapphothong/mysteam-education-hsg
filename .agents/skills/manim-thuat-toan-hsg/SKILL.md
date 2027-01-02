---
name: manim-thuat-toan-hsg
description: Quy trình và mẫu mã Python Manim Community (3Blue1Brown style) tạo video hoạt ảnh trực quan hóa thuật toán cho học sinh THPT và đội tuyển HSG Tin học (Sàng nguyên tố, Hai con trỏ, Chặt nhị phân kết quả, Quy hoạch động, Đồ thị BFS/Dijkstra, Cây phân đoạn) theo nhận diện màu MySTEAM Education.
---
# Kỹ năng Dựng Hoạt ảnh Thuật toán HSG bằng Manim (Python)

Kích hoạt kỹ năng này khi cần sản xuất clip hoạt ảnh trực quan hóa thuật toán bằng Python Manim (`ManimCommunity/manim`) để chiếu trên lớp 10–11–12 hoặc ghép vào phim bài giảng HSG.

## 1. Bảng màu & Font chuẩn MySTEAM Education (Tiếng Việt 100% không lỗi dấu)
- **Nền bảng xanh hiện đại:** `#0D2B2C` (Dark Forest Chalkboard) hoặc `#0F172A` (Midnight Slate).
- **Màu chính (Thương hiệu):** Teal `#14B8A6`, Vàng nhấn từ khóa `#F5C542`, Xanh lá đáp án đúng `#16A34A`, Đỏ loại trừ `#EF4444`, Chữ chính `#F8FAFC`.
- **Font tiếng Việt:** Luôn truyền `font="Noto Sans"` (hoặc `Noto Sans Mono` cho mã nguồn/số) vào `Text(...)`, tuyệt đối tránh ký tự emoji Unicode thô gây ô vuông lỗi font.

## 2. Cấu trúc một Scene Manim chuẩn sư phạm (30–60 giây / thuật toán)
1. **Khung tiêu đề (3s):** Tên thuật toán (Vàng `#F5C542`) + Độ phức tạp (`O(N log maxA)`) + Nhãn bài thi (`Đề 04 · Bài 2 · HSG 12 TP.HCM`).
2. **Hiển thị dữ liệu trực quan (5s):** Biểu diễn mảng bằng các ô vuông/cột chiều cao (`Rectangle`/`VGroup`), gắn nhãn chỉ số và giá trị rõ ràng.
3. **Hoạt ảnh từng bước thuật toán (20–35s):**
   - Dùng mũi tên/vạch ngang màu vàng trượt mượt (`Transform`, `shift`, `Indicate`, `Circumscribe`) để biểu diễn con trỏ `low`, `mid`, `high` hoặc trạng thái `dp[i]`.
   - Hiển thị hộp công thức tính tức thì bên cạnh (ví dụ: `wood = sum(max(0, a_i - mid)) >= K?`).
   - Đổi màu xanh ngọc `#16A34A` khi đạt điều kiện tối ưu, đổi màu đỏ nhạt khi bị loại.
4. **Chốt kết quả & Takeaway (5s):** Đóng khung đáp án tối ưu + 1 dòng mã Python 3 cốt lõi + watermark `mysteam.education`.

## 3. Lệnh kết xuất & Tích hợp video
- Render nhanh xem trước (720p30): `manim -qm scene.py TenScene`
- Render chất lượng phát sóng (1080p60): `manim -qh scene.py TenScene`
- Nếu ghép vào phim bài giảng tiếng Việt: thêm lời thuyết minh `edge-tts` (`vi-VN-NamMinhNeural` `-5%`) và chuẩn hóa âm thanh `-14 LUFS` bằng `ffmpeg`.