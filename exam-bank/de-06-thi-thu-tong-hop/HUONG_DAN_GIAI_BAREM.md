# HƯỚNG DẪN GIẢI & BAREM CHẤM ĐIỂM – ĐỀ THI THỬ TỔNG HỢP SỐ 06
## CHUẨN KỲ THI CHÍNH THỨC HSG TIN HỌC 12 TP.HCM – NGÀY 26/01/2027 (20,0 ĐIỂM)

---

## BÀI 1: MẬT MÃ NGUYÊN TỐ ĐỐI XỨNG (4,5 điểm)

### 1. Phân tích thuật toán
- Đặt giới hạn sàng là $M = 10^6$ (lưu ý mọi số $p \le 10^6$ khi đảo chữ số đều $\le 999\,999 < 10^6$, ngoại trừ $p = 10^6$ không nguyên tố).
- Chạy **Sàng Eratosthenes** trên `bytearray(M + 1)`.
- Duyệt `p` từ `2` đến `M`: nếu `is_prime[p]` đúng, tính số đảo ngược `rev` bằng vòng lặp số học (hoặc `int(str(p)[::-1])`) và kiểm tra `is_prime[rev]`. Đánh dấu cộng dồn vào mảng `pref[p]`.
- Trả lời mỗi truy vấn $[L, R]$ trong $O(1)$: `pref[R] - pref[L - 1]`.

### 2. Độ phức tạp
- **Thời gian:** $O(M \log \log M + Q)$.
- **Bộ nhớ:** $O(M)$.

### 3. Barem chấm điểm (4,5 điểm = 20 test $\times$ 0,225đ)
- Subtask 1 (`Test01..Test08`): **1,80đ** | Subtask 2 (`Test09..Test14`): **1,35đ** | Subtask 3 (`Test15..Test20`): **1,35đ**.

---

## BÀI 2: TRẠM SẠC XE ĐIỆN THÔNG MINH (4,5 điểm)

### 1. Phân tích thuật toán
- Sắp xếp dãy tọa độ $X$ tăng dần.
- Hàm kiểm tra `ok(dist)`: đặt trạm đầu tiên tại $X_0$; duyệt lần lượt các tọa độ tiếp theo, mỗi khi $X_i - \text{last} \ge \text{dist}$ thì đặt thêm một trạm mới (`cnt += 1, last = X_i`). Trả về `cnt >= K`.
- Chặt nhị phân `dist` trên đoạn `[0, X[N-1] - X[0]]` để tìm `dist` **lớn nhất** mà `ok(dist)` đúng.

### 2. Độ phức tạp
- **Thời gian:** $O(N \log(\max X))$.
- **Bộ nhớ:** $O(N)$.

### 3. Barem chấm điểm (4,5 điểm = 20 test $\times$ 0,225đ)
- Subtask 1 (`Test01..Test08`): **1,80đ** | Subtask 2 (`Test09..Test14`): **1,35đ** | Subtask 3 (`Test15..Test20`): **1,35đ**.

---

## BÀI 3: DÃY CON TĂNG CHẶT CỰC ĐẠI (4,0 điểm)

### 1. Phân tích thuật toán
- **Subtask 1–2 ($N \le 2\,000$ – ăn ngay 3,0đ):**
  `dp_len[i] = 1 + max(dp_len[j])`, `dp_sum[i] = A[i] + max(dp_sum[j])` với mọi $j < i$ và $A_j < A_i$.
