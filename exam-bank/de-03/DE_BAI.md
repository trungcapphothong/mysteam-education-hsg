# SỞ GIÁO DỤC VÀ ĐÀO TẠO THÀNH PHỐ HỒ CHÍ MINH
## KỲ THI CHỌN HỌC SINH, HỌC VIÊN GIỎI LỚP 12 CẤP THÀNH PHỐ – NĂM HỌC 2026–2027
### ĐỀ LUYỆN TẬP CHUẨN SỐ 03 (CHỦ ĐỀ: ĐỒNG DƯ & ƯỚC SỐ – PREFIX SUM – LCS – MINIMAX PATH)

- **Môn thi:** TIN HỌC – LỚP 12 (Theo Kế hoạch số 9763/KH-SGDĐT ngày 18/09/2026)
- **Thời gian làm bài:** **120 phút** (không kể thời gian giao đề)
- **Tổng thang điểm:** **20,0 điểm** (05 bài độc lập – `EXAM_MODE=5_PROBLEMS_20PTS`)
- **Ngôn ngữ lập trình:** Python 3.10+ (ưu tiên khối GDTX) hoặc C++17
- **Đơn vị biên soạn:** Thầy Trương Minh Điệp – TT GDNN–GDTX Thủ Đức (**XMasterAI TMĐ**)

### BẢNG TỔNG QUAN ĐỀ THI

| Bài | Tên bài | Tên tệp chương trình | Tệp dữ liệu vào | Tệp kết quả ra | Điểm |
| :---: | :--- | :---: | :---: | :---: | :---: |
| 1 | Tổng ước số & Đồng dư | `BAI1.PY` / `BAI1.CPP` | `BAI1.INP` | `BAI1.OUT` | 4,5 |
| 2 | Đoạn con chia hết cho K | `BAI2.PY` / `BAI2.CPP` | `BAI2.INP` | `BAI2.OUT` | 4,5 |
| 3 | Chuỗi gen tương đồng | `BAI3.PY` / `BAI3.CPP` | `BAI3.INP` | `BAI3.OUT` | 4,0 |
| 4 | Tuyến cáp chịu tải cực tiểu | `BAI4.PY` / `BAI4.CPP` | `BAI4.INP` | `BAI4.OUT` | 4,0 |
| 5 | Truy vấn cực tiểu trên đoạn có cập nhật (Segment Tree) | `BAI5.PY` / `BAI5.CPP` | `BAI5.INP` | `BAI5.OUT` | 3,0 |

---

## BÀI 1: TỔNG ƯỚC SỐ & ĐỒNG DƯ (4,5 điểm)

Với mỗi số nguyên dương $x$, ký hiệu $\sigma(x)$ là tổng tất cả các ước nguyên dương của $x$ (ví dụ $\sigma(6) = 1 + 2 + 3 + 6 = 12$).

Cho dãy $N$ số nguyên dương $A_1, A_2, \dots, A_N$ và số nguyên dương $K$. Hãy tính:
1. $S = \left(\sum_{i=1}^{N} \sigma(A_i)\right) \bmod (10^9 + 7)$;
2. $\text{CNT}$: Số lượng phần tử $A_i$ ($1 \le i \le N$) có tổng ước số $\sigma(A_i)$ chia hết cho $K$.

### Dữ liệu vào (`BAI1.INP` hoặc `stdin`)
- Dòng đầu tiên chứa hai số nguyên dương $N, K$ ($1 \le N \le 10^5,\; 1 \le K \le 10^6$).
- Dòng thứ hai chứa $N$ số nguyên dương $A_1, A_2, \dots, A_N$ ($1 \le A_i \le 10^6$).

### Dữ liệu ra (`BAI1.OUT` hoặc `stdout`)
- Ghi trên một dòng hai số nguyên `S CNT` cách nhau bởi một dấu cách.

### Ví dụ

| `BAI1.INP` | `BAI1.OUT` | Giải thích |
| :--- | :--- | :--- |
| `4 3`<br>`4 6 7 10` | `45 2` | $\sigma(4)=7,\; \sigma(6)=12,\; \sigma(7)=8,\; \sigma(10)=18$.<br>Tổng $S = 7+12+8+18 = 45$. Có 2 số chia hết cho $K=3$ là $12$ và $18$. |

