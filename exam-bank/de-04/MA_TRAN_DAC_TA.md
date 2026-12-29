# MA TRẬN & BẢN ĐẶC TẢ ĐỀ THI SỐ 04
## HSG TIN HỌC 12 TP.HCM – CHUẨN 120 PHÚT (9763/KH-SGDĐT)

| Bài | Mã Themis | Chủ đề thuật toán | Mức độ | Số test | Điểm/test | Tổng điểm |
| :---: | :---: | :--- | :--- | :---: | :---: | :---: |
| 1 | `DE04_BAI1` | Lũy thừa nhị phân (Binary Exponentiation) $O(\log b)$ | Thông hiểu & Vận dụng | 20 | 0,225 | **4,5** |
| 2 | `DE04_BAI2` | Cửa sổ trượt (Sliding Window) trên dãy dương | Vận dụng | 20 | 0,225 | **4,5** |
| 3 | `DE04_BAI3` | Quy hoạch động Chia kẹo (Subset Sum Bitset DP) | Vận dụng cao | 20 | 0,200 | **4,0** |
| 4 | `DE04_BAI4` | Đồ thị hai phía – BFS tô 2 màu (Bipartite Graph) | Vận dụng cao | 20 | 0,200 | **4,0** |
| 5 | `DE04_BAI5` | Nén tọa độ + Cây Fenwick (Inversion Count) | Vận dụng rất cao | 20 | 0,150 | **3,0** |
| **Tổng** | **5 bài** | **100 bộ test chuẩn Themis 1.9** | **120 phút** | **100** | — | **20,0** |

---

## ĐẶC TẢ SUBTASKS CHI TIẾT (`Test01..Test20`)

### Bài 1 – `DE04_BAI1` (4,5 điểm – 20 test × 0,225đ)
| Subtask | Phạm vi test | Tỷ lệ | Giới hạn dữ liệu | Mục tiêu phân hóa |
| :---: | :---: | :---: | :--- | :--- |
| 1 | `Test01..Test08` | 40% (1,80đ) | $Q \le 100,\; b \le 10^5$ | Nhân lặp $O(b)$ |
| 2 | `Test09..Test14` | 30% (1,35đ) | $Q \le 10^4,\; a, b \le 10^9$ | Lũy thừa nhanh chia đôi |
| 3 | `Test15..Test20` | 30% (1,35đ) | $Q \le 10^5,\; a, b \le 10^{18},\; m \le 10^9$ (test $0^0$, $m=1$) | `pow(a, b, m)` Python / `a %= m` tránh tràn `int64` trong C++ |

### Bài 2 – `DE04_BAI2` (4,5 điểm – 20 test × 0,225đ)
| Subtask | Phạm vi test | Tỷ lệ | Giới hạn dữ liệu | Mục tiêu phân hóa |
| :---: | :---: | :---: | :--- | :--- |
| 1 | `Test01..Test08` | 40% (1,80đ) | $N \le 2\,000$ | Duyệt $O(N^2)$ |
| 2 | `Test09..Test14` | 30% (1,35đ) | $N \le 2 \cdot 10^4$ | Prefix Sum + Chặt nhị phân $O(N \log N)$ |
| 3 | `Test15..Test20` | 30% (1,35đ) | $N \le 2 \cdot 10^5,\; S \le 10^{15}$ (test không tồn tại đoạn $\ge S$) | Sliding Window 2 lượt $O(N)$ |

### Bài 3 – `DE04_BAI3` (4,0 điểm – 20 test × 0,200đ)
| Subtask | Phạm vi test | Tỷ lệ | Giới hạn dữ liệu | Mục tiêu phân hóa |
| :---: | :---: | :---: | :--- | :--- |
| 1 | `Test01..Test06` | 30% (1,20đ) | $N \le 20$ | Quay lui $O(2^N)$ |
| 2 | `Test07..Test12` | 30% (1,20đ) | $N \le 100,\; \sum A_i \le 5\,000$ | DP 1D boolean cơ bản |
| 3 | `Test13..Test20` | 40% (1,60đ) | $N \le 200,\; \sum A_i \le 50\,000$ | Bitset DP (`dp \|= dp << x` Python / `std::bitset` C++) |

### Bài 4 – `DE04_BAI4` (4,0 điểm – 20 test × 0,200đ)
| Subtask | Phạm vi test | Tỷ lệ | Giới hạn dữ liệu | Mục tiêu phân hóa |
| :---: | :---: | :---: | :--- | :--- |
| 1 | `Test01..Test06` | 30% (1,20đ) | $N \le 100,\; M \le 500$ | DFS/BFS tô 2 màu |
| 2 | `Test07..Test12` | 30% (1,20đ) | $N \le 2\,000,\; M \le 10^4$ | Danh sách kề + BFS nhiều thành phần |
| 3 | `Test13..Test20` | 40% (1,60đ) | $N \le 10^5,\; M \le 2 \cdot 10^5$ (gồm chu trình lẻ dài, tự khuyên, nhiều thành phần) | BFS tô màu khử đệ quy + cộng $\max(c_0, c_1)$ từng thành phần |

### Bài 5 – `DE04_BAI5` (3,0 điểm – 20 test × 0,150đ)
| Subtask | Phạm vi test | Tỷ lệ | Giới hạn dữ liệu | Mục tiêu phân hóa |
| :---: | :---: | :---: | :--- | :--- |
| 1 | `Test01..Test06` | 30% (0,90đ) | $N \le 200$ | Hai vòng lặp $O(N^2)$ |
| 2 | `Test07..Test12` | 30% (0,90đ) | $N \le 10^4$ | Merge Sort / BIT cơ bản |
| 3 | `Test13..Test20` | 40% (1,20đ) | $N \le 2 \cdot 10^5$ (gồm dãy giảm ngặt $\approx 2 \cdot 10^{10}$) | Nén tọa độ + BIT $O(N \log N)$, `int64` |
