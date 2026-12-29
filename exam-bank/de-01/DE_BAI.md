# SỞ GIÁO DỤC VÀ ĐÀO TẠO THÀNH PHỐ HỒ CHÍ MINH
## KỲ THI CHỌN HỌC SINH, HỌC VIÊN GIỎI LỚP 12 CẤP THÀNH PHỐ – NĂM HỌC 2026–2027
### ĐỀ LUYỆN TẬP CHUẨN SỐ 01 (CHỦ ĐỀ: SÀNG NGUYÊN TỐ – TWO POINTERS – DP BẢNG – BFS LIÊN THÔNG)

- **Môn thi:** TIN HỌC – LỚP 12 (Theo Kế hoạch số 9763/KH-SGDĐT ngày 18/09/2026)
- **Thời gian làm bài:** **120 phút** (không kể thời gian giao đề)
- **Tổng thang điểm:** **20,0 điểm** (05 bài độc lập – `EXAM_MODE=5_PROBLEMS_20PTS`)
- **Ngôn ngữ lập trình:** Python 3.10+ (ưu tiên khối GDTX) hoặc C++17
- **Đơn vị biên soạn:** Thầy Trương Minh Điệp – TT GDNN–GDTX Thủ Đức (**XMasterAI TMĐ**)

### BẢNG TỔNG QUAN ĐỀ THI

| Bài | Tên bài | Tên tệp chương trình | Tệp dữ liệu vào | Tệp kết quả ra | Điểm |
| :---: | :--- | :---: | :---: | :---: | :---: |
| 1 | Số siêu nguyên tố mật mã | `BAI1.PY` / `BAI1.CPP` | `BAI1.INP` | `BAI1.OUT` | 4,5 |
| 2 | Cặp chỉ số ổn định | `BAI2.PY` / `BAI2.CPP` | `BAI2.INP` | `BAI2.OUT` | 4,5 |
| 3 | Hành trình robot thu năng lượng | `BAI3.PY` / `BAI3.CPP` | `BAI3.INP` | `BAI3.OUT` | 4,0 |
| 4 | Mạng lưới trạm phát sóng Thủ Đức | `BAI4.PY` / `BAI4.CPP` | `BAI4.INP` | `BAI4.OUT` | 4,0 |
| 5 | Truy vấn tổng đoạn có cập nhật điểm | `BAI5.PY` / `BAI5.CPP` | `BAI5.INP` | `BAI5.OUT` | 3,0 |

> *Lưu ý:* Thí sinh có thể sử dụng tệp `BAI*.INP`/`BAI*.OUT` (khi chấm bằng Themis 1.9) hoặc luồng chuẩn `stdin`/`stdout` (khi nộp trên `montinhoc.vercel.app`).

---

## BÀI 1: SỐ SIÊU NGUYÊN TỐ MẬT MÃ (4,5 điểm)

Trong hệ thống mã hóa học liệu số XMasterAI, một số nguyên dương $p$ được gọi là **số siêu nguyên tố mật mã** nếu đồng thời thỏa mãn hai điều kiện:
1. $p$ là số nguyên tố;
2. Tổng các chữ số của $p$ trong hệ thập phân cũng là một số nguyên tố.

Cho $Q$ truy vấn, mỗi truy vấn gồm hai số nguyên dương $L, R$. Hãy đếm xem trong đoạn $[L, R]$ có bao nhiêu số siêu nguyên tố mật mã.

### Dữ liệu vào (`BAI1.INP` hoặc `stdin`)
- Dòng đầu tiên chứa số nguyên dương $Q$ ($1 \le Q \le 10^5$).
- $Q$ dòng tiếp theo, mỗi dòng chứa hai số nguyên dương $L, R$ ($1 \le L \le R \le 10^6$).

### Dữ liệu ra (`BAI1.OUT` hoặc `stdout`)
- Gồm $Q$ dòng, mỗi dòng ghi một số nguyên là kết quả của truy vấn tương ứng.

### Ví dụ

| `BAI1.INP` | `BAI1.OUT` | Giải thích |
| :--- | :--- | :--- |
| `3`<br>`1 20`<br>`20 30`<br>`10 15` | `5`<br>`2`<br>`1` | • `[1, 20]`: các số `2, 3, 5, 7, 11` (tổng chữ số là `2, 3, 5, 7, 2` đều nguyên tố; `13, 17, 19` có tổng `4, 8, 10` không nguyên tố) $\Rightarrow 5$.<br>• `[20, 30]`: `23` (tổng `5`), `29` (tổng `11`) $\Rightarrow 2$.<br>• `[10, 15]`: chỉ có `11` $\Rightarrow 1$. |

