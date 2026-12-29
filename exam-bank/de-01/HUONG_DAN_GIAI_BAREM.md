# HƯỚNG DẪN GIẢI & BAREM CHẤM ĐIỂM – ĐỀ SỐ 01
## HSG TIN HỌC 12 TP.HCM – CHUẨN 120 PHÚT (20,0 ĐIỂM)

---

## BÀI 1: SỐ SIÊU NGUYÊN TỐ MẬT MÃ (4,5 điểm)

### 1. Phân tích thuật toán
- Đặt $M = \max R \le 10^6$. Dùng **Sàng Eratosthenes** trên `bytearray(M + 1)` đánh dấu toàn bộ số nguyên tố trong $[0, M]$.
- Tổng chữ số lớn nhất của một số $\le 10^6$ là $9 \times 6 = 54$, chỉ cần kiểm tra `is_prime[digit_sum(x)]` trực tiếp trên mảng sàng.
- Tính nhanh mảng `dsum[x] = dsum[x // 10] + x % 10` trong $O(M)$ (nhanh hơn nhiều so với ép kiểu chuỗi `str(x)` trong Python!).
- Xây dựng mảng cộng dồn `pref[x]` = số lượng số siêu nguyên tố mật mã trong $[1, x]$.
- Với mỗi truy vấn $[L, R]$, kết quả là `pref[R] - pref[L - 1]`.

### 2. Độ phức tạp
- **Thời gian:** $O(M \log \log M + Q)$ (chạy $\approx 0{,}12$ giây trên Python 3 cho $M = 10^6, Q = 10^5$).
- **Bộ nhớ:** $O(M)$.

### 3. Barem chấm điểm (4,5 điểm = 20 test $\times$ 0,225đ)
- Qua `Test01..Test08`: **1,80 điểm**
- Qua `Test09..Test14`: **+1,35 điểm** (tổng 3,15đ)
- Qua `Test15..Test20`: **+1,35 điểm** (tổng **4,50đ**)

---

## BÀI 2: CẶP CHỈ SỐ ỔN ĐỊNH (4,5 điểm)

### 1. Phân tích thuật toán
- Do điều kiện $|A_i - A_j| \le K$ có tính đối xứng, thứ tự ban đầu của mảng không ảnh hưởng đến số lượng cặp.
- Sắp xếp mảng $A$ tăng dần: $A_0 \le A_1 \le \dots \le A_{N-1}$.
- Dùng kỹ thuật **Hai con trỏ (Two Pointers)**: với mỗi chỉ số phải `r` từ `0` đến `N - 1`, tăng con trỏ trái `l` chừng nào `A[r] - A[l] > K`. Khi đó mọi chỉ số trong đoạn `[l, r - 1]` đều tạo cặp hợp lệ với `r` $\Rightarrow$ cộng thêm `r - l` vào đáp án.

### 2. Độ phức tạp & Lưu ý bẫy
- **Thời gian:** $O(N \log N)$ cho bước sắp xếp + $O(N)$ cho hai con trỏ.
- **Bộ nhớ:** $O(N)$.
- **Lưu ý C++:** Số cặp tối đa là $\frac{N(N-1)}{2} \approx 2 \cdot 10^{10}$, bắt buộc dùng `long long`.

### 3. Barem chấm điểm (4,5 điểm = 20 test $\times$ 0,225đ)
- Qua `Test01..Test08` ($N \le 2000$): **1,80 điểm**
- Qua `Test09..Test14` ($N \le 2 \cdot 10^4$): **+1,35 điểm**
- Qua `Test15..Test20` ($N \le 2 \cdot 10^5$): **+1,35 điểm** (tổng **4,50đ**)

---

## BÀI 3: HÀNH TRÌNH ROBOT THU NĂNG LƯỢNG (4,0 điểm)

### 1. Phân tích thuật toán
- Gọi:
  - `dp0[i][j]`: tổng năng lượng lớn nhất đi từ $(1, 1)$ đến $(i, j)$ **chưa** sử dụng bộ khuếch đại;
  - `dp1[i][j]`: tổng năng lượng lớn nhất đi từ $(1, 1)$ đến $(i, j)$ **đã** sử dụng bộ khuếch đại đúng 1 lần.
