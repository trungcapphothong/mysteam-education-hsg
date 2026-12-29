# MA TRẬN & BẢN ĐẶC TẢ ĐỀ THI SỐ 01
## HSG TIN HỌC 12 TP.HCM – CHUẨN 120 PHÚT (9763/KH-SGDĐT)

| Bài | Mã Themis | Chủ đề thuật toán | Mức độ | Số test | Điểm/test | Tổng điểm |
| :---: | :---: | :--- | :--- | :---: | :---: | :---: |
| 1 | `DE01_BAI1` | Sàng Eratosthenes + Tổng chữ số + Prefix Sum | Thông hiểu & Vận dụng | 20 | 0,225 | **4,5** |
| 2 | `DE01_BAI2` | Sắp xếp + Hai con trỏ (Two Pointers) | Vận dụng | 20 | 0,225 | **4,5** |
| 3 | `DE01_BAI3` | Quy hoạch động bảng 2 trạng thái (Rolling DP) | Vận dụng cao | 20 | 0,200 | **4,0** |
| 4 | `DE01_BAI4` | Đồ thị vô hướng – BFS liên thông & Đường đi ngắn nhất | Vận dụng cao | 20 | 0,200 | **4,0** |
| 5 | `DE01_BAI5` | Cây Fenwick (Binary Indexed Tree – BIT) | Vận dụng rất cao | 20 | 0,150 | **3,0** |
| **Tổng** | **5 bài** | **100 bộ test chuẩn Themis 1.9** | **120 phút** | **100** | — | **20,0** |

---

## ĐẶC TẢ SUBTASKS CHI TIẾT (`Test01..Test20`)

### Bài 1 – `DE01_BAI1` (4,5 điểm – 20 test × 0,225đ)
| Subtask | Phạm vi test | Tỷ lệ | Giới hạn dữ liệu | Mục tiêu phân hóa |
| :---: | :---: | :---: | :--- | :--- |
| 1 | `Test01..Test08` | 40% (1,80đ) | $Q \le 100,\; R \le 10^3$ | Kiểm tra nguyên tố $O(\sqrt{n})$ trực tiếp cho từng truy vấn |
| 2 | `Test09..Test14` | 30% (1,35đ) | $Q \le 10^3,\; R \le 10^5$ | Sàng nguyên tố cơ bản kết hợp vòng lặp đếm |
| 3 | `Test15..Test20` | 30% (1,35đ) | $Q \le 10^5,\; R \le 10^6$ | Sàng Eratosthenes + Mảng cộng dồn $O(1)$/truy vấn + Fast I/O |

### Bài 2 – `DE01_BAI2` (4,5 điểm – 20 test × 0,225đ)
| Subtask | Phạm vi test | Tỷ lệ | Giới hạn dữ liệu | Mục tiêu phân hóa |
| :---: | :---: | :---: | :--- | :--- |
| 1 | `Test01..Test08` | 40% (1,80đ) | $N \le 2\,000$ | Hai vòng lặp lồng nhau $O(N^2)$ |
| 2 | `Test09..Test14` | 30% (1,35đ) | $N \le 2 \cdot 10^4$ | Sort + tìm kiếm nhị phân `bisect_right` |
| 3 | `Test15..Test20` | 30% (1,35đ) | $N \le 2 \cdot 10^5$, test trùng lặp & số âm, $K = 0$ | Sort + Two Pointers $O(N \log N)$, kết quả vượt `int32` ($\le 2 \cdot 10^{10}$) |

### Bài 3 – `DE01_BAI3` (4,0 điểm – 20 test × 0,200đ)
| Subtask | Phạm vi test | Tỷ lệ | Giới hạn dữ liệu | Mục tiêu phân hóa |
| :---: | :---: | :---: | :--- | :--- |
| 1 | `Test01..Test06` | 30% (1,20đ) | $M, N \le 10$ | Đệ quy / Quay lui thử vị trí nhân đôi |
| 2 | `Test07..Test12` | 30% (1,20đ) | $M, N \le 100,\; A_{i,j} \ge 0$ | DP cơ bản `dp[i][j][0/1]` |
| 3 | `Test13..Test20` | 40% (1,60đ) | $M, N \le 500,\; |A_{i,j}| \le 10^9$ (gồm test toàn số âm) | Rolling DP $O(M \cdot N)$, xử lý đúng trường hợp không nhân đôi ô âm & `int64` |

### Bài 4 – `DE01_BAI4` (4,0 điểm – 20 test × 0,200đ)
| Subtask | Phạm vi test | Tỷ lệ | Giới hạn dữ liệu | Mục tiêu phân hóa |
| :---: | :---: | :---: | :--- | :--- |
| 1 | `Test01..Test06` | 30% (1,20đ) | $N \le 100,\; M \le 500$ | Ma trận kề / BFS cơ bản |
| 2 | `Test07..Test12` | 30% (1,20đ) | $N \le 2\,000,\; M \le 10^4$ | Danh sách kề + BFS |
| 3 | `Test13..Test20` | 40% (1,60đ) | $N \le 10^5,\; M \le 2 \cdot 10^5$ (test đồ thị đường thẳng dài, không liên thông, $S=T$) | BFS khử đệ quy bằng `deque`, tránh `RecursionError` Python |

### Bài 5 – `DE01_BAI5` (3,0 điểm – 20 test × 0,150đ)
| Subtask | Phạm vi test | Tỷ lệ | Giới hạn dữ liệu | Mục tiêu phân hóa |
| :---: | :---: | :---: | :--- | :--- |
| 1 | `Test01..Test06` | 30% (0,90đ) | $N, Q \le 300$ | Vòng lặp tính tổng trực tiếp $O(N \cdot Q)$ |
| 2 | `Test07..Test12` | 30% (0,90đ) | $N, Q \le 10^4$ | Chia khối (Sqrt Decomposition) hoặc BIT |
| 3 | `Test13..Test20` | 40% (1,20đ) | $N, Q \le 2 \cdot 10^5$ | Fenwick Tree (BIT) $O((N+Q)\log N)$, kết quả 64-bit |
