#!/usr/bin/env python3
"""
MySTEAM Education · Ứng dụng Gradio Học, Ôn luyện & Chấm thi HSG Tin học 12 TP.HCM
(03 Bộ đề Chuyển hóa Olympic 30/4 XVI -> HSG 12 · 15 bài · 120 phút · Themis 1.9)
"""

import csv
import datetime
import io
import json
import os
import re
import subprocess
import sys
import tempfile
import time
import zipfile
from pathlib import Path

TRACER_URL = "https://trungcapphothong.github.io/mysteam-education-hsg/python-tracer.html?embed=1"
CLASSES = ["12A2", "12T2", "12T3", "11A4", "10A3", "10A5", "Khách / Tự do"]
SUBMISSIONS_LOG = []  # Lưu bảng xếp hạng phiên học hiện tại

TOPIC_GROUPS = [
    ("Tham lam & Sắp xếp", ["OL01_BAI1", "OL01_BAI2"]),
    ("Chuỗi & Trạng thái BFS", ["OL02_BAI1", "OL02_BAI2", "OL03_BAI1"]),
    ("Quy hoạch động (DP)", ["OL01_BAI3", "OL02_BAI3", "OL02_BAI5", "OL03_BAI2"]),
    ("Đồ thị BFS / Dijkstra", ["OL01_BAI4", "OL01_BAI5", "OL02_BAI4", "OL03_BAI3"]),
    ("DAG & Sắp xếp Tô-pô", ["OL03_BAI4", "OL03_BAI5"]),
]

def _load_db():
    if "EMBEDDED_PROBLEMS_DB" in globals():
        return globals()["EMBEDDED_PROBLEMS_DB"]
    db_path = Path(__file__).resolve().parent / "problems_db.json"
    return json.loads(db_path.read_text(encoding="utf-8"))

PROBLEMS_DB = _load_db()
BY_KEY = {f"{p['task_id']} · {p['title']} ({p['points']:.1f}đ)": p for p in PROBLEMS_DB}
BY_TID = {p["task_id"]: p for p in PROBLEMS_DB}
PROBLEM_KEYS = list(BY_KEY.keys())


def get_starter_template(bai: int) -> str:
    return (
        "import os\n"
        "import sys\n\n"
        "def _setup_io():\n"
        f'    if os.path.exists("BAI{bai}.INP"):\n'
        f'        sys.stdin = open("BAI{bai}.INP", "r", encoding="utf-8")\n'
        f'        sys.stdout = open("BAI{bai}.OUT", "w", encoding="utf-8")\n\n'
        "def solve():\n"
        "    _setup_io()\n"
        "    data = sys.stdin.read().split()\n"
        "    if not data:\n"
        "        return\n"
        "    # TODO: Viết thuật toán tối ưu HSG 12 của bạn tại đây\n"
        "    print(0)\n\n"
        'if __name__ == "__main__":\n'
        "    solve()\n"
    )


def format_problem_markdown(p: dict) -> str:
    return (
        f"## {p['exam_code']} – Bài {p['bai']}: {p['title']} (`{p['points']:.1f} điểm`)\n\n"
        f"> **Nguồn gốc Olympic 30/4:** {p['origin']}  \n"
        f"> **Nâng cấp chuẩn HSG 12:** {p['upgrade']}  \n"
        f"> **Chủ đề:** {p['topic']} · **Độ phức tạp mục tiêu:** `{p['complexity']}` · **Tệp I/O:** `BAI{p['bai']}.INP` → `BAI{p['bai']}.OUT`\n\n"
        f"### Đề bài\n{p['statement']}\n\n"
        f"- **Dữ liệu vào (`BAI{p['bai']}.INP`):** {p['input_spec']}\n"
        f"- **Kết quả ra (`BAI{p['bai']}.OUT`):** {p['output_spec']}\n"
        f"- **Phân tầng Subtasks:** {p['subtasks']}\n\n"
        f"### Ví dụ mẫu\n"
        f"| `BAI{p['bai']}.INP` | `BAI{p['bai']}.OUT` |\n"
        f"| :--- | :--- |\n"
        f"| `{p['sample_in'].strip().replace(chr(10), ' / ')}` | `{p['sample_out'].strip().replace(chr(10), ' / ')}` |\n\n"
        f"*Giải thích:* {p['sample_explain']}"
    )


