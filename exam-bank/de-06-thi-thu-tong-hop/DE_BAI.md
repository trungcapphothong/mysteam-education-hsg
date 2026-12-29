# SỞ GIÁO DỤC VÀ ĐÀO TẠO THÀNH PHỐ HỒ CHÍ MINH
## KỲ THI CHỌN HỌC SINH, HỌC VIÊN GIỎI LỚP 12 CẤP THÀNH PHỐ – NĂM HỌC 2026–2027
### ĐỀ THI THỬ TỔNG HỢP SỐ 06 – CHUẨN KỲ THI CHÍNH THỨC NGÀY 26/01/2027

- **Môn thi:** TIN HỌC – LỚP 12 (Ban hành theo Kế hoạch số **9763/KH-SGDĐT** ngày 18/09/2026)
- **Thời gian làm bài:** **120 phút** (không kể thời gian giao đề)
- **Tổng thang điểm:** **20,0 điểm** (05 bài độc lập – `EXAM_MODE=5_PROBLEMS_20PTS` – Phân hóa Giải Nhất / Nhì / Ba)
- **Ngôn ngữ lập trình:** Python 3.10+ (khối GDTX) hoặc C++17
- **Đơn vị biên soạn:** Thầy Trương Minh Điệp – TT GDNN–GDTX Thủ Đức (**XMasterAI TMĐ**)

### BẢNG TỔNG QUAN ĐỀ THI THỬ CUỐI KỲ

| Bài | Tên bài | Tên tệp chương trình | Tệp dữ liệu vào | Tệp kết quả ra | Điểm |
| :---: | :--- | :---: | :---: | :---: | :---: |
| 1 | Mật mã nguyên tố đối xứng | `BAI1.PY` / `BAI1.CPP` | `BAI1.INP` | `BAI1.OUT` | 4,5 |
| 2 | Trạm sạc xe điện thông minh | `BAI2.PY` / `BAI2.CPP` | `BAI2.INP` | `BAI2.OUT` | 4,5 |
| 3 | Dãy con tăng chặt cực đại | `BAI3.PY` / `BAI3.CPP` | `BAI3.INP` | `BAI3.OUT` | 4,0 |
| 4 | Hành lang an toàn một vé giảm nửa | `BAI4.PY` / `BAI4.CPP` | `BAI4.INP` | `BAI4.OUT` | 4,0 |
| 5 | Bộ máy gợi ý từ khóa tốc độ cao (Trie) | `BAI5.PY` / `BAI5.CPP` | `BAI5.INP` | `BAI5.OUT` | 3,0 |

---

## BÀI 1: MẬT MÃ NGUYÊN TỐ ĐỐI XỨNG (4,5 điểm)

Một số nguyên dương $p$ được gọi là **số nguyên tố song hành** nếu:
1. $p$ là số nguyên tố;
2. Số đảo ngược thứ tự các chữ số của $p$ trong hệ thập phân (bỏ các chữ số `0` vô nghĩa ở đầu nếu có) cũng là một số nguyên tố.

*Ví dụ:* `13` đảo thành `31` (đều nguyên tố $\Rightarrow$ thỏa mãn); `11` đảo thành `11` (thỏa mãn); `19` đảo thành `91 = 7 \times 13` (không thỏa mãn).

Cho $Q$ truy vấn $[L, R]$. Hãy đếm số lượng số nguyên tố song hành nằm trong đoạn $[L, R]$.

### Dữ liệu vào (`BAI1.INP` hoặc `stdin`)
- Dòng đầu tiên chứa số nguyên dương $Q$ ($1 \le Q \le 10^5$).
- $Q$ dòng tiếp theo, mỗi dòng chứa hai số nguyên dương $L, R$ ($1 \le L \le R \le 10^6$).

### Dữ liệu ra (`BAI1.OUT` hoặc `stdout`)
- Gồm $Q$ dòng, mỗi dòng ghi một số nguyên là kết quả truy vấn tương ứng.

### Ví dụ

| `BAI1.INP` | `BAI1.OUT` | Giải thích |
| :--- | :--- | :--- |
| `2`<br>`1 20`<br>`20 40` | `7`<br>`2` | • `[1, 20]`: `2, 3, 5, 7, 11, 13, 17` $\Rightarrow 7$ số (`19` đảo thành `91` loại).<br>• `[20, 40]`: `31, 37` $\Rightarrow 2$ số (`23, 29` đảo thành `32, 92` loại). |

### Ràng buộc & Subtasks
- **Subtask 1 (40% – 8 test):** $Q \le 100,\; R \le 10^3$.
- **Subtask 2 (30% – 6 test):** $Q \le 10^3,\; R \le 10^5$.
- **Subtask 3 (30% – 6 test):** $Q \le 10^5,\; R \le 10^6$.

