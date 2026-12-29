# SỞ GIÁO DỤC VÀ ĐÀO TẠO THÀNH PHỐ HỒ CHÍ MINH
## KỲ THI CHỌN HỌC SINH, HỌC VIÊN GIỎI LỚP 12 CẤP THÀNH PHỐ – NĂM HỌC 2026–2027
### ĐỀ LUYỆN TẬP CHUẨN SỐ 04 (CHỦ ĐỀ: LŨY THỪA NHANH – SLIDING WINDOW – CHIA KẸO DP – TÔ MÀU 2 PHÍA)

- **Môn thi:** TIN HỌC – LỚP 12 (Theo Kế hoạch số 9763/KH-SGDĐT ngày 18/09/2026)
- **Thời gian làm bài:** **120 phút** (không kể thời gian giao đề)
- **Tổng thang điểm:** **20,0 điểm** (05 bài độc lập – `EXAM_MODE=5_PROBLEMS_20PTS`)
- **Ngôn ngữ lập trình:** Python 3.10+ (ưu tiên khối GDTX) hoặc C++17
- **Đơn vị biên soạn:** Thầy Trương Minh Điệp – TT GDNN–GDTX Thủ Đức (**XMasterAI TMĐ**)

### BẢNG TỔNG QUAN ĐỀ THI

| Bài | Tên bài | Tên tệp chương trình | Tệp dữ liệu vào | Tệp kết quả ra | Điểm |
| :---: | :--- | :---: | :---: | :---: | :---: |
| 1 | Mã hóa lũy thừa nhanh | `BAI1.PY` / `BAI1.CPP` | `BAI1.INP` | `BAI1.OUT` | 4,5 |
| 2 | Cửa sổ năng lượng tối ưu | `BAI2.PY` / `BAI2.CPP` | `BAI2.INP` | `BAI2.OUT` | 4,5 |
| 3 | Chia gói học bổng cân bằng | `BAI3.PY` / `BAI3.CPP` | `BAI3.INP` | `BAI3.OUT` | 4,0 |
| 4 | Phân nhóm đối kháng | `BAI4.PY` / `BAI4.CPP` | `BAI4.INP` | `BAI4.OUT` | 4,0 |
| 5 | Đếm số cặp nghịch thế (Fenwick Tree) | `BAI5.PY` / `BAI5.CPP` | `BAI5.INP` | `BAI5.OUT` | 3,0 |

---

## BÀI 1: MÃ HÓA LŨY THỪA NHANH (4,5 điểm)

Trong giao thức trao đổi khóa Diffie–Hellman, hệ thống cần tính nhanh giá trị lũy thừa theo modulo $a^b \bmod m$ cho $Q$ bộ tham số độc lập. Quy ước $0^0 = 1$ (do đó nếu $m = 1$ thì kết quả luôn là $0$).

Hãy tính kết quả cho tất cả $Q$ truy vấn.

### Dữ liệu vào (`BAI1.INP` hoặc `stdin`)
- Dòng đầu tiên chứa số nguyên dương $Q$ ($1 \le Q \le 10^5$).
- $Q$ dòng tiếp theo, mỗi dòng chứa ba số nguyên $a, b, m$ ($0 \le a, b \le 10^{18},\; 1 \le m \le 10^9$).

### Dữ liệu ra (`BAI1.OUT` hoặc `stdout`)
- Gồm $Q$ dòng, mỗi dòng ghi một số nguyên là giá trị $a^b \bmod m$ của truy vấn tương ứng.

### Ví dụ

| `BAI1.INP` | `BAI1.OUT` | Giải thích |
| :--- | :--- | :--- |
| `4`<br>`2 10 1000`<br>`3 0 7`<br>`0 0 5`<br>`5 3 1` | `24`<br>`1`<br>`1`<br>`0` | $2^{10} \bmod 1000 = 1024 \bmod 1000 = 24$; $3^0 \bmod 7 = 1$; $0^0 \bmod 5 = 1$; $5^3 \bmod 1 = 0$. |

