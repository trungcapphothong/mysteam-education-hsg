# HƯỚNG DẪN GIẢI & BAREM CHẤM ĐIỂM – ĐỀ SỐ 05
## HSG TIN HỌC 12 TP.HCM – CHUẨN 120 PHÚT (20,0 ĐIỂM)

---

## BÀI 1: CHUẨN HÓA MẬT KHẨU & TẦN SUẤT (4,5 điểm)

### 1. Phân tích thuật toán
- **Phần 1 (`BEST_CHAR`, `MAX_FREQ`):** Dùng mảng `freq[128]` đếm tần suất từng ký tự trong $S$. Duyệt mã ASCII tăng dần từ `0` đến `127`: chỉ cập nhật `best_char` khi `freq[c] > max_freq` (dấu `>` nghiêm ngặt tự động ưu tiên mã ASCII nhỏ nhất khi bằng nhau!).
- **Phần 2 (`DISTINCT_K`):** Do tập ký tự chỉ gồm tối đa `62` ký tự (`0-9`, `A-Z`, `a-z`), nếu $K > 62$ thì kết quả chắc chắn là `0`. Với $K \le 62$, dùng **Sliding Window cố định độ dài $K$** kết hợp mảng đếm `win[128]` và biến `distinct` (số ký tự khác nhau hiện tại trong cửa sổ):
  - Thêm ký tự mới `c_in`: nếu `win[c_in] == 0` tăng `distinct += 1`, sau đó `win[c_in] += 1`.
  - Bỏ ký tự cũ `c_out`: `win[c_out] -= 1`, nếu `win[c_out] == 0` giảm `distinct -= 1`.
  - Mỗi khi `distinct == K` thì cộng thêm `1` vào `distinct_k`.

### 2. Độ phức tạp
- **Thời gian:** $O(N)$.
- **Bộ nhớ:** $O(1)$ (mảng cố định 128 phần tử).

### 3. Barem chấm điểm (4,5 điểm = 20 test $\times$ 0,225đ)
- Subtask 1 (`Test01..Test08`): **1,80đ** | Subtask 2 (`Test09..Test14`): **1,35đ** | Subtask 3 (`Test15..Test20`): **1,35đ**.

---

## BÀI 2: PHÂN BỔ MÁY CHỦ XỬ LÝ (4,5 điểm)

### 1. Phân tích thuật toán
- Hàm kiểm tra `can_split(limit)`: liệu có thể chia mảng $A$ thành $\le K$ đoạn liên tiếp sao cho tổng mỗi đoạn $\le \text{limit}$?
  - Duyệt tham lam từ trái sang phải, gom tối đa các phần tử vào đoạn hiện tại chừng nào `cur + a <= limit`; nếu vượt quá thì mở đoạn mới (`segs += 1`, `cur = a`). Trả về `segs <= K`.
- Vì `can_split(limit)` có tính đơn điệu (đúng với `limit` thì cũng đúng với mọi giá trị $> \text{limit}$), ta **Chặt nhị phân trên đoạn** `[max(A), sum(A)]` để tìm giá trị `limit` nhỏ nhất thỏa mãn.

### 2. Độ phức tạp
- **Thời gian:** $O(N \log(\sum A_i))$ ($\approx 48 \times 2 \cdot 10^5$ phép toán).
- **Bộ nhớ:** $O(N)$.

### 3. Barem chấm điểm (4,5 điểm = 20 test $\times$ 0,225đ)
- Subtask 1 (`Test01..Test08`): **1,80đ** | Subtask 2 (`Test09..Test14`): **1,35đ** | Subtask 3 (`Test15..Test20`): **1,35đ**.

---

## BÀI 3: ĐẾM ĐƯỜNG ĐI TRÁNH CHƯỚNG NGẠI VẬT (4,0 điểm)

### 1. Phân tích thuật toán
- Dùng mảng 1 chiều `dp[0..N-1]` đại diện cho hàng hiện tại (Rolling DP):
  - Khởi tạo `dp = [0] * N`; nếu ô `(0, 0)` là `.` thì `dp[0] = 1`, ngược lại in ngay `0`.
  - Duyệt từng hàng `i` từ `0` đến `M - 1`:
    - Nếu ô `(i, 0)` là `#` thì `dp[0] = 0`.
    - Với mỗi cột `j` từ `1` đến `N - 1`:
      - Nếu ô `(i, j)` là `#`: `dp[j] = 0`.
      - Ngược lại: `dp[j] = (dp[j] + dp[j - 1]) % MOD` (trong đó `dp[j]` cũ là từ ô trên xuống, `dp[j - 1]` mới là từ ô trái sang).
- Kết quả là `dp[N - 1]`.

### 2. Độ phức tạp
- **Thời gian:** $O(M \cdot N)$ ($\le 10^6$ phép toán; chạy $\approx 0{,}15$s trên Python 3).
- **Bộ nhớ:** $O(N)$.

### 3. Barem chấm điểm (4,0 điểm = 20 test $\times$ 0,200đ)
- Subtask 1 (`Test01..Test06`): **1,20đ** | Subtask 2 (`Test07..Test12`): **1,20đ** | Subtask 3 (`Test13..Test20`): **1,60đ**.

---

## BÀI 4: KẾT NỐI MẠNG CÁP QUANG LIÊN TRƯỜNG (4,0 điểm)

### 1. Phân tích thuật toán
- Nếu $N = 1$, in ngay `0 0`.
- Áp dụng **thuật toán Kruskal** kết hợp **DSU (Path Compression + Union by Size)**:
  - Sắp xếp $M$ cạnh theo trọng số $w$ tăng dần.
  - Duyệt từng cạnh $(u, v, w)$: nếu `union(u, v)` thành công (hai đỉnh chưa cùng cây), cộng `total += w`, cập nhật `max_edge = w`, tăng `picked += 1`. Dừng ngay khi `picked == N - 1`.
  - Theo tính chất Cây khung nhỏ nhất (Minimum Bottleneck Spanning Tree), mọi MST đều đạt giá trị cạnh lớn nhất nhỏ nhất có thể (`max_edge` chính là cạnh cuối cùng thêm vào Kruskal!).
  - Nếu kết thúc mà `picked < N - 1`, in `-1`.

### 2. Độ phức tạp
- **Thời gian:** $O(M \log M + N \alpha(N))$.
- **Bộ nhớ:** $O(N + M)$.

### 3. Barem chấm điểm (4,0 điểm = 20 test $\times$ 0,200đ)
- Subtask 1 (`Test01..Test06`): **1,20đ** | Subtask 2 (`Test07..Test12`): **1,20đ** | Subtask 3 (`Test13..Test20`): **1,60đ**.

---

## BÀI 5: KIỂM TRA LIÊN THÔNG ĐỘNG & KÍCH THƯỚC NHÓM (3,0 điểm)

### 1. Phân tích thuật toán
- Quản lý tập hợp rời nhau bằng **DSU** với mảng `parent[1..N]` và `size[1..N]`.
- Hàm `find(x)` viết dạng vòng lặp nén đường đi (`parent[x] = parent[parent[x]]`) để tránh đệ quy trên Python. Truy vấn loại `3 u` trả về `size[find(u)]` trong $O(\alpha(N))$.

### 2. Độ phức tạp & Barem (3,0 điểm = 20 test × 0,150đ)
- **Thời gian:** $O(Q \alpha(N))$ | **Bộ nhớ:** $O(N)$.
- Subtask 1 (`Test01..06`): **0,90đ** | Subtask 2 (`Test07..12`): **0,90đ** | Subtask 3 (`Test13..20`): **1,20đ**.