---

## BÀI 2: TRẠM SẠC XE ĐIỆN THÔNG MINH (4,5 điểm)

Trên tuyến đại lộ Võ Nguyên Giáp có $N$ điểm đỗ tiềm năng đặt tại các tọa độ nguyên $X_1, X_2, \dots, X_N$. Thành phố muốn lắp đặt đúng $K$ trạm sạc xe điện tại $K$ điểm trong số $N$ điểm đã cho sao cho **khoảng cách nhỏ nhất giữa hai trạm sạc bất kỳ là lớn nhất có thể**.

Hãy tìm khoảng cách nhỏ nhất lớn nhất đó.

### Dữ liệu vào (`BAI2.INP` hoặc `stdin`)
- Dòng đầu tiên chứa hai số nguyên dương $N, K$ ($2 \le K \le N \le 2 \cdot 10^5$).
- Dòng thứ hai chứa $N$ số nguyên không âm $X_1, X_2, \dots, X_N$ ($0 \le X_i \le 10^9$).

### Dữ liệu ra (`BAI2.OUT` hoặc `stdout`)
- Ghi một số nguyên duy nhất là khoảng cách nhỏ nhất lớn nhất đạt được.

### Ví dụ

| `BAI2.INP` | `BAI2.OUT` | Giải thích |
| :--- | :--- | :--- |
| `5 3`<br>`1 2 8 4 9` | `3` | Sắp xếp tọa độ `[1, 2, 4, 8, 9]`. Đặt 3 trạm tại `1, 4, 8` (hoặc `1, 4, 9`) cho khoảng cách nhỏ nhất là `3`. |

### Ràng buộc & Subtasks
- **Subtask 1 (40% – 8 test):** $N \le 2\,000,\; X_i \le 10^4$.
- **Subtask 2 (30% – 6 test):** $N \le 2 \cdot 10^4,\; X_i \le 10^7$.
- **Subtask 3 (30% – 6 test):** $N \le 2 \cdot 10^5,\; X_i \le 10^9$.

---

## BÀI 3: DÃY CON TĂNG CHẶT CỰC ĐẠI (4,0 điểm)

Cho dãy gồm $N$ số nguyên dương $A_1, A_2, \dots, A_N$. Một dãy con $A_{i_1}, A_{i_2}, \dots, A_{i_k}$ ($1 \le i_1 < i_2 < \dots < i_k \le N$) được gọi là **dãy con tăng chặt** nếu $A_{i_1} < A_{i_2} < \dots < A_{i_k}$.

Hãy tính đồng thời hai giá trị tối ưu độc lập:
1. `MAX_LEN`: Độ dài lớn nhất của một dãy con tăng chặt (LIS);
2. `MAX_SUM`: Tổng giá trị lớn nhất của một dãy con tăng chặt bất kỳ (lưu ý: dãy con đạt `MAX_SUM` **không nhất thiết** phải có độ dài bằng `MAX_LEN`).

### Dữ liệu vào (`BAI3.INP` hoặc `stdin`)
- Dòng đầu tiên chứa số nguyên dương $N$ ($1 \le N \le 10^5$).
- Dòng thứ hai chứa $N$ số nguyên dương $A_1, A_2, \dots, A_N$ ($1 \le A_i \le 10^9$).

### Dữ liệu ra (`BAI3.OUT` hoặc `stdout`)
- Ghi trên một dòng hai số nguyên `MAX_LEN MAX_SUM` cách nhau bởi một dấu cách.

### Ví dụ

| `BAI3.INP` | `BAI3.OUT` | Giải thích |
| :--- | :--- | :--- |
| `6`<br>`10 2 3 4 5 1` | `4 14` | Dãy `[2, 3, 4, 5]` vừa có độ dài lớn nhất (`4`) vừa có tổng lớn nhất (`14 > 10`). |
| `4`<br>`100 1 2 3` | `3 100` | Dãy dài nhất là `[1, 2, 3]` (`MAX_LEN = 3`), nhưng dãy có tổng lớn nhất là `[100]` (`MAX_SUM = 100`). |

### Ràng buộc & Subtasks
- **Subtask 1 (30% – 6 test):** $N \le 20$.
- **Subtask 2 (30% – 6 test):** $N \le 2\,000$ (phân hóa Giải Ba – DP $O(N^2)$).
- **Subtask 3 (40% – 8 test):** $N \le 10^5,\; A_i \le 10^9$ (phân hóa Giải Nhì / Nhất – Nén tọa độ + Fenwick Tree $O(N \log N)$).

---

## BÀI 4: HÀNH LANG AN TOÀN MỘT VÉ GIẢM NỬA (4,0 điểm)