### Ràng buộc & Subtasks
- **Subtask 1 (40% – 8 test):** $N \le 1\,000,\; A_i \le 10^4$.
- **Subtask 2 (30% – 6 test):** $N \le 2 \cdot 10^4,\; A_i \le 2 \cdot 10^5$.
- **Subtask 3 (30% – 6 test):** $N \le 10^5,\; A_i \le 10^6$.

---

## BÀI 2: ĐOẠN CON CHIA HẾT CHO K (4,5 điểm)

Cho mảng gồm $N$ số nguyên $A_1, A_2, \dots, A_N$ (có thể chứa số âm và số $0$) và số nguyên dương $K$. Một đoạn con liên tiếp $[l, r]$ ($1 \le l \le r \le N$) được gọi là **đoạn cân bằng** nếu tổng $A_l + A_{l+1} + \dots + A_r$ chia hết cho $K$.

Hãy xác định:
1. $\text{CNT}$: Tổng số đoạn cân bằng trong mảng;
2. $\text{MAX\_LEN}$: Độ dài lớn nhất của một đoạn cân bằng (ghi `0` nếu không tồn tại đoạn cân bằng nào).

### Dữ liệu vào (`BAI2.INP` hoặc `stdin`)
- Dòng đầu tiên chứa hai số nguyên dương $N, K$ ($1 \le N \le 2 \cdot 10^5,\; 1 \le K \le 2 \cdot 10^5$).
- Dòng thứ hai chứa $N$ số nguyên $A_1, A_2, \dots, A_N$ ($|A_i| \le 10^9$).

### Dữ liệu ra (`BAI2.OUT` hoặc `stdout`)
- Ghi trên một dòng hai số nguyên `CNT MAX_LEN` cách nhau bởi một dấu cách.

### Ví dụ

| `BAI2.INP` | `BAI2.OUT` | Giải thích |
| :--- | :--- | :--- |
| `5 3`<br>`1 2 3 -3 6` | `10 5` | Tổng tiền tố mod 3 lần lượt là `[0, 1, 0, 0, 0, 0]`. Số dư `0` xuất hiện 5 lần $\Rightarrow \binom{5}{2} = 10$ đoạn con, đoạn dài nhất là toàn mảng (độ dài `5`). |

### Ràng buộc & Subtasks
- **Subtask 1 (40% – 8 test):** $N \le 2\,000$.
- **Subtask 2 (30% – 6 test):** $N \le 2 \cdot 10^4,\; A_i \ge 0$.
- **Subtask 3 (30% – 6 test):** $N \le 2 \cdot 10^5,\; |A_i| \le 10^9$.

---

## BÀI 3: CHUỖI GEN TƯƠNG ĐỒNG (4,0 điểm)

Trong phòng thí nghiệm tin sinh học, mỗi mẫu ADN được biểu diễn bằng một chuỗi các chữ cái in hoa từ `A` đến `Z`. Độ tương đồng giữa hai mẫu $X$ và $Y$ được định nghĩa là độ dài của **xâu con chung dài nhất** (Longest Common Subsequence – LCS) của $X$ và $Y$ (xâu con không nhất thiết gồm các ký tự liên tiếp nhưng phải giữ nguyên thứ tự xuất hiện).

Hãy tìm độ dài xâu con chung dài nhất của hai xâu $X$ và $Y$.

### Dữ liệu vào (`BAI3.INP` hoặc `stdin`)
- Dòng đầu tiên chứa xâu $X$ ($1 \le |X| \le 2\,000$).
- Dòng thứ hai chứa xâu $Y$ ($1 \le |Y| \le 2\,000$).

### Dữ liệu ra (`BAI3.OUT` hoặc `stdout`)
- Ghi một số nguyên duy nhất là độ dài LCS của $X$ và $Y$.

### Ví dụ

| `BAI3.INP` | `BAI3.OUT` | Giải thích |
| :--- | :--- | :--- |
| `AGGTAB`<br>`GXTXAYB` | `4` | Xâu con chung dài nhất là `GTAB` có độ dài `4`. |

### Ràng buộc & Subtasks
- **Subtask 1 (30% – 6 test):** $|X|, |Y| \le 20$.
- **Subtask 2 (30% – 6 test):** $|X|, |Y| \le 300$.
- **Subtask 3 (40% – 8 test):** $|X|, |Y| \le 2\,000$.

---

## BÀI 4: TUYẾN CÁP CHỊU TẢI CỰC TIỂU (4,0 điểm)