def diagnose_python_code(code: str, bai: int) -> list:
    notes = []
    if not code.strip():
        return ["Chưa có mã nguồn Python 3."]
    try:
        compile(code, f"BAI{bai}.py", "exec")
    except SyntaxError as e:
        notes.append(f"Lỗi cú pháp (SyntaxError) tại dòng {e.lineno}: {e.msg}")
    if f"BAI{bai}.INP" not in code and "open(" not in code:
        notes.append(
            f"Cảnh báo Themis 1.9: Chưa thấy mở tệp `BAI{bai}.INP` / `BAI{bai}.OUT`. "
            "Khi chấm máy Themis chế độ tệp sẽ bị 0 điểm NO OUTPUT — hãy bấm nút 'Nạp khung File I/O Themis'."
        )
    if re.search(r"\binput\s*\(", code) and "sys.stdin" not in code:
        notes.append("Hiệu năng: Nên thay `input()` bằng `sys.stdin.read().split()` để tránh TLE trên dữ liệu 10^5.")
    if "float(" in code and bai in (1, 2, 5):
        notes.append("Cảnh báo sai số: Ưu tiên dùng phép toán số nguyên (`//`, nhân chéo nguyên) thay vì `float`.")
    if not notes:
        notes.append("Kiểm tra tĩnh TỐT: Cú pháp hợp lệ, đã có nạp File I/O chuẩn Themis 1.9 và Fast I/O.")
    return notes


def run_themis_judge(problem_key: str, code: str, student_name: str, student_class: str, record_log: bool = True):
    p = BY_KEY[problem_key]
    bai = p["bai"]
    diag = diagnose_python_code(code, bai)

    if not code.strip():
        return (
            "### Chưa có mã nguồn để chấm.",
            [],
            build_leaderboard_rows(),
            build_stats_markdown(),
        )

    rows = []
    passed = 0
    max_ms = 0.0
    total_tests = len(p["tests"])

    with tempfile.TemporaryDirectory() as tmp:
        script_path = Path(tmp) / f"BAI{bai}.py"
        script_path.write_text(code, encoding="utf-8")

        for idx, tc in enumerate(p["tests"], 1):
            inp_f = Path(tmp) / f"BAI{bai}.INP"
            out_f = Path(tmp) / f"BAI{bai}.OUT"
            if out_f.exists():
                out_f.unlink()
            inp_f.write_text(tc["inp"], encoding="utf-8")

            t0 = time.perf_counter()
            verdict = "AC"
            detail = "Khớp 100% đáp án"
            try:
                proc = subprocess.run(
                    [sys.executable, str(script_path)],
                    cwd=tmp,
                    input=tc["inp"],
                    capture_output=True,
                    text=True,
                    timeout=3.0,
                )
                ms = (time.perf_counter() - t0) * 1000.0
                max_ms = max(max_ms, ms)
                if proc.returncode != 0:
                    verdict = "RE"
                    detail = (proc.stderr.strip().splitlines()[-1] if proc.stderr.strip() else "Runtime Error")[:120]
                else:
                    if out_f.exists():
                        got = out_f.read_text(encoding="utf-8").strip()
                        io_mode = "File I/O"
                    else:
                        got = proc.stdout.strip()
                        io_mode = "stdin (thiếu file .OUT!)"
                    exp = tc["out"].strip()
                    if got == exp:
                        if io_mode == "File I/O":
                            passed += 1
                            detail = "Chuẩn File I/O Themis 1.9"
                        else:
                            verdict = "IO_WARN"
                            detail = "Đúng kết quả qua stdout nhưng KHÔNG tạo tệp BAI.OUT (Themis chấm 0đ!)"
                    else:
                        verdict = "WA"
                        detail = f"Kỳ vọng: {exp[:36]} | Nhận được: {got[:36]}"
            except subprocess.TimeoutExpired:
                ms = 3000.0
                max_ms = max(max_ms, ms)
                verdict = "TLE"
                detail = "Vượt quá giới hạn thời gian 3.0s Python 3"

            rows.append([f"Test {idx:02d}", tc["name"], verdict, f"{ms:.1f} ms", detail])

    score = round(p["points"] * passed / total_tests, 2)
    xp = 50 if passed == total_tests else (20 if passed > 0 else 5)
    status_badge = "PASS 100% (AC)" if passed == total_tests else f"ĐẠT {passed}/{total_tests} TEST"

    if record_log:
        SUBMISSIONS_LOG.insert(0, {
            "time": datetime.datetime.now().strftime("%H:%M:%S"),
            "student": (student_name or "Học viên ẩn danh").strip(),
            "class": student_class or "12A2",
            "exam": p["exam_code"],
            "task_id": p["task_id"],
            "title": p["title"],
            "status": status_badge,
            "score": score,
            "max_score": p["points"],
            "max_ms": round(max_ms, 1),
            "xp": xp,
        })

    summary_md = (
        f"### Kết quả chấm Themis 1.9: **{status_badge}** — **{score:.2f} / {p['points']:.1f} điểm** · `+{xp} TMD-XP`\n"
        f"- **Thời gian chạy lớn nhất:** `{max_ms:.1f} ms` (giới hạn Python 3: `3000 ms`)\n"
        f"- **Chẩn đoán kỹ thuật:**\n" + "\n".join(f"  - {n}" for n in diag)
    )
    return summary_md, rows, build_leaderboard_rows(), build_stats_markdown()