- **Subtask 3 ($N \le 10^5$ – trọn 5,0đ):**
  - **Nén tọa độ (Coordinate Compression):** Sắp xếp tập giá trị phân biệt `vals = sorted(set(A))`, ánh xạ mỗi `A[i]` về hạng `r = bisect_left(vals, A[i]) + 1` ($1 \le r \le U$).
  - Dùng **2 cây Fenwick (Binary Indexed Tree)** quản lý `max` trên tiền tố:
    - `bit_len`: lưu độ dài lớn nhất kết thúc tại hạng $\le r$;
    - `bit_sum`: lưu tổng lớn nhất kết thúc tại hạng $\le r$.
  - Với mỗi phần tử `x` (hạng `r`):
    - `cur_len = query_max(bit_len, r - 1) + 1`
    - `cur_sum = query_max(bit_sum, r - 1) + x`
    - Cập nhật `bit_len` tại `r` với `cur_len`, `bit_sum` tại `r` với `cur_sum`.
  - Kết quả là `max` toàn mảng của `cur_len` và `cur_sum`.
  - *(Ghi chú: Cả hai cây Fenwick chỉ cần thao tác cập nhật tăng đơn điệu và truy vấn tiền tố `[1..r-1]`, nên hoàn toàn chính xác và siêu nhanh!)*

### 2. Độ phức tạp
- **Thời gian:** $O(N \log N)$ ($\approx 0{,}18$s trên Python 3 cho $N = 10^5$).
- **Bộ nhớ:** $O(N)$.

### 3. Barem chấm điểm (4,0 điểm = 20 test $\times$ 0,200đ)
- Subtask 1 (`Test01..Test06`): **1,20đ** | Subtask 2 (`Test07..Test12`): **1,20đ** | Subtask 3 (`Test13..Test20`): **1,60đ**.

---

## BÀI 4: HÀNH LANG AN TOÀN MỘT VÉ GIẢM NỬA (4,0 điểm)

### 1. Phân tích thuật toán
- Mô hình hóa bằng **đồ thị trạng thái 2 tầng** (mã hóa trạng thái `(u, used)` thành một số nguyên `state = (u << 1) | used`, với `used = 0` là chưa dùng vé và `used = 1` là đã dùng vé):
  - Xuất phát từ `(1, 0)` với `dist[2] = 0`.
  - Với mỗi cạnh $(u \to v, w)$:
    - Nếu `used == 0`:
      1. Không dùng vé: chuyển sang `(v, 0)` với chi phí `d + w`;
      2. Dùng vé trên cạnh này: chuyển sang `(v, 1)` với chi phí `d + (w >> 1)`.
    - Nếu `used == 1`:
      1. Chỉ đi bình thường: chuyển sang `(v, 1)` với chi phí `d + w`.
- Chạy **Dijkstra** với `heapq` (Python) / `priority_queue` (C++17).
- Đáp án là `min(dist[N, 0], dist[N, 1])` (hoặc `-1` nếu bằng `INF`).

### 2. Độ phức tạp
- **Thời gian:** $O((N + M) \log N)$.
- **Bộ nhớ:** $O(N + M)$.

### 3. Barem chấm điểm (4,0 điểm = 20 test $\times$ 0,200đ)
- Subtask 1 (`Test01..Test06`): **1,20đ** | Subtask 2 (`Test07..Test12`): **1,20đ** | Subtask 3 (`Test13..Test20`): **1,60đ**.

---

## BÀI 5: BỘ MÁY GỢI Ý TỪ KHÓA TỐC ĐỘ CAO (3,0 điểm)

### 1. Phân tích thuật toán
- Xây dựng **Cây tiền tố (Trie)** với mỗi nút lưu `cnt[u]` (số từ đi qua nút `u`) và `max_len[u]` (độ dài từ lớn nhất đi qua nút `u`).
- Khi chèn từ khóa `w` (độ dài `lw`), trên mỗi nút dọc đường đi cộng `cnt[u] += 1` và cập nhật `max_len[u] = max(max_len[u], lw)`.
- Với mỗi truy vấn tiền tố `p`, đi theo nhánh tương ứng trên Trie; nếu dừng giữa chừng in `0 0`, ngược lại in `cnt[u] max_len[u]`.

### 2. Độ phức tạp & Barem (3,0 điểm = 20 test × 0,150đ)
- **Thời gian:** $O(\sum |W| + \sum |P|)$ | **Bộ nhớ:** $O(\sum |W|)$.
- Subtask 1 (`Test01..06`): **0,90đ** | Subtask 2 (`Test07..12`): **0,90đ** | Subtask 3 (`Test13..20`): **1,20đ**.
