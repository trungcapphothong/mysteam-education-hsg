#!/usr/bin/env python3
"""
================================================================================
MYSTEAM EDUCATION · ỨNG DỤNG HỌC, ÔN LUYỆN & CHẤM THEMIS 1.9 (100% OFFLINE)
================================================================================
- KHÔNG CẦN MẠNG INTERNET · KHÔNG CẦN CÀI THƯ VIỆN NGOÀI (chỉ dùng Python 3 chuẩn)
- Chạy trực tiếp bằng cách:
    + Cách 1 (Windows): Click đúp tệp MO_UNG_DUNG_WINDOWS.bat
    + Cách 2 (Python IDLE): Mở tệp này trong IDLE rồi nhấn phím F5
    + Cách 3 (Terminal/CMD): python MO_UNG_DUNG_OFFLINE.py
- Bao gồm: 09 bộ đề · 38 bài toán · 380 bộ test thật chuẩn Themis 1.9
  (15 bài Olympic 30/4 chuyển hóa HSG 12 + 23 bài Mở rộng 6 tỉnh)
================================================================================
"""

import csv
import datetime
import json
import os
import re
import socket
import subprocess
import sys
import tempfile
import threading
import time
import urllib.parse
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
TASKS_DIR = BASE_DIR / "Themis_Tasks"
LOG_DIR = BASE_DIR / "du_lieu_cham"
LOG_DIR.mkdir(parents=True, exist_ok=True)
SCORE_CSV = LOG_DIR / "bang_diem_offline.csv"

PROBLEMS = json.loads((DATA_DIR / "problems_38.json").read_text(encoding="utf-8"))
BY_TID = {p["task_id"]: p for p in PROBLEMS}
TRACER_HTML = (DATA_DIR / "tracer_offline.html").read_text(encoding="utf-8")


def load_saved_scores():
    rows = []
    if SCORE_CSV.exists():
        with open(SCORE_CSV, "r", encoding="utf-8-sig", newline="") as f:
            reader = csv.DictReader(f)
            for r in reader:
                rows.append(r)
    return list(reversed(rows))[:100]


def append_score(entry: dict):
    exists = SCORE_CSV.exists() and SCORE_CSV.stat().st_size > 0
    fields = ["Thoi_Gian", "Ho_Ten", "Lop", "De", "Ma_Bai", "Ten_Bai", "Trang_Thai", "Diem", "Toi_Da", "Max_ms", "TMD_XP"]
    with open(SCORE_CSV, "a", encoding="utf-8-sig", newline="") as f:
        w = csv.DictWriter(f, fieldnames=fields)
        if not exists:
            w.writeheader()
        w.writerow(entry)


def diagnose_code(code: str, bai: int) -> list:
    notes = []
    if not code.strip():
        return ["Chưa có mã nguồn Python 3."]
    try:
        compile(code, f"BAI{bai}.py", "exec")
    except SyntaxError as e:
        notes.append(f"Lỗi cú pháp (SyntaxError) dòng {e.lineno}: {e.msg}")
    if f"BAI{bai}.INP" not in code and "open(" not in code:
        notes.append(f"Cảnh báo Themis 1.9: Chưa mở tệp BAI{bai}.INP / BAI{bai}.OUT (chấm Themis chế độ tệp sẽ bị 0 điểm NO OUTPUT).")
    if re.search(r"\binput\s*\(", code) and "sys.stdin" not in code:
        notes.append("Hiệu năng: Nên dùng sys.stdin.read().split() thay cho input() để tránh TLE trên dữ liệu lớn.")
    if not notes:
        notes.append("Kiểm tra tĩnh TỐT: Cú pháp chuẩn, có nạp File I/O Themis 1.9 và Fast I/O.")
    return notes


