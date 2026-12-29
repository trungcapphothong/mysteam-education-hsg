# SỞ GIÁO DỤC VÀ ĐÀO TẠO THÀNH PHỐ HỒ CHÍ MINH
## KỲ THI CHỌN HỌC SINH, HỌC VIÊN GIỎI LỚP 12 CẤP THÀNH PHỐ – NĂM HỌC 2026–2027
### ĐỀ LUYỆN TẬP CHUẨN SỐ 05 (CHỦ ĐỀ: MẢNG ĐẾM & CHUỖI – CHẶT NHỊ PHÂN KẾT QUẢ – DP 2D – KRUSKAL/DSU)

- **Môn thi:** TIN HỌC – LỚP 12 (Theo Kế hoạch số 9763/KH-SGDĐT ngày 18/09/2026)
- **Thời gian làm bài:** **120 phút** (không kể thời gian giao đề)
- **Tổng thang điểm:** **20,0 điểm** (05 bài độc lập – `EXAM_MODE=5_PROBLEMS_20PTS`)
- **Ngôn ngữ lập trình:** Python 3.10+ (ưu tiên khối GDTX) hoặc C++17
- **Đơn vị biên soạn:** Thầy Trương Minh Điệp – TT GDNN–GDTX Thủ Đức (**XMasterAI TMĐ**)

### BẢNG TỔNG QUAN ĐỀ THI

| Bài | Tên bài | Tên tệp chương trình | Tệp dữ liệu vào | Tệp kết quả ra | Điểm |
| :---: | :--- | :---: | :---: | :---: | :---: |
| 1 | Chuẩn hóa mật khẩu & Tần suất | `BAI1.PY` / `BAI1.CPP` | `BAI1.INP` | `BAI1.OUT` | 4,5 |
| 2 | Phân bổ máy chủ xử lý | `BAI2.PY` / `BAI2.CPP` | `BAI2.INP` | `BAI2.OUT` | 4,5 |
| 3 | Đếm đường đi tránh chướng ngại vật | `BAI3.PY` / `BAI3.CPP` | `BAI3.INP` | `BAI3.OUT` | 4,0 |
| 4 | Kết nối mạng cáp quang liên trường | `BAI4.PY` / `BAI4.CPP` | `BAI4.INP` | `BAI4.OUT` | 4,0 |
| 5 | Kiểm tra liên thông động & Kích thước nhóm (Online DSU) | `BAI5.PY` / `BAI5.CPP` | `BAI5.INP` | `BAI5.OUT` | 3,0 |

---

## BÀI 1: CHUẨN HÓA MẬT KHẨU & TẦN SUẤT (4,5 điểm)

Cho chuỗi mật khẩu $S$ có độ dài $N$ chỉ gồm các chữ cái tiếng Anh (`a`–`z`, `A`–`Z`) và chữ số (`0`–`9`), cùng một số nguyên dương $K$ ($1 \le K \le N$). Hệ thống kiểm định bảo mật cần tính ba thông số:
1. `BEST_CHAR`: Ký tự xuất hiện nhiều lần nhất trong $S$ (nếu có nhiều ký tự cùng đạt tần suất cao nhất, chọn ký tự có **mã ASCII nhỏ nhất**);
2. `MAX_FREQ`: Số lần xuất hiện của `BEST_CHAR`;
3. `DISTINCT_K`: Số lượng xâu con liên tiếp độ dài đúng bằng $K$ của $S$ mà trong đó tất cả $K$ ký tự đều **đôi một phân biệt**.

### Dữ liệu vào (`BAI1.INP` hoặc `stdin`)
- Dòng đầu tiên chứa hai số nguyên dương $N, K$ ($1 \le K \le N \le 2 \cdot 10^5$).
- Dòng thứ hai chứa chuỗi $S$ độ dài $N$.

### Dữ liệu ra (`BAI1.OUT` hoặc `stdout`)
- Ghi trên một dòng ba giá trị `BEST_CHAR MAX_FREQ DISTINCT_K` cách nhau bởi một dấu cách.

### Ví dụ

| `BAI1.INP` | `BAI1.OUT` | Giải thích |
| :--- | :--- | :--- |
| `7 3`<br>`abacaba` | `a 4 2` | Ký tự `a` xuất hiện nhiều nhất (`4` lần). Các xâu con độ dài `3` gồm: `aba, bac, aca, cab, aba`, trong đó có `2` xâu toàn ký tự phân biệt là `bac` và `cab`. |

### Ràng buộc & Subtasks
- **Subtask 1 (40% – 8 test):** $N \le 2\,000$.
- **Subtask 2 (30% – 6 test):** $N \le 2 \cdot 10^4,\; K \le 26$.
- **Subtask 3 (30% – 6 test):** $N \le 2 \cdot 10^5,\; 1 \le K \le N$.