### Ràng buộc & Subtasks
- **Subtask 1 (40% – 8 test):** $Q \le 100,\; b \le 10^5$.
- **Subtask 2 (30% – 6 test):** $Q \le 10^4,\; a, b \le 10^9$.
- **Subtask 3 (30% – 6 test):** $Q \le 10^5,\; a, b \le 10^{18},\; m \le 10^9$.

---

## BÀI 2: CỬA SỔ NĂNG LƯỢNG TỐI ƯU (4,5 điểm)

Một hệ thống pin mặt trời ghi nhận sản lượng điện dương trong $N$ giờ liên tiếp là $A_1, A_2, \dots, A_N$ và một ngưỡng mục tiêu $S$. Ban quản lý cần đồng thời hai thống kê trên các đoạn giờ liên tiếp $[l, r]$ ($1 \le l \le r \le N$):
1. $\text{MIN\_LEN}$: Độ dài **nhỏ nhất** của một đoạn con liên tiếp có tổng $\ge S$ (ghi `0` nếu tổng cả mảng vẫn $< S$);
2. $\text{CNT\_LE}$: Tổng số đoạn con liên tiếp có tổng $\le S$.

### Dữ liệu vào (`BAI2.INP` hoặc `stdin`)
- Dòng đầu tiên chứa hai số nguyên dương $N, S$ ($1 \le N \le 2 \cdot 10^5,\; 1 \le S \le 10^{15}$).
- Dòng thứ hai chứa $N$ số nguyên dương $A_1, A_2, \dots, A_N$ ($1 \le A_i \le 10^9$).

### Dữ liệu ra (`BAI2.OUT` hoặc `stdout`)
- Ghi trên một dòng hai số nguyên `MIN_LEN CNT_LE` cách nhau bởi một dấu cách.

### Ví dụ

| `BAI2.INP` | `BAI2.OUT` | Giải thích |
| :--- | :--- | :--- |
| `5 7`<br>`2 3 1 2 4` | `3 12` | • Đoạn ngắn nhất có tổng $\ge 7$ là `[1, 2, 4]` (độ dài `3`).<br>• Có đúng `12` đoạn con liên tiếp có tổng $\le 7$. |

### Ràng buộc & Subtasks
- **Subtask 1 (40% – 8 test):** $N \le 2\,000$.
- **Subtask 2 (30% – 6 test):** $N \le 2 \cdot 10^4$.
- **Subtask 3 (30% – 6 test):** $N \le 2 \cdot 10^5,\; S \le 10^{15}$.

---

## BÀI 3: CHIA GÓI HỌC BỔNG CÂN BẰNG (4,0 điểm)

Trung tâm chuẩn bị $N$ gói học bổng có giá trị nguyên dương lần lượt là $A_1, A_2, \dots, A_N$ để chia cho hai phân hiệu. Mỗi gói học bổng phải được trao trọn vẹn cho một trong hai phân hiệu sao cho **độ chênh lệch tuyệt đối** giữa tổng giá trị hai phân hiệu nhận được là **nhỏ nhất có thể**.

Hãy tìm độ chênh lệch nhỏ nhất đó và tổng giá trị của phân hiệu nhận phần nhỏ hơn (hoặc bằng).

### Dữ liệu vào (`BAI3.INP` hoặc `stdin`)
- Dòng đầu tiên chứa số nguyên dương $N$ ($1 \le N \le 200$).
- Dòng thứ hai chứa $N$ số nguyên dương $A_1, A_2, \dots, A_N$ ($1 \le A_i \le 500$, đảm bảo $\sum_{i=1}^N A_i \le 50\,000$).

### Dữ liệu ra (`BAI3.OUT` hoặc `stdout`)
- Ghi trên một dòng hai số nguyên `DIFF SMALLER_SUM` cách nhau bởi một dấu cách.

### Ví dụ

| `BAI3.INP` | `BAI3.OUT` | Giải thích |
| :--- | :--- | :--- |
| `4`<br>`3 1 4 2` | `0 5` | Chia thành `{1, 4}` (tổng 5) và `{2, 3}` (tổng 5). Độ chênh lệch `0`, nhóm nhỏ hơn bằng `5`. |

