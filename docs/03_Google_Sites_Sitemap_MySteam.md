# SITEMAP & HƯỚNG DẪN XUẤT BẢN GOOGLE SITES `boduonghocvien`
## DỰ ÁN BỒI DƯỠNG HSG TIN HỌC 12 TP.HCM (NH 2026–2027) – HỆ SINH THÁI XMASTERAI TMĐ

> **Đơn vị triển khai:** Thầy Trương Minh Điệp – TT GDNN–GDTX Thủ Đức  
> **Địa chỉ Google Sites mục tiêu:** `https://sites.google.com/view/boduonghocvien`  
> **Cấu hình chấm thi:** `EXAM_MODE=5_PROBLEMS_20PTS` · **05 bài `4,5 – 4,5 – 4,0 – 4,0 – 3,0` (20,0đ)** · `BAI1.PY..BAI5.PY` · **Themis 1.9** (20 test/bài = 600 test, Python TL Factor `2.0x–3.0x`) · Ngày thi: **26/01/2027**

---

## 1. SƠ ĐỒ TRANG (SITEMAP) GOOGLE SITES `boduonghocvien`

| STT | Tên trang trên Google Sites | Đường dẫn (Slug) | Tệp nguồn đóng gói | Chiều cao khung nhúng khuyến nghị | Chức năng chính |
| :---: | :--- | :--- | :--- | :---: | :--- |
| 1 | **Trang chủ – Kho 06 bộ đề** | `/trang-chu` (Home) | `index.html` | `1450px` | Hub 06 bộ đề (DE-01..DE-06), đếm ngược tới 26/01/2027, đồng hồ thi thử 120 phút |
| 2 | **Lịch bồi dưỡng 12+4 tuần** | `/lo-trinh` | `roadmap.html` | `1550px` | Lộ trình 12 tuần nền tảng + 4 tuần nước rút cho 6 lớp `10A3, 10A5, 11A4, 12A2, 12T2, 12T3` |
| 3 | **Hướng dẫn Themis 1.9** | `/themis-19` | `themis-guide.html` | `1350px` | Cấu hình F6 Python 3 (`TL Factor 2.0x–3.0x`), cấu trúc `Tasks/Test01..Test20`, mẫu `BAI1.INP/OUT` |
| 4 | **Trợ lý thầy Điệp (HSG 12)** | `/tro-ly-python` | `assistant-embed.html` | `760px` | Khung chat `assistant_mode: "python-hsg12"` (`qwen2.5-coder:7b`), gợi ý Socratic từng bước không giải hộ |
| 5 | **Ghi nhận TMD-XP (+50 XP)** | `/ghi-nhan-xp` | `xp-widget.html` | `720px` | Gửi `POST /api/assistant/log-xp` với `hsg_mock_DE-01..DE-06`, `xp: 50`, hiện mã `tx_id` & xuất CSV |

---

## 2. HƯỚNG DẪN XUẤT BẢN TỪNG TRANG LÊN GOOGLE SITES `boduonghocvien`

Tất cả 5 tệp HTML trong `sites/boduonghocvien/` đều được thiết kế **độc lập hoàn toàn (self-contained)** (tự nhúng CSS/JS, không phụ thuộc tệp ngoài), nên hỗ trợ cả **2 phương án triển khai**:

### Phương án A — Nhúng trực tiếp mã HTML (Nhanh nhất, không cần hosting riêng)
1. Mở trình soạn thảo **Google Sites** tại trang quản trị site `boduonghocvien` bằng tài khoản `trungcapphothong@gmail.com`.
2. Ở cột phải, mở thẻ **Trang (Pages)** và tạo đủ 5 trang theo bảng Sitemap ở Mục 1 (đặt đúng tiêu đề & đường dẫn tùy chỉnh).
3. Tại từng trang tương ứng:
   - Chọn thẻ **Chèn (Insert)** → **Nhúng (Embed)** → chuyển sang tab **Mã nhúng (Embed code)**.
   - Mở tệp `.html` tương ứng (`index.html`, `roadmap.html`, `themis-guide.html`, `assistant-embed.html`, `xp-widget.html`), nhấn `Ctrl+A` → `Ctrl+C` và dán toàn bộ vào ô **Mã nhúng** → bấm **Tiếp theo (Next)** → **Chèn (Insert)**.
   - Kéo rộng khung nhúng full 12 cột ngang (Full width) và kéo chiều cao khớp bảng Sitemap để không xuất hiện thanh cuộn kép.
4. *(Lưu ý thanh điều hướng nội bộ khi dùng Phương án A):* Vì Google Sites chạy mỗi Embed Code trong một sandbox iframe riêng, hãy dùng **Menu trên cùng của Google Sites** để chuyển giữa 5 trang (`/trang-chu`, `/lo-trinh`, `/themis-19`, `/tro-ly-python`, `/ghi-nhan-xp`).

### Phương án B — Xuất bản lên Vercel / GitHub Pages rồi nhúng qua URL (Khuyên dùng để tự động đồng bộ)
1. Copy thư mục `sites/boduonghocvien/` vào `web/public/boduonghocvien/` trong repo `thaydiep-pro` (hoặc bật GitHub Pages trỏ vào nhánh chính) → sau khi deploy Vercel, 5 trang sẽ có địa chỉ công khai:
   - `https://thaydiepro.vercel.app/boduonghocvien/index.html`
   - `https://thaydiepro.vercel.app/boduonghocvien/roadmap.html`
   - `https://thaydiepro.vercel.app/boduonghocvien/themis-guide.html`
   - `https://thaydiepro.vercel.app/boduonghocvien/assistant-embed.html`
   - `https://thaydiepro.vercel.app/boduonghocvien/xp-widget.html`
