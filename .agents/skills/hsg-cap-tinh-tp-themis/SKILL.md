---
name: hsg-cap-tinh-tp-themis
description: Quy chuẩn thiết kế, thẩm định, sinh bộ test và đối chiếu mã nguồn cho đề thi Học sinh giỏi Tin học các cấp (cấp Trường, Olympic 30/4, cấp Tỉnh/TP.HCM theo Kế hoạch 9763/KH-SGDĐT) chấm tự động bằng Themis 1.9 với Python 3 (khối GDTX) và C++17.
---
# Kỹ năng Ra đề, Thẩm định & Chấm thi HSG Tin học (Themis 1.9)

Kích hoạt kỹ năng này khi soạn đề bồi dưỡng HSG, thẩm định đề thi, chuyển hóa đề cũ (Pascal → Python 3), sinh bộ test `.INP/.OUT` hoặc cấu hình phần mềm Themis 1.9.

## 1. Cấu trúc đề thi chuẩn HSG 12 TP.HCM (KH 9763/KH-SGDĐT)
- **Thời lượng bắt buộc:** Đúng **120 phút**, tổng **20,0 điểm**.
- **Hai chế độ cấu trúc được phép:**
  - *Chuẩn 4 bài:* `6,0 – 6,0 – 5,0 – 3,0` (`BAI1..BAI4`).
  - *Chuẩn mở rộng 5 bài (`EXAM_MODE=5_PROBLEMS_20PTS`):* `4,5 – 4,5 – 4,0 – 4,0 – 3,0` (`BAI1.PY..BAI5.PY`).
- **Mọi bài toán bắt buộc có đủ:** Đề bài rõ ràng, ràng buộc đầy đủ mọi biến (kể cả số âm, `N=1`, đồ thị không liên thông), **Ví dụ Input/Output + Giải thích**, và **Bảng Subtasks** (`40% – 30% – 30%` hoặc `40% – 60%`).

## 2. Quy chuẩn mã nguồn Python 3 tương thích Themis 1.9
Mọi lời giải Python 3 mẫu **BẮT BUỘC** hỗ trợ đồng thời File I/O Themis và fallback `stdin/stdout`:
```python
import os, sys

def _setup_io():
    if os.path.exists("BAI1.INP"):
        sys.stdin = open("BAI1.INP", "r", encoding="utf-8")
        sys.stdout = open("BAI1.OUT", "w", encoding="utf-8")
```
- Luôn dùng Fast I/O: `data = sys.stdin.read().split()`.
- Cấm đệ quy sâu (`DFS`/`DP` > 1000 tầng phải viết bằng vòng lặp `deque`/`stack`).
- Tránh sai số `float` trong Hình học / Tham lam tỷ lệ (dùng số nguyên lớn `int`, nhân chéo `P_a * T_b > P_b * T_a`, `2 * Area` nguyên).
- Tối ưu tốc độ Python 3 trên giới hạn lớn: `bytearray` cho Sàng nguyên tố / đánh dấu lưới, **Bit-Parallel LCS** cho `|S| <= 2000`, **Manacher `O(N)`** cho xâu đối xứng, **DSU Path Compression + Union by Size**.

## 3. Quy chuẩn bộ test & Themis 1.9
- Cấu trúc thư mục: `Tasks/<TEN_BAI>/Test01..Test20/BAI<k>.INP` & `.OUT` (tối thiểu 10–20 test/bài: Test01 là ví dụ mẫu, Test02–04 là biên `N=1`/rời rạc/âm, các test sau phủ đủ Subtask và stress max constraint).
- Thiết lập Themis 1.9 cho khối GDTX: **`Time Limit Factor = 2.5x–3.0x`** cho Python 3, Memory Limit `256 MB`, chế độ đọc/ghi tệp `BAIk.INP/.OUT`.
- Khi thẩm định đề có sẵn, luôn kiểm tra thực nghiệm chạy mã nguồn, phát hiện lỗi lệch chỉ số (`data[2:n+2]` vs `data[1:n+1]`), thiếu File I/O, bài trùng lặp và benchmark thời gian thực tế.