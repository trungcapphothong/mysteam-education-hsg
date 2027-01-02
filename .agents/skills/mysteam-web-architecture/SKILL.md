---
name: mysteam-web-architecture
description: Kiến trúc chuẩn mực xây dựng, nâng cấp và triển khai hệ sinh thái web giáo dục mysteam.education (Next.js App Router, Pyodide WebAssembly Python 3 In-Browser Judge, Google Sites embeds trên GitHub Pages, Squarespace DNS & Vercel 0đ/tháng).
---
# Kỹ năng Kiến trúc Website Giáo dục `mysteam.education`

Kích hoạt kỹ năng này khi phát triển tính năng mới, thêm chuyên đề Tin học 10–11–12/HSG, tối ưu SEO/UX, hoặc triển khai tên miền `mysteam.education`.

## 1. Hệ thiết kế (Design System) & Nguyên tắc UX
- **Bảng màu thương hiệu:** Nền giấy ấm `hsl(40, 25%, 97%)`, bề mặt trắng `#FFFFFF`, chính **Deep Teal `#0F766E`**, phụ **Navy `#1E3A5F`**, nhấn **Warm Amber `#C26D0A`**, khối code tối `#0F172A`.
- **Typography:** `Be Vietnam Pro` (tiêu đề/nội dung tiếng Việt sắc nét) + `JetBrains Mono` (mã nguồn Python/C++).
- **Bố cục chuẩn chuyển đổi cao (học từ USACO Guide & VietNamSon):** Thanh thông báo sự kiện → Hero Gradient 4 thẻ chỉ số → Lưới 2 cột các bộ đề/chuyên đề → Widget tương tác trực tiếp (Chạy tay Python 3 / Chấm Pyodide) → Khối so sánh & FAQ Accordion → **Mục lục bám dính (`Sticky TOC`)** có scroll-spy.

## 2. Kiến trúc Chấm bài Python 3 Không Server (Pyodide WebAssembly)
- Chạy **CPython 3.12 WebAssembly (`pyodide`)** bên trong **Web Worker** riêng biệt (`public/pyodide-worker.js`) để:
  1. Cách ly hoàn toàn luồng giao diện (không bao giờ treo trình duyệt).
  2. Áp đặt **Time Limit thật (`3.0s`)** bằng `worker.terminate()` khi học sinh viết vòng lặp vô hạn (TLE).
  3. Mô phỏng chính xác **File I/O Themis 1.9** bằng hệ thống tệp ảo `pyodide.FS.writeFile("BAI1.INP", ...)` và đọc `pyodide.FS.readFile("BAI1.OUT")`, cảnh báo ngay `NO_FILE` nếu học sinh quên ghi tệp!
- Chi phí vận hành: **0 VNĐ/tháng**, chịu tải hàng nghìn học sinh thi cùng lúc trên Vercel Free hoặc GitHub Pages.

## 3. Quy chuẩn Triển khai & Tên miền (`mysteam.education`)
- **Kho mã nguồn chính:** `trungcapphothong/mysteam-education-hsg` (`main` cho Next.js/Vercel, `gh-pages` cho gói HTML nhúng Google Sites `?embed=1`).
- **Bảo vệ email Google Workspace (`admin@mysteam.education`):** Khi cấu hình DNS trên Squarespace, **tuyệt đối giữ nguyên mọi bản ghi `MX` và `TXT` (SPF/DKIM/DMARC/Google verification)**; chỉ thay nhóm `A` (`@`) và `CNAME` (`www`).
- Trước khi push `main`, luôn xác minh `npm run build` đạt 0 lỗi TypeScript & 0 lỗi static prerender.