def build_hint_markdown(problem_key: str, level: str) -> str:
    p = BY_KEY[problem_key]
    bai = p["bai"]
    if level.startswith("Mức 1"):
        return (
            f"### Mức 1 · Nhận diện dạng bài & Ăn chắc Subtask 1 (40% điểm)\n"
            f"- **Dạng thuật toán:** `{p['topic']}`\n"
            f"- **Nguồn gốc Olympic 30/4:** {p['origin']}\n"
            f"- **Mục tiêu 40% điểm đầu tiên:** {p['subtasks'].split('·')[0].strip()}\n"
            f"- **Gợi ý khởi động:** Hãy đọc kỹ Ví dụ mẫu (`{p['sample_in'].strip().replace(chr(10), ' | ')}` → `{p['sample_out'].strip()}`) "
            f"và thử cài đặt đúng định dạng File I/O `BAI{bai}.INP` → `BAI{bai}.OUT` trước."
        )
    if level.startswith("Mức 2"):
        return (
            f"### Mức 2 · Chiến lược tối ưu lên chuẩn HSG 12 (100% điểm)\n"
            f"- **Điểm nâng cấp từ đề 2010:** {p['upgrade']}\n"
            f"- **Độ phức tạp cần đạt:** `{p['complexity']}`\n"
            f"- **Ý tưởng cốt lõi:** {p['analysis']}"
        )
    if level.startswith("Mức 3"):
        return (
            f"### Mức 3 · Cảnh báo bẫy Python 3 & Checklist trước khi nộp Themis 1.9\n"
            f"1. Đọc nhanh bằng `sys.stdin.read().split()` và tự động mở `BAI{bai}.INP` / `BAI{bai}.OUT` khi tệp tồn tại.\n"
            f"2. Kiểm tra kỹ các trường hợp biên: `N = 1`, dữ liệu toàn số âm hoặc `0`, đồ thị không liên thông (in `-1` / `IMPOSSIBLE`).\n"
            f"3. Tránh đệ quy sâu (dùng vòng lặp `deque`/`stack`) và tránh phép chia `float` khi so sánh tỷ lệ.\n"
            f"4. Phân tích thuật toán: {p['analysis']}"
        )
    return (
        f"### Mức 4 · Lời giải Python 3 hoàn chỉnh (Đã kiểm chứng 10/10 test PASS)\n"
        f"- **Độ phức tạp:** `{p['complexity']}`\n"
        f"- **Phân tích:** {p['analysis']}\n\n"
        f"```python\n{p['solution'].strip()}\n```"
    )


def build_leaderboard_rows():
    return [
        [
            r["time"], r["student"], r["class"], r["task_id"],
            r["status"], f"{r['score']:.2f}/{r['max_score']:.1f}", f"{r['max_ms']} ms", f"+{r['xp']}"
        ]
        for r in SUBMISSIONS_LOG[:50]
    ]


