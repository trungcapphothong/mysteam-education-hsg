# SỞ GIÁO DỤC VÀ ĐÀO TẠO THÀNH PHỐ HỒ CHÍ MINH
## KỲ THI CHỌN HỌC SINH, HỌC VIÊN GIỎI LỚP 12 CẤP THÀNH PHỐ – NĂM HỌC 2026–2027
### ĐỀ LUYỆN TẬP CHUẨN SỐ 02 (CHỦ ĐỀ: XÂU ĐỐI XỨNG & GCD – GREEDY LỊCH TRÌNH – KNAPSACK – DIJKSTRA)

- **Môn thi:** TIN HỌC – LỚP 12 (Theo Kế hoạch số 9763/KH-SGDĐT ngày 18/09/2026)
- **Thời gian làm bài:** **120 phút** (không kể thời gian giao đề)
- **Tổng thang điểm:** **20,0 điểm** (05 bài độc lập – `EXAM_MODE=5_PROBLEMS_20PTS`)
- **Ngôn ngữ lập trình:** Python 3.10+ (ưu tiên khối GDTX) hoặc C++17
- **Đơn vị biên soạn:** Thầy Trương Minh Điệp – TT GDNN–GDTX Thủ Đức (**XMasterAI TMĐ**)

### BẢNG TỔNG QUAN ĐỀ THI

| Bài | Tên bài | Tên tệp chương trình | Tệp dữ liệu vào | Tệp kết quả ra | Điểm |
| :---: | :--- | :---: | :---: | :---: | :---: |
| 1 | Mã đối xứng & Ước chung lớn nhất | `BAI1.PY` / `BAI1.CPP` | `BAI1.INP` | `BAI1.OUT` | 4,5 |
| 2 | Lập lịch hội thảo STEM | `BAI2.PY` / `BAI2.CPP` | `BAI2.INP` | `BAI2.OUT` | 4,5 |
| 3 | Balo thiết bị phòng Lab | `BAI3.PY` / `BAI3.CPP` | `BAI3.INP` | `BAI3.OUT` | 4,0 |
| 4 | Đường giao hàng nhanh nhất | `BAI4.PY` / `BAI4.CPP` | `BAI4.INP` | `BAI4.OUT` | 4,0 |
| 5 | Khớp mẫu chuỗi tốc độ cao (KMP) | `BAI5.PY` / `BAI5.CPP` | `BAI5.INP` | `BAI5.OUT` | 3,0 |

---

## BÀI 1: MÃ ĐỐI XỨNG & ƯỚC CHUNG LỚN NHẤT (4,5 điểm)

Cho $T$ chuỗi ký tự chỉ gồm các chữ cái tiếng Anh in thường (`a`–`z`). Với mỗi chuỗi $S$, hãy xác định hai chỉ số bảo mật:
1. $L$: Độ dài lớn nhất của một **xâu đối xứng** (palindrome) có thể tạo thành bằng cách chọn ra một số ký tự của $S$ và sắp xếp lại chúng theo thứ tự bất kỳ;
2. $G$: Ước chung lớn nhất ($\gcd$) của số lần xuất hiện của tất cả các ký tự khác nhau có mặt trong $S$.

### Dữ liệu vào (`BAI1.INP` hoặc `stdin`)
- Dòng đầu tiên chứa số nguyên dương $T$ ($1 \le T \le 1\,000$).
- $T$ dòng tiếp theo, mỗi dòng chứa một xâu khác rỗng $S$ chỉ gồm các chữ cái thường (`a`–`z`). Tổng độ dài tất cả các xâu không vượt quá $2 \cdot 10^5$.

### Dữ liệu ra (`BAI1.OUT` hoặc `stdout`)
- Gồm $T$ dòng, mỗi dòng ghi hai số nguyên `L G` cách nhau bởi một dấu cách.

### Ví dụ

| `BAI1.INP` | `BAI1.OUT` | Giải thích |
| :--- | :--- | :--- |
| `2`<br>`abccccdd`<br>`aabbcc` | `7 1`<br>`6 2` | • `abccccdd`: tần suất `a:1, b:1, c:4, d:2` $\Rightarrow$ ghép được `dccaccd` (dài `7`); $\gcd(1,1,4,2) = 1$.<br>• `aabbcc`: tần suất `a:2, b:2, c:2` $\Rightarrow$ ghép được `abccba` (dài `6`); $\gcd(2,2,2) = 2$. |

