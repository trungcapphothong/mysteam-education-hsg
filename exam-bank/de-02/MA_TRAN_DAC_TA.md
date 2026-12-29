# MA TRẬN & BẢN ĐẶC TẢ ĐỀ THI SỐ 02
## HSG TIN HỌC 12 TP.HCM – CHUẨN 120 PHÚT (9763/KH-SGDĐT)

| Bài | Mã Themis | Chủ đề thuật toán | Mức độ | Số test | Điểm/test | Tổng điểm |
| :---: | :---: | :--- | :--- | :---: | :---: | :---: |
| 1 | `DE02_BAI1` | Đếm tần suất ký tự + Hoán vị Palindrome + GCD | Thông hiểu & Vận dụng | 20 | 0,225 | **4,5** |
| 2 | `DE02_BAI2` | Tham lam (Greedy) – Lập lịch hoạt động | Vận dụng | 20 | 0,225 | **4,5** |
| 3 | `DE02_BAI3` | Quy hoạch động Cái túi 0/1 (Rolling 1D Knapsack) | Vận dụng cao | 20 | 0,200 | **4,0** |
| 4 | `DE02_BAI4` | Đồ thị có hướng – Dijkstra + Đếm đường ngắn nhất | Vận dụng cao | 20 | 0,200 | **4,0** |
| 5 | `DE02_BAI5` | Thuật toán Knuth-Morris-Pratt (KMP) | Vận dụng rất cao | 20 | 0,150 | **3,0** |
| **Tổng** | **5 bài** | **100 bộ test chuẩn Themis 1.9** | **120 phút** | **100** | — | **20,0** |

---

## ĐẶC TẢ SUBTASKS CHI TIẾT (`Test01..Test20`)

### Bài 1 – `DE02_BAI1` (4,5 điểm – 20 test × 0,225đ)
| Subtask | Phạm vi test | Tỷ lệ | Giới hạn dữ liệu | Mục tiêu phân hóa |
| :---: | :---: | :---: | :--- | :--- |
| 1 | `Test01..Test08` | 40% (1,80đ) | $T \le 20,\; |S| \le 100$ | Đếm cơ bản + Euclid GCD |
| 2 | `Test09..Test14` | 30% (1,35đ) | $T \le 200,\; \sum |S| \le 2 \cdot 10^4$ | Bảng đếm 26 ký tự |
| 3 | `Test15..Test20` | 30% (1,35đ) | $T \le 1\,000,\; \sum |S| \le 2 \cdot 10^5$ | Fast I/O + đếm tần suất $O(\sum |S|)$ |

### Bài 2 – `DE02_BAI2` (4,5 điểm – 20 test × 0,225đ)
| Subtask | Phạm vi test | Tỷ lệ | Giới hạn dữ liệu | Mục tiêu phân hóa |
| :---: | :---: | :---: | :--- | :--- |
| 1 | `Test01..Test08` | 40% (1,80đ) | $N \le 2\,000$ | Quy hoạch động $O(N^2)$ hoặc chọn tham lam |
| 2 | `Test09..Test14` | 30% (1,35đ) | $N \le 2 \cdot 10^4$ | Sắp xếp theo thời điểm kết thúc $e_i$ |
| 3 | `Test15..Test20` | 30% (1,35đ) | $N \le 2 \cdot 10^5$, có khoảng chạm biên $e_i = s_j$ | Greedy $O(N \log N)$ tối ưu |

### Bài 3 – `DE02_BAI3` (4,0 điểm – 20 test × 0,200đ)
| Subtask | Phạm vi test | Tỷ lệ | Giới hạn dữ liệu | Mục tiêu phân hóa |
| :---: | :---: | :---: | :--- | :--- |
| 1 | `Test01..Test06` | 30% (1,20đ) | $N \le 18$ | Quay lui / duyệt nhị phân $O(2^N)$ |
| 2 | `Test07..Test12` | 30% (1,20đ) | $N \le 100,\; W \le 1\,000$ | DP 2 chiều $O(N \cdot W)$ |
| 3 | `Test13..Test20` | 40% (1,60đ) | $N \le 200,\; W \le 10^4,\; v_i \le 10^9$ | Rolling 1D Knapsack + `int64`, xử lý vật $w_i > W$ |

### Bài 4 – `DE02_BAI4` (4,0 điểm – 20 test × 0,200đ)
| Subtask | Phạm vi test | Tỷ lệ | Giới hạn dữ liệu | Mục tiêu phân hóa |
| :---: | :---: | :---: | :--- | :--- |
| 1 | `Test01..Test06` | 30% (1,20đ) | $N \le 100,\; M \le 500$ | Dijkstra $O(N^2)$ |
| 2 | `Test07..Test12` | 30% (1,20đ) | $N \le 2\,000,\; M \le 10^4$ | Dijkstra Priority Queue |
| 3 | `Test13..Test20` | 40% (1,60đ) | $N \le 10^5,\; M \le 2 \cdot 10^5$ (đa cạnh, đồ thị kim cương nhiều đường bằng nhau) | Dijkstra `heapq` + đếm đường modulo $10^9+7$, `int64` |

### Bài 5 – `DE02_BAI5` (3,0 điểm – 20 test × 0,150đ)
| Subtask | Phạm vi test | Tỷ lệ | Giới hạn dữ liệu | Mục tiêu phân hóa |
| :---: | :---: | :---: | :--- | :--- |
| 1 | `Test01..Test06` | 30% (0,90đ) | $|T| \le 300$ | So khớp trực tiếp $O(|T| \cdot |P|)$ |
| 2 | `Test07..Test12` | 30% (0,90đ) | $|T| \le 2 \cdot 10^4$ | Hashing hoặc KMP |
| 3 | `Test13..Test20` | 40% (1,20đ) | $|T| \le 2 \cdot 10^5$ (anti-naive `aaa...`) | Thuật toán KMP chuẩn $O(|T| + |P|)$ |