def grade_single_code(task_id: str, code: str, student_name: str, student_class: str, tl: float = 3.0, save: bool = True):
    p = BY_TID[task_id]
    bai = p["bai"]
    diag = diagnose_code(code, bai)
    task_folder = TASKS_DIR / task_id
    test_dirs = sorted(d for d in task_folder.glob("Test*") if d.is_dir())

    results = []
    passed = 0
    max_ms = 0.0

    with tempfile.TemporaryDirectory() as tmp:
        sc = Path(tmp) / f"BAI{bai}.py"
        sc.write_text(code, encoding="utf-8")

        for idx, td in enumerate(test_dirs, 1):
            inp_src = td / f"BAI{bai}.INP"
            out_src = td / f"BAI{bai}.OUT"
            inp_txt = inp_src.read_text(encoding="utf-8")
            exp_txt = out_src.read_text(encoding="utf-8").strip()

            (Path(tmp) / f"BAI{bai}.INP").write_text(inp_txt, encoding="utf-8")
            out_f = Path(tmp) / f"BAI{bai}.OUT"
            if out_f.exists():
                out_f.unlink()

            t0 = time.perf_counter()
            verdict = "AC"
            detail = "Đúng chuẩn File I/O Themis 1.9"
            try:
                proc = subprocess.run(
                    [sys.executable, str(sc)],
                    cwd=tmp,
                    input=inp_txt,
                    capture_output=True,
                    text=True,
                    timeout=tl,
                )
                ms = (time.perf_counter() - t0) * 1000.0
                max_ms = max(max_ms, ms)
                if proc.returncode != 0:
                    verdict = "RE"
                    err_lines = proc.stderr.strip().splitlines()
                    detail = (err_lines[-1] if err_lines else "Runtime Error")[:120]
                elif out_f.exists():
                    got = out_f.read_text(encoding="utf-8").strip()
                    if got == exp_txt:
                        passed += 1
                    else:
                        verdict = "WA"
                        detail = f"Kỳ vọng: {exp_txt[:36]} | Nhận: {got[:36]}"
                else:
                    got_std = proc.stdout.strip()
                    if got_std == exp_txt:
                        verdict = "NO_FILE"
                        detail = f"Đúng qua stdout nhưng KHÔNG tạo tệp BAI{bai}.OUT (Themis chấm 0đ!)"
                    else:
                        verdict = "NO_OUT"
                        detail = f"Không tạo tệp BAI{bai}.OUT và stdout sai"
            except subprocess.TimeoutExpired:
                ms = tl * 1000.0
                max_ms = max(max_ms, ms)
                verdict = "TLE"
                detail = f"Quá thời gian {tl:.1f}s"

            results.append({
                "test": td.name,
                "verdict": verdict,
                "ms": round(ms, 1),
                "detail": detail,
            })

    total = len(test_dirs)
    score = round(p["points"] * passed / total, 2) if total else 0.0
    xp = 50 if passed == total else (20 if passed > 0 else 5)
    status = "PASS 100%" if passed == total else f"{passed}/{total} TEST"

    if save:
        append_score({
            "Thoi_Gian": datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            "Ho_Ten": (student_name or "Học viên").strip(),
            "Lop": (student_class or "12A2").strip(),
            "De": p["exam_code"],
            "Ma_Bai": task_id,
            "Ten_Bai": p["title"],
            "Trang_Thai": status,
            "Diem": f"{score:.2f}",
            "Toi_Da": f"{p['points']:.1f}",
            "Max_ms": f"{max_ms:.1f}",
            "TMD_XP": str(xp),
        })

    return {
        "task_id": task_id,
        "status": status,
        "passed": passed,
        "total": total,
        "score": score,
        "max_score": p["points"],
        "max_ms": round(max_ms, 1),
        "xp": xp,
        "diagnostics": diag,
        "results": results,
    }


