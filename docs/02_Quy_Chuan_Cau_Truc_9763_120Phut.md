# QUY CHUẨN CẤU TRÚC ĐỀ THI & CHẤM THI HSG TIN HỌC 12 TP.HCM
## THEO KẾ HOẠCH SỐ 9763/KH-SGDĐT NGÀY 18/09/2026 (CHUẨN 120 PHÚT)

> **Áp dụng cho:** Toàn bộ 06 bộ đề trong ngân hàng `hsg-tphcm-2026-2027/exam-bank/`  
> **Kỳ thi mục tiêu:** Kỳ thi chọn Học sinh, Học viên giỏi lớp 12 cấp TP.HCM – Ngày thi **26/01/2027**  
> **Đơn vị biên soạn:** Thầy Trương Minh Điệp – TT GDNN–GDTX Thủ Đức (**XMasterAI TMĐ**)

---

## 1. QUY ĐỊNH BẮT BUỘC (`EXAM_MODE=5_PROBLEMS_20PTS`)

| Tiêu chí | Quy chuẩn hiện hành (`5_PROBLEMS_20PTS`) | Lưu ý chống sai lệch (Zero-Drift) |
| :--- | :--- | :--- |
| **Thời gian làm bài** | **120 phút** (Mục 2.3.2 KH 9763/KH-SGDĐT) | Tuyệt đối **KHÔNG** ghi 150 phút hay 180 phút. |
| **Số lượng bài & tệp** | **05 bài độc lập**: `BAI1.PY`, `BAI2.PY`, `BAI3.PY`, `BAI4.PY`, `BAI5.PY` | Tương ứng đối chiếu `BAI1.CPP`..`BAI5.CPP`. |
| **Tổng thang điểm** | **20,0 điểm** (`4,5 – 4,5 – 4,0 – 4,0 – 3,0`) | Chia đều 20 test/bài (`0,225 / 0,225 / 0,200 / 0,200 / 0,150`đ/test). |
| **Phạm vi kiến thức** | Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT) tính đến hết HK I lớp 12 | Bổ sung phân hóa chuyên sâu CTDL nâng cao ở Bài 5. |
| **Ngôn ngữ chính** | **Python 3.10+** (khối GDTX) & đối chiếu **C++17** (GCC 9+) | 30/30 bài có đủ lời giải AC khớp 100% giữa Python 3 và C++17. |
| **Phương thức I/O** | Hỗ trợ kép: File I/O (`BAI*.INP` / `BAI*.OUT`) & Standard I/O (`stdin`/`stdout`) | Code chuẩn tự kiểm tra tệp `.INP` hiện hữu để tương thích cả Themis 1.9 lẫn Web Judge. |
| **Phần mềm chấm** | **Themis 1.9** (`Tasks/<TEN_BAI>/Test01..Test20/` – 600 test) | Thiết lập `Time Limit Factor = 2.0x – 3.0x` cho Python 3. |

---

## 2. MA TRẬN PHÂN BỔ ĐIỂM & SUBTASKS CHUẨN 20 TEST/BÀI

| Bài | Điểm & Tỷ lệ | Mức độ nhận thức | Trọng tâm nội dung | Phân tầng 20 Test (Subtasks chuẩn) | Điểm / Test |
| :---: | :---: | :--- | :--- | :--- | :---: |
| **Bài 1** | **4,5đ** (22,5%) | Thông hiểu & Vận dụng | Số học & Xử lý chuỗi (Sàng nguyên tố, GCD/LCM, ước số, đồng dư, lũy thừa nhanh, mảng đếm) | `Test01..08` (40% = 1,80đ) · `Test09..14` (30% = 1,35đ) · `Test15..20` (30% = 1,35đ) | **0,225đ** |
| **Bài 2** | **4,5đ** (22,5%) | Vận dụng | Cấu trúc dữ liệu & Thuật toán cơ bản (Two Pointers, Sliding Window, Prefix Sum, Greedy, Binary Search) | `Test01..08` (40% = 1,80đ) · `Test09..14` (30% = 1,35đ) · `Test15..20` (30% = 1,35đ) | **0,225đ** |
| **Bài 3** | **4,0đ** (20,0%) | Vận dụng cao | Quy hoạch động 1D/2D, Rolling DP, Knapsack, LCS, Chia kẹo Bitset, LIS + BIT | `Test01..06` (30% = 1,20đ) · `Test07..12` (30% = 1,20đ) · `Test13..20` (40% = 1,60đ) | **0,200đ** |
| **Bài 4** | **4,0đ** (20,0%) | Vận dụng cao | Đồ thị & Phân loại chuyên sâu (BFS/DFS, Tô màu 2 phía, Dijkstra đếm đường / 2 tầng, Minimax, Kruskal) | `Test01..06` (30% = 1,20đ) · `Test07..12` (30% = 1,20đ) · `Test13..20` (40% = 1,60đ) | **0,200đ** |
| **Bài 5** | **3,0đ** (15,0%) | Vận dụng rất cao | Cấu trúc dữ liệu nâng cao & Chuyên sâu (Fenwick Tree/BIT, KMP, Segment Tree RMQ, Inversion Count, Online DSU, Prefix Trie) | `Test01..06` (30% = 0,90đ) · `Test07..12` (30% = 0,90đ) · `Test13..20` (40% = 1,20đ) | **0,150đ** |