---

## BÀI 2: PHÂN BỔ MÁY CHỦ XỬ LÝ (4,5 điểm)

Trung tâm dữ liệu cần xử lý $N$ tác vụ theo **đúng thứ tự** từ $1$ đến $N$; tác vụ thứ $i$ cần thời gian xử lý là $A_i$ giây. Có $K$ máy chủ giống hệt nhau. Ban kỹ thuật cần chia dãy $N$ tác vụ thành **tối đa $K$ đoạn liên tiếp** giao cho các máy chủ (mỗi máy chủ đảm nhận một đoạn liên tiếp các tác vụ, tổng thời gian xử lý của máy chủ là tổng $A_i$ trong đoạn được giao).

Hãy tìm giá trị **nhỏ nhất có thể** của thời gian xử lý lớn nhất trong số $K$ máy chủ.

### Dữ liệu vào (`BAI2.INP` hoặc `stdin`)
- Dòng đầu tiên chứa hai số nguyên dương $N, K$ ($1 \le K \le N \le 2 \cdot 10^5$).
- Dòng thứ hai chứa $N$ số nguyên dương $A_1, A_2, \dots, A_N$ ($1 \le A_i \le 10^9$).

### Dữ liệu ra (`BAI2.OUT` hoặc `stdout`)
- Ghi một số nguyên duy nhất là tải cực đại nhỏ nhất có thể.

### Ví dụ

| `BAI2.INP` | `BAI2.OUT` | Giải thích |
| :--- | :--- | :--- |
| `5 3`<br>`7 2 5 10 8` | `14` | Chia thành 3 đoạn `[7, 2, 5]` (tổng `14`), `[10]` (tổng `10`), `[8]` (tổng `8`). Thời gian lớn nhất là `14`, nhỏ nhất có thể. |

### Ràng buộc & Subtasks
- **Subtask 1 (40% – 8 test):** $N \le 200,\; K \le 20$.
- **Subtask 2 (30% – 6 test):** $N \le 2 \cdot 10^4,\; A_i \le 10^4$.
- **Subtask 3 (30% – 6 test):** $N \le 2 \cdot 10^5,\; A_i \le 10^9$.

---

## BÀI 3: ĐẾM ĐƯỜNG ĐI TRÁNH CHƯỚNG NGẠI VẬT (4,0 điểm)

Cho bản đồ lưới ô vuông kích thước $M \times N$ ($M$ hàng, $N$ cột). Mỗi ô trên lưới là một trong hai ký tự:
- `.`: ô trống có thể đi qua;
- `#`: chướng ngại vật không thể đi vào.

Một robot xuất phát tại ô $(1, 1)$ và muốn đến ô $(M, N)$, tại mỗi bước chỉ được đi **sang phải** $(i, j+1)$ hoặc **xuống dưới** $(i+1, j)$. Hãy đếm số lượng đường đi hợp lệ khác nhau từ $(1, 1)$ đến $(M, N)$ không đi qua chướng ngại vật. Vì kết quả có thể rất lớn, hãy in ra phần dư của nó khi chia cho $10^9 + 7$.

### Dữ liệu vào (`BAI3.INP` hoặc `stdin`)
- Dòng đầu tiên chứa hai số nguyên dương $M, N$ ($1 \le M, N \le 1\,000$).
- $M$ dòng tiếp theo, mỗi dòng chứa một xâu đúng $N$ ký tự gồm `.` và `#`.

### Dữ liệu ra (`BAI3.OUT` hoặc `stdout`)
- Ghi một số nguyên duy nhất là số đường đi hợp lệ modulo $10^9 + 7$.

### Ví dụ

| `BAI3.INP` | `BAI3.OUT` | Giải thích |
| :--- | :--- | :--- |
| `3 3`<br>`...`<br>`.#.`<br>`...` | `2` | Có 2 đường đi: đi sát biên trên–phải hoặc đi sát biên trái–dưới để tránh ô vật cản `(2, 2)`. |

### Ràng buộc & Subtasks
- **Subtask 1 (30% – 6 test):** $M, N \le 15$.
- **Subtask 2 (30% – 6 test):** $M, N \le 200$.
- **Subtask 3 (40% – 8 test):** $M, N \le 1\,000$ (bao gồm test vật cản ngay tại `(1,1)` hoặc `(M,N)`).

---

## BÀI 4: KẾT NỐI MẠNG CÁP QUANG LIÊN TRƯỜNG (4,0 điểm)