def batch_grade_folder(exam_code: str, folder_path_str: str, tl: float = 3.0):
    folder = Path(folder_path_str.strip()) if folder_path_str.strip() else (BASE_DIR / "BaiLamHocSinh_Mau")
    if not folder.is_absolute():
        folder = BASE_DIR / folder
    if not folder.exists() or not folder.is_dir():
        return {"ok": False, "error": f"Không tìm thấy thư mục: {folder}"}

    exam_probs = [p for p in PROBLEMS if p["exam_code"] == exam_code]
    if not exam_probs:
        return {"ok": False, "error": f"Không tìm thấy bộ đề: {exam_code}"}

    student_dirs = sorted(d for d in folder.iterdir() if d.is_dir())
    if not student_dirs:
        return {"ok": False, "error": f"Không có thư mục học sinh con nào trong {folder}"}

    rows = []
    for sdir in student_dirs:
        total_pts = 0.0
        max_pts = sum(p["points"] for p in exam_probs)
        per_bai = []
        for p in exam_probs:
            bai = p["bai"]
            cand = None
            for nm in (f"BAI{bai}.py", f"BAI{bai}.PY", f"{p['task_id']}.py"):
                if (sdir / nm).exists():
                    cand = sdir / nm
                    break
            if cand is None:
                per_bai.append(f"B{bai}: 0/{p['points']:.1f} (Thiếu tệp)")
                continue
            code = cand.read_text(encoding="utf-8", errors="replace")
            res = grade_single_code(p["task_id"], code, sdir.name, exam_code, tl=tl, save=False)
            total_pts += res["score"]
            per_bai.append(f"B{bai}: {res['score']:.2f}/{p['points']:.1f} ({res['passed']}/{res['total']})")

        rows.append({
            "student_dir": sdir.name,
            "exam": exam_code,
            "total": round(total_pts, 2),
            "max": round(max_pts, 1),
            "details": " | ".join(per_bai),
        })

    rows.sort(key=lambda r: -r["total"])
    out_csv = LOG_DIR / f"KetQua_PhongMay_{exam_code}.csv"
    with open(out_csv, "w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f)
        w.writerow(["Thu_Muc_Hoc_Sinh", "Bo_De", "Tong_Diem", "Thang_Diem", "Chi_Tiet_Tung_Bai"])
        for r in rows:
            w.writerow([r["student_dir"], r["exam"], r["total"], r["max"], r["details"]])

    return {"ok": True, "folder": str(folder), "csv_path": str(out_csv), "rows": rows}


INDEX_HTML = r"""<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>MySTEAM Education · Phòng Thi & Giảng Dạy HSG 12 OFFLINE (Themis 1.9)</title>
  <style>
    :root {
      --bg: #f6f4ef; --card: #ffffff; --ink: #132030; --muted: #5b6878;
      --border: #dce3ec; --brand: #0f766e; --brand-dark: #0b5d56; --brand-soft: #ecfdf5;
      --amber: #c26d0a; --red: #b91c1c; --navy: #163759; --code-bg: #0f172a;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: "Segoe UI", system-ui, -apple-system, Arial, sans-serif; background: var(--bg); color: var(--ink); line-height: 1.55; }
    code, pre, textarea.editor { font-family: Consolas, "Cascadia Mono", "Courier New", monospace; }
    .hero {
      background: linear-gradient(125deg, #0b3b3c 0%, #144e61 55%, #1d3557 100%);
      color: #fff; padding: 18px 24px;
    }
    .hero-in { max-width: 1320px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; }
    .hero h1 { font-size: 20px; font-weight: 800; }
    .hero p { font-size: 13px; color: #ccfbf1; margin-top: 3px; }
    .offline-pill { background: #f59e0b; color: #111827; font-weight: 800; font-size: 12px; padding: 4px 10px; border-radius: 999px; display: inline-block; margin-bottom: 5px; }
    .timer-bar {
      background: rgba(15,23,42,0.42); border: 1px solid rgba(255,255,255,0.22);
      border-radius: 11px; padding: 10px 14px; display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
      font-family: Consolas, monospace; font-size: 15px; font-weight: 700; color: #5eead4;
    }
    .wrap { max-width: 1320px; margin: 16px auto 40px; padding: 0 18px; }
    .identity-bar {
      background: var(--card); border: 1px solid var(--border); border-radius: 12px;
      padding: 12px 16px; display: flex; gap: 12px; align-items: flex-end; flex-wrap: wrap; margin-bottom: 14px;
    }
    .fld { display: flex; flex-direction: column; gap: 4px; flex: 1; min-width: 180px; }
    .fld label { font-size: 12px; font-weight: 700; color: var(--muted); }
    .fld input, .fld select { padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 13.5px; font-family: inherit; background: #fff; }
    .tabs { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 14px; }
    .tab-btn {
      padding: 9px 15px; border-radius: 9px; border: 1px solid var(--border); background: #fff;
      font-weight: 700; font-size: 13.5px; color: var(--muted); cursor: pointer; font-family: inherit;
    }
    .tab-btn.active { background: var(--brand); border-color: var(--brand); color: #fff; }
    .tab-pane { display: none; }
    .tab-pane.active { display: block; }
    .grid-exam { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr); gap: 16px; }
    @media (max-width: 960px) { .grid-exam { grid-template-columns: 1fr; } }
    .card { background: var(--card); border: 1px solid var(--border); border-radius: 13px; padding: 16px 18px; box-shadow: 0 3px 10px rgba(15,23,42,0.04); margin-bottom: 14px; }
    .btn {
      padding: 8px 14px; border-radius: 8px; border: 1px solid transparent; font-weight: 700; font-size: 13px;
      cursor: pointer; font-family: inherit; display: inline-flex; align-items: center; gap: 6px;
    }
    .btn-primary { background: var(--brand); color: #fff; }
    .btn-primary:hover { background: var(--brand-dark); }
    .btn-amber { background: #f59e0b; color: #111827; }
    .btn-outline { background: #fff; border-color: #cbd5e1; color: var(--ink); }
    .btn-outline:hover { background: #f1f5f9; }
    textarea.editor {
      width: 100%; min-height: 360px; background: var(--code-bg); color: #e2e8f0;
      border-radius: 10px; padding: 12px 14px; border: 1px solid #1e293b; font-size: 13.5px; line-height: 1.55; resize: vertical;
    }
    .meta-box { background: var(--brand-soft); border: 1px solid #99f6e4; border-radius: 10px; padding: 10px 12px; font-size: 13px; margin: 10px 0; }
    .sample-tbl, .res-tbl { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 13px; }
    .sample-tbl th, .sample-tbl td, .res-tbl th, .res-tbl td { border: 1px solid var(--border); padding: 7px 10px; text-align: left; vertical-align: top; }
    .sample-tbl th, .res-tbl th { background: #f1f5f9; font-weight: 700; }
    .sample-tbl pre { white-space: pre-wrap; margin: 0; font-size: 12.5px; }
    .v-AC { color: #047857; font-weight: 800; }
    .v-WA, .v-RE, .v-TLE, .v-NO_FILE, .v-NO_OUT { color: #b91c1c; font-weight: 800; }
    .verdict-banner { padding: 12px 15px; border-radius: 10px; background: #f8fafc; border: 1px solid var(--border); margin-top: 12px; }
    .verdict-banner.pass { background: #ecfdf5; border-color: #6ee7b7; }
    .hint-box { background: #fffbeb; border: 1px solid #fcd34d; border-radius: 11px; padding: 14px 16px; margin-top: 12px; font-size: 14px; }
    .hint-box pre { background: #0f172a; color: #e2e8f0; padding: 12px; border-radius: 9px; overflow-x: auto; margin-top: 10px; font-size: 13px; }
    iframe.tracer-frame { width: 100%; height: 670px; border: 1px solid var(--border); border-radius: 13px; background: #fff; }
  </style>
</head>
<body>
  <header class="hero">
    <div class="hero-in">
      <div>
        <span class="offline-pill">CHẾ ĐỘ PHÒNG MÁY 100% OFFLINE · ZERO INTERNET · ZERO PIP</span>
        <h1>MySTEAM Education · Luyện thi &amp; Chấm HSG Tin học 12 TP.HCM (Themis 1.9)</h1>
        <p>09 Bộ đề (38 bài · 380 test thật Themis 1.9) · XMasterAI TMĐ – Thầy Trương Minh Điệp (TT GDNN–GDTX Thủ Đức)</p>
      </div>
      <div class="timer-bar">
        <span>⏱ 120p:</span>
        <span id="clockTxt">120:00</span>
        <button class="btn btn-amber" style="padding:4px 9px;font-size:12px;" onclick="startClock()">Bắt đầu</button>
        <button class="btn btn-outline" style="padding:4px 9px;font-size:12px;" onclick="pauseClock()">Dừng</button>
        <button class="btn btn-outline" style="padding:4px 9px;font-size:12px;" onclick="resetClock()">Đặt lại</button>
      </div>
    </div>
  </header>

  <div class="wrap">
    <div class="identity-bar">
      <div class="fld">
        <label for="stName">Họ và tên học viên</label>
        <input id="stName" type="text" value="Nguyễn Minh Anh" />
      </div>
      <div class="fld" style="max-width:170px;">
        <label for="stClass">Lớp đội tuyển</label>
        <select id="stClass">
          <option>12A2</option><option>12T2</option><option>12T3</option>
          <option>11A4</option><option>10A3</option><option>10A5</option>
        </select>
      </div>
      <div class="fld" style="max-width:260px;">
        <label for="examFilter">Lọc Bộ đề (09 đề · 38 bài)</label>
        <select id="examFilter" onchange="onFilterChange()"></select>
      </div>
      <div class="fld" style="min-width:280px;">
        <label for="probSelect">Chọn bài thi</label>
        <select id="probSelect" onchange="onProblemChange()"></select>
      </div>
    </div>

    <div class="tabs">
      <button class="tab-btn active" onclick="showTab('tab1', this)">1. Phòng thi &amp; Chấm Themis 1.9 (38 bài)</button>
      <button class="tab-btn" onclick="showTab('tab2', this)">2. Trợ lý Gợi ý 4 Mức &amp; Quét lỗi</button>
      <button class="tab-btn" onclick="showTab('tab3', this)">3. Chiếu Giảng &amp; Chạy tay Python 3 (Offline)</button>
      <button class="tab-btn" onclick="showTab('tab4', this)">4. Bảng điểm Phòng máy (Lưu CSV)</button>
      <button class="tab-btn" onclick="showTab('tab5', this)">5. Giáo viên: Chấm hàng loạt Thư mục Themis</button>
    </div>

    <!-- TAB 1 -->
    <section id="tab1" class="tab-pane active">
      <div class="grid-exam">
        <div class="card" id="problemView"></div>
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:8px;">
            <strong id="editorTitle">Trình soạn thảo Python 3 (BAI1.py)</strong>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button class="btn btn-outline" onclick="loadTemplate()">Nạp khung File I/O Themis</button>
              <button class="btn btn-outline" onclick="loadSolution()">Nạp lời giải mẫu</button>
            </div>
          </div>
          <textarea id="codeEditor" class="editor" spellcheck="false"></textarea>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;color:var(--muted);">Chấm thật 10/10 test từ thư mục <code>Themis_Tasks/</code> · Giới hạn 3.0s/test</span>
            <button class="btn btn-primary" id="btnJudge" onclick="submitCode()">Nộp bài &amp; Chấm 10 test Themis 1.9</button>
          </div>
          <div id="verdictArea"></div>
        </div>
      </div>
    </section>

    <!-- TAB 2 -->
    <section id="tab2" class="tab-pane">
      <div class="card">
        <h3>Trợ lý Sư phạm 4 Mức (Không giải hộ ngay · 100% Offline)</h3>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
          <button class="btn btn-outline" onclick="renderHint(1)">Mức 1 · Dạng bài &amp; Subtask 1 (40%)</button>
          <button class="btn btn-outline" onclick="renderHint(2)">Mức 2 · Tối ưu HSG 12 (100%)</button>
          <button class="btn btn-outline" onclick="renderHint(3)">Mức 3 · Bẫy Python 3 &amp; Themis</button>
          <button class="btn btn-amber" onclick="renderHint(4)">Mức 4 · Xem mã nguồn Python 3 chuẩn</button>
          <button class="btn btn-primary" onclick="runDiag()">Quét lỗi đoạn code đang viết</button>
        </div>
        <div id="hintOut" class="hint-box">Chọn một mức gợi ý phía trên cho bài đang mở.</div>
      </div>
    </section>

    <!-- TAB 3 -->
    <section id="tab3" class="tab-pane">
      <div class="card" id="slideBox"></div>
      <iframe class="tracer-frame" src="/tracer?embed=1" title="Widget chạy tay Python 3 Offline"></iframe>
    </section>

    <!-- TAB 4 -->
    <section id="tab4" class="tab-pane">
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <h3>Bảng điểm &amp; Nhật ký nộp bài Phòng máy (Lưu tự động vào <code>du_lieu_cham/bang_diem_offline.csv</code>)</h3>
            <p style="font-size:13px;color:var(--muted);">Dữ liệu không mất khi tắt máy hoặc đóng trình duyệt.</p>
          </div>
          <div style="display:flex;gap:8px;">
            <button class="btn btn-outline" onclick="refreshBoard()">Làm mới</button>
            <a class="btn btn-primary" href="/api/export-csv">Tải tệp Excel/CSV</a>
          </div>
        </div>
        <div id="boardWrap" style="overflow-x:auto;margin-top:12px;"></div>
      </div>
    </section>

    <!-- TAB 5 -->
    <section id="tab5" class="tab-pane">
      <div class="card">
        <h3>Giáo viên: Chấm hàng loạt Thư mục Bài làm Học sinh (Chuẩn Themis 1.9)</h3>
        <p style="font-size:13.5px;color:var(--muted);margin:6px 0 12px;">
          Cấu trúc thư mục giống hệt Themis 1.9: mỗi học sinh là 1 thư mục con chứa <code>BAI1.py .. BAI5.py</code>
          (mặc định đã tạo sẵn thư mục mẫu <code>BaiLamHocSinh_Mau</code> cho bộ đề <code>OL01</code> để Thầy thử ngay!).
        </p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end;">
          <div class="fld" style="max-width:220px;">
            <label for="batchExam">Chọn Bộ đề chấm</label>
            <select id="batchExam"></select>
          </div>
          <div class="fld">
            <label for="batchFolder">Đường dẫn thư mục bài làm học sinh</label>
            <input id="batchFolder" type="text" value="BaiLamHocSinh_Mau" />
          </div>
          <button class="btn btn-primary" id="btnBatch" onclick="runBatch()">Chấm cả lớp ngay</button>
        </div>
        <div id="batchOut" style="margin-top:14px;"></div>
      </div>
    </section>
  </div>

  <script>
    let ALL_PROBS = [];
    let CURRENT = null;
    let sec = 7200, timer = null;

    function renderClock() {
      const m = Math.floor(sec / 60), s = sec % 60;
      document.getElementById("clockTxt").textContent = String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
    }
    function startClock() { if (!timer) timer = setInterval(() => { if (sec > 0) { sec--; renderClock(); } }, 1000); }
    function pauseClock() { clearInterval(timer); timer = null; }
    function resetClock() { pauseClock(); sec = 7200; renderClock(); }

    function showTab(id, btn) {
      document.querySelectorAll(".tab-pane").forEach((el) => el.classList.remove("active"));
      document.querySelectorAll(".tab-btn").forEach((el) => el.classList.remove("active"));
      document.getElementById(id).classList.add("active");
      btn.classList.add("active");
      if (id === "tab4") refreshBoard();
    }

    function esc(s) {
      return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }

    function starterTemplate(bai) {
      return `import os\nimport sys\n\ndef _setup_io():\n    if os.path.exists("BAI${bai}.INP"):\n        sys.stdin = open("BAI${bai}.INP", "r", encoding="utf-8")\n        sys.stdout = open("BAI${bai}.OUT", "w", encoding="utf-8")\n\ndef solve():\n    _setup_io()\n    data = sys.stdin.read().split()\n    if not data:\n        return\n    # TODO: Viết thuật toán Python 3 của bạn tại đây\n    print(0)\n\nif __name__ == "__main__":\n    solve()\n`;
    }

    async function init() {
      const res = await fetch("/api/problems");
      ALL_PROBS = await res.json();
      const exams = ["ALL", ...new Set(ALL_PROBS.map((p) => p.exam_code))];
      const ef = document.getElementById("examFilter");
      const be = document.getElementById("batchExam");
      exams.forEach((ec) => {
        const opt = document.createElement("option");
        opt.value = ec;
        opt.textContent = ec === "ALL" ? "Tất cả 09 bộ đề (38 bài)" : `${ec} (${ALL_PROBS.filter((p) => p.exam_code === ec).length} bài)`;
        ef.appendChild(opt);
        if (ec !== "ALL") {
          const o2 = document.createElement("option");
          o2.value = ec; o2.textContent = opt.textContent;
          be.appendChild(o2);
        }
      });
      onFilterChange();
      refreshBoard();

      // Support Tab key in code editor
      const ed = document.getElementById("codeEditor");
      ed.addEventListener("keydown", function (e) {
        if (e.key === "Tab") {
          e.preventDefault();
          const st = this.selectionStart, en = this.selectionEnd;
          this.value = this.value.substring(0, st) + "    " + this.value.substring(en);
          this.selectionStart = this.selectionEnd = st + 4;
        }
      });
    }

    function onFilterChange() {
      const ec = document.getElementById("examFilter").value;
      const list = ec === "ALL" ? ALL_PROBS : ALL_PROBS.filter((p) => p.exam_code === ec);
      const sel = document.getElementById("probSelect");
      sel.innerHTML = "";
      list.forEach((p) => {
        const o = document.createElement("option");
        o.value = p.task_id;
        o.textContent = `${p.task_id} · ${p.title} (${p.points.toFixed(1)}đ)`;
        sel.appendChild(o);
      });
      onProblemChange();
    }

    function onProblemChange() {
      const tid = document.getElementById("probSelect").value;
      CURRENT = ALL_PROBS.find((p) => p.task_id === tid);
      if (!CURRENT) return;
      document.getElementById("editorTitle").textContent = `Trình soạn thảo Python 3 (${CURRENT.task_id} · BAI${CURRENT.bai}.py)`;
      document.getElementById("codeEditor").value = starterTemplate(CURRENT.bai);
      document.getElementById("verdictArea").innerHTML = "";
      document.getElementById("problemView").innerHTML = `
        <h2 style="font-size:18px;color:var(--navy);">${esc(CURRENT.exam_code)} – Bài ${CURRENT.bai}: ${esc(CURRENT.title)} (${CURRENT.points.toFixed(1)}đ)</h2>
        <div class="meta-box">
          <div><strong>Nguồn:</strong> ${esc(CURRENT.origin)}</div>
          <div><strong>Nâng cấp HSG 12:</strong> ${esc(CURRENT.upgrade)}</div>
          <div><strong>Chủ đề:</strong> ${esc(CURRENT.topic)} · <strong>Độ phức tạp:</strong> <code>${esc(CURRENT.complexity)}</code></div>
        </div>
        <p style="margin-bottom:8px;"><strong>Đề bài:</strong> ${esc(CURRENT.statement)}</p>
        <p style="font-size:13.5px;"><strong>Input (<code>BAI${CURRENT.bai}.INP</code>):</strong> ${esc(CURRENT.input_spec)}</p>
        <p style="font-size:13.5px;margin-top:4px;"><strong>Output (<code>BAI${CURRENT.bai}.OUT</code>):</strong> ${esc(CURRENT.output_spec)}</p>
        <p style="font-size:13px;margin-top:6px;color:var(--brand);"><strong>Subtasks:</strong> ${esc(CURRENT.subtasks)}</p>
        <table class="sample-tbl">
          <thead><tr><th>Ví dụ BAI${CURRENT.bai}.INP</th><th>Ví dụ BAI${CURRENT.bai}.OUT</th></tr></thead>
          <tbody><tr><td><pre>${esc(CURRENT.sample_in.trim())}</pre></td><td><pre>${esc(CURRENT.sample_out.trim())}</pre></td></tr></tbody>
        </table>
        <p style="font-size:12.5px;color:var(--muted);margin-top:6px;"><em>Giải thích:</em> ${esc(CURRENT.sample_explain)}</p>
      `;
      document.getElementById("slideBox").innerHTML = `
        <h2 style="color:var(--brand);">TRÌNH CHIẾU LỚP HỌC · ${esc(CURRENT.task_id)}: ${esc(CURRENT.title)}</h2>
        <p style="margin:6px 0;"><strong>Nguồn:</strong> ${esc(CURRENT.origin)} | <strong>Nâng cấp HSG 12:</strong> ${esc(CURRENT.upgrade)}</p>
        <p style="margin:6px 0;"><strong>Ý tưởng chốt (<code>${esc(CURRENT.complexity)}</code>):</strong> ${esc(CURRENT.analysis)}</p>
      `;
      renderHint(1);
    }

    function loadTemplate() { if (CURRENT) document.getElementById("codeEditor").value = starterTemplate(CURRENT.bai); }
    function loadSolution() { if (CURRENT) document.getElementById("codeEditor").value = CURRENT.solution; }

    async function submitCode() {
      if (!CURRENT) return;
      const btn = document.getElementById("btnJudge");
      btn.disabled = true; btn.textContent = "Đang chấm 10 test Themis 1.9...";
      try {
        const res = await fetch("/api/judge", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            task_id: CURRENT.task_id,
            code: document.getElementById("codeEditor").value,
            student_name: document.getElementById("stName").value,
            student_class: document.getElementById("stClass").value,
          }),
        });
        const d = await res.json();
        const isPass = d.passed === d.total;
        document.getElementById("verdictArea").innerHTML = `
          <div class="verdict-banner ${isPass ? "pass" : ""}">
            <div style="font-size:16px;font-weight:800;">
              Kết quả: ${esc(d.status)} — ${d.score.toFixed(2)} / ${d.max_score.toFixed(1)} điểm · +${d.xp} TMD-XP (Max ${d.max_ms} ms)
            </div>
            <ul style="margin:6px 0 0 18px;font-size:13px;">${d.diagnostics.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>
          </div>
          <table class="res-tbl">
            <thead><tr><th>Test</th><th>Kết quả</th><th>Thời gian</th><th>Chi tiết</th></tr></thead>
            <tbody>${d.results.map((r) => `<tr><td>${esc(r.test)}</td><td class="v-${esc(r.verdict)}">${esc(r.verdict)}</td><td>${r.ms} ms</td><td>${esc(r.detail)}</td></tr>`).join("")}</tbody>
          </table>
        `;
      } finally {
        btn.disabled = false; btn.textContent = "Nộp bài & Chấm 10 test Themis 1.9";
      }
    }

    function renderHint(lvl) {
      if (!CURRENT) return;
      const box = document.getElementById("hintOut");
      if (lvl === 1) box.innerHTML = `<strong>Mức 1 · Subtask 1 (40%):</strong> Chủ đề <code>${esc(CURRENT.topic)}</code>.<br/>${esc(CURRENT.subtasks)}<br/>Hãy đảm bảo chạy đúng ví dụ mẫu với File I/O <code>BAI${CURRENT.bai}.INP → BAI${CURRENT.bai}.OUT</code>.`;
      else if (lvl === 2) box.innerHTML = `<strong>Mức 2 · Tối ưu lên 100% HSG 12 (<code>${esc(CURRENT.complexity)}</code>):</strong><br/>${esc(CURRENT.analysis)}`;
      else if (lvl === 3) box.innerHTML = `<strong>Mức 3 · Checklist bẫy Python 3 &amp; Themis 1.9:</strong><ul style="margin:6px 0 0 18px;"><li>Dùng <code>_setup_io()</code> mở tệp <code>BAI${CURRENT.bai}.INP/.OUT</code>.</li><li>Dùng <code>sys.stdin.read().split()</code> thay vì <code>input()</code>.</li><li>Kiểm tra kỹ biên <code>N=1</code>, số âm, đồ thị rời rạc (in <code>-1</code>).</li></ul>`;
      else box.innerHTML = `<strong>Mức 4 · Lời giải Python 3 chuẩn (10/10 test PASS):</strong><pre>${esc(CURRENT.solution)}</pre>`;
    }

    async function runDiag() {
      if (!CURRENT) return;
      const res = await fetch("/api/diag", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task_id: CURRENT.task_id, code: document.getElementById("codeEditor").value }),
      });
      const d = await res.json();
      document.getElementById("hintOut").innerHTML = `<strong>Kết quả quét mã nguồn (${esc(CURRENT.task_id)}):</strong><ul style="margin:6px 0 0 18px;">${d.diagnostics.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>`;
    }

    async function refreshBoard() {
      const res = await fetch("/api/scores");
      const rows = await res.json();
      if (!rows.length) {
        document.getElementById("boardWrap").innerHTML = "<p style='color:var(--muted);'>Chưa có lượt nộp bài nào trong phòng máy.</p>";
        return;
      }
      document.getElementById("boardWrap").innerHTML = `
        <table class="res-tbl">
          <thead><tr><th>Thời gian</th><th>Họ tên</th><th>Lớp</th><th>Mã bài</th><th>Trạng thái</th><th>Điểm</th><th>Max ms</th><th>XP</th></tr></thead>
          <tbody>${rows.map((r) => `<tr><td>${esc(r.Thoi_Gian)}</td><td>${esc(r.Ho_Ten)}</td><td>${esc(r.Lop)}</td><td>${esc(r.Ma_Bai)}</td><td><strong>${esc(r.Trang_Thai)}</strong></td><td>${esc(r.Diem)}/${esc(r.Toi_Da)}</td><td>${esc(r.Max_ms)}</td><td>+${esc(r.TMD_XP)}</td></tr>`).join("")}</tbody>
        </table>
      `;
    }

    async function runBatch() {
      const btn = document.getElementById("btnBatch");
      btn.disabled = true; btn.textContent = "Đang chấm cả lớp...";
      try {
        const res = await fetch("/api/batch-grade", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            exam_code: document.getElementById("batchExam").value,
            folder: document.getElementById("batchFolder").value,
          }),
        });
        const d = await res.json();
        if (!d.ok) {
          document.getElementById("batchOut").innerHTML = `<div class="verdict-banner" style="color:var(--red);font-weight:700;">Lỗi: ${esc(d.error)}</div>`;
          return;
        }
        document.getElementById("batchOut").innerHTML = `
          <div class="verdict-banner pass">
            <strong>Đã chấm xong ${d.rows.length} học sinh!</strong> Tệp bảng điểm đã lưu tại: <code>${esc(d.csv_path)}</code>
          </div>
          <table class="res-tbl">
            <thead><tr><th>Hạng</th><th>Thư mục học sinh</th><th>Tổng điểm</th><th>Chi tiết từng bài</th></tr></thead>
            <tbody>${d.rows.map((r, i) => `<tr><td>#${i + 1}</td><td><strong>${esc(r.student_dir)}</strong></td><td><strong>${r.total.toFixed(2)} / ${r.max.toFixed(1)}</strong></td><td style="font-size:12.5px;">${esc(r.details)}</td></tr>`).join("")}</tbody>
          </table>
        `;
      } finally {
        btn.disabled = false; btn.textContent = "Chấm cả lớp ngay";
      }
    }

    init();
  </script>
</body>
</html>
"""


class OfflineHandler(BaseHTTPRequestHandler):
    def log_message(self, fmt, *args):
        pass  # Keep classroom console clean

    def _send_bytes(self, body: bytes, content_type: str, status: int = 200, extra_headers=None):
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        if extra_headers:
            for k, v in extra_headers.items():
                self.send_header(k, v)
        self.end_headers()
        self.wfile.write(body)

    def _send_json(self, obj, status: int = 200):
        self._send_bytes(json.dumps(obj, ensure_ascii=False).encode("utf-8"), "application/json; charset=utf-8", status)

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path in ("/", "/index.html"):
            self._send_bytes(INDEX_HTML.encode("utf-8"), "text/html; charset=utf-8")
        elif parsed.path == "/tracer":
            self._send_bytes(TRACER_HTML.encode("utf-8"), "text/html; charset=utf-8")
        elif parsed.path == "/api/problems":
            self._send_json(PROBLEMS)
        elif parsed.path == "/api/scores":
            self._send_json(load_saved_scores())
        elif parsed.path == "/api/export-csv":
            if not SCORE_CSV.exists():
                data = "Thoi_Gian,Ho_Ten,Lop,De,Ma_Bai,Ten_Bai,Trang_Thai,Diem,Toi_Da,Max_ms,TMD_XP\n".encode("utf-8-sig")
            else:
                data = SCORE_CSV.read_bytes()
            self._send_bytes(
                data,
                "text/csv; charset=utf-8",
                extra_headers={"Content-Disposition": 'attachment; filename="Bang_Diem_PhongMay_HSG12.csv"'},
            )
        else:
            self._send_bytes(b"Not Found", "text/plain; charset=utf-8", 404)

    def do_POST(self):
        length = int(self.headers.get("Content-Length", "0"))
        body = json.loads(self.rfile.read(length).decode("utf-8")) if length > 0 else {}
        if self.path == "/api/judge":
            res = grade_single_code(
                body["task_id"], body.get("code", ""), body.get("student_name", ""), body.get("student_class", "")
            )
            self._send_json(res)
        elif self.path == "/api/diag":
            p = BY_TID[body["task_id"]]
            self._send_json({"diagnostics": diagnose_code(body.get("code", ""), p["bai"])})
        elif self.path == "/api/batch-grade":
            res = batch_grade_folder(body.get("exam_code", "OL01"), body.get("folder", "BaiLamHocSinh_Mau"))
            self._send_json(res)
        else:
            self._send_json({"error": "Not found"}, 404)


def find_free_port(preferred: int = 8765) -> int:
    for port in (preferred, preferred + 1, preferred + 2, 0):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            try:
                s.bind(("127.0.0.1", port))
                return s.getsockname()[1]
            except OSError:
                continue
    return 0


def main():
    port = int(os.environ.get("HSG_PORT", "0")) or find_free_port(8765)
    no_browser = "--no-browser" in sys.argv
    server = ThreadingHTTPServer(("127.0.0.1", port), OfflineHandler)
    url = f"http://127.0.0.1:{port}"
    print("=" * 70)
    print("  MYSTEAM EDUCATION · PHÒNG THI & GIẢNG DẠY HSG 12 OFFLINE (THEMIS 1.9)")
    print("=" * 70)
    print(f"  Địa chỉ cục bộ : {url}")
    print(f"  Kho bài tập    : {len(PROBLEMS)} bài · 380 test thật Themis 1.9")
    print(f"  Tệp bảng điểm  : {SCORE_CSV}")
    print("  Nhấn Ctrl+C (hoặc đóng cửa sổ này) để tắt ứng dụng.")
    print("=" * 70)
    if not no_browser:
        threading.Timer(0.8, lambda: webbrowser.open(url)).start()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nĐã tắt ứng dụng Offline an toàn.")
        server.server_close()


if __name__ == "__main__":
    main()
