# MA TRẬN & BẢN ĐẶC TẢ ĐỀ THI THỬ TỔNG HỢP SỐ 06
## CHUẨN KỲ THI CHÍNH THỨC HSG TIN HỌC 12 TP.HCM – NGÀY 26/01/2027 (120 PHÚT)

| Bài | Mã Themis | Chủ đề thuật toán | Vai trò phân hóa giải | Số test | Điểm/test | Tổng điểm |
| :---: | :---: | :--- | :--- | :---: | :---: | :---: |
| 1 | `DE06_BAI1` | Sàng nguyên tố + Đảo số + Prefix Sum | Điểm nền tảng (mục tiêu 6,0/6,0) | 20 | 0,225 | **4,5** |
| 2 | `DE06_BAI2` | Sắp xếp + Chặt nhị phân kết quả (Aggressive Cows) | Củng cố mốc Giải Ba ($\ge 12,0$đ) | 20 | 0,225 | **4,5** |
| 3 | `DE06_BAI3` | Nén tọa độ + Fenwick Tree (LIS & Max-Sum IS) | Phân hóa Giải Ba (3,0đ) vs Giải Nhì (5,0đ) | 20 | 0,200 | **4,0** |
| 4 | `DE06_BAI4` | Dijkstra đồ thị trạng thái 2 tầng (`dist[u][0/1]`) | Phân hóa Giải Nhì vs Giải Nhất ($\ge 18,5$đ) | 20 | 0,200 | **4,0** |
| 5 | `DE06_BAI5` | Cây tiền tố (Prefix Trie) | Vận dụng rất cao | 20 | 0,150 | **3,0** |
| **Tổng** | **5 bài** | **100 bộ test chuẩn Themis 1.9** | **120 phút – 5_PROBLEMS_20PTS** | **100** | — | **20,0** |

---

## ĐẶC TẢ SUBTASKS CHI TIẾT (`Test01..Test20`)

### Bài 1 – `DE06_BAI1` (4,5 điểm – 20 test × 0,225đ)
| Subtask | Phạm vi test | Tỷ lệ | Giới hạn dữ liệu | Mục tiêu phân hóa |
| :---: | :---: | :---: | :--- | :--- |
| 1 | `Test01..Test08` | 40% (1,80đ) | $Q \le 100,\; R \le 10^3$ | Kiểm tra nguyên tố $O(\sqrt{n})$ |
| 2 | `Test09..Test14` | 30% (1,35đ) | $Q \le 10^3,\; R \le 10^5$ | Sàng nguyên tố + duyệt từng đoạn |
| 3 | `Test15..Test20` | 30% (1,35đ) | $Q \le 10^5,\; R \le 10^6$ | Sàng đến $10^6$ + mảng cộng dồn $O(1)$/truy vấn |

### Bài 2 – `DE06_BAI2` (4,5 điểm – 20 test × 0,225đ)
| Subtask | Phạm vi test | Tỷ lệ | Giới hạn dữ liệu | Mục tiêu phân hóa |
| :---: | :---: | :---: | :--- | :--- |
| 1 | `Test01..Test08` | 40% (1,80đ) | $N \le 2\,000,\; X_i \le 10^4$ | Thử từng khoảng cách hoặc kiểm tra chậm |
| 2 | `Test09..Test14` | 30% (1,35đ) | $N \le 2 \cdot 10^4,\; X_i \le 10^7$ | Binary Search trên đáp án |
| 3 | `Test15..Test20` | 30% (1,35đ) | $N \le 2 \cdot 10^5,\; X_i \le 10^9$ (có tọa độ trùng nhau, $K = N$) | Sort + Binary Search $O(N \log(\max X))$ |

### Bài 3 – `DE06_BAI3` (4,0 điểm – 20 test × 0,200đ)
| Subtask | Phạm vi test | Tỷ lệ | Giới hạn dữ liệu | Mục tiêu phân hóa |
| :---: | :---: | :---: | :--- | :--- |
| 1 | `Test01..Test06` | 30% (1,20đ) | $N \le 20$ | Duyệt tập con $O(2^N)$ |
| 2 | `Test07..Test12` | 30% (1,20đ) | $N \le 2\,000$ | DP $O(N^2)$ tính song song `len[i]` và `sum[i]` |
| 3 | `Test13..Test20` | 40% (1,60đ) | $N \le 10^5,\; A_i \le 10^9$ (gồm dãy tăng/giảm/bằng nhau & test `MAX_SUM` khác dãy `LIS`) | Coordinate Compression + 2 cây Fenwick (BIT) $O(N \log N)$ |

### Bài 4 – `DE06_BAI4` (4,0 điểm – 20 test × 0,200đ)
| Subtask | Phạm vi test | Tỷ lệ | Giới hạn dữ liệu | Mục tiêu phân hóa |
| :---: | :---: | :---: | :--- | :--- |
| 1 | `Test01..Test06` | 30% (1,20đ) | $N \le 100,\; M \le 500$ | Thử giảm nửa từng cạnh rồi chạy Dijkstra |
| 2 | `Test07..Test12` | 30% (1,20đ) | $N \le 2\,000,\; M \le 10^4$ | Dijkstra 2 chiều hoặc 2 lượt (xuôi từ 1, ngược từ N) |
| 3 | `Test13..Test20` | 40% (1,60đ) | $N \le 10^5,\; M \le 2 \cdot 10^5$ (đồ thị không liên thông, $N=1$, trọng số $10^9$) | Dijkstra trên $2N$ trạng thái `u*2 + used`, `int64` |

---

## NGƯỠNG XẾP LOẠI DỰ KIẾN (THANG 20,0 ĐIỂM)
- **Giải Nhất TP.HCM:** $\ge 18,50 / 20,00$ (AC trọn Bài 1, 2, 3 và $\ge 50\%$ Bài 4).
- **Giải Nhì TP.HCM:** $16,00 - 18,45$ (AC Bài 1, 2; đạt $60\%–100\%$ Bài 3 và Subtask 1–2 Bài 4).
- **Giải Ba TP.HCM:** $13,00 - 15,95$ (AC Bài 1, 2 và Subtask 1–2 Bài 3).

### Bài 5 – `DE06_BAI5` (3,0 điểm – 20 test × 0,150đ)
| Subtask | Phạm vi test | Tỷ lệ | Giới hạn dữ liệu | Mục tiêu phân hóa |
| :---: | :---: | :---: | :--- | :--- |
| 1 | `Test01..Test06` | 30% (0,90đ) | $N, Q \le 100$ | Duyệt `startswith` $O(N \cdot Q)$ |
| 2 | `Test07..Test12` | 30% (0,90đ) | $N, Q \le 5\,000$ | Sắp xếp + tìm kiếm nhị phân |
| 3 | `Test13..Test20` | 40% (1,20đ) | Tổng độ dài $\le 3 \cdot 10^5$ | Cây tiền tố **Trie** $O(\sum |W| + \sum |P|)$ |