def build_stats_markdown():
    total_subs = len(SUBMISSIONS_LOG)
    ac_tids = {r["task_id"] for r in SUBMISSIONS_LOG if "PASS 100%" in r["status"]}
    total_xp = sum(r["xp"] for r in SUBMISSIONS_LOG)
    lines = [
        f"### Thống kê năng lực phiên luyện tập (`{len(ac_tids)}/15` bài AC · `{total_subs}` lượt nộp · `{total_xp} TMD-XP`)\n",
        "| Nhóm chuyên đề HSG 12 | Đã chinh phục | Tiến độ |",
        "| :--- | :---: | :--- |",
    ]
    for gname, tids in TOPIC_GROUPS:
        done = sum(1 for t in tids if t in ac_tids)
        pct = int(round(100 * done / len(tids)))
        bar = "█" * (pct // 10) + "░" * (10 - pct // 10)
        lines.append(f"| **{gname}** | `{done}/{len(tids)}` | `{bar}` {pct}% |")
    return "\n".join(lines)


def export_leaderboard_csv():
    out_path = Path(tempfile.gettempdir()) / "Bang_Diem_HSG12_Olympic30_4.csv"
    with open(out_path, "w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["Thoi_Gian", "Ho_Ten", "Lop", "De", "Ma_Bai", "Ten_Bai", "Trang_Thai", "Diem", "Diem_Toi_Da", "Max_ms", "TMD_XP"])
        for r in SUBMISSIONS_LOG:
            w.writerow([r["time"], r["student"], r["class"], r["exam"], r["task_id"], r["title"], r["status"], r["score"], r["max_score"], r["max_ms"], r["xp"]])
    return str(out_path)


def export_themis_zip(exam_filter: str):
    out_path = Path(tempfile.gettempdir()) / f"Themis19_{exam_filter}_Olympic30_4.zip"
    selected = PROBLEMS_DB if exam_filter == "ALL" else [p for p in PROBLEMS_DB if p["exam_code"] == exam_filter]
    with zipfile.ZipFile(out_path, "w", zipfile.ZIP_DEFLATED) as zf:
        for p in selected:
            tid = p["task_id"]
            bai = p["bai"]
            zf.writestr(f"Solutions_Py/{tid}.py", p["solution"])
            for idx, tc in enumerate(p["tests"], 1):
                zf.writestr(f"Tasks/{tid}/Test{idx:02d}/BAI{bai}.INP", tc["inp"])
                zf.writestr(f"Tasks/{tid}/Test{idx:02d}/BAI{bai}.OUT", tc["out"] + "\n")
        zf.writestr(
            "README_THEMIS.txt",
            "Huong dan cham Themis 1.9 (XMasterAI TMD - mysteam.education):\n"
            "1. Giai nen thu muc Tasks/ vao thu muc bai cham Themis 1.9.\n"
            "2. Cau hinh Python 3 voi Time Limit Factor = 2.5x - 3.0x, Memory = 256 MB.\n"
            "3. Che do cham: File I/O (BAIk.INP -> BAIk.OUT).\n",
        )
    return str(out_path), f"Đã đóng gói thành công `{len(selected)}` bài (`{sum(len(p['tests']) for p in selected)}` test chuẩn Themis 1.9) → `{out_path.name}`."


def batch_grade_student_files(problem_key: str, files_list):
    if not files_list:
        return "Vui lòng tải lên ít nhất 1 tệp `.py` của học sinh để chấm hàng loạt.", [], None
    p = BY_KEY[problem_key]
    bai = p["bai"]
    summary_rows = []
    for fobj in files_list:
        fpath = Path(fobj if isinstance(fobj, str) else fobj.name)
        code = fpath.read_text(encoding="utf-8", errors="replace")
        passed = 0
        max_ms = 0.0
        first_err = "OK"
        with tempfile.TemporaryDirectory() as tmp:
            sc = Path(tmp) / f"BAI{bai}.py"
            sc.write_text(code, encoding="utf-8")
            for tc in p["tests"]:
                (Path(tmp) / f"BAI{bai}.INP").write_text(tc["inp"], encoding="utf-8")
                of = Path(tmp) / f"BAI{bai}.OUT"
                if of.exists():
                    of.unlink()
                t0 = time.perf_counter()
                try:
                    proc = subprocess.run([sys.executable, str(sc)], cwd=tmp, input=tc["inp"], capture_output=True, text=True, timeout=3.0)
                    ms = (time.perf_counter() - t0) * 1000.0
                    max_ms = max(max_ms, ms)
                    if proc.returncode == 0 and of.exists() and of.read_text(encoding="utf-8").strip() == tc["out"].strip():
                        passed += 1
                    elif proc.returncode != 0:
                        first_err = "RE"
                    elif not of.exists():
                        first_err = "NO_OUT_FILE"
                    else:
                        first_err = "WA"
                except subprocess.TimeoutExpired:
                    max_ms = 3000.0
                    first_err = "TLE"
        sc_pts = round(p["points"] * passed / len(p["tests"]), 2)
        summary_rows.append([fpath.name, p["task_id"], f"{passed}/{len(p['tests'])}", f"{sc_pts:.2f}/{p['points']:.1f}", f"{max_ms:.1f} ms", first_err])

    csv_out = Path(tempfile.gettempdir()) / f"KetQua_ChamLop_{p['task_id']}.csv"
    with open(csv_out, "w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["Tep_Hoc_Sinh", "Ma_Bai", "So_Test_Dung", "Diem", "Max_ms", "Ghi_Chu"])
        w.writerows(summary_rows)
    return f"Đã chấm xong **{len(summary_rows)} bài nộp** cho `{p['task_id']} – {p['title']}`.", summary_rows, str(csv_out)


def build_teaching_slide_markdown(problem_key: str) -> str:
    p = BY_KEY[problem_key]
    return (
        f"# TRÌNH CHIẾU LỚP HỌC · {p['task_id']}: {p['title']}\n\n"
        f"| Hạng mục | Phiên bản gốc Olympic 30/4 (2010) | Phiên bản HSG 12 TP.HCM (2026–2027) |\n"
        f"| :--- | :--- | :--- |\n"
        f"| **Nguồn & Ngôn ngữ** | {p['origin']} (Turbo Pascal) | **Python 3.10+ Fast I/O · Themis 1.9** |\n"
        f"| **Giới hạn & Tối ưu** | Dữ liệu nhỏ (Subtask 1 – 40%) | **{p['upgrade']}** |\n"
        f"| **Độ phức tạp** | `O(N^2)` / `O(N^3)` cơ bản | **`{p['complexity']}`** |\n\n"
        f"### Tóm tắt bài toán cho bảng chiếu\n{p['statement']}\n\n"
        f"### Ý tưởng chốt trên bảng xanh\n> {p['analysis']}"
    )


CUSTOM_CSS = """
.gradio-container { font-family: 'Be Vietnam Pro', system-ui, sans-serif !important; max-width: 1320px !important; }
.hsg-hero {
  background: linear-gradient(130deg, #0b3b3c 0%, #124e5e 52%, #1d3557 100%);
  color: #f8fafc; padding: 20px 24px; border-radius: 14px; margin-bottom: 12px;
}
.hsg-hero h1 { color: #ffffff !important; font-size: 24px !important; margin: 0 0 6px 0 !important; }
.hsg-hero p { color: #dbeafe !important; margin: 0 !important; font-size: 14px !important; }
.timer-box {
  background: #0f2942; color: #5eead4; padding: 10px 14px; border-radius: 10px;
  font-family: 'JetBrains Mono', monospace; font-size: 15px; font-weight: 700; text-align: center;
}
"""


def build_hsg12_gradio_app():
    import gradio as gr

    theme_obj = gr.themes.Soft(primary_hue="teal", secondary_hue="slate", neutral_hue="slate")
    try:
        blocks_ctx = gr.Blocks(title="MySTEAM Education · HSG Tin học 12 TP.HCM (Gradio App)", theme=theme_obj, css=CUSTOM_CSS)
        launch_extra = {}
    except TypeError:
        blocks_ctx = gr.Blocks(title="MySTEAM Education · HSG Tin học 12 TP.HCM (Gradio App)")
        launch_extra = {"theme": theme_obj, "css": CUSTOM_CSS}

    first_key = PROBLEM_KEYS[0]
    first_p = BY_KEY[first_key]

    with blocks_ctx as demo:
        gr.HTML(
            """
            <div class="hsg-hero">
              <h1>MySTEAM Education · Ứng dụng Luyện thi & Giảng dạy HSG Tin học 12 TP.HCM</h1>
              <p><strong>03 Bộ đề Chuyển hóa Olympic 30/4 XVI → HSG 12 (15 bài · 120 phút · 20đ/đề)</strong> · Chấm tự động chuẩn <strong>Themis 1.9</strong> · Trợ lý gợi ý 4 mức · Chạy tay Python 3 · Chấm hàng loạt cho Giáo viên (XMasterAI TMĐ – Thầy Trương Minh Điệp)</p>
            </div>
            """
        )

        # Shared student identity bar
        with gr.Row():
            tb_name = gr.Textbox(label="Họ và tên học viên", value="Nguyễn Minh Anh", scale=2)
            dd_class = gr.Dropdown(label="Lớp đội tuyển", choices=CLASSES, value="12A2", scale=1)
            timer_html = gr.HTML(
                """
                <div class="timer-box" id="hsg12-timer-box">
                  ⏱ Đồng hồ phòng thi 120 phút: <span id="hsg12-clock">120:00</span>
                  <button onclick="window._hsgStart()" style="margin-left:10px;padding:3px 9px;border-radius:6px;border:none;background:#f59e0b;color:#111;font-weight:700;cursor:pointer;">Bắt đầu</button>
                  <button onclick="window._hsgPause()" style="margin-left:4px;padding:3px 9px;border-radius:6px;border:none;background:#334155;color:#fff;cursor:pointer;">Dừng</button>
                  <button onclick="window._hsgReset()" style="margin-left:4px;padding:3px 9px;border-radius:6px;border:none;background:#334155;color:#fff;cursor:pointer;">Đặt lại</button>
                </div>
                <script>
                  window._hsgSec = 7200; window._hsgInt = null;
                  window._hsgRender = function(){
                    var el = document.getElementById('hsg12-clock');
                    if(!el) return;
                    var m = Math.floor(window._hsgSec / 60), s = window._hsgSec % 60;
                    el.textContent = String(m).padStart(2,'0') + ':' + String(s).padStart(2,'0');
                  };
                  window._hsgStart = function(){
                    if(window._hsgInt) return;
                    window._hsgInt = setInterval(function(){
                      if(window._hsgSec > 0){ window._hsgSec--; window._hsgRender(); }
                    }, 1000);
                  };
                  window._hsgPause = function(){ clearInterval(window._hsgInt); window._hsgInt = null; };
                  window._hsgReset = function(){ window._hsgPause(); window._hsgSec = 7200; window._hsgRender(); };
                </script>
                """,
                scale=3,
            )

        with gr.Tabs():
            # ==================== TAB 1: PHÒNG THI & CHẤM THEMIS 1.9 ====================
            with gr.Tab("1. Phòng thi & Chấm Themis 1.9 (Học viên)"):
                with gr.Row():
                    dd_exam_filter = gr.Radio(
                        label="Lọc theo Bộ đề",
                        choices=["Tất cả (15 bài)", "OL01 (LHP TP.HCM)", "OL02 (LQĐ · TNH · NTH)", "OL03 (Quốc Học · Nâng cao)"],
                        value="Tất cả (15 bài)",
                        scale=2,
                    )
                    dd_problem = gr.Dropdown(
                        label="Chọn bài thi HSG 12",
                        choices=PROBLEM_KEYS,
                        value=first_key,
                        scale=3,
                    )

                with gr.Row():
                    with gr.Column(scale=5):
                        md_statement = gr.Markdown(value=format_problem_markdown(first_p))
                    with gr.Column(scale=6):
                        code_editor = gr.Code(
                            label="Trình soạn thảo Python 3 (File I/O chuẩn Themis 1.9)",
                            language="python",
                            value=get_starter_template(first_p["bai"]),
                            lines=19,
                        )
                        with gr.Row():
                            btn_submit = gr.Button("Nộp bài & Chấm Themis 1.9", variant="primary")
                            btn_template = gr.Button("Nạp khung File I/O Themis")
                            btn_load_sol = gr.Button("Xem & Nạp lời giải mẫu")

                md_verdict = gr.Markdown(value="### Sẵn sàng chấm — Hãy viết code Python 3 và bấm **Nộp bài & Chấm Themis 1.9**.")
                df_tests = gr.Dataframe(
                    headers=["Test", "Phân loại", "Kết quả", "Thời gian", "Chi tiết chấm Themis 1.9"],
                    datatype=["str", "str", "str", "str", "str"],
                    interactive=False,
                    label="Chi tiết từng Test Case",
                )

            # ==================== TAB 2: TRỢ LÝ GỢI Ý 4 MỨC & CHẨN ĐOÁN ====================
            with gr.Tab("2. Trợ lý Gợi ý 4 Mức & Chẩn đoán lỗi"):
                with gr.Row():
                    dd_hint_prob = gr.Dropdown(label="Chọn bài cần gợi ý", choices=PROBLEM_KEYS, value=first_key, scale=2)
                    rd_hint_lvl = gr.Radio(
                        label="Chọn mức độ hỗ trợ (từ gợi ý nhẹ đến lời giải đầy đủ)",
                        choices=[
                            "Mức 1 · Nhận diện dạng & Subtask 1 (40%)",
                            "Mức 2 · Tư duy tối ưu HSG 12 (100%)",
                            "Mức 3 · Bẫy Python 3 & Checklist Themis",
                            "Mức 4 · Lời giải Python 3 hoàn chỉnh",
                        ],
                        value="Mức 1 · Nhận diện dạng & Subtask 1 (40%)",
                        scale=3,
                    )
                md_hint = gr.Markdown(value=build_hint_markdown(first_key, "Mức 1"))

                gr.Markdown("---\n### Chẩn đoán lỗi nhanh đoạn code đang viết")
                btn_diag = gr.Button("Quét lỗi cú pháp, File I/O & nguy cơ TLE của code ở Tab 1", variant="secondary")
                md_diag_out = gr.Markdown(value="*Bấm nút trên để phân tích đoạn mã ở Tab 1.*")

            # ==================== TAB 3: TRÌNH CHIẾU GIẢNG DẠY & CHẠY TAY PYTHON 3 ====================
            with gr.Tab("3. Trình chiếu Giảng dạy & Chạy tay Python 3"):
                dd_slide_prob = gr.Dropdown(label="Chọn bài chiếu trên máy chiếu lớp học", choices=PROBLEM_KEYS, value=first_key)
                md_slide = gr.Markdown(value=build_teaching_slide_markdown(first_key))
                gr.Markdown("---\n### Widget Chạy tay từng dòng Python 3 (5 thuật toán nền tảng HSG 12)")
                gr.HTML(
                    f'<iframe src="{TRACER_URL}" width="100%" height="670" style="border:1px solid #cbd5e1;border-radius:12px;background:#fff;"></iframe>'
                )

            # ==================== TAB 4: BẢNG XẾP HẠNG & THỐNG KÊ NĂNG LỰC ====================
            with gr.Tab("4. Bảng xếp hạng Lớp & Thống kê Năng lực"):
                md_stats = gr.Markdown(value=build_stats_markdown())
                df_board = gr.Dataframe(
                    headers=["Giờ nộp", "Họ tên", "Lớp", "Mã bài", "Trạng thái", "Điểm", "Max ms", "TMD-XP"],
                    datatype=["str", "str", "str", "str", "str", "str", "str", "str"],
                    interactive=False,
                    label="Bảng xếp hạng & Nhật ký nộp bài trực tiếp",
                )
                with gr.Row():
                    btn_csv = gr.Button("Xuất bảng điểm lớp (.CSV)", variant="primary")
                    file_csv = gr.File(label="Tải bảng điểm CSV")

            # ==================== TAB 5: CÔNG CỤ GIÁO VIÊN (CHẤM LỚP & THEMIS ZIP) ====================
            with gr.Tab("5. Công cụ Giáo viên (Chấm hàng loạt & Xuất Themis ZIP)"):
                gr.Markdown("### A. Chấm hàng loạt tệp `.py` học sinh nộp lên (chuẩn File I/O Themis 1.9)")
                with gr.Row():
                    dd_batch_prob = gr.Dropdown(label="Chọn bài cần chấm cả lớp", choices=PROBLEM_KEYS, value=first_key, scale=2)
                    up_files = gr.File(label="Kéo thả nhiều tệp .py của học sinh", file_count="multiple", file_types=[".py"], scale=3)
                btn_batch = gr.Button("Chấm toàn bộ tệp .py ngay", variant="primary")
                md_batch_msg = gr.Markdown(value="*Chưa có lượt chấm hàng loạt nào.*")
                df_batch = gr.Dataframe(
                    headers=["Tệp học sinh", "Mã bài", "Test đúng", "Điểm", "Max ms", "Ghi chú"],
                    interactive=False,
                    label="Bảng kết quả chấm cả lớp",
                )
                file_batch_csv = gr.File(label="Tải bảng điểm chấm lớp (.CSV)")

                gr.Markdown("---\n### B. Tạo & Tải gói Bộ test Themis 1.9 + Đáp án (.ZIP)")
                with gr.Row():
                    dd_zip_exam = gr.Radio(label="Chọn phạm vi đóng gói", choices=["ALL", "OL01", "OL02", "OL03"], value="ALL")
                    btn_zip = gr.Button("Đóng gói Themis 1.9 (.ZIP)", variant="secondary")
                md_zip_msg = gr.Markdown(value="")
                file_zip_out = gr.File(label="Tệp gói Themis 1.9 (.ZIP)")

        # ==================== EVENT WIRING ====================
        def on_filter_exam(flt):
            if flt.startswith("OL01"):
                keys = [k for k in PROBLEM_KEYS if k.startswith("OL01")]
            elif flt.startswith("OL02"):
                keys = [k for k in PROBLEM_KEYS if k.startswith("OL02")]
            elif flt.startswith("OL03"):
                keys = [k for k in PROBLEM_KEYS if k.startswith("OL03")]
            else:
                keys = PROBLEM_KEYS
            p0 = BY_KEY[keys[0]]
            return gr.update(choices=keys, value=keys[0]), format_problem_markdown(p0), get_starter_template(p0["bai"])

        def on_select_problem(pk):
            p = BY_KEY[pk]
            return format_problem_markdown(p), get_starter_template(p["bai"])

        dd_exam_filter.change(on_filter_exam, inputs=[dd_exam_filter], outputs=[dd_problem, md_statement, code_editor])
        dd_problem.change(on_select_problem, inputs=[dd_problem], outputs=[md_statement, code_editor])
        btn_template.click(lambda pk: get_starter_template(BY_KEY[pk]["bai"]), inputs=[dd_problem], outputs=[code_editor])
        btn_load_sol.click(lambda pk: BY_KEY[pk]["solution"], inputs=[dd_problem], outputs=[code_editor])
        btn_submit.click(
            run_themis_judge,
            inputs=[dd_problem, code_editor, tb_name, dd_class],
            outputs=[md_verdict, df_tests, df_board, md_stats],
        )

        dd_hint_prob.change(build_hint_markdown, inputs=[dd_hint_prob, rd_hint_lvl], outputs=[md_hint])
        rd_hint_lvl.change(build_hint_markdown, inputs=[dd_hint_prob, rd_hint_lvl], outputs=[md_hint])
        btn_diag.click(
            lambda pk, code: "### Kết quả quét mã nguồn:\n" + "\n".join(f"- {m}" for m in diagnose_python_code(code, BY_KEY[pk]["bai"])),
            inputs=[dd_problem, code_editor],
            outputs=[md_diag_out],
        )

        dd_slide_prob.change(build_teaching_slide_markdown, inputs=[dd_slide_prob], outputs=[md_slide])
        btn_csv.click(export_leaderboard_csv, inputs=[], outputs=[file_csv])
        btn_batch.click(batch_grade_student_files, inputs=[dd_batch_prob, up_files], outputs=[md_batch_msg, df_batch, file_batch_csv])
        btn_zip.click(export_themis_zip, inputs=[dd_zip_exam], outputs=[file_zip_out, md_zip_msg])

    return demo, launch_extra


if __name__ == "__main__":
    demo, launch_extra = build_hsg12_gradio_app()
    demo.launch(server_name="0.0.0.0", server_port=7860, share=False, **launch_extra)
