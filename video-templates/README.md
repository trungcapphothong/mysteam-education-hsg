# Template Remotion & Manim — Xưởng Phim Giáo dục MySTEAM Education (THPT 10–11–12 & HSG)

## 1. Hoạt ảnh Thuật toán HSG bằng Manim (`video-templates/manim/`)
```bash
pip install manim
manim -qh hsg12_binary_search_scene.py BinarySearchWoodHSG12
```
- Xuất trực tiếp video Full HD 1080p minh họa trực quan **Chặt nhị phân trên kết quả (Cắt gỗ độ cao H)** theo bảng màu thương hiệu MySTEAM Education & font `Noto Sans` tiếng Việt.

## 2. Template Phim Bài Giảng Remotion (`video-templates/remotion-mysteam/`)
```bash
npm install
npm run dev    # Mở Remotion Studio xem trước từng khung hình
npm run build  # Xuất video Full HD out/BaiGiang_MySTEAM_1080p.mp4
```
- Chỉ cần chỉnh sửa tệp JSON `src/data/bai_giang_tin12_mau.json` là tạo ngay video bài giảng mới cho bất kỳ tiết Tin học 10–11–12 hoặc chuyên đề HSG nào!