### Ràng buộc & Subtasks
- **Subtask 1 (30% – 6 test):** $N \le 20$.
- **Subtask 2 (30% – 6 test):** $N \le 100,\; \sum A_i \le 5\,000$.
- **Subtask 3 (40% – 8 test):** $N \le 200,\; \sum A_i \le 50\,000$.

---

## BÀI 4: PHÂN NHÓM ĐỐI KHÁNG (4,0 điểm)

Có $N$ đội tuyển (đánh số từ $1$ đến $N$) tham gia giao lưu thuật toán và $M$ cặp yêu cầu thi đấu đối kháng $(u, v)$ (hai đội $u$ và $v$ bắt buộc phải ở **hai bảng khác nhau**).

Hãy kiểm tra xem có thể chia $N$ đội vào đúng **2 bảng** (Bảng A và Bảng B) sao cho mọi cặp đối kháng đều nằm ở hai bảng khác nhau hay không:
- Nếu **không thể**, ghi `NO`.
- Nếu **có thể**, dòng 1 ghi `YES`, dòng 2 ghi số lượng đội **nhiều nhất** có thể xếp vào Bảng A.

### Dữ liệu vào (`BAI4.INP` hoặc `stdin`)
- Dòng đầu tiên chứa hai số nguyên $N, M$ ($1 \le N \le 10^5,\; 0 \le M \le 2 \cdot 10^5$).
- $M$ dòng tiếp theo, mỗi dòng chứa hai số nguyên $u, v$ ($1 \le u, v \le N$).

### Dữ liệu ra (`BAI4.OUT` hoặc `stdout`)
- Ghi `NO` hoặc hai dòng `YES` và số nguyên lớn nhất có thể xếp vào Bảng A.

### Ví dụ

| `BAI4.INP` | `BAI4.OUT` | Giải thích |
| :--- | :--- | :--- |
| `5 3`<br>`1 2`<br>`2 3`<br>`4 5` | `YES`<br>`3` | Thành phần `{1, 2, 3}` chọn `{1, 3}` vào Bảng A (2 đội); thành phần `{4, 5}` chọn `{4}` vào Bảng A (1 đội). Tổng tối đa `3` đội. |

### Ràng buộc & Subtasks
- **Subtask 1 (30% – 6 test):** $N \le 100,\; M \le 500$.
- **Subtask 2 (30% – 6 test):** $N \le 2\,000,\; M \le 10^4$.
- **Subtask 3 (40% – 8 test):** $N \le 10^5,\; M \le 2 \cdot 10^5$ (lưu ý trường hợp có tự khuyên $u = v$ hoặc nhiều thành phần liên thông).

---

## BÀI 5: ĐẾM SỐ CẶP NGHỊCH THẾ (3,0 điểm)

Cho mảng $A$ gồm $N$ số nguyên $A_1, A_2, \dots, A_N$. Một cặp chỉ số $(i, j)$ được gọi là **cặp nghịch thế** nếu $1 \le i < j \le N$ và $A_i > A_j$. Hãy đếm tổng số cặp nghịch thế của mảng $A$.

### Dữ liệu vào (`BAI5.INP` hoặc `stdin`)
- Dòng 1: số nguyên dương $N$ ($1 \le N \le 2 \cdot 10^5$).
- Dòng 2: $N$ số nguyên $A_1, \dots, A_N$ ($|A_i| \le 10^9$).

### Dữ liệu ra (`BAI5.OUT` hoặc `stdout`)
- Ghi một số nguyên duy nhất là số cặp nghịch thế.

### Ví dụ

| `BAI5.INP` | `BAI5.OUT` | Giải thích |
| :--- | :--- | :--- |
| `5`<br>`3 1 4 5 2` | `4` | 4 cặp nghịch thế: `(3,1), (3,2), (4,2), (5,2)`. |

### Ràng buộc & Subtasks
- **Subtask 1 (30% – 6 test):** $N \le 200$.
- **Subtask 2 (30% – 6 test):** $N \le 10^4$.
- **Subtask 3 (40% – 8 test):** $N \le 2 \cdot 10^5,\; |A_i| \le 10^9$.

---
*— HẾT ĐỀ THI (`5_PROBLEMS_20PTS`: 4,5 – 4,5 – 4,0 – 4,0 – 3,0) —*
