# HƯỚNG DẪN GIẢI & BAREM CHẤM ĐIỂM – ĐỀ SỐ 02
## HSG TIN HỌC 12 TP.HCM – CHUẨN 120 PHÚT (20,0 ĐIỂM)

---

## BÀI 1: MÃ ĐỐI XỨNG & ƯỚC CHUNG LỚN NHẤT (4,5 điểm)

### 1. Phân tích thuật toán
- Với mỗi xâu $S$, đếm tần suất `cnt[c]` của 26 chữ cái thường (`a`–`z`).
- Để tạo xâu đối xứng dài nhất:
  - Mỗi ký tự có tần suất `f` đóng góp phần chẵn `(f // 2) * 2` vào hai nửa đối xứng;
  - Nếu tồn tại ít nhất một ký tự có `f` lẻ, ta có thể đặt thêm đúng **1 ký tự** vào chính giữa (`+1`).
- Tính `G = 0`; với mỗi `f > 0`, cập nhật `G = math.gcd(G, f)`.

### 2. Độ phức tạp
- **Thời gian:** $O(\sum |S| + 26T)$.
- **Bộ nhớ:** $O(1)$ ngoài bộ đệm đọc xâu.

### 3. Barem chấm điểm (4,5 điểm = 20 test $\times$ 0,225đ)
- Subtask 1 (`Test01..Test08`): **1,80đ** | Subtask 2 (`Test09..Test14`): **1,35đ** | Subtask 3 (`Test15..Test20`): **1,35đ**.

---

## BÀI 2: LẬP LỊCH HỘI THẢO STEM (4,5 điểm)

### 1. Phân tích thuật toán
- Đây là bài toán kinh điển **Activity Selection**.
- Sắp xếp tất cả các khoảng $[s_i, e_i]$ theo thời điểm kết thúc $e_i$ tăng dần.
- Duyệt danh sách đã sắp xếp, lưu thời điểm kết thúc `last_end = -1` của chuyên đề gần nhất được chọn. Nếu $s_i \ge \text{last\_end}$, chọn chuyên đề $i$, tăng biến đếm lên 1 và đặt `last_end = e_i`.
- Chứng minh bằng phép đổi chỗ (Exchange Argument): luôn tồn tại phương án tối ưu chứa khoảng kết thúc sớm nhất.

### 2. Độ phức tạp
- **Thời gian:** $O(N \log N)$.
- **Bộ nhớ:** $O(N)$.

### 3. Barem chấm điểm (4,5 điểm = 20 test $\times$ 0,225đ)
- Subtask 1 (`Test01..Test08`): **1,80đ** | Subtask 2 (`Test09..Test14`): **1,35đ** | Subtask 3 (`Test15..Test20`): **1,35đ**.

---

## BÀI 3: BALO THIẾT BỊ PHÒNG LAB (4,0 điểm)

### 1. Phân tích thuật toán
- Gọi `dp[c]` là tổng giá trị lớn nhất khi dùng tổng khối lượng đúng bằng (hoặc không quá) `c` ($0 \le c \le W$).
- Khởi tạo `dp = [0] * (W + 1)`.
- Với mỗi thiết bị $(w, v)$: nếu $w \le W$, duyệt **ngược** `c` từ `W` về `w`:
  `dp[c] = max(dp[c], dp[c - w] + v)`.
- Duyệt ngược đảm bảo mỗi thiết bị chỉ được chọn tối đa 1 lần (0/1 Knapsack). Kết quả là `dp[W]`.

### 2. Độ phức tạp
- **Thời gian:** $O(N \cdot W)$ ($\le 2 \cdot 10^6$ phép toán; chạy $< 0{,}25$s trên Python 3).
- **Bộ nhớ:** $O(W)$.

### 3. Barem chấm điểm (4,0 điểm = 20 test $\times$ 0,200đ)
- Subtask 1 (`Test01..Test06`): **1,20đ** | Subtask 2 (`Test07..Test12`): **1,20đ** | Subtask 3 (`Test13..Test20`): **1,60đ**.

---

## BÀI 4: ĐƯỜNG GIAO HÀNG NHANH NHẤT (4,0 điểm)

### 1. Phân tích thuật toán
- Khởi tạo `dist[1..N] = INF`, `ways[1..N] = 0`; đặt `dist[1] = 0`, `ways[1] = 1`.
- Dùng thuật toán **Dijkstra** với hàng đợi ưu tiên (`heapq` trong Python, `priority_queue` trong C++):
  - Lấy cặp `(d, u)` nhỏ nhất; nếu `d > dist[u]` thì bỏ qua.
  - Với mỗi cạnh $(u \to v, w)$, đặt `nd = d + w`:
    - Nếu `nd < dist[v]`: cập nhật `dist[v] = nd`, `ways[v] = ways[u]`, đẩy `(nd, v)` vào heap.
    - Nếu `nd == dist[v]`: cập nhật `ways[v] = (ways[v] + ways[u]) % MOD` (không cần đẩy lại vào heap).
- Kết thúc: nếu `dist[N] == INF` in `-1`, ngược lại in `dist[N]` và `ways[N]`.

### 2. Độ phức tạp & Lưu ý bẫy
- **Thời gian:** $O((N + M) \log N)$.
- **Bộ nhớ:** $O(N + M)$.
- **Bẫy thường gặp:** Đẩy lại vào heap khi `nd == dist[v]` gây nhân bản số cách sai và TLE; tràn số `dist` trong C++ nếu dùng `int` thay vì `long long`.

### 3. Barem chấm điểm (4,0 điểm = 20 test $\times$ 0,200đ)
- Subtask 1 (`Test01..Test06`): **1,20đ** | Subtask 2 (`Test07..Test12`): **1,20đ** | Subtask 3 (`Test13..Test20`): **1,60đ**.

---

## BÀI 5: KHỚP MẪU CHUỖI TỐC ĐỘ CAO (3,0 điểm)

### 1. Phân tích thuật toán
- Dựng mảng hàm tiền tố `pi[0..m-1]` của mẫu $P$ bằng thuật toán **KMP** trong $O(|P|)$.
- Quét chuỗi văn bản $T$ với con trỏ khớp `j`; mỗi khi `j == m`, ghi nhận vị trí `pos = i - m + 2`, cập nhật `cnt`, `first_pos`, `last_pos` và nhảy `j = pi[j - 1]` để tìm tiếp các vị trí gối nhau.

### 2. Độ phức tạp & Barem (3,0 điểm = 20 test × 0,150đ)
- **Thời gian:** $O(|T| + |P|)$ | **Bộ nhớ:** $O(|P|)$.
- Subtask 1 (`Test01..06`): **0,90đ** | Subtask 2 (`Test07..12`): **0,90đ** | Subtask 3 (`Test13..20`): **1,20đ**.