Mạng truyền dữ liệu giữa $N$ phân hiệu có $M$ tuyến cáp hai chiều. Tuyến thứ $i$ nối giữa hai phân hiệu $u_i$ và $v_i$ có chỉ số rủi ro nghẽn mạng là $w_i$. Khi truyền dữ liệu dọc theo một đường đi từ phân hiệu $S$ đến phân hiệu $T$, **độ rủi ro của cả đường đi** bằng **giá trị rủi ro lớn nhất** trong các tuyến cáp thuộc đường đi đó.

Hãy tìm một đường đi từ $S$ đến $T$ có độ rủi ro nhỏ nhất có thể (Minimax Path). Quy ước nếu $S = T$ kết quả là `0`; nếu không tồn tại đường đi từ $S$ đến $T$, ghi `-1`.

### Dữ liệu vào (`BAI4.INP` hoặc `stdin`)
- Dòng đầu tiên chứa bốn số nguyên $N, M, S, T$ ($1 \le N \le 10^5,\; 0 \le M \le 2 \cdot 10^5,\; 1 \le S, T \le N$).
- $M$ dòng tiếp theo, mỗi dòng chứa ba số nguyên $u_i, v_i, w_i$ ($1 \le u_i, v_i \le N,\; 1 \le w_i \le 10^9$).

### Dữ liệu ra (`BAI4.OUT` hoặc `stdout`)
- Ghi một số nguyên duy nhất là độ rủi ro cực tiểu (hoặc `-1` nếu không đến được).

### Ví dụ

| `BAI4.INP` | `BAI4.OUT` | Giải thích |
| :--- | :--- | :--- |
| `4 4 1 4`<br>`1 2 5`<br>`2 4 6`<br>`1 3 3`<br>`3 4 4` | `4` | Đường đi `1 - 3 - 4` có cạnh lớn nhất là $\max(3, 4) = 4$, nhỏ hơn đường `1 - 2 - 4` ($\max(5, 6) = 6$). |

### Ràng buộc & Subtasks
- **Subtask 1 (30% – 6 test):** $N \le 100,\; M \le 500$.
- **Subtask 2 (30% – 6 test):** $N \le 2\,000,\; M \le 10^4$.
- **Subtask 3 (40% – 8 test):** $N \le 10^5,\; M \le 2 \cdot 10^5$.

---

## BÀI 5: TRUY VẤN CỰC TIỂU TRÊN ĐOẠN CÓ CẬP NHẬT (3,0 điểm)

Cho mảng $A$ gồm $N$ số nguyên và $Q$ truy vấn thuộc một trong hai loại:
- `1 pos val`: gán $A_{\text{pos}} = \text{val}$;
- `2 l r`: tìm giá trị nhỏ nhất $\min_{l \le i \le r} A_i$.

### Dữ liệu vào (`BAI5.INP` hoặc `stdin`)
- Dòng 1: $N, Q$ ($1 \le N, Q \le 2 \cdot 10^5$).
- Dòng 2: $N$ số nguyên $A_1, \dots, A_N$ ($|A_i| \le 10^9$).
- $Q$ dòng tiếp theo: `1 pos val` hoặc `2 l r`.

### Dữ liệu ra (`BAI5.OUT` hoặc `stdout`)
- Với mỗi truy vấn loại `2`, ghi giá trị nhỏ nhất của đoạn $[l, r]$ trên một dòng.

### Ví dụ

| `BAI5.INP` | `BAI5.OUT` | Giải thích |
| :--- | :--- | :--- |
| `5 4`<br>`5 2 8 1 9`<br>`2 1 5`<br>`1 4 7`<br>`2 2 5`<br>`2 3 5` | `1`<br>`2`<br>`7` | Ban đầu min `[1..5] = 1`; sau khi đổi `A[4]=7`, min `[2..5] = 2` và min `[3..5] = 7`. |

### Ràng buộc & Subtasks
- **Subtask 1 (30% – 6 test):** $N, Q \le 300$.
- **Subtask 2 (30% – 6 test):** $N, Q \le 10^4$.
- **Subtask 3 (40% – 8 test):** $N, Q \le 2 \cdot 10^5$.

---
*— HẾT ĐỀ THI (`5_PROBLEMS_20PTS`: 4,5 – 4,5 – 4,0 – 4,0 – 3,0) —*