- Công thức truy hồi:
  - `prev0 = max(dp0[i-1][j], dp0[i][j-1])`
  - `prev1 = max(dp1[i-1][j], dp1[i][j-1])`
  - `dp0[i][j] = prev0 + A[i][j]`
  - `dp1[i][j] = max(prev1 + A[i][j], prev0 + 2 * A[i][j])`
- Khởi tạo tại $(1, 1)$: `dp0[1][1] = A[1][1]`, `dp1[1][1] = 2 * A[1][1]`.
- Vì được quyền dùng **tối đa 1 lần**, đáp án là `max(dp0[M][N], dp1[M][N])` (tránh sai khi toàn bộ ma trận âm!).
- Dùng **Rolling DP** chỉ lưu hàng hiện tại để tối ưu bộ nhớ $O(N)$ và tăng tốc vòng lặp Python.

### 2. Độ phức tạp
- **Thời gian:** $O(M \cdot N)$ ($\le 2{,}5 \cdot 10^5$ phép tính).
- **Bộ nhớ:** $O(N)$.

### 3. Barem chấm điểm (4,0 điểm = 20 test $\times$ 0,200đ)
- Qua `Test01..Test06`: **1,20 điểm**
- Qua `Test07..Test12`: **+1,20 điểm**
- Qua `Test13..Test20`: **+1,60 điểm** (tổng **4,00đ**)

---

## BÀI 4: MẠNG LƯỚI TRẠM PHÁT SÓNG THỦ ĐỨC (4,0 điểm)

### 1. Phân tích thuật toán
- Lưu đồ thị bằng danh sách kề `adj`.
- **Bước 1 (Tìm $C$ và $\text{MAX\_SZ}$):** Duyệt `u` từ `1` đến `N`. Nếu `u` chưa thăm, chạy **BFS bằng `deque`** để đếm kích thước `sz` của thành phần liên thông chứa `u`, cập nhật `C += 1` và `max_sz = max(max_sz, sz)`.
- **Bước 2 (Tìm $\text{DIST}(S, T)$):** Chạy BFS từ đỉnh `S` với mảng `dist` khởi tạo `-1`, `dist[S] = 0`. Dừng sớm ngay khi lấy được `T` (hoặc duyệt hết thành phần chứa `S`). Kết quả là `dist[T]`.

### 2. Độ phức tạp & Lưu ý Python
- **Thời gian:** $O(N + M)$.
- **Bộ nhớ:** $O(N + M)$.
- **Lưu ý:** Tuyệt đối dùng BFS (lặp) thay vì DFS đệ quy để không bị `RecursionError` trên đồ thị đường thẳng $N = 10^5$.

### 3. Barem chấm điểm (4,0 điểm = 20 test $\times$ 0,200đ)
- Qua `Test01..Test06`: **1,20 điểm**
- Qua `Test07..Test12`: **+1,20 điểm**
- Qua `Test13..Test20`: **+1,60 điểm** (tổng **4,00đ**)

---

## BÀI 5: TRUY VẤN TỔNG ĐOẠN CÓ CẬP NHẬT ĐIỂM (3,0 điểm)

### 1. Phân tích thuật toán
- Khởi tạo cây Fenwick (BIT) tuyến tính $O(N)$ từ mảng ban đầu $A$.
- Truy vấn `1 pos val`: tính `diff = val - A[pos]`, gán `A[pos] = val` và cập nhật `bit[i] += diff` dọc theo `i += i & -i`.
- Truy vấn `2 l r`: trả về `prefix(r) - prefix(l - 1)`.

### 2. Độ phức tạp & Barem (3,0 điểm = 20 test × 0,150đ)
- **Thời gian:** $O((N + Q) \log N)$ | **Bộ nhớ:** $O(N)$.
- Subtask 1 (`Test01..06`): **0,90đ** | Subtask 2 (`Test07..12`): **0,90đ** | Subtask 3 (`Test13..20`): **1,20đ**.
