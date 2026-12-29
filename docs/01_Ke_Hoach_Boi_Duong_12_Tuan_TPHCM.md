# KẾ HOẠCH BỒI DƯỠNG & HỖ TRỢ HỌC VIÊN ĐẠT TIÊU CHUẨN CAO
## ĐỘI TUYỂN HỌC SINH GIỎI TIN HỌC 12 CẤP TP.HCM – NĂM HỌC 2026–2027

> **Đơn vị triển khai:** Trung tâm GDNN–GDTX Thủ Đức – Hệ sinh thái **XMasterAI TMĐ**  
> **Giáo viên phụ trách:** Thầy Trương Minh Điệp  
> **Căn cứ pháp lý:** Kế hoạch số **9763/KH-SGDĐT** ngày 18/09/2026 của Sở GD&ĐT TP.HCM về Kỳ thi chọn Học sinh, Học viên giỏi cấp Thành phố năm học 2026–2027  
> **Ngày thi chính thức:** Thứ Ba, **26/01/2027**  
> **Thể thức đề thi chuẩn:** **120 phút** – **04 bài lập trình độc lập** – Thang điểm **20,0** (6,0 – 6,0 – 5,0 – 3,0)

---

## I. MỤC TIÊU & ĐỐI TƯỢNG BỒI DƯỠNG

1. **Đối tượng:** Học viên lớp 12 khối GDTX (các lớp `12A2`, `12T2`, `12T3` và học viên nòng cốt khối 10–11 có năng khiếu lập trình) tại TT GDNN–GDTX Thủ Đức.
2. **Mục tiêu đầu ra (KPI năm học 2026–2027):**
   - **100%** học viên đội tuyển làm chủ hoàn toàn **Python 3.10+** với kỹ thuật **Fast I/O** (`sys.stdin.buffer.read().split()`), tránh lỗi TLE/RTE và biết đọc – viết đúng chuẩn tệp `BAI*.INP` / `BAI*.OUT` trên phần mềm chấm tự động **Themis 1.9**.
   - **100%** học viên hoàn thành trọn vẹn **Ngân hàng 06 bộ đề chuẩn 120 phút** (`exam-bank/de-01` đến `exam-bank/de-06-thi-thu-tong-hop`) với tổng 24 bài toán và 480 bộ test chuẩn.
   - **Chỉ tiêu giải thưởng:** Đạt tối thiểu **01 Giải Nhì** và **02–03 Giải Ba** cấp TP.HCM (mục tiêu điểm thi thực tế $\ge 13,5/20,0$ cho Giải Ba, $\ge 16,5/20,0$ cho Giải Nhì và $\ge 18,5/20,0$ cho Giải Nhất).
3. **Nền tảng số tích hợp:**
   - **Phòng luyện thi trực tuyến:** `montinhoc.vercel.app/hsg-tphcm` (đồng hồ đếm ngược 120 phút, nộp code, chạy test mẫu, review code bằng **Trợ lý thầy Điệp – `qwen2.5-coder:7b`** và cộng điểm **TMD-XP**).
   - **Hệ thống chấm nội bộ phòng máy:** Phần mềm **Themis 1.9** (`Time Limit Factor = 2.5x` cho Python 3).
   - **Cổng thông tin đội tuyển:** Google Sites `boiduonghocvien` & kho tài liệu Google Drive `Folder4AI2026-2027`.

---

## II. LỘ TRÌNH BỒI DƯỠNG CHUẨN 12 TUẦN + 4 TUẦN TĂNG TỐC

- **Giai đoạn 1 (12 tuần nền tảng & chuyên sâu):** Từ **28/09/2026** đến **20/12/2026** (3 buổi/tuần $\times$ 4 tiết/buổi = 12 tiết/tuần; tổng **144 tiết**).
- **Giai đoạn 2 (4 tuần tổng ôn & thi thử thực chiến 120 phút):** Từ **21/12/2026** đến **24/01/2027** (trước ngày thi chính thức **26/01/2027**).

### Bảng phân phối chương trình 12 tuần cốt lõi