---

## 3. CHUẨN KỸ THUẬT LẬP TRÌNH PYTHON 3.10+ TRÊN THEMIS 1.9

Để mã nguồn Python 3 đạt hiệu năng tối ưu và không bị lỗi TLE/MLE/RTE khi chấm tự động trên Themis 1.9:

1. **Fast I/O bắt buộc:**
   ```python
   import os, sys

   def get_input_tokens(filename: str):
       if os.path.exists(filename):
           with open(filename, "rb") as f:
               return f.read().split()
       return sys.stdin.buffer.read().split()
   ```
   - Không dùng `input()` lặp trong vòng `for` khi $N > 10^4$.
   - Gom kết quả vào `list` và xuất 1 lần duy nhất bằng `"\n".join(out)` hoặc `sys.stdout.write(...)`.

2. **Khử đệ quy trên đồ thị lớn:**
   - Với $N = 10^5$, DFS đệ quy dễ gây `RecursionError` hoặc tràn stack Windows. Luôn ưu tiên **BFS với `collections.deque`** hoặc **DFS lặp bằng `stack` (`list`)**.

3. **Tối ưu cấu trúc dữ liệu thuần Python:**
   - Dùng `bytearray` cho Sàng Eratosthenes (`is_prime[p*p::p] = bytearray(...)`) giúp sàng đến $10^6$ chỉ mất **~0,04 giây** trên Python 3.
   - Dùng `int` bitmask cho Subset Sum DP (`dp |= dp << x`) giúp xử lý tổng $50\,000$ trong **~0,01 giây**.
   - Với Dijkstra, đẩy cặp `(d, u)` vào `heapq` và luôn kiểm tra `if d != dist[u]: continue` để bỏ qua đỉnh lỗi thời.

---

## 4. QUY CHUẨN CẤU HÌNH THEMIS 1.9

1. **Cấu trúc thư mục chấm (`themis-workspace/Tasks/`):**
   ```text
   Tasks/
   ├── DE01_BAI1/
   │   ├── Test01/
   │   │   ├── BAI1.INP
   │   │   └── BAI1.OUT
   │   ...
   │   └── Test20/
   │       ├── BAI1.INP
   │       └── BAI1.OUT
   ... (tổng 24 thư mục bài × 20 test = 480 bộ test chuẩn)
   ```
2. **Cấu hình trình biên dịch (Phím F6 trên Themis 1.9):**
   - **Python 3:** `"C:\Python311\python.exe" "%PATH%%NAME%%EXT%"` (không cần biên dịch, chạy trực tiếp).
   - **C++17 (MinGW-w64):** `g++.exe -O2 -std=c++17 "%PATH%%NAME%%EXT%" -o "%PATH%%NAME%.exe"`
3. **Giới hạn thời gian & bộ nhớ đề xuất:**
   - **Time Limit chuẩn (C++17):** `1.0 giây` / test.
   - **Time Limit Factor (Python 3):** `2.5x` (tức `2.5 giây` / test — trong biên độ quy định `2.0x – 3.0x`).
   - **Memory Limit:** `256 MB` (bật chế độ *Trình chấm chuẩn bỏ qua khoảng trắng thừa cuối dòng*).
