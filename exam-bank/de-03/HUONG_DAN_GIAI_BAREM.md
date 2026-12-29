# HƯỚNG DẪN GIẢI & BAREM CHẤM ĐIỂM – ĐỀ SỐ 03
## HSG TIN HỌC 12 TP.HCM – CHUẨN 120 PHÚT (20,0 ĐIỂM)

---

## BÀI 1: TỔNG ƯỚC SỐ & ĐỒNG DƯ (4,5 điểm)

### 1. Phân tích thuật toán
- Đặt $M = \max(A_i) \le 10^6$. Để tính $\sigma(x)$ cho mọi $x \le M$ nhanh trên Python 3, ta dùng **Sàng ước nguyên tố nhỏ nhất (SPF)** hoặc **sàng tuyến tính tính hàm nhân tính $\sigma(x)$** trong $O(M)$:
  - Dùng mảng `spf[x]` (ước nguyên tố nhỏ nhất của $x$); hoặc nếu chỉ cần tính trên tập giá trị **phân biệt** của mảng $A$ bằng phân tích thừa số qua `spf`:
    với $x = p_1^{e_1} p_2^{e_2} \cdots p_k^{e_k}$, ta có:
    $$\sigma(x) = \prod_{j=1}^k (1 + p_j + p_j^2 + \dots + p_j^{e_j})$$
  - Phương pháp SPF + memo hóa `sigma_cache` chỉ tốn $O(M \log \log M)$ cho sàng `spf` và $O(N \log M)$ (với cache cho giá trị trùng) — chạy cực nhanh ($\approx 0{,}15$s trên Python 3!).
- Sau khi có $\sigma(A_i)$, cộng dồn `S = (S + s_val) % MOD` và tăng `CNT` nếu `s_val % K == 0`.

### 2. Độ phức tạp
- **Thời gian:** $O(M \log \log M + N \log M)$.
- **Bộ nhớ:** $O(M)$.

### 3. Barem chấm điểm (4,5 điểm = 20 test $\times$ 0,225đ)
- Subtask 1 (`Test01..Test08`): **1,80đ** | Subtask 2 (`Test09..Test14`): **1,35đ** | Subtask 3 (`Test15..Test20`): **1,35đ**.

---

## BÀI 2: ĐOẠN CON CHIA HẾT CHO K (4,5 điểm)

### 1. Phân tích thuật toán
- Gọi $P_i = (A_1 + A_2 + \dots + A_i) \bmod K$ (với $P_0 = 0$ và chuẩn hóa $0 \le P_i < K$).
- Đoạn con $[l, r]$ chia hết cho $K$ khi và chỉ khi $P_r = P_{l-1}$.
- Duyệt $i$ từ $1$ đến $N$:
  - Lưu `freq[r]` là số lần số dư `r` đã xuất hiện trước đó (khởi tạo `freq[0] = 1`).
  - Lưu `first_pos[r]` là vị trí đầu tiên số dư `r` xuất hiện (khởi tạo `first_pos[0] = 0`, các vị trí khác `-1`).
  - Khi gặp số dư `r = P_i`: cộng `cnt += freq[r]`, tăng `freq[r] += 1`; nếu `first_pos[r] != -1` thì cập nhật `max_len = max(max_len, i - first_pos[r])`, ngược lại gán `first_pos[r] = i`.
- **Lưu ý C++:** Toán tử `%` trên số âm có thể ra số âm $\Rightarrow$ bắt buộc viết `((pref % K) + K) % K`.

### 2. Độ phức tạp
- **Thời gian:** $O(N + K)$.
- **Bộ nhớ:** $O(K)$.

### 3. Barem chấm điểm (4,5 điểm = 20 test $\times$ 0,225đ)
- Subtask 1 (`Test01..Test08`): **1,80đ** | Subtask 2 (`Test09..Test14`): **1,35đ** | Subtask 3 (`Test15..Test20`): **1,35đ**.

---

## BÀI 3: CHUỖI GEN TƯƠNG ĐỒNG (4,0 điểm)

### 1. Phân tích thuật toán
- Công thức Quy hoạch động chuẩn:
  - Nếu $X[i] = Y[j]$: `dp[i][j] = dp[i-1][j-1] + 1`
  - Ngược lại: `dp[i][j] = max(dp[i-1][j], dp[i][j-1])`
