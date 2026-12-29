# MA TRẬN & BẢN ĐẶC TẢ ĐỀ THI SỐ 05
## HSG TIN HỌC 12 TP.HCM – CHUẨN 120 PHÚT (9763/KH-SGDĐT)

| Bài | Mã Themis | Chủ đề thuật toán | Mức độ | Số test | Điểm/test | Tổng điểm |
| :---: | :---: | :--- | :--- | :---: | :---: | :---: |
| 1 | `DE05_BAI1` | Mảng đếm ASCII + Cửa sổ trượt cố định độ dài $K$ | Thông hiểu & Vận dụng | 20 | 0,225 | **4,5** |
| 2 | `DE05_BAI2` | Chặt nhị phân trên kết quả (Binary Search on Answer) | Vận dụng | 20 | 0,225 | **4,5** |
| 3 | `DE05_BAI3` | Quy hoạch động lưới 2D có vật cản (Rolling Array) | Vận dụng cao | 20 | 0,200 | **4,0** |
| 4 | `DE05_BAI4` | Cây khung nhỏ nhất Kruskal + DSU (Path Compression) | Vận dụng cao | 20 | 0,200 | **4,0** |
| 5 | `DE05_BAI5` | Disjoint Set Union (DSU) truy vấn động | Vận dụng rất cao | 20 | 0,150 | **3,0** |
| **Tổng** | **5 bài** | **100 bộ test chuẩn Themis 1.9** | **120 phút** | **100** | — | **20,0** |

---

## ĐẶC TẢ SUBTASKS CHI TIẾT (`Test01..Test20`)

### Bài 1 – `DE05_BAI1` (4,5 điểm – 20 test × 0,225đ)
| Subtask | Phạm vi test | Tỷ lệ | Giới hạn dữ liệu | Mục tiêu phân hóa |
| :---: | :---: | :---: | :--- | :--- |
| 1 | `Test01..Test08` | 40% (1,80đ) | $N \le 2\,000$ | Kiểm tra từng xâu con bằng `set` $O(N \cdot K)$ |
| 2 | `Test09..Test14` | 30% (1,35đ) | $N \le 2 \cdot 10^4,\; K \le 26$ | Sliding Window cơ bản |
| 3 | `Test15..Test20` | 30% (1,35đ) | $N \le 2 \cdot 10^5,\; 1 \le K \le N$ (gồm $K > 62$ có đáp án `0`) | Mảng đếm 128 ASCII + biến `distinct_cnt` $O(N)$ |

### Bài 2 – `DE05_BAI2` (4,5 điểm – 20 test × 0,225đ)
| Subtask | Phạm vi test | Tỷ lệ | Giới hạn dữ liệu | Mục tiêu phân hóa |
| :---: | :---: | :---: | :--- | :--- |
| 1 | `Test01..Test08` | 40% (1,80đ) | $N \le 200,\; K \le 20$ | DP chia đoạn $O(N^2 K)$ |
| 2 | `Test09..Test14` | 30% (1,35đ) | $N \le 2 \cdot 10^4,\; A_i \le 10^4$ | Chặt nhị phân trên đáp án |
| 3 | `Test15..Test20` | 30% (1,35đ) | $N \le 2 \cdot 10^5,\; A_i \le 10^9$ (tổng đến $2 \cdot 10^{14}$) | Binary Search `lo = max(A), hi = sum(A)` với `int64` |

### Bài 3 – `DE05_BAI3` (4,0 điểm – 20 test × 0,200đ)
| Subtask | Phạm vi test | Tỷ lệ | Giới hạn dữ liệu | Mục tiêu phân hóa |
| :---: | :---: | :---: | :--- | :--- |
| 1 | `Test01..Test06` | 30% (1,20đ) | $M, N \le 15$ | Đệ quy có nhớ / quay lui |
| 2 | `Test07..Test12` | 30% (1,20đ) | $M, N \le 200$ | DP 2 chiều chuẩn |
| 3 | `Test13..Test20` | 40% (1,60đ) | $M, N \le 1\,000$ (vật cản tại biên `(1,1)` / `(M,N)`) | Rolling 1D DP $O(M \cdot N)$ + modulo $10^9+7$ |

### Bài 4 – `DE05_BAI4` (4,0 điểm – 20 test × 0,200đ)
| Subtask | Phạm vi test | Tỷ lệ | Giới hạn dữ liệu | Mục tiêu phân hóa |
| :---: | :---: | :---: | :--- | :--- |
| 1 | `Test01..Test06` | 30% (1,20đ) | $N \le 100,\; M \le 500$ | Prim $O(N^2)$ hoặc Kruskal cơ bản |
| 2 | `Test07..Test12` | 30% (1,20đ) | $N \le 2\,000,\; M \le 10^4$ | Kruskal + DSU |
| 3 | `Test13..Test20` | 40% (1,60đ) | $N \le 10^5,\; M \le 2 \cdot 10^5$ (gồm đồ thị rời rạc & $N=1$) | Kruskal + DSU tối ưu, `int64` cho tổng chi phí đến $10^{14}$ |

### Bài 5 – `DE05_BAI5` (3,0 điểm – 20 test × 0,150đ)
| Subtask | Phạm vi test | Tỷ lệ | Giới hạn dữ liệu | Mục tiêu phân hóa |
| :---: | :---: | :---: | :--- | :--- |
| 1 | `Test01..Test06` | 30% (0,90đ) | $N, Q \le 400$ | BFS/DFS lại mỗi truy vấn |
| 2 | `Test07..Test12` | 30% (0,90đ) | $N, Q \le 15\,000$ | DSU cơ bản |
| 3 | `Test13..Test20` | 40% (1,20đ) | $N, Q \le 2 \cdot 10^5$ | DSU Path Compression lặp + Union by Size $O(Q\alpha(N))$ |
