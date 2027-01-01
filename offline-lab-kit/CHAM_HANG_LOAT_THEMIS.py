#!/usr/bin/env python3
"""
Chấm hàng loạt thư mục bài làm học sinh theo chuẩn Themis 1.9 (chạy bằng CMD hoặc IDLE F5).
Mặc định chấm bộ đề OL01 trong thư mục BaiLamHocSinh_Mau/.
"""
import sys
from MO_UNG_DUNG_OFFLINE import batch_grade_folder

if __name__ == "__main__":
    exam = sys.argv[1] if len(sys.argv) > 1 else "OL01"
    folder = sys.argv[2] if len(sys.argv) > 2 else "BaiLamHocSinh_Mau"
    res = batch_grade_folder(exam, folder)
    if not res["ok"]:
        print("LỖI:", res["error"])
        sys.exit(1)
    print(f"=== KẾT QUẢ CHẤM PHÒNG MÁY ({exam}) — Thư mục: {res['folder']} ===")
    for i, r in enumerate(res["rows"], 1):
        print(f"  #{i:02d} | {r['student_dir']:<28} | {r['total']:5.2f}/{r['max']:4.1f}đ | {r['details']}")
    print("Đã xuất bảng điểm CSV:", res["csv_path"])
