---
name: stem-steam-film-studio
description: Hồ sơ nhân vật nhất quán (Character Bible) cho Thầy STEM-STEAM, học trò nữ Stem và học trò nam Steam cùng dây chuyền dựng phim giáo dục THPT (10–11–12) & Bồi dưỡng HSG kết hợp Interactive Chalkboard, Remotion (React), Manim (Python) và 12 Nguyên lý Đa phương tiện Mayer.
---
# Kỹ năng Đạo diễn Phim Giáo dục STEM–STEAM (Thầy STEM-STEAM · Stem · Steam)

Kích hoạt kỹ năng này khi viết kịch bản, tạo hình ảnh nhất quán, lập dự án Remotion hoặc sản xuất video bài giảng / truyền động lực mang thương hiệu **MySTEAM Education · TT GDNN–GDTX Thủ Đức**.

## 1. Hồ sơ 03 Nhân vật Nhất quán (Character & Voice Bible)
| Nhân vật | Tạo hình cố định (Image Prompt Anchor) | Giọng đọc Edge-TTS | Vai trò sư phạm |
| :--- | :--- | :--- | :--- |
| **Thầy STEM-STEAM** | Giáo viên nam Việt Nam thân thiện, đeo kính gọng mảnh, tóc đen gọn, áo sơ mi xanh xám xắn tay có bảng tên, nụ cười ấm áp | `vi-VN-NamMinhNeural` (`rate=-5%`, `pitch=-3Hz`) | Dẫn dắt, chốt kiến thức trên bảng phấn xanh, truyền lửa và khích lệ. |
| **Stem (Học trò nữ)** | Nữ sinh THPT tóc buộc đuôi ngựa cao, áo sơ mi trắng bên trong áo ghi-lê len xanh dương, đeo dây thẻ học sinh | `vi-VN-HoaiMyNeural` (`rate=-2%`, `pitch=+4Hz`) | Đại diện tư duy logic, kỷ luật, đặt câu hỏi thực chiến (File I/O, Subtask, độ phức tạp). |
| **Steam (Học trò nam)** | Nam sinh THPT năng động, áo sơ mi trắng bên trong áo khoác thường ngày màu cam đất, hay cầm sổ tay & bút | `vi-VN-NamMinhNeural` (`rate=+2%`, `pitch=+8Hz`) | Đại diện sáng tạo, trực quan hóa sơ đồ, đặt câu hỏi ứng dụng & chia sẻ niềm vui khám phá. |

## 2. Áp dụng 12 Nguyên lý Học tập Đa phương tiện (Richard Mayer)
- **Coherence & Redundancy:** Không nhồi đầy chữ lên màn hình — mỗi cảnh chỉ 1 ý chính, tối đa 5 dòng phấn trên bảng xanh; phụ đề nằm tách gọn ở đáy màn hình, tuyệt đối không che mặt nhân vật hay đè lên bảng.
- **Signaling:** Luôn tô nổi từ khóa quan trọng bằng Vàng ấm `#F5C542` hoặc Xanh bạc hà `#86EFAC`.
- **Segmenting & Active Recall:** Cứ mỗi 45–60 giây có một nhịp tương tác **`Mời đọc theo` / `Mời suy nghĩ` / `Mời trả lời`** kèm chuông *Ting-Tong* (`E6 -> G#6`) và 3,5–4,5 giây nghỉ để học sinh tham gia chủ động.
- **Quiz A/B/C:** 3 thẻ kính mờ (`rgba(16,22,32,0.82)`), khi bật đáp án đúng chuyển sang **Xanh Ngọc Lục Bảo `#16A34A`** kèm vòng tròn dấu tích vector trắng và hợp âm chiến thắng.

## 3. Xuất bản đa định dạng (1 Kịch bản → 3 Sản phẩm)
1. **Video ngang 16:9 (`1920×1080`, H.264 `+faststart`, `-14 LUFS`):** Chiếu lớp, đăng YouTube và nhúng lên `mysteam.education`.
2. **Template Remotion (`video-templates/remotion-mysteam/`):** Dữ liệu hóa kịch bản bằng JSON để đổi bài lớp 10–11–12 trong 5 phút.
3. **Kịch bản & Storyboard (`.docx`):** Kèm bảng mốc thời gian, lời thoại 3 nhân vật và hiệu ứng hình ảnh để lưu hồ sơ chuyên môn.