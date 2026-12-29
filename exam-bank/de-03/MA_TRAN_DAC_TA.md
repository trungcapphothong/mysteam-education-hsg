# MA TRẬN & BẢN ĐẶC TẢ ĐỀ THI SỐ 03
## HSG TIN HỌC 12 TP.HCM – CHUẨN 120 PHÚT (9763/KH-SGDĐT)

| Bài | Mã Themis | Chủ đề thuật toán | Mức độ | Số test | Điểm/test | Tổng điểm |
| :---: | :---: | :--- | :--- | :---: | :---: | :---: |
| 1 | `DE03_BAI1` | Sàng tổng ước số (Divisor Sum Sieve) & Đồng dư | Thông hiểu & Vận dụng | 20 | 0,225 | **4,5** |
| 2 | `DE03_BAI2` | Mảng tiền tố (Prefix Sum) modulo $K$ + Hash/Mảng | Vận dụng | 20 | 0,225 | **4,5** |
| 3 | `DE03_BAI3` | Quy hoạch động trên xâu (LCS Rolling 1D / Bitset) | Vận dụng cao | 20 | 0,200 | **4,0** |
| 4 | `DE03_BAI4` | Đồ thị vô hướng – Minimax Path (Kruskal DSU / Dijkstra) | Vận dụng cao | 20 | 0,200 | **4,0** |
| 5 | `DE03_BAI5` | Cây phân đoạn lặp (Iterative Segment Tree – RMQ) | Vận dụng rất cao | 20 | 0,150 | **3,0** |
| **Tổng** | **5 bài** | **100 bộ test chuẩn Themis 1.9** | **120 phút** | **100** | — | **20,0** |

---

## ĐẶC TẢ SUBTASKS CHI TIẾT (`Test01..Test20`)

### Bài 1 – `DE03_BAI1` (4,5 điểm – 20 test × 0,225đ)
| Subtask | Phạm vi test | Tỷ lệ | Giới hạn dữ liệu | Mục tiêu phân hóa |
| :---: | :---: | :---: | :--- | :--- |
| 1 | `Test01..Test08` | 40% (1,80đ) | $N \le 1\,000,\; A_i \le 10^4$ | Duyệt ước $O(\sqrt{A_i})$ từng phần tử |
| 2 | `Test09..Test14` | 30% (1,35đ) | $N \le 2 \cdot 10^4,\; A_i \le 2 \cdot 10^5$ | Sàng bội cộng dồn tổng ước $O(M \log M)$ |
| 3 | `Test15..Test20` | 30% (1,35đ) | $N \le 10^5,\; A_i \le 10^6$ | Sàng ước tối ưu (SPF / bội số) + đồng dư $10^9+7$ |

### Bài 2 – `DE03_BAI2` (4,5 điểm – 20 test × 0,225đ)
| Subtask | Phạm vi test | Tỷ lệ | Giới hạn dữ liệu | Mục tiêu phân hóa |
| :---: | :---: | :---: | :--- | :--- |
| 1 | `Test01..Test08` | 40% (1,80đ) | $N \le 2\,000$ | Duyệt $O(N^2)$ mọi đoạn con |
| 2 | `Test09..Test14` | 30% (1,35đ) | $N \le 2 \cdot 10^4,\; A_i \ge 0$ | Prefix Sum mod $K$ không cần xử lý số dư âm |
| 3 | `Test15..Test20` | 30% (1,35đ) | $N \le 2 \cdot 10^5,\; |A_i| \le 10^9$ | Prefix Sum mod $K$ chuẩn hóa `((s % K) + K) % K` (C++), `int64` |

### Bài 3 – `DE03_BAI3` (4,0 điểm – 20 test × 0,200đ)
| Subtask | Phạm vi test | Tỷ lệ | Giới hạn dữ liệu | Mục tiêu phân hóa |
| :---: | :---: | :---: | :--- | :--- |
| 1 | `Test01..Test06` | 30% (1,20đ) | $|X|, |Y| \le 20$ | Đệ quy có nhớ / vét cạn |
| 2 | `Test07..Test12` | 30% (1,20đ) | $|X|, |Y| \le 300$ | DP 2D cơ bản `dp[i][j]` |
| 3 | `Test13..Test20` | 40% (1,60đ) | $|X|, |Y| \le 2\,000$ | Rolling 1D DP hoặc Bit-parallel LCS tối ưu thời gian chạy Python |

### Bài 4 – `DE03_BAI4` (4,0 điểm – 20 test × 0,200đ)
| Subtask | Phạm vi test | Tỷ lệ | Giới hạn dữ liệu | Mục tiêu phân hóa |
| :---: | :---: | :---: | :--- | :--- |
| 1 | `Test01..Test06` | 30% (1,20đ) | $N \le 100,\; M \le 500$ | Floyd-Warshall / BFS theo ngưỡng |
| 2 | `Test07..Test12` | 30% (1,20đ) | $N \le 2\,000,\; M \le 10^4$ | Chặt nhị phân đáp án + BFS |
| 3 | `Test13..Test20` | 40% (1,60đ) | $N \le 10^5,\; M \le 2 \cdot 10^5$ (test $S=T$, không liên thông) | DSU sắp xếp cạnh tăng dần (Kruskal) hoặc Modified Dijkstra $O(M \log M)$ |

### Bài 5 – `DE03_BAI5` (3,0 điểm – 20 test × 0,150đ)
| Subtask | Phạm vi test | Tỷ lệ | Giới hạn dữ liệu | Mục tiêu phân hóa |
| :---: | :---: | :---: | :--- | :--- |
| 1 | `Test01..Test06` | 30% (0,90đ) | $N, Q \le 300$ | Duyệt tìm min trực tiếp $O(N \cdot Q)$ |
| 2 | `Test07..Test12` | 30% (0,90đ) | $N, Q \le 10^4$ | Chia khối hoặc Segment Tree đệ quy |
| 3 | `Test13..Test20` | 40% (1,20đ) | $N, Q \le 2 \cdot 10^5$ | Iterative Segment Tree khử đệ quy $O((N+Q)\log N)$ |
