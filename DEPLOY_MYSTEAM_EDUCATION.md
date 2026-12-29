# HƯỚNG DẪN XUẤT BẢN & BÀN GIAO TOÀN BỘ DỰ ÁN LÊN `mysteam.education`
## TÀI KHOẢN QUẢN TRỊ GOOGLE WORKSPACE: `admin@mysteam.education`

> **Dự án:** Bồi dưỡng & Ngân hàng 06 Bộ đề HSG Tin học 12 TP.HCM (NH 2026–2027)  
> **Cấu hình chuẩn:** `EXAM_MODE=5_PROBLEMS_20PTS` · **120 phút** · **05 bài (`BAI1.PY..BAI5.PY`)** · Trọng số `4,5 – 4,5 – 4,0 – 4,0 – 3,0` (20,0đ) · **Themis 1.9** (20 test/bài = **600 test chuẩn**, Python `Time Limit Factor = 2.0x–3.0x`) · Ngày thi: **26/01/2027**  
> **Tên miền đích:** `https://mysteam.education`  
> **Tài khoản Google đích:** `admin@mysteam.education`

---

## 1. THÀNH PHẦN GÓI BÀN GIAO (ĐÃ CHIA SẺ TRỰC TIẾP CHO `admin@mysteam.education`)

1. **`mysteam.education_FULL_PROJECT_2026-2027.zip`** — Toàn bộ mã nguồn dự án (không chứa `node_modules`):
   - `public/` — Cổng web tĩnh hoàn chỉnh 6 trang (`index.html`, `exams.html` chứa đủ 30 đề bài + 60 lời giải Python 3 / C++17, `roadmap.html`, `themis-guide.html`, `assistant-embed.html`, `xp-widget.html`, `CNAME`, `robots.txt`, `sitemap.xml`, `vercel.json`).
   - `web-app/` — Ứng dụng **Next.js 15 App Router** đầy đủ phòng thi 120 phút, nộp code Python 3 / C++17, AI Review (`qwen2.5-coder:7b`) và webhook `TMD-XP`.
   - `exam-bank/` — 06 bộ đề (`de-01`..`de-06-thi-thu-tong-hop`), 18 tài liệu Markdown (`DE_BAI.md`, `MA_TRAN_DAC_TA.md`, `HUONG_DAN_GIAI_BAREM.md`), 30 tệp `BAI1..5.py` và 30 tệp `BAI1..5.cpp`.
   - `docs/` — Kế hoạch 12+4 tuần, Quy chuẩn 5 bài 20 điểm và Sitemap Google Sites.
   - `themis-workspace/gen_all_tests.py` — Script tự động tái sinh & kiểm chứng chéo 600 test.
2. **`mysteam.education_GOOGLE_SITES_KIT.zip`** — Bộ 6 tệp HTML độc lập dán thẳng vào Google Sites dưới tài khoản `admin@mysteam.education`.
3. **`mysteam.education_THEMIS_600_TESTS.zip`** — Đủ **600 bộ test chuẩn Themis 1.9** (`Tasks/DE01_BAI1..DE06_BAI5/Test01..Test20/BAI*.{INP,OUT}`), đã đối chiếu 100% Python 3 vs C++17.

---

## 2. TRIỂN KHAI TÊN MIỀN `https://mysteam.education` (CHỌN 1 TRONG 2 CÁCH)

### Cách A — Xuất bản Website Chính thức qua Vercel / Cloudflare Pages (Khuyên dùng · Hỗ trợ cả Next.js + API)
1. Đăng nhập tài khoản Vercel (hoặc Cloudflare Pages) liên kết với `admin@mysteam.education`.
2. Tạo dự án mới từ kho mã nguồn sau khi giải nén `mysteam.education_FULL_PROJECT_2026-2027.zip`:
   - **Nếu chạy bản Full Next.js + API chấm bài:** đặt `Root Directory = web-app` → khai báo biến môi trường từ `web-app/.env.example` (`NEXT_PUBLIC_SITE_URL=https://mysteam.education`, `ADMIN_GOOGLE_ACCOUNT=admin@mysteam.education`, `OLLAMA_BASE_URL`, `N8N_WEBHOOK_URL`, `TMD_WEBHOOK_SECRET`).
   - **Nếu chạy bản Tĩnh siêu nhẹ (0 cấu hình server):** đặt `Root Directory = public` (hoặc kéo thả thư mục `public/` thẳng vào Cloudflare Pages).