### Ràng buộc & Subtasks
- **Subtask 1 (40% – 8 test):** $T \le 20,\; |S| \le 100$.
- **Subtask 2 (30% – 6 test):** $T \le 200$, tổng $|S| \le 2 \cdot 10^4$.
- **Subtask 3 (30% – 6 test):** $T \le 1\,000$, tổng $|S| \le 2 \cdot 10^5$.

---

## BÀI 2: LẬP LỊCH HỘI THẢO STEM (4,5 điểm)

Trung tâm GDNN–GDTX tổ chức $N$ chuyên đề STEM trong ngày hội sáng tạo tại một hội trường duy nhất. Chuyên đề thứ $i$ diễn ra trong khoảng thời gian $[s_i, e_i)$ ($0 \le s_i < e_i \le 10^9$). Hai chuyên đề $i$ và $j$ có thể cùng được tổ chức nếu chúng không trùng thời gian, tức là $e_i \le s_j$ hoặc $e_j \le s_i$.

Hãy tìm số lượng chuyên đề **nhiều nhất** có thể chọn để tổ chức trong hội trường.

### Dữ liệu vào (`BAI2.INP` hoặc `stdin`)
- Dòng đầu tiên chứa số nguyên dương $N$ ($1 \le N \le 2 \cdot 10^5$).
- $N$ dòng tiếp theo, mỗi dòng chứa hai số nguyên $s_i, e_i$ ($0 \le s_i < e_i \le 10^9$).

### Dữ liệu ra (`BAI2.OUT` hoặc `stdout`)
- Ghi một số nguyên duy nhất là số lượng chuyên đề tối đa có thể chọn.

### Ví dụ

| `BAI2.INP` | `BAI2.OUT` | Giải thích |
| :--- | :--- | :--- |
| `5`<br>`1 4`<br>`3 5`<br>`0 6`<br>`5 7`<br>`8 9` | `3` | Chọn các chuyên đề `[1, 4]`, `[5, 7]` và `[8, 9]` (tổng cộng 3 chuyên đề). |

### Ràng buộc & Subtasks
- **Subtask 1 (40% – 8 test):** $N \le 2\,000$.
- **Subtask 2 (30% – 6 test):** $N \le 2 \cdot 10^4$.
- **Subtask 3 (30% – 6 test):** $N \le 2 \cdot 10^5$.

---

## BÀI 3: BALO THIẾT BỊ PHÒNG LAB (4,0 điểm)

Đội tuyển Robotics cần mang một số thiết bị thực hành từ phòng Lab đến địa điểm thi đấu. Có $N$ thiết bị phân biệt; thiết bị thứ $i$ có khối lượng $w_i$ (gam) và giá trị sử dụng $v_i$. Balo chuyên dụng chịu được tổng khối lượng tối đa là $W$ (gam). Mỗi thiết bị chỉ được chọn tối đa một lần.

Hãy tính tổng giá trị sử dụng lớn nhất có thể mang theo.

### Dữ liệu vào (`BAI3.INP` hoặc `stdin`)
- Dòng đầu tiên chứa hai số nguyên dương $N, W$ ($1 \le N \le 200,\; 1 \le W \le 10^4$).
- $N$ dòng tiếp theo, mỗi dòng chứa hai số nguyên dương $w_i, v_i$ ($1 \le w_i \le 10^4,\; 1 \le v_i \le 10^9$).

### Dữ liệu ra (`BAI3.OUT` hoặc `stdout`)
- Ghi một số nguyên duy nhất là tổng giá trị lớn nhất đạt được.

### Ví dụ

| `BAI3.INP` | `BAI3.OUT` | Giải thích |
| :--- | :--- | :--- |
| `3 8`<br>`3 30`<br>`4 50`<br>`5 60` | `90` | Chọn thiết bị 1 `(3, 30)` và thiết bị 3 `(5, 60)` có tổng khối lượng $3+5=8 \le 8$, tổng giá trị $30+60=90$. |

### Ràng buộc & Subtasks
- **Subtask 1 (30% – 6 test):** $N \le 18$.
- **Subtask 2 (30% – 6 test):** $N \le 100,\; W \le 1\,000$.
- **Subtask 3 (40% – 8 test):** $N \le 200,\; W \le 10^4,\; v_i \le 10^9$.

---

## BÀI 4: ĐƯỜNG GIAO HÀNG NHANH NHẤT (4,0 điểm)