Bản đồ vận tải thông minh gồm $N$ trạm (đánh số $1 \dots N$) và $M$ tuyến đường **một chiều** từ $u_i$ đến $v_i$ có chi phí $w_i$.

Một chuyến xe đặc biệt đi từ trạm $1$ đến trạm $N$ được cấp **tối đa một phiếu giảm giá**: phiếu này có thể áp dụng cho **đúng một tuyến đường** bất kỳ trên hành trình để giảm chi phí tuyến đó xuống còn $\lfloor w_i / 2 \rfloor$ (chia lấy phần nguyên).

Hãy tìm tổng chi phí nhỏ nhất để đi từ trạm $1$ đến trạm $N$ (ghi `-1` nếu không có đường đi).

### Dữ liệu vào (`BAI4.INP` hoặc `stdin`)
- Dòng đầu tiên chứa hai số nguyên $N, M$ ($1 \le N \le 10^5,\; 0 \le M \le 2 \cdot 10^5$).
- $M$ dòng tiếp theo, mỗi dòng chứa ba số nguyên $u_i, v_i, w_i$ ($1 \le u_i, v_i \le N,\; 1 \le w_i \le 10^9$).

### Dữ liệu ra (`BAI4.OUT` hoặc `stdout`)
- Ghi một số nguyên duy nhất là chi phí nhỏ nhất (hoặc `-1` nếu không đến được $N$).

### Ví dụ

| `BAI4.INP` | `BAI4.OUT` | Giải thích |
| :--- | :--- | :--- |
| `3 4`<br>`1 2 3`<br>`2 3 1`<br>`1 3 7`<br>`2 1 5` | `2` | Đi `1 -> 2 -> 3` và dùng vé giảm nửa trên cạnh `(1, 2)`: $\lfloor 3/2 \rfloor + 1 = 1 + 1 = 2$. |

### Ràng buộc & Subtasks
- **Subtask 1 (30% – 6 test):** $N \le 100,\; M \le 500$.
- **Subtask 2 (30% – 6 test):** $N \le 2\,000,\; M \le 10^4$.
- **Subtask 3 (40% – 8 test):** $N \le 10^5,\; M \le 2 \cdot 10^5$ (phân hóa Giải Nhất – Dijkstra trạng thái 2 tầng).

---

## BÀI 5: BỘ MÁY GỢI Ý TỪ KHÓA TỐC ĐỘ CAO (3,0 điểm)

Kho học liệu số XMasterAI lưu trữ $N$ từ khóa (có thể trùng nhau) chỉ gồm các chữ cái thường (`a`–`z`). Khi học viên gõ $Q$ truy vấn tiền tố $P$, hệ thống cần trả về đồng thời hai thông số:
1. `CNT`: Số lượng từ khóa trong kho bắt đầu bằng tiền tố $P$;
2. `MAX_LEN`: Độ dài lớn nhất của một từ khóa trong kho bắt đầu bằng $P$ (ghi `0 0` nếu không có từ khóa nào khớp).

### Dữ liệu vào (`BAI5.INP` hoặc `stdin`)
- Dòng 1: hai số nguyên dương $N, Q$ ($1 \le N, Q \le 10^5$).
- $N$ dòng tiếp theo: mỗi dòng một từ khóa $W_i$.
- $Q$ dòng tiếp theo: mỗi dòng một xâu tiền tố $P_j$.
- Đảm bảo tổng độ dài tất cả các xâu không vượt quá $3 \cdot 10^5$.

### Dữ liệu ra (`BAI5.OUT` hoặc `stdout`)
- Gồm $Q$ dòng, mỗi dòng ghi `CNT MAX_LEN`.

### Ví dụ

| `BAI5.INP` | `BAI5.OUT` | Giải thích |
| :--- | :--- | :--- |
| `4 3`<br>`python`<br>`pycharm`<br>`pascal`<br>`pytorch`<br>`py`<br>`pa`<br>`cpp` | `3 7`<br>`1 6`<br>`0 0` | Tiền tố `py` khớp 3 từ (`python` 6, `pycharm` 7, `pytorch` 7) $\Rightarrow$ `3 7`. Tiền tố `pa` khớp `pascal` (`1 6`). Tiền tố `cpp` không khớp (`0 0`). |

### Ràng buộc & Subtasks
- **Subtask 1 (30% – 6 test):** $N, Q \le 100$.
- **Subtask 2 (30% – 6 test):** $N, Q \le 5\,000$.
- **Subtask 3 (40% – 8 test):** Tổng độ dài $\le 3 \cdot 10^5$ (phân hóa Giải Nhất tuyệt đối).

---
*— HẾT ĐỀ THI (`5_PROBLEMS_20PTS`: 4,5 – 4,5 – 4,0 – 4,0 – 3,0) —*