3. Vào **Domains** → thêm `mysteam.education` và `www.mysteam.education`, trỏ DNS tại nhà cung cấp tên miền:
   - `A` record `@` → `76.76.21.21` (Vercel)
   - `CNAME` record `www` → `cname.vercel-dns.com`

### Cách B — Xuất bản trực tiếp trên Google Sites của `admin@mysteam.education`
1. Đăng nhập **Google Sites (`sites.google.com`)** bằng tài khoản **`admin@mysteam.education`**.
2. Tạo Site mới tên **`MySTEAM Education – HSG Tin học 12 TP.HCM`**, tạo 6 trang và dán mã nhúng (**Chèn → Nhúng → Mã nhúng**) từ 6 tệp trong `mysteam.education_GOOGLE_SITES_KIT.zip`:
   - Trang chủ (`/`) ← `index.html`
   - Phòng đề 30 bài (`/phong-de`) ← `exams.html`
   - Lịch 12+4 tuần (`/lo-trinh`) ← `roadmap.html`
   - Hướng dẫn Themis 1.9 (`/themis-19`) ← `themis-guide.html`
   - Trợ lý thầy Điệp (`/tro-ly-python`) ← `assistant-embed.html`
   - Ghi nhận TMD-XP (`/ghi-nhan-xp`) ← `xp-widget.html`
3. Gắn tên miền **`www.mysteam.education`** vào Google Sites trong **Google Admin Console (`admin.google.com`)** bằng tài khoản `admin@mysteam.education`:
   - Vào **Apps → Google Workspace → Sites → Custom URLs → Add custom URL**.
   - Chọn **New Sites**, nhập URL trang Sites vừa xuất bản và gán tên miền **`www.mysteam.education`**.
   - Thêm bản ghi DNS: `CNAME` `www` → `ghs.googlehosted.com` (và bật chuyển hướng `mysteam.education` → `https://www.mysteam.education` tại DNS).

---

## 3. CHUYỂN QUYỀN SỞ HỮU TRÊN GOOGLE DRIVE CHO `admin@mysteam.education`

- Thư mục Drive bàn giao đã được chia sẻ trực tiếp với **`admin@mysteam.education`** ở quyền **Người chỉnh sửa (Writer)**.
- Khi đăng nhập bằng `admin@mysteam.education`, mở mục **Được chia sẻ với tôi (Shared with me)** → chọn thư mục **`mysteam.education - HSG Tin hoc 12 TPHCM (2026-2027)`** → tạo bản sao / di chuyển vào **Drive của tôi** hoặc **Bộ nhớ dùng chung (Shared Drive)** của tổ chức `mysteam.education`.

---

## 4. CẤU HÌNH CHẤM THI THEMIS 1.9 (`5_PROBLEMS_20PTS`)

- Giải nén `mysteam.education_THEMIS_600_TESTS.zip` vào `D:\THEMIS_WORKSPACE\`.
- Nhấn `F6` trên Themis 1.9:
  - Python 3 (`.py`): `"C:\Python311\python.exe" "%PATH%%NAME%%EXT%"`, **`Time Limit Factor = 2.5x`** (`2.0x–3.0x`).
  - C++17 (`.cpp`): `g++.exe -O2 -std=c++17 "%PATH%%NAME%%EXT%" -o "%PATH%%NAME%.exe"`.
- Cấu hình thang điểm 20 test/bài: `BAI1.PY = 0,225đ` (4,5đ) · `BAI2.PY = 0,225đ` (4,5đ) · `BAI3.PY = 0,200đ` (4,0đ) · `BAI4.PY = 0,200đ` (4,0đ) · `BAI5.PY = 0,150đ` (3,0đ).