Sở GD&ĐT TP.HCM dự kiến nối mạng cáp quang cho $N$ cơ sở giáo dục (đánh số từ $1$ đến $N$). Có $M$ tuyến cáp khả thi, tuyến thứ $i$ nối hai cơ sở $u_i$ và $v_i$ với chi phí đầu tư $w_i$.

Cần chọn ra một tập hợp các tuyến cáp sao cho tất cả $N$ cơ sở đều kết nối thông suốt với nhau (trực tiếp hoặc gián tiếp) với **tổng chi phí nhỏ nhất**. Nếu không thể kết nối tất cả $N$ cơ sở, ghi `-1`. Ngược lại, ghi ra hai số:
1. `TOTAL_COST`: Tổng chi phí nhỏ nhất của mạng cáp khung (MST);
2. `MAX_EDGE`: Chi phí của tuyến cáp đắt nhất được chọn trong mạng khung tối ưu (quy ước nếu $N = 1$ thì `TOTAL_COST = 0`, `MAX_EDGE = 0`).

### Dữ liệu vào (`BAI4.INP` hoặc `stdin`)
- Dòng đầu tiên chứa hai số nguyên $N, M$ ($1 \le N \le 10^5,\; 0 \le M \le 2 \cdot 10^5$).
- $M$ dòng tiếp theo, mỗi dòng chứa ba số nguyên $u_i, v_i, w_i$ ($1 \le u_i, v_i \le N,\; 1 \le w_i \le 10^9$).

### Dữ liệu ra (`BAI4.OUT` hoặc `stdout`)
- Nếu không liên thông hết $N$ cơ sở, ghi `-1`.
- Ngược lại ghi `TOTAL_COST MAX_EDGE` trên một dòng.

### Ví dụ

| `BAI4.INP` | `BAI4.OUT` | Giải thích |
| :--- | :--- | :--- |
| `4 5`<br>`1 2 1`<br>`2 3 4`<br>`1 3 3`<br>`3 4 2`<br>`2 4 5` | `6 3` | Cây khung nhỏ nhất chọn 3 cạnh `(1,2,1)`, `(3,4,2)`, `(1,3,3)` $\Rightarrow$ tổng `6`, cạnh lớn nhất `3`. |

### Ràng buộc & Subtasks
- **Subtask 1 (30% – 6 test):** $N \le 100,\; M \le 500$.
- **Subtask 2 (30% – 6 test):** $N \le 2\,000,\; M \le 10^4$.
- **Subtask 3 (40% – 8 test):** $N \le 10^5,\; M \le 2 \cdot 10^5$.

---

## BÀI 5: KIỂM TRA LIÊN THÔNG ĐỘNG & KÍCH THƯỚC NHÓM (3,0 điểm)

Hệ thống mạng gồm $N$ máy tính ban đầu tách rời nhau (đánh số $1 \dots N$). Có $Q$ thao tác lần lượt xảy ra theo thời gian thực:
- `1 u v`: nối cáp giữa máy `u` và máy `v`;
- `2 u v`: kiểm tra máy `u` và máy `v` hiện đã cùng thành phần liên thông chưa (ghi `YES` hoặc `NO`);
- `3 u`: ghi ra số lượng máy tính thuộc thành phần liên thông hiện tại chứa máy `u`.

### Dữ liệu vào (`BAI5.INP` hoặc `stdin`)
- Dòng 1: $N, Q$ ($1 \le N, Q \le 2 \cdot 10^5$).
- $Q$ dòng tiếp theo: mỗi dòng là một trong ba thao tác trên.

### Dữ liệu ra (`BAI5.OUT` hoặc `stdout`)
- Với mỗi thao tác loại `2` hoặc `3`, ghi kết quả tương ứng trên một dòng.

### Ví dụ

| `BAI5.INP` | `BAI5.OUT` | Giải thích |
| :--- | :--- | :--- |
| `5 5`<br>`1 1 2`<br>`1 2 3`<br>`2 1 3`<br>`2 1 4`<br>`3 2` | `YES`<br>`NO`<br>`3` | Sau 2 lệnh nối, nhóm `{1,2,3}` có kích thước `3`, đỉnh `4` nằm ngoài nhóm. |

### Ràng buộc & Subtasks
- **Subtask 1 (30% – 6 test):** $N, Q \le 400$.
- **Subtask 2 (30% – 6 test):** $N, Q \le 15\,000$.
- **Subtask 3 (40% – 8 test):** $N, Q \le 2 \cdot 10^5$.

---
*— HẾT ĐỀ THI (`5_PROBLEMS_20PTS`: 4,5 – 4,5 – 4,0 – 4,0 – 3,0) —*