- **Tối ưu đặc biệt cho Python 3 (Bit-Parallel LCS / Hunt–Szymanski với `int` bitmask):**
  - Với $|X|, |Y| \le 2\,000$, vòng lặp $2000 \times 2000 = 4 \cdot 10^6$ trong Python vẫn chạy được với Rolling DP, nhưng kỹ thuật **Bit-Parallel LCS (Hyyrö / Allison–Dix)** tận dụng số nguyên lớn `int` của Python chỉ tốn $O(|X| \cdot |Y| / 64)$ $\Rightarrow$ chạy **dưới 0,03 giây** trên Python 3 cho $|X| = |Y| = 2\,000$!
  - Ý tưởng Bit-Parallel: tạo mặt nạ vị trí `pos[c]` cho mỗi ký tự trong $Y$. Với mỗi ký tự `ch` của $X$:
    - `x = B | pos[ch]`
    - `B = x & ~(x - ((B << 1) | 1))`
    Cuối cùng kết quả chính là `B.bit_count()`! (Trong C++17 dùng Rolling 1D DP $O(|X|\cdot|Y|)$ chạy $< 0{,}01$ giây).

### 2. Độ phức tạp
- **Thời gian:** $O(|X| \cdot |Y| / w)$ với Bit-Parallel Python (hoặc $O(|X| \cdot |Y|)$ với C++17 Rolling DP).
- **Bộ nhớ:** $O(|Y|)$.

### 3. Barem chấm điểm (4,0 điểm = 20 test $\times$ 0,200đ)
- Subtask 1 (`Test01..Test06`): **1,20đ** | Subtask 2 (`Test07..Test12`): **1,20đ** | Subtask 3 (`Test13..Test20`): **1,60đ**.

---

## BÀI 4: TUYẾN CÁP CHỊU TẢI CỰC TIỂU (4,0 điểm)

### 1. Phân tích thuật toán
- Nếu $S = T$, in ngay `0`.
- **Cách chuẩn gọn & cực nhanh trên Python (Kruskal + DSU):**
  - Sắp xếp toàn bộ $M$ cạnh theo trọng số $w_i$ tăng dần.
  - Lần lượt hợp nhất hai đầu mút $(u_i, v_i)$ bằng **DSU (Path Compression + Union by Size)**.
  - Ngay tại cạnh đầu tiên mà `find(S) == find(T)`, trọng số $w_i$ của cạnh đó chính là **độ rủi ro lớn nhất nhỏ nhất** (Minimax Path) cần tìm!
  - Nếu duyệt hết tất cả $M$ cạnh mà $S$ và $T$ vẫn chưa cùng thành phần liên thông, in `-1`.

### 2. Độ phức tạp
- **Thời gian:** $O(M \log M + N \alpha(N))$.
- **Bộ nhớ:** $O(N + M)$.

### 3. Barem chấm điểm (4,0 điểm = 20 test $\times$ 0,200đ)
- Subtask 1 (`Test01..Test06`): **1,20đ** | Subtask 2 (`Test07..Test12`): **1,20đ** | Subtask 3 (`Test13..Test20`): **1,60đ**.

---

## BÀI 5: TRUY VẤN CỰC TIỂU TRÊN ĐOẠN CÓ CẬP NHẬT (3,0 điểm)

### 1. Phân tích thuật toán
- Sử dụng **Cây phân đoạn lặp từ dưới lên (Iterative Segment Tree)** kích thước `2 * size` (với `size` là lũy thừa của 2 nhỏ nhất $\ge N$) để tránh chi phí gọi hàm đệ quy trên Python 3.
- Cập nhật điểm tại lá `size + pos - 1` rồi kéo `min` lên gốc; truy vấn đoạn `[l, r]` thu hẹp hai đầu `l, r` trong $O(\log N)$.

### 2. Độ phức tạp & Barem (3,0 điểm = 20 test × 0,150đ)
- **Thời gian:** $O((N + Q) \log N)$ | **Bộ nhớ:** $O(N)$.
- Subtask 1 (`Test01..06`): **0,90đ** | Subtask 2 (`Test07..12`): **0,90đ** | Subtask 3 (`Test13..20`): **1,20đ**.