2. Trên Google Sites `boduonghocvien`, ở mỗi trang chọn **Chèn → Nhúng → Theo URL (By URL)** → dán đường dẫn tương ứng → chọn hiển thị **Toàn bộ trang (Whole page)** → nhấn **Xuất bản (Publish)**.

---

## 3. ĐỒNG BỘ API BACKEND (`thaydiep-pro` & `n8n`)

Để `assistant-embed.html` và `xp-widget.html` hoạt động trực tuyến ngay trong iframe Google Sites:

1. **Deploy phiên bản `thaydiep-pro` mới nhất lên Vercel** (đã cập nhật sẵn trong dự án):
   - `web/api/assistant/_config.js`: đã bổ sung 6 hành động chuẩn `hsg_mock_DE-01` .. `hsg_mock_DE-06` vào `ALLOWED_XP_ACTIONS`.
   - `web/api/assistant/log-xp.js`: đã bật CORS `POST, OPTIONS` cho iframe Google Sites và tự sinh + trả về mã giao dịch **`tx_id`** (định dạng `TMD-XP-YYYYMMDD-<LOP>-<HEX>`).
   - `web/api/assistant/chat.js`: đã bật CORS `POST, OPTIONS` để `assistant-embed.html` gọi trực tiếp chế độ `python-hsg12`.
2. **Kiểm tra 6 biến môi trường Server-only trên Vercel (`thaydiep-pro`):**
   - `OLLAMA_BASE_URL=https://ai.thaydiep.pro`
   - `OLLAMA_API_KEY=sk-...`
   - `N8N_WEBHOOK_URL=https://n8n.thaydiep.pro/webhook/tmd-xp-log`
   - `TMD_WEBHOOK_SECRET=<khớp header x-tmd-secret trên n8n>`
   - `ALLOWED_CLASSES=10A3,10A5,11A4,12A2,12T2,12T3`
   - `GOOGLE_SHEET_ID=1J7gOtjNyszjaOJ6OrfbzkrccbC_Ev1H7sSlcAGwaxCE`

---

## 4. CHECKLIST KIỂM TRA LINK & NGHIỆM THU TRƯỚC KHI CÔNG BỐ

Thực hiện kiểm tra lần lượt các mục sau trên trình duyệt ẩn danh (Incognito) sau khi bấm **Xuất bản (Publish)** trên Google Sites `boduonghocvien`:

- [ ] **Trang chủ (`index.html`):**
  - [ ] Đồng hồ đếm ngược tới **26/01/2027 (07:30 GMT+7)** nhảy giây chính xác.
  - [ ] Nút **Bắt đầu 120p / Đặt lại** chạy mượt đúng 02:00:00.
  - [ ] Bộ lọc `Tất cả (06 đề)` / `Luyện chuyên đề` / `Thi thử 26/01/2027` hiển thị đủ 6 bộ đề (`DE-01`..`DE-06`) với đúng cấu trúc 4 bài `6,0 – 6,0 – 5,0 – 3,0`.
  - [ ] Nút **Mở phòng thi 120p ↗** trỏ đúng `https://montinhoc.vercel.app/hsg-tphcm/de-01` .. `de-06-thi-thu-tong-hop`.
- [ ] **Lộ trình (`roadmap.html`):**
  - [ ] Hiển thị đủ 6 lớp `10A3, 10A5, 11A4, 12A2, 12T2, 12T3`; tích chọn tuần học cập nhật thanh phần trăm và giữ nguyên sau khi tải lại trang.
- [ ] **Hướng dẫn Themis (`themis-guide.html`):**
  - [ ] Hiển thị rõ `Time Limit Factor 2.0x–3.0x`, bảng điểm `0,30 / 0,30 / 0,25 / 0,15`.
  - [ ] Hai nút **Sao chép khung Python 3** và **Sao chép BAI1.INP** copy vào clipboard thành công.
- [ ] **Trợ lý thầy Điệp (`assistant-embed.html`):**
  - [ ] Bấm 1 trong 5 câu hỏi mẫu nhanh → nhận phản hồi Socratic 3 bước (không giải hộ nguyên bài); khi tắt server phòng máy vẫn tự chuyển sang chế độ gợi ý cục bộ không lỗi trắng trang.
- [ ] **Ghi nhận TMD-XP (`xp-widget.html`):**
  - [ ] Thử gửi với `student_id = 12T2-01`, `class_name = 12T2`, `action = hsg_mock_DE-06`, `xp = 50`.
  - [ ] Kiểm tra hiển thị mã giao dịch **`tx_id`** (`TMD-XP-...`), nút **Sao chép tx_id**, bảng lịch sử và nút **Xuất CSV** hoạt động tốt.
  - [ ] Mở Google Sheets (`1J7gOtjNyszjaOJ6OrfbzkrccbC_Ev1H7sSlcAGwaxCE`, tab `TMD_XP_LOG`) xác nhận dòng `+50 XP` đã được ghi (khi n8n đang bật).
