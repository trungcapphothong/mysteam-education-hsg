# HƯỚNG DẪN GIẢI & BAREM CHẤM ĐIỂM – ĐỀ SỐ 04
## HSG TIN HỌC 12 TP.HCM – CHUẨN 120 PHÚT (20,0 ĐIỂM)

---

## BÀI 1: MÃ HÓA LŨY THỪA NHANH (4,5 điểm)

### 1. Phân tích thuật toán
- Sử dụng thuật toán **Lũy thừa nhị phân (Binary Exponentiation)**:
  - Trong Python 3, hàm dựng sẵn `pow(a, b, m)` được viết bằng C và tuân thủ chính xác quy ước `pow(0, 0, m) == 1 % m`.
  - Trong C++17, trước khi nhân cần giảm `a %= m`, khởi tạo `res = 1 % m` (rất quan trọng khi $m = 1$!). Vì $m \le 10^9$ nên `(a * a) % m` không vượt quá $10^{18}$, an toàn trong `unsigned long long` / `long long`.

### 2. Độ phức tạp
- **Thời gian:** $O(Q \log b)$.
- **Bộ nhớ:** $O(1)$.

### 3. Barem chấm điểm (4,5 điểm = 20 test $\times$ 0,225đ)
- Subtask 1 (`Test01..Test08`): **1,80đ** | Subtask 2 (`Test09..Test14`): **1,35đ** | Subtask 3 (`Test15..Test20`): **1,35đ**.

---

## BÀI 2: CỬA SỔ NĂNG LƯỢNG TỐI ƯU (4,5 điểm)

### 1. Phân tích thuật toán
- Vì mọi phần tử $A_i > 0$, tổng của cửa sổ `[l, r]` tăng đơn điệu khi mở rộng `r` và giảm đơn điệu khi tăng `l` $\Rightarrow$ áp dụng **Sliding Window** $O(N)$:
  - **Tìm `MIN_LEN` (tổng $\ge S$):** Mở rộng `r` từ `0` đến `N - 1`, cộng `cur += A[r]`. Chừng nào `cur >= S`, cập nhật `min_len = min(min_len, r - l + 1)`, trừ `cur -= A[l]` và tăng `l += 1`. Nếu không cập nhật lần nào, `min_len = 0`.
  - **Tìm `CNT_LE` (tổng $\le S$):** Mở rộng `r` từ `0` đến `N - 1`, cộng `cur += A[r]`. Chừng nào `cur > S`, trừ `cur -= A[l]` và tăng `l += 1`. Mọi đoạn con kết thúc tại `r` bắt đầu từ `[l..r]` đều hợp lệ $\Rightarrow$ cộng `cnt_le += (r - l + 1)`.

### 2. Độ phức tạp
- **Thời gian:** $O(N)$.
- **Bộ nhớ:** $O(N)$.

### 3. Barem chấm điểm (4,5 điểm = 20 test $\times$ 0,225đ)
- Subtask 1 (`Test01..Test08`): **1,80đ** | Subtask 2 (`Test09..Test14`): **1,35đ** | Subtask 3 (`Test15..Test20`): **1,35đ**.

---

## BÀI 3: CHIA GÓI HỌC BỔNG CÂN BẰNG (4,0 điểm)

### 1. Phân tích thuật toán
- Gọi $T = \sum_{i=1}^N A_i$ và $\text{half} = \lfloor T / 2 \rfloor$.
- Bài toán tương đương tìm tổng tập con $s \le \text{half}$ lớn nhất có thể tạo được từ mảng $A$.
- **Bitset DP cực tốc:**
  - Python 3: khởi tạo `dp = 1` (bit thứ `s` bật nếu tạo được tổng `s`). Với mỗi `x` trong $A$: `dp |= (dp << x)`. Dùng mặt nạ `mask = (1 << (half + 1)) - 1` để cắt bỏ bit $> \text{half}$: `dp &= mask`. Khi đó tổng lớn nhất đạt được chính là `best = dp.bit_length() - 1`!
  - C++17: dùng `std::bitset<25005> dp; dp[0] = 1; for (int x : a) dp |= (dp << x);` rồi quét ngược từ `half` về `0`.
- Đáp án: `DIFF = T - 2 * best`, `SMALLER_SUM = best`.

### 2. Độ phức tạp
- **Thời gian:** $O(N \cdot T / 64)$ ($\approx 0{,}01$ giây trên cả Python 3 lẫn C++17!).
- **Bộ nhớ:** $O(T / 8)$ bytes.

### 3. Barem chấm điểm (4,0 điểm = 20 test $\times$ 0,200đ)
- Subtask 1 (`Test01..Test06`): **1,20đ** | Subtask 2 (`Test07..Test12`): **1,20đ** | Subtask 3 (`Test13..Test20`): **1,60đ**.

---

## BÀI 4: PHÂN NHÓM ĐỐI KHÁNG (4,0 điểm)

### 1. Phân tích thuật toán
- Đồ thị chia được thành 2 nhóm không xung đột khi và chỉ khi nó là **đồ thị hai phía (Bipartite Graph)** (không chứa chu trình độ dài lẻ, kể cả tự khuyên $u = v$).
- Khởi tạo mảng `color[1..N] = -1`. Với mỗi đỉnh `i` chưa tô màu:
  - Tô `color[i] = 0`, chạy **BFS bằng `deque`**, đếm `c0` (số đỉnh màu 0) và `c1` (số đỉnh màu 1) trong thành phần liên thông này.
  - Khi xét cạnh $(u, v)$: nếu `color[v] == -1`, tô `color[v] = 1 - color[u]` và đẩy vào hàng đợi; nếu `color[v] == color[u]`, đồ thị không hai phía $\Rightarrow$ kết luận `NO` ngay lập tức!
  - Vì màu 0 và màu 1 của mỗi thành phần liên thông độc lập có thể hoán đổi cho nhau, số đỉnh tối đa đặt vào Bảng A là $\sum \max(c_0, c_1)$.

### 2. Độ phức tạp
- **Thời gian:** $O(N + M)$.
- **Bộ nhớ:** $O(N + M)$.

### 3. Barem chấm điểm (4,0 điểm = 20 test $\times$ 0,200đ)
- Subtask 1 (`Test01..Test06`): **1,20đ** | Subtask 2 (`Test07..Test12`): **1,20đ** | Subtask 3 (`Test13..Test20`): **1,60đ**.

---

## BÀI 5: ĐẾM SỐ CẶP NGHỊCH THẾ (3,0 điểm)

### 1. Phân tích thuật toán
- Nén tọa độ các phần tử của mảng $A$ về miền hạng $[1..M]$.
- Duyệt từng phần tử `x` (hạng `r`): số phần tử đứng trước lớn hơn `x` chính là `seen - bit.sum(r)`. Cộng vào đáp án, sau đó cập nhật `bit.add(r, 1)`.

### 2. Độ phức tạp & Barem (3,0 điểm = 20 test × 0,150đ)
- **Thời gian:** $O(N \log N)$ | **Bộ nhớ:** $O(N)$.
- Subtask 1 (`Test01..06`): **0,90đ** | Subtask 2 (`Test07..12`): **0,90đ** | Subtask 3 (`Test13..20`): **1,20đ**.
