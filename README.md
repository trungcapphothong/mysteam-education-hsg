# MySTEAM Education (`mysteam.education`) – Bồi dưỡng HSG Tin học 12 TP.HCM (NH 2026–2027)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Ftrungcapphothong%2Fmysteam-education-hsg&project-name=mysteam-education-hsg&repository-name=mysteam-education-hsg)

> **Tên miền chính thức:** `https://mysteam.education`  
> **Tài khoản Google Workspace quản trị:** `admin@mysteam.education`  
> **Hệ sinh thái:** XMasterAI TMĐ – Thầy Trương Minh Điệp (TT GDNN–GDTX Thủ Đức)  
> **Cấu hình chuẩn:** `EXAM_MODE=5_PROBLEMS_20PTS` · **120 phút** · **05 bài (`BAI1.PY..BAI5.PY`)** · Trọng số `4,5 – 4,5 – 4,0 – 4,0 – 3,0` (20,0đ) · **Themis 1.9** (20 test/bài = **600 test**, Python `Time Limit Factor 2.0x–3.0x`) · Ngày thi: **26/01/2027**

---

## 1. Deploy 1-Click lên Vercel & Gắn tên miền `mysteam.education`

1. Nhấn nút **Deploy with Vercel** ở đầu trang (hoặc vào `vercel.com/new` → chọn repo `trungcapphothong/mysteam-education-hsg`).
2. Không cần sửa `Root Directory` (Next.js đã đặt sẵn ngay thư mục gốc, tự nhận diện khung dự án và build tự động).
3. Sau khi deploy xong, vào **Project Settings → Domains** → thêm **`mysteam.education`** và **`www.mysteam.education`**.
4. Đăng nhập **Squarespace Domains (`domains.squarespace.com`)** bằng `admin@mysteam.education` → **DNS → DNS Settings** → xóa preset **Squarespace Parking Page**, sau đó thêm 2 bản ghi:
   - `A` | Host: `@` | Data: `76.76.21.21`
   - `CNAME` | Host: `www` | Data: `cname.vercel-dns.com`

---

## 2. Các tuyến trang có sẵn ngay sau khi Deploy

| Đường dẫn | Nội dung |
| :--- | :--- |
| `/` & `/hsg-tphcm` | Cổng kho 06 bộ đề (30 bài · 600 test), đếm ngược 26/01/2027, đồng hồ 120 phút |
| `/hsg-tphcm/de-01` .. `/hsg-tphcm/de-06-thi-thu-tong-hop` | Phòng thi tương tác 120 phút (5 tab `BAI1..BAI5`, trình soạn thảo Python 3 / C++17, xem code mẫu & AI Review) |
| `/api/hsg/submit` | API chấm test mẫu + gọi Trợ lý thầy Điệp (`qwen2.5-coder:7b`) + bắn điểm `TMD-XP` |
| `/sites/index.html`, `/sites/exams.html`, `/sites/roadmap.html`, `/sites/themis-guide.html`, `/sites/assistant-embed.html`, `/sites/xp-widget.html` | Bộ 6 trang HTML tĩnh độc lập sẵn sàng nhúng vào **Google Sites (`boduonghocvien` / `mysteam.education`)** theo URL |

---

## 3. Giải trọn bộ 06 đề trên Google Colab (07 Sổ tay `.ipynb` – Mở 1-Click)

Xem mục lục đầy đủ tại [`colab-notebooks/README.md`](./colab-notebooks/README.md) hoặc bấm mở trực tiếp trên Google Colab:
- **Sổ tay Tổng quan, 8 Template & Mini-Judge:** [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/trungcapphothong/mysteam-education-hsg/blob/main/colab-notebooks/00_HUONG_DAN_COLAB_VA_THEMIS_HSG12_TPHCM.ipynb)
- **Đề 01** [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/trungcapphothong/mysteam-education-hsg/blob/main/colab-notebooks/01_Giai_De_01_HSG12_TPHCM.ipynb) · **Đề 02** [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/trungcapphothong/mysteam-education-hsg/blob/main/colab-notebooks/02_Giai_De_02_HSG12_TPHCM.ipynb) · **Đề 03** [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/trungcapphothong/mysteam-education-hsg/blob/main/colab-notebooks/03_Giai_De_03_HSG12_TPHCM.ipynb)
- **Đề 04** [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/trungcapphothong/mysteam-education-hsg/blob/main/colab-notebooks/04_Giai_De_04_HSG12_TPHCM.ipynb) · **Đề 05** [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/trungcapphothong/mysteam-education-hsg/blob/main/colab-notebooks/05_Giai_De_05_HSG12_TPHCM.ipynb) · **Đề 06 (Thi thử 26/01/2027)** [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/trungcapphothong/mysteam-education-hsg/blob/main/colab-notebooks/06_Giai_De_06_Thi_Thu_26_01_2027.ipynb)

---

## 4. Tái sinh 600 bộ test chuẩn Themis 1.9

```bash
cd themis-workspace
python3 gen_all_tests.py
```

Hoặc tải bản đóng gói sẵn `mysteam.education_THEMIS_600_TESTS.zip` trong thư mục Google Drive đã chia sẻ cho `admin@mysteam.education`. Xem chi tiết cấu hình biến môi trường và Google Workspace tại [DEPLOY_MYSTEAM_EDUCATION.md](./DEPLOY_MYSTEAM_EDUCATION.md).