| Tuần & Thời gian | Chủ đề trọng tâm | Kiến thức & Kỹ thuật cốt lõi (Python 3 / C++17) | Bộ đề & Bài tập thực hành chuẩn |
| :--- | :--- | :--- | :--- |
| **Tuần 1**<br>28/09 – 04/10/2026 | Lý thuyết số & Số học tối ưu | Sàng Eratosthenes $O(N \log \log N)$, sàng tổng ước, phân tích thừa số nguyên tố, GCD/LCM, đồng dư thức, lũy thừa nhanh `pow(a, b, m)` $O(\log b)$. | `de-01/BAI1`, `de-03/BAI1`, `de-04/BAI1` |
| **Tuần 2**<br>05/10 – 11/10/2026 | Xử lý xâu, Mảng đếm & Prefix Sum | Bảng đếm tần suất ký tự (`[0]*26`, `[0]*128`), kiểm tra hoán vị đối xứng, mảng cộng dồn (Prefix Sum), đồng dư mảng tiền tố, xử lý Fast I/O. | `de-02/BAI1`, `de-03/BAI2`, `de-05/BAI1` |
| **Tuần 3**<br>12/10 – 18/10/2026 | Hai con trỏ & Cửa sổ trượt | Kỹ thuật Two Pointers trên mảng đã sắp xếp, Sliding Window biến thiên độ dài, loại bỏ vòng lặp $O(N^2)$ xuống $O(N)$ hoặc $O(N \log N)$. | `de-01/BAI2`, `de-04/BAI2` |
| **Tuần 4**<br>19/10 – 25/10/2026 | Thuật toán Tham lam & Sắp xếp | Nguyên lý lựa chọn tham lam (Activity Selection), sắp xếp tùy biến `key=lambda`, chứng minh tính đúng bằng phép đổi chỗ (Exchange Argument). | `de-02/BAI2` + Thi kiểm tra giữa giai đoạn 1 (**Đề 01 – 120 phút**) |
| **Tuần 5**<br>26/10 – 01/11/2026 | Tìm kiếm nhị phân trên kết quả | Binary Search on Answer (mẫu hàm đơn điệu `check(mid)`), bài toán chia đoạn cực tiểu tải, bài toán đặt trạm cực đại khoảng cách. | `de-05/BAI2`, `de-06/BAI2` |
| **Tuần 6**<br>02/11 – 08/11/2026 | Quy hoạch động 1D & Cái túi | Thiết kế trạng thái DP, công thức truy hồi, 0/1 Knapsack với mảng cuộn 1 chiều (Rolling Array), Subset Sum tối ưu bitset (`dp \|= dp << x`). | `de-02/BAI3`, `de-04/BAI3` |
| **Tuần 7**<br>09/11 – 15/11/2026 | Quy hoạch động 2D & Xâu (LCS) | DP trên bảng lưới $M \times N$ có trạng thái phụ và vật cản, Xâu con chung dài nhất (LCS), tối ưu bộ nhớ $O(N)$ cho Python. | `de-01/BAI3`, `de-03/BAI3`, `de-05/BAI3` |
| **Tuần 8**<br>16/11 – 22/11/2026 | Đồ thị: Biểu diễn, BFS & DFS | Danh sách kề tối ưu bộ nhớ, BFS tìm thành phần liên thông & đường đi ngắn nhất không trọng số, tô màu đồ thị hai phía (Bipartite Check). | `de-01/BAI4`, `de-04/BAI4` + Thi thử (**Đề 02 – 120 phút**) |
| **Tuần 9**<br>23/11 – 29/11/2026 | Đồ thị có trọng số: Dijkstra & Trạng thái | Thuật toán Dijkstra với `heapq` $O((N+M)\log N)$, đếm số đường đi ngắn nhất, Minimax Path, đồ thị phân tầng trạng thái (`dist[u][0/1]`). | `de-02/BAI4`, `de-03/BAI4`, `de-06/BAI4` |
| **Tuần 10**<br>30/11 – 06/12/2026 | Cây khung nhỏ nhất (Kruskal) & DSU | Cấu trúc Disjoint Set Union (Path Compression + Union by Size), thuật toán Kruskal $O(M \log M)$, ứng dụng DSU cho Minimax Path. | `de-05/BAI4` + Thi thử (**Đề 03 – 120 phút**) |
| **Tuần 11**<br>07/12 – 13/12/2026 | LIS $O(N \log N)$ & Fenwick Tree (BIT) | Nén tọa độ (Coordinate Compression), cây Fenwick (BIT) truy vấn Max/Sum $O(\log N)$, phân tích ăn điểm Subtask khi chưa kịp tối ưu hoàn toàn. | `de-06/BAI3` + Thi thử (**Đề 04 – 120 phút**) |
| **Tuần 12**<br>14/12 – 20/12/2026 | Thi thử chuẩn Themis 1.9 (120 phút) | Rèn chiến thuật phân bổ đúng **120 phút** (Bài 1: 20', Bài 2: 25', Bài 3: 35', Bài 4: 30', rà soát & nộp bài: 10'), kiểm thử biên & chống lỗi nộp file. | Thi thử (**Đề 05 – 120 phút**) |

### Giai đoạn Tăng tốc về đích (21/12/2026 – 24/01/2027)

- **Tuần 13–14 (21/12/2026 – 03/01/2027):** Chữa lỗi cá nhân hóa từ nhật ký chấm Themis 1.9 và phản hồi của **Trợ lý thầy Điệp (`qwen2.5-coder:7b`)**; luyện tốc độ viết mẫu chuẩn Python (Sàng, Two Pointers, Binary Search, Dijkstra, DSU, BIT) dưới 5 phút/template.
- **Tuần 15 (04/01 – 10/01/2027):** Thi thử tổng hợp **Bộ đề 06 (`de-06-thi-thu-tong-hop`)** đúng giờ thi chuẩn **120 phút** trong điều kiện phòng máy đóng mạng giống kỳ thi thật.
- **Tuần 16 (11/01 – 24/01/2027):** Ôn nhẹ, tổng hợp sổ tay "10 lỗi chết người khi thi Python trên Themis", nghỉ ngơi phục hồi tâm lý trước ngày thi chính thức **26/01/2027**.

---

## III. CHIẾN THUẬT PHÂN BỔ THỜI GIAN TRONG PHÒNG THI 120 PHÚT

Khác với các kỳ thi 150–180 phút trước đây, đề thi HSG Tin học 12 TP.HCM theo **KH 9763/KH-SGDĐT** chỉ kéo dài **120 phút cho 04 bài (20 điểm)**. Học viên áp dụng quy tắc **"6–6–5–3 / 20–25–35–30–10"**:

1. **Phút 00 – 05 (Đọc toàn đề):** Đọc nhanh 4 bài, ghi ra giới hạn $N$, tên tệp `BAI1..BAI4`, nhận diện dạng bài quen thuộc.
2. **Phút 05 – 25 (Bài 1 – 6,0 điểm):** Giải dứt điểm, đặt mục tiêu **6,0/6,0**. Kiểm tra kỹ trường hợp biên ($N=1, L=R, a=0, b=0$, số lớn).
3. **Phút 25 – 50 (Bài 2 – 6,0 điểm):** Cài đặt chuẩn $O(N)$ hoặc $O(N \log N)$, đặt mục tiêu **6,0/6,0**. Lúc này học viên đã nắm chắc **12,0 điểm** nền tảng.
4. **Phút 50 – 85 (Bài 3 – 5,0 điểm):** Nếu thấy công thức DP chuẩn ngay, cài đặt tối ưu mảng cuộn/BIT để lấy trọn **5,0/5,0**. Nếu bí Subtask cuối sau 15 phút, cài ngay lời giải vét cạn/DP $O(N^2)$ lấy chắc **3,0/5,0** rồi chuyển Bài 4.
5. **Phút 85 – 110 (Bài 4 – 3,0 điểm):** BFS/DFS/Dijkstra/Kruskal theo mẫu chuẩn; kiểm tra đồ thị không liên thông (`-1`), đa cạnh, đỉnh cô lập, `sys.setrecursionlimit` (ưu tiên cài đặt khử đệ quy bằng vòng lặp).
6. **Phút 110 – 120 (Kiểm tra & Đóng gói):** Test lại toàn bộ 4 tệp `.PY` trên ví dụ đề bài, xóa lệnh `print` debug, kiểm tra đúng tên file `BAI1.PY`, `BAI2.PY`, `BAI3.PY`, `BAI4.PY` trong thư mục bài làm.

---

## IV. ĐÁNH GIÁ & GHI NHẬN TIẾN BỘ QUA TMD-XP

Mỗi bài nộp đạt $\ge 80\%$ test trên hệ thống `montinhoc.vercel.app/hsg-tphcm` hoặc vượt mốc điểm Themis tại phòng máy đều được ghi nhận vào bảng theo dõi **`TMD_XP_LOG`**:
- Hoàn thành Bài 1 hoặc Bài 2 (AC 100%): **+25 TMD-XP**
- Hoàn thành Bài 3 (AC 100%): **+35 TMD-XP**
- Hoàn thành Bài 4 (AC 100%): **+40 TMD-XP**
- Hoàn thành trọn bộ đề thi thử 120 phút ($\ge 14,0/20,0$): **+100 TMD-XP**