### Ràng buộc & Subtasks
- **Subtask 1 (40% – 8 test):** $Q \le 100,\; R \le 10^3$.
- **Subtask 2 (30% – 6 test):** $Q \le 10^3,\; R \le 10^5$.
- **Subtask 3 (30% – 6 test):** Không có ràng buộc thêm ($Q \le 10^5,\; R \le 10^6$).

---

## BÀI 2: CẶP CHỈ SỐ ỔN ĐỊNH (4,5 điểm)

Phòng thực hành Tin học lưu trữ chỉ số hiệu năng của $N$ máy trạm dưới dạng dãy số nguyên $A_1, A_2, \dots, A_N$. Hai máy trạm $(i, j)$ với $1 \le i < j \le N$ được gọi là **cặp chỉ số ổn định** nếu độ chênh lệch hiệu năng của chúng không vượt quá ngưỡng $K$, tức là $|A_i - A_j| \le K$.

Hãy đếm tổng số cặp chỉ số ổn định trong dãy.

### Dữ liệu vào (`BAI2.INP` hoặc `stdin`)
- Dòng đầu tiên chứa hai số nguyên $N, K$ ($1 \le N \le 2 \cdot 10^5,\; 0 \le K \le 10^9$).
- Dòng thứ hai chứa $N$ số nguyên $A_1, A_2, \dots, A_N$ ($|A_i| \le 10^9$).

### Dữ liệu ra (`BAI2.OUT` hoặc `stdout`)
- Ghi một số nguyên duy nhất là số lượng cặp chỉ số ổn định.

### Ví dụ

| `BAI2.INP` | `BAI2.OUT` | Giải thích |
| :--- | :--- | :--- |
| `5 2`<br>`1 5 3 4 2` | `7` | Các cặp giá trị thỏa $|A_i - A_j| \le 2$ gồm: `(1,2), (1,3), (2,3), (2,4), (3,4), (3,5), (4,5)` — tổng cộng 7 cặp. |

### Ràng buộc & Subtasks
- **Subtask 1 (40% – 8 test):** $N \le 2\,000$.
- **Subtask 2 (30% – 6 test):** $N \le 2 \cdot 10^4$.
- **Subtask 3 (30% – 6 test):** $N \le 2 \cdot 10^5$.

---

## BÀI 3: HÀNH TRÌNH ROBOT THU NĂNG LƯỢNG (4,0 điểm)

Một robot STEM di chuyển trên lưới ô vuông kích thước $M \times N$ ($M$ hàng, $N$ cột). Ô ở hàng $i$, cột $j$ chứa lượng năng lượng $A_{i,j}$ (có thể âm nếu là vùng tiêu hao năng lượng).

Robot xuất phát tại ô $(1, 1)$ và cần đi đến ô $(M, N)$. Tại mỗi bước, robot chỉ được di chuyển **sang phải** $(i, j+1)$ hoặc **xuống dưới** $(i+1, j)$. Trên toàn bộ hành trình, robot được trang bị một bộ khuếch đại cho phép chọn **tối đa một ô** trên đường đi để **nhân đôi** giá trị năng lượng nhận được tại ô đó (tức $2 \cdot A_{i,j}$; robot cũng có quyền không sử dụng bộ khuếch đại nếu mọi ô trên đường đi đều âm).

Hãy tìm tổng năng lượng lớn nhất robot có thể thu được khi đến ô $(M, N)$.

### Dữ liệu vào (`BAI3.INP` hoặc `stdin`)
- Dòng đầu tiên chứa hai số nguyên dương $M, N$ ($1 \le M, N \le 500$).
- $M$ dòng tiếp theo, mỗi dòng chứa $N$ số nguyên $A_{i,j}$ ($|A_{i,j}| \le 10^9$).

### Dữ liệu ra (`BAI3.OUT` hoặc `stdout`)
- Ghi một số nguyên duy nhất là tổng năng lượng lớn nhất thu được.

### Ví dụ

| `BAI3.INP` | `BAI3.OUT` | Giải thích |
| :--- | :--- | :--- |
| `2 3`<br>`1 -5 4`<br>`2 3 1` | `10` | Đường đi tối ưu: $(1,1) \to (2,1) \to (2,2) \to (2,3)$ qua các giá trị `1, 2, 3, 1`. Khuếch đại ô $(2,2)$ giá trị `3` thành `6`, tổng là $1 + 2 + 6 + 1 = 10$. |

### Ràng buộc & Subtasks
- **Subtask 1 (30% – 6 test):** $M, N \le 10$.
- **Subtask 2 (30% – 6 test):** $M, N \le 100$ và $A_{i,j} \ge 0$.
- **Subtask 3 (40% – 8 test):** $M, N \le 500,\; |A_{i,j}| \le 10^9$.

