#!/usr/bin/env python3
"""
Giao diện Desktop siêu nhẹ bằng Tkinter (có sẵn trong Python IDLE, không cần trình duyệt).
Mở tệp này trong Python IDLE và nhấn phím F5 để chạy!
"""
import json
import tkinter as tk
from tkinter import ttk, scrolledtext, messagebox
from pathlib import Path
from MO_UNG_DUNG_OFFLINE import PROBLEMS, BY_TID, grade_single_code

def run_tk():
    root = tk.Tk()
    root.title("MySTEAM Education · HSG Tin học 12 Offline (Tkinter + Themis 1.9)")
    root.geometry("1120x720")

    top = ttk.Frame(root, padding=8)
    top.pack(fill="x")
    ttk.Label(top, text="Chọn bài (38 bài):").pack(side="left", padx=4)
    keys = [f"{p['task_id']} - {p['title']} ({p['points']:.1f}đ)" for p in PROBLEMS]
    cb = ttk.Combobox(top, values=keys, width=58, state="readonly")
    cb.current(0)
    cb.pack(side="left", padx=6)

    ttk.Label(top, text="Họ tên:").pack(side="left", padx=4)
    ent_name = ttk.Entry(top, width=20)
    ent_name.insert(0, "Học viên 12A2")
    ent_name.pack(side="left", padx=4)

    body = ttk.PanedWindow(root, orient="horizontal")
    body.pack(fill="both", expand=True, padx=8, pady=4)

    left = ttk.Frame(body)
    right = ttk.Frame(body)
    body.add(left, weight=1)
    body.add(right, weight=1)

    txt_prob = scrolledtext.ScrolledText(left, wrap="word", font=("Segoe UI", 10))
    txt_prob.pack(fill="both", expand=True)

    txt_code = scrolledtext.ScrolledText(right, wrap="none", font=("Consolas", 11), bg="#0f172a", fg="#e2e8f0", insertbackground="#ffffff")
    txt_code.pack(fill="both", expand=True)

    txt_out = scrolledtext.ScrolledText(root, height=10, font=("Consolas", 10))
    txt_out.pack(fill="x", padx=8, pady=6)

    def cur_prob():
        return PROBLEMS[cb.current()]

    def starter(bai):
        return (
            f"import os, sys\n"
            f'if os.path.exists("BAI{bai}.INP"):\n'
            f'    sys.stdin = open("BAI{bai}.INP", "r", encoding="utf-8")\n'
            f'    sys.stdout = open("BAI{bai}.OUT", "w", encoding="utf-8")\n\n'
            f"def solve():\n    data = sys.stdin.read().split()\n    if not data: return\n    print(0)\n\n"
            f'if __name__ == "__main__":\n    solve()\n'
        )

    def refresh_prob(_=None):
        p = cur_prob()
        txt_prob.delete("1.0", "end")
        txt_prob.insert("end", (
            f"{p['exam_code']} - BÀI {p['bai']}: {p['title']} ({p['points']:.1f} điểm)\n"
            f"Nguồn: {p['origin']}\nChủ đề: {p['topic']} | Độ phức tạp: {p['complexity']}\n\n"
            f"ĐỀ BÀI:\n{p['statement']}\n\n"
            f"INPUT (BAI{p['bai']}.INP): {p['input_spec']}\n"
            f"OUTPUT (BAI{p['bai']}.OUT): {p['output_spec']}\n\n"
            f"VÍ DỤ INPUT:\n{p['sample_in']}\nVÍ DỤ OUTPUT:\n{p['sample_out']}\n({p['sample_explain']})\n\n"
            f"SUBTASKS: {p['subtasks']}\n"
        ))
        txt_code.delete("1.0", "end")
        txt_code.insert("end", starter(p["bai"]))

    def do_grade():
        p = cur_prob()
        res = grade_single_code(p["task_id"], txt_code.get("1.0", "end"), ent_name.get(), "12A2", save=True)
        txt_out.delete("1.0", "end")
        txt_out.insert("end", f"=== KẾT QUẢ {p['task_id']}: {res['status']} | {res['score']:.2f}/{res['max_score']:.1f}đ | Max {res['max_ms']} ms ===\n")
        for r in res["results"]:
            txt_out.insert("end", f"  {r['test']}: {r['verdict']:<7} ({r['ms']:5.1f} ms) - {r['detail']}\n")

    def load_sol():
        p = cur_prob()
        txt_code.delete("1.0", "end")
        txt_code.insert("end", p["solution"])

    ttk.Button(top, text="Chấm 10 test Themis", command=do_grade).pack(side="left", padx=4)
    ttk.Button(top, text="Xem lời giải mẫu", command=load_sol).pack(side="left", padx=4)
    cb.bind("<<ComboboxSelected>>", refresh_prob)
    refresh_prob()
    root.mainloop()

if __name__ == "__main__":
    run_tk()