Hệ thống bản đồ giao thông thông minh TP.HCM gồm $N$ nút giao (đánh số từ $1$ đến $N$) và $M$ đoạn đường **một chiều** có thời gian di chuyển dương. Một xe tự hành xuất phát từ nút $1$ cần đi tới nút $N$.

Hãy tìm:
1. $D$: Thời gian di chuyển ngắn nhất từ $1$ đến $N$;
2. $\text{CNT}$: Số lượng đường đi khác nhau đạt đúng thời gian ngắn nhất $D$, lấy phần dư khi chia cho $10^9 + 7$.

Nếu không tồn tại đường đi từ $1$ đến $N$, chỉ cần in ra `-1`.

### Dữ liệu vào (`BAI4.INP` hoặc `stdin`)
- Dòng đầu tiên chứa hai số nguyên $N, M$ ($1 \le N \le 10^5,\; 0 \le M \le 2 \cdot 10^5$).
- $M$ dòng tiếp theo, mỗi dòng chứa ba số nguyên $u, v, w$ ($1 \le u, v \le N,\; 1 \le w \le 10^9$) biểu diễn đoạn đường một chiều từ $u$ đến $v$ tốn thời gian $w$.

### Dữ liệu ra (`BAI4.OUT` hoặc `stdout`)
- Nếu không đến được $N$, ghi `-1`.
- Ngược lại ghi `D CNT` trên một dòng, cách nhau bởi một dấu cách.

### Ví dụ

| `BAI4.INP` | `BAI4.OUT` | Giải thích |
| :--- | :--- | :--- |
| `4 5`<br>`1 2 2`<br>`1 3 2`<br>`2 4 3`<br>`3 4 3`<br>`1 4 6` | `5 2` | Có 2 đường đi ngắn nhất đều tốn `5` đơn vị thời gian: `1 -> 2 -> 4` và `1 -> 3 -> 4`. |

### Ràng buộc & Subtasks
- **Subtask 1 (30% – 6 test):** $N \le 100,\; M \le 500$.
- **Subtask 2 (30% – 6 test):** $N \le 2\,000,\; M \le 10^4$.
- **Subtask 3 (40% – 8 test):** $N \le 10^5,\; M \le 2 \cdot 10^5$ (có thể có nhiều cạnh song song giữa hai đỉnh).

---

## BÀI 5: KHỚP MẪU CHUỖI TỐC ĐỘ CAO (3,0 điểm)

Cho chuỗi văn bản $T$ và chuỗi mẫu $P$ chỉ gồm các chữ cái tiếng Anh in thường (`a`–`z`). Hãy tìm tất cả các lần xuất hiện của $P$ trong $T$ (các lần xuất hiện **có thể gối lên nhau**), sau đó in ra ba số nguyên:
1. `CNT`: Tổng số lần $P$ xuất hiện trong $T$;
2. `FIRST`: Vị trí bắt đầu (đánh số từ `1`) của lần xuất hiện đầu tiên (`-1` nếu `CNT = 0`);
3. `LAST`: Vị trí bắt đầu của lần xuất hiện cuối cùng (`-1` nếu `CNT = 0`).

### Dữ liệu vào (`BAI5.INP` hoặc `stdin`)
- Dòng 1: xâu $T$ ($1 \le |T| \le 2 \cdot 10^5$).
- Dòng 2: xâu $P$ ($1 \le |P| \le |T|$).

### Dữ liệu ra (`BAI5.OUT` hoặc `stdout`)
- Ghi một dòng duy nhất: `CNT FIRST LAST`.

### Ví dụ

| `BAI5.INP` | `BAI5.OUT` | Giải thích |
| :--- | :--- | :--- |
| `ababa`<br>`aba` | `2 1 3` | Mẫu `aba` xuất hiện 2 lần tại vị trí `1` và `3` (gối nhau ở chữ `a`). |

### Ràng buộc & Subtasks
- **Subtask 1 (30% – 6 test):** $|T| \le 300$.
- **Subtask 2 (30% – 6 test):** $|T| \le 2 \cdot 10^4$.
- **Subtask 3 (40% – 8 test):** $|T| \le 2 \cdot 10^5$ (gồm test lặp cực hạn `aaaa...`).

---
*— HẾT ĐỀ THI (`5_PROBLEMS_20PTS`: 4,5 – 4,5 – 4,0 – 4,0 – 3,0) —*