---

## BÀI 4: MẠNG LƯỚI TRẠM PHÁT SÓNG THỦ ĐỨC (4,0 điểm)

Thành phố Thủ Đức triển khai $N$ trạm phát sóng học tập trực tuyến được đánh số từ $1$ đến $N$ và $M$ tuyến kết nối hai chiều giữa các cặp trạm.

Để đánh giá độ phủ sóng, Ban kỹ thuật cần tính đồng thời ba thông số:
1. $C$: Tổng số thành phần liên thông của mạng lưới;
2. $\text{MAX\_SZ}$: Số lượng trạm của thành phần liên thông lớn nhất;
3. $\text{DIST}$: Số tuyến kết nối ít nhất để truyền gói tin từ trạm $S$ đến trạm $T$ (ghi `-1` nếu không tồn tại đường truyền từ $S$ đến $T$; nếu $S = T$ thì $\text{DIST} = 0$).

### Dữ liệu vào (`BAI4.INP` hoặc `stdin`)
- Dòng đầu tiên chứa bốn số nguyên $N, M, S, T$ ($1 \le N \le 10^5,\; 0 \le M \le 2 \cdot 10^5,\; 1 \le S, T \le N$).
- $M$ dòng tiếp theo, mỗi dòng chứa hai số nguyên $u, v$ ($1 \le u, v \le N$) biểu diễn một tuyến kết nối hai chiều.

### Dữ liệu ra (`BAI4.OUT` hoặc `stdout`)
- Ghi trên một dòng duy nhất ba số nguyên `C MAX_SZ DIST` cách nhau bởi một dấu cách.

### Ví dụ

| `BAI4.INP` | `BAI4.OUT` | Giải thích |
| :--- | :--- | :--- |
| `6 4 1 4`<br>`1 2`<br>`2 3`<br>`3 4`<br>`5 6` | `2 4 3` | Có 2 thành phần liên thông `{1,2,3,4}` (kích thước 4) và `{5,6}` (kích thước 2). Khoảng cách từ `1` đến `4` là `3` cạnh. |

### Ràng buộc & Subtasks
- **Subtask 1 (30% – 6 test):** $N \le 100,\; M \le 500$.
- **Subtask 2 (30% – 6 test):** $N \le 2\,000,\; M \le 10^4$.
- **Subtask 3 (40% – 8 test):** $N \le 10^5,\; M \le 2 \cdot 10^5$.

---

## BÀI 5: TRUY VẤN TỔNG ĐOẠN CÓ CẬP NHẬT ĐIỂM (3,0 điểm)

Cho mảng $A$ gồm $N$ số nguyên $A_1, A_2, \dots, A_N$ và $Q$ truy vấn thuộc một trong hai loại:
- `1 pos val`: gán $A_{\text{pos}} = \text{val}$;
- `2 l r`: tính tổng $A_l + A_{l+1} + \dots + A_r$.

### Dữ liệu vào (`BAI5.INP` hoặc `stdin`)
- Dòng 1: hai số nguyên dương $N, Q$ ($1 \le N, Q \le 2 \cdot 10^5$).
- Dòng 2: $N$ số nguyên $A_1, \dots, A_N$ ($|A_i| \le 10^9$).
- $Q$ dòng tiếp theo: mỗi dòng mô tả một truy vấn dạng `1 pos val` hoặc `2 l r` ($1 \le l \le r \le N$).

### Dữ liệu ra (`BAI5.OUT` hoặc `stdout`)
- Với mỗi truy vấn loại `2`, ghi kết quả tổng đoạn trên một dòng.

### Ví dụ

| `BAI5.INP` | `BAI5.OUT` | Giải thích |
| :--- | :--- | :--- |
| `5 4`<br>`1 2 3 4 5`<br>`2 1 5`<br>`1 3 10`<br>`2 2 4`<br>`2 1 5` | `15`<br>`16`<br>`22` | Tổng ban đầu `1..5` là `15`; sau khi gán `A[3]=10`, tổng `2..4` là `2+10+4=16`, tổng `1..5` là `22`. |

### Ràng buộc & Subtasks
- **Subtask 1 (30% – 6 test):** $N, Q \le 300$.
- **Subtask 2 (30% – 6 test):** $N, Q \le 10^4$.
- **Subtask 3 (40% – 8 test):** $N, Q \le 2 \cdot 10^5,\; |A_i| \le 10^9$.

---
*— HẾT ĐỀ THI (`5_PROBLEMS_20PTS`: 4,5 – 4,5 – 4,0 – 4,0 – 3,0) —*
