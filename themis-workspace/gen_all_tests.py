#!/usr/bin/env python3
"""
Trình sinh bộ test chuẩn Themis 1.9 cho Ngân hàng 06 bộ đề HSG Tin học 12 TP.HCM (NH 2026-2027).
- Chế độ: EXAM_MODE=5_PROBLEMS_20PTS (BAI1:4.5, BAI2:4.5, BAI3:4.0, BAI4:4.0, BAI5:3.0)
- Sinh đúng 20 test/bài × 5 bài/đề × 6 đề = 600 bộ test chuẩn (Test01..Test20).
- Cấu trúc thư mục: themis-workspace/Tasks/DE0X_BAIY/Test01..Test20/BAIY.{INP,OUT}
- Tự động biên dịch C++17, chạy đối chiếu chéo 100% giữa Python 3 và C++17 trên cả 600 test.

Cách dùng:
    python3 gen_all_tests.py                # Sinh và kiểm chứng chéo toàn bộ 600 test
    python3 gen_all_tests.py --exam de-01   # Chỉ sinh & kiểm chứng cho 1 bộ đề
    python3 gen_all_tests.py --only-bai 5   # Chỉ sinh & kiểm chứng riêng Bài 5 (120 test)
    python3 gen_all_tests.py --no-cpp       # Chỉ dùng Python 3 sinh .OUT (khi máy không có g++)
"""
from __future__ import annotations

import argparse
import os
import random
import shutil
import string
import subprocess
import sys
import tempfile
import time
from pathlib import Path
from typing import Callable, Dict, List, Tuple

ROOT_DIR = Path(__file__).resolve().parent.parent
EXAM_BANK_DIR = ROOT_DIR / "exam-bank"
TASKS_DIR = Path(__file__).resolve().parent / "Tasks"

EXAMS = [
    ("de-01", "DE01"),
    ("de-02", "DE02"),
    ("de-03", "DE03"),
    ("de-04", "DE04"),
    ("de-05", "DE05"),
    ("de-06-thi-thu-tong-hop", "DE06"),
]


# ==============================================================================
# CÁC HÀM SINH DỮ LIỆU ĐẦU VÀO CHO 24 BÀI TOÁN (20 TEST / BÀI)
# ==============================================================================

def gen_de01_bai1(t: int, rng: random.Random) -> str:
    if t == 1:
        return "3\n1 20\n20 30\n10 15\n"
    if t <= 8:
        q = rng.randint(5, 80)
        max_v = 1000
    elif t <= 14:
        q = rng.randint(200, 1000)
        max_v = 100000
    else:
        q = 50000 if t < 20 else 100000
        max_v = 1000000
    lines = [str(q)]
    if t == 2:
        lines = ["5", "1 1", "2 2", "1 10", "1 100", "990 1000"]
        return "\n".join(lines) + "\n"
    for i in range(q):
        if i == 0 and t >= 15:
            l, r = 1, max_v
        else:
            l = rng.randint(1, max_v)
            r = rng.randint(l, max_v)
        lines.append(f"{l} {r}")
    return "\n".join(lines) + "\n"


def gen_de01_bai2(t: int, rng: random.Random) -> str:
    if t == 1:
        return "5 2\n1 5 3 4 2\n"
    if t == 2:
        return "6 0\n5 5 5 1 1 2\n"
    if t <= 8:
        n = rng.randint(50, 1500)
        k = rng.randint(0, 500)
        lo, hi = -1000, 1000
    elif t <= 14:
        n = rng.randint(5000, 20000)
        k = rng.randint(0, 10**6)
        lo, hi = -10**7, 10**7
    else:
        n = 100000 if t < 19 else 200000
        if t == 19:
            k = 10**9
            arr = [rng.randint(-10**9, 10**9) for _ in range(n)]
            return f"{n} {k}\n" + " ".join(map(str, arr)) + "\n"
        if t == 20:
            k = 0
            arr = [42] * n
            return f"{n} {k}\n" + " ".join(map(str, arr)) + "\n"
        k = rng.randint(0, 5 * 10**8)
        lo, hi = -10**9, 10**9
    arr = [rng.randint(lo, hi) for _ in range(n)]
    return f"{n} {k}\n" + " ".join(map(str, arr)) + "\n"


def gen_de01_bai3(t: int, rng: random.Random) -> str:
    if t == 1:
        return "2 3\n1 -5 4\n2 3 1\n"
    if t == 2:
        return "3 3\n-5 -2 -9\n-1 -4 -3\n-8 -2 -6\n"
    if t <= 6:
        m, n = rng.randint(3, 10), rng.randint(3, 10)
        lo, hi = -100, 100
    elif t <= 12:
        m, n = rng.randint(40, 100), rng.randint(40, 100)
        lo, hi = 0, 10**6
    else:
        m, n = (300, 300) if t < 18 else (500, 500)
        if t == 19:
            lo, hi = -10**9, -1
        else:
            lo, hi = -10**9, 10**9
    lines = [f"{m} {n}"]
    for _ in range(m):
        lines.append(" ".join(str(rng.randint(lo, hi)) for _ in range(n)))
    return "\n".join(lines) + "\n"


def gen_de01_bai4(t: int, rng: random.Random) -> str:
    if t == 1:
        return "6 4 1 4\n1 2\n2 3\n3 4\n5 6\n"
    if t == 2:
        return "5 0 2 2\n"
    if t <= 6:
        n = rng.randint(10, 100)
        m = rng.randint(n // 2, min(500, n * 3))
    elif t <= 12:
        n = rng.randint(500, 2000)
        m = rng.randint(n, min(10000, n * 4))
    else:
        n = 50000 if t < 18 else 100000
        if t == 18:
            # Đường thẳng dài kiểm tra khử đệ quy Python
            lines = [f"{n} {n - 1} 1 {n}"]
            for i in range(1, n):
                lines.append(f"{i} {i + 1}")
            return "\n".join(lines) + "\n"
        if t == 19:
            # Không liên thông S -> T
            m = n - 2
            lines = [f"{n} {m} 1 {n}"]
            for i in range(1, n // 2):
                lines.append(f"{i} {i + 1}")
            for i in range(n // 2 + 1, n):
                lines.append(f"{i} {i + 1}")
            return "\n".join(lines) + "\n"
        m = 150000 if t < 20 else 200000
    s = rng.randint(1, n)
    dest = rng.randint(1, n)
    lines = [f"{n} {m} {s} {dest}"]
    for _ in range(m):
        u = rng.randint(1, n)
        v = rng.randint(1, n)
        lines.append(f"{u} {v}")
    return "\n".join(lines) + "\n"


def gen_de02_bai1(t: int, rng: random.Random) -> str:
    if t == 1:
        return "2\nabccccdd\naabbcc\n"
    if t <= 8:
        tc = rng.randint(3, 20)
        max_len = 80
    elif t <= 14:
        tc = rng.randint(50, 200)
        max_len = 100
    else:
        tc = 500 if t < 20 else 1000
        max_len = 200
    lines = [str(tc)]
    letters = string.ascii_lowercase
    for i in range(tc):
        if i % 4 == 0:
            # Chuỗi có GCD > 1
            g = rng.randint(2, 6)
            k_chars = rng.randint(2, 8)
            chosen = rng.sample(letters, k_chars)
            parts = []
            for ch in chosen:
                parts.append(ch * (g * rng.randint(1, max(1, max_len // (g * k_chars)))))
            s_list = list("".join(parts)[:max_len])
            if not s_list:
                s_list = ["a", "a"]
            rng.shuffle(s_list)
            lines.append("".join(s_list))
        else:
            ln = rng.randint(1, max_len)
            lines.append("".join(rng.choices(letters, k=ln)))
    return "\n".join(lines) + "\n"


def gen_de02_bai2(t: int, rng: random.Random) -> str:
    if t == 1:
        return "5\n1 4\n3 5\n0 6\n5 7\n8 9\n"
    if t <= 8:
        n = rng.randint(10, 1500)
        max_c = 10000
    elif t <= 14:
        n = rng.randint(5000, 20000)
        max_c = 10**6
    else:
        n = 100000 if t < 20 else 200000
        max_c = 10**9
    lines = [str(n)]
    for _ in range(n):
        s = rng.randint(0, max_c - 1)
        span = rng.randint(1, min(max_c - s, max(10, max_c // 50)))
        lines.append(f"{s} {s + span}")
    return "\n".join(lines) + "\n"


def gen_de02_bai3(t: int, rng: random.Random) -> str:
    if t == 1:
        return "3 8\n3 30\n4 50\n5 60\n"
    if t <= 6:
        n = rng.randint(5, 18)
        cap = rng.randint(20, 200)
        max_v = 1000
    elif t <= 12:
        n = rng.randint(40, 100)
        cap = rng.randint(300, 1000)
        max_v = 10**6
    else:
        n = 150 if t < 18 else 200
        cap = 5000 if t < 18 else 10000
        max_v = 10**9
    lines = [f"{n} {cap}"]
    for _ in range(n):
        w = rng.randint(1, min(10000, max(5, cap // 2)))
        v = rng.randint(1, max_v)
        lines.append(f"{w} {v}")
    return "\n".join(lines) + "\n"


def gen_de02_bai4(t: int, rng: random.Random) -> str:
    if t == 1:
        return "4 5\n1 2 2\n1 3 2\n2 4 3\n3 4 3\n1 4 6\n"
    if t == 2:
        return "4 2\n1 2 5\n3 4 5\n"
    if t == 19:
        # Đồ thị hình thoi tạo rất nhiều đường đi ngắn nhất bằng nhau (test MOD 10^9+7)
        layers = 10000
        n = 3 * layers + 1
        edges = []
        for i in range(layers):
            u = 3 * i + 1
            a, b, nxt = u + 1, u + 2, u + 3
            edges.append(f"{u} {a} 1")
            edges.append(f"{u} {b} 1")
            edges.append(f"{a} {nxt} 1")
            edges.append(f"{b} {nxt} 1")
        return f"{n} {len(edges)}\n" + "\n".join(edges) + "\n"
    if t <= 6:
        n = rng.randint(10, 100)
        m = rng.randint(n, 400)
    elif t <= 12:
        n = rng.randint(500, 2000)
        m = rng.randint(n * 2, 10000)
    else:
        n = 50000 if t < 20 else 100000
        m = 120000 if t < 20 else 200000
    edges = []
    # Bảo đảm có ít nhất một đường nối 1 -> n (trừ test 18 không liên thông)
    if t != 18:
        cur = 1
        steps = min(n - 1, 50)
        nodes = sorted(rng.sample(range(2, n), max(0, steps - 1))) + [n]
        for nxt in nodes:
            edges.append(f"{cur} {nxt} {rng.randint(1, 10**6)}")
            cur = nxt
    while len(edges) < m:
        u = rng.randint(1, n - 1 if t == 18 else n)
        v = rng.randint(1, n - 1 if t == 18 else n)
        w = rng.randint(1, 10**9)
        edges.append(f"{u} {v} {w}")
    return f"{n} {len(edges)}\n" + "\n".join(edges) + "\n"


def gen_de03_bai1(t: int, rng: random.Random) -> str:
    if t == 1:
        return "4 3\n4 6 7 10\n"
    if t <= 8:
        n = rng.randint(20, 1000)
        max_a = 10000
        k = rng.randint(1, 50)
    elif t <= 14:
        n = rng.randint(5000, 20000)
        max_a = 200000
        k = rng.randint(2, 500)
    else:
        n = 60000 if t < 20 else 100000
        max_a = 1000000
        k = rng.randint(2, 1000) if t < 20 else 1
    arr = [rng.randint(1, max_a) for _ in range(n)]
    return f"{n} {k}\n" + " ".join(map(str, arr)) + "\n"


def gen_de03_bai2(t: int, rng: random.Random) -> str:
    if t == 1:
        return "5 3\n1 2 3 -3 6\n"
    if t <= 8:
        n = rng.randint(20, 1500)
        k = rng.randint(1, 50)
        lo, hi = -1000, 1000
    elif t <= 14:
        n = rng.randint(5000, 20000)
        k = rng.randint(1, 5000)
        lo, hi = 0, 10**7
    else:
        n = 100000 if t < 20 else 200000
        k = rng.randint(1, 200000) if t < 20 else 100003
        lo, hi = -10**9, 10**9
    arr = [rng.randint(lo, hi) for _ in range(n)]
    return f"{n} {k}\n" + " ".join(map(str, arr)) + "\n"


def gen_de03_bai3(t: int, rng: random.Random) -> str:
    if t == 1:
        return "AGGTAB\nGXTXAYB\n"
    if t <= 6:
        la, lb = rng.randint(5, 20), rng.randint(5, 20)
        alpha = "ACGT"
    elif t <= 12:
        la, lb = rng.randint(100, 300), rng.randint(100, 300)
        alpha = "ACGTU"
    else:
        la, lb = (1000, 1000) if t < 18 else (2000, 2000)
        alpha = "ACGT" if t % 2 == 0 else string.ascii_uppercase
    s1 = "".join(rng.choices(alpha, k=la))
    s2 = "".join(rng.choices(alpha, k=lb))
    return f"{s1}\n{s2}\n"


def gen_de03_bai4(t: int, rng: random.Random) -> str:
    if t == 1:
        return "4 4 1 4\n1 2 5\n2 4 6\n1 3 3\n3 4 4\n"
    if t == 2:
        return "5 2 3 3\n1 2 10\n4 5 20\n"
    if t <= 6:
        n = rng.randint(10, 100)
        m = rng.randint(n, 450)
    elif t <= 12:
        n = rng.randint(500, 2000)
        m = rng.randint(n * 2, 10000)
    else:
        n = 50000 if t < 20 else 100000
        m = 120000 if t < 20 else 200000
    s, dest = 1, n
    edges = []
    if t == 19:
        # Không liên thông giữa 1 và n
        for _ in range(m):
            if rng.random() < 0.5:
                u, v = rng.randint(1, n // 2), rng.randint(1, n // 2)
            else:
                u, v = rng.randint(n // 2 + 1, n), rng.randint(n // 2 + 1, n)
            edges.append(f"{u} {v} {rng.randint(1, 10**9)}")
    else:
        for i in range(2, n + 1):
            p = rng.randint(1, i - 1)
            edges.append(f"{p} {i} {rng.randint(1, 10**9)}")
        while len(edges) < m:
            u, v = rng.randint(1, n), rng.randint(1, n)
            edges.append(f"{u} {v} {rng.randint(1, 10**9)}")
    return f"{n} {len(edges)} {s} {dest}\n" + "\n".join(edges) + "\n"


def gen_de04_bai1(t: int, rng: random.Random) -> str:
    if t == 1:
        return "4\n2 10 1000\n3 0 7\n0 0 5\n5 3 1\n"
    if t <= 8:
        q = rng.randint(10, 100)
        max_ab = 10**5
        max_m = 10**6
    elif t <= 14:
        q = rng.randint(1000, 10000)
        max_ab = 10**9
        max_m = 10**9
    else:
        q = 50000 if t < 20 else 100000
        max_ab = 10**18
        max_m = 10**9
    lines = [str(q)]
    specials = [(0, 0, 1), (0, 0, 10**9), (0, 10**18, 10**9 + 7 - 7), (10**18, 0, 1), (10**18, 10**18, 998244353)]
    for i in range(q):
        if i < len(specials) and t >= 15:
            a, b, m = specials[i]
            m = min(m, 10**9)
        else:
            a = rng.randint(0, max_ab)
            b = rng.randint(0, max_ab)
            m = rng.randint(1, max_m)
        lines.append(f"{a} {b} {m}")
    return "\n".join(lines) + "\n"


def gen_de04_bai2(t: int, rng: random.Random) -> str:
    if t == 1:
        return "5 7\n2 3 1 2 4\n"
    if t == 2:
        return "4 100\n1 2 3 4\n"
    if t <= 8:
        n = rng.randint(20, 1500)
        max_a = 1000
    elif t <= 14:
        n = rng.randint(5000, 20000)
        max_a = 10**6
    else:
        n = 100000 if t < 20 else 200000
        max_a = 10**9
    arr = [rng.randint(1, max_a) for _ in range(n)]
    if t == 19:
        s = sum(arr) + 10
    elif t == 20:
        s = max_a * 25
    else:
        s = rng.randint(1, min(10**15, max(10, sum(arr) // max(2, rng.randint(2, 50)))))
    return f"{n} {s}\n" + " ".join(map(str, arr)) + "\n"


def gen_de04_bai3(t: int, rng: random.Random) -> str:
    if t == 1:
        return "4\n3 1 4 2\n"
    if t <= 6:
        n = rng.randint(4, 20)
        max_a = 100
    elif t <= 12:
        n = rng.randint(40, 100)
        max_a = 50
    else:
        n = 150 if t < 18 else 200
        max_a = 250
    arr = [rng.randint(1, max_a) for _ in range(n)]
    return f"{n}\n" + " ".join(map(str, arr)) + "\n"


def gen_de04_bai4(t: int, rng: random.Random) -> str:
    if t == 1:
        return "5 3\n1 2\n2 3\n4 5\n"
    if t == 2:
        return "3 3\n1 2\n2 3\n3 1\n"
    if t == 3:
        return "4 1\n2 2\n"  # Tự khuyên -> NO
    if t <= 6:
        n = rng.randint(10, 100)
        m = rng.randint(n // 2, 300)
    elif t <= 12:
        n = rng.randint(500, 2000)
        m = rng.randint(n, 8000)
    else:
        n = 50000 if t < 20 else 100000
        m = 100000 if t < 20 else 200000
    # Xen kẽ test YES (hai phía) và test NO (chứa chu trình lẻ)
    make_bipartite = (t % 2 == 0)
    side = [rng.randint(0, 1) for _ in range(n + 1)]
    left = [i for i in range(1, n + 1) if side[i] == 0] or [1]
    right = [i for i in range(1, n + 1) if side[i] == 1] or [n]
    edges = []
    for _ in range(m - (0 if make_bipartite else 3)):
        u = rng.choice(left)
        v = rng.choice(right)
        edges.append(f"{u} {v}")
    if not make_bipartite and n >= 3:
        edges.extend(["1 2", "2 3", "3 1"])
    return f"{n} {len(edges)}\n" + "\n".join(edges) + "\n"


def gen_de05_bai1(t: int, rng: random.Random) -> str:
    if t == 1:
        return "7 3\nabacaba\n"
    if t == 2:
        return "80 70\n" + ("abcdefghij" * 8) + "\n"  # K = 70 > 62, K <= N -> DISTINCT_K = 0
    alpha = string.ascii_letters + string.digits
    if t <= 8:
        n = rng.randint(20, 1500)
        k = rng.randint(1, min(n, 15))
        pool = alpha[:12]
    elif t <= 14:
        n = rng.randint(5000, 20000)
        k = rng.randint(2, 26)
        pool = string.ascii_lowercase
    else:
        n = 100000 if t < 20 else 200000
        k = 70 if t == 19 else rng.randint(5, 35)
        pool = alpha
    s = "".join(rng.choices(pool, k=n))
    return f"{n} {k}\n{s}\n"


def gen_de05_bai2(t: int, rng: random.Random) -> str:
    if t == 1:
        return "5 3\n7 2 5 10 8\n"
    if t <= 8:
        n = rng.randint(10, 200)
        k = rng.randint(1, min(n, 20))
        max_a = 1000
    elif t <= 14:
        n = rng.randint(5000, 20000)
        k = rng.randint(1, n)
        max_a = 10000
    else:
        n = 100000 if t < 20 else 200000
        k = rng.randint(1, n) if t < 20 else 1000
        max_a = 10**9
    arr = [rng.randint(1, max_a) for _ in range(n)]
    return f"{n} {k}\n" + " ".join(map(str, arr)) + "\n"


def gen_de05_bai3(t: int, rng: random.Random) -> str:
    if t == 1:
        return "3 3\n...\n.#.\n...\n"
    if t == 2:
        return "4 4\n#...\n....\n....\n....\n"
    if t <= 6:
        m, n = rng.randint(5, 15), rng.randint(5, 15)
        prob = 0.2
    elif t <= 12:
        m, n = rng.randint(80, 200), rng.randint(80, 200)
        prob = 0.1
    else:
        m, n = (600, 600) if t < 18 else (1000, 1000)
        prob = 0.0 if t == 20 else 0.05
    lines = [f"{m} {n}"]
    for i in range(m):
        row = ["#" if rng.random() < prob else "." for _ in range(n)]
        if i == 0:
            row[0] = "."
        if i == m - 1:
            row[n - 1] = "." if t != 19 else "#"
        lines.append("".join(row))
    return "\n".join(lines) + "\n"


def gen_de05_bai4(t: int, rng: random.Random) -> str:
    if t == 1:
        return "4 5\n1 2 1\n2 3 4\n1 3 3\n3 4 2\n2 4 5\n"
    if t == 2:
        return "1 0\n"
    if t <= 6:
        n = rng.randint(10, 100)
        m = rng.randint(n, 450)
    elif t <= 12:
        n = rng.randint(500, 2000)
        m = rng.randint(n * 2, 10000)
    else:
        n = 50000 if t < 20 else 100000
        m = 120000 if t < 20 else 200000
    edges = []
    if t == 19:
        # Không liên thông
        for _ in range(m):
            u, v = rng.randint(1, n - 1), rng.randint(1, n - 1)
            edges.append(f"{u} {v} {rng.randint(1, 10**9)}")
    else:
        for i in range(2, n + 1):
            p = rng.randint(1, i - 1)
            edges.append(f"{p} {i} {rng.randint(1, 10**9)}")
        while len(edges) < m:
            u, v = rng.randint(1, n), rng.randint(1, n)
            edges.append(f"{u} {v} {rng.randint(1, 10**9)}")
    return f"{n} {len(edges)}\n" + "\n".join(edges) + "\n"


def gen_de06_bai1(t: int, rng: random.Random) -> str:
    if t == 1:
        return "2\n1 20\n20 40\n"
    if t <= 8:
        q = rng.randint(5, 80)
        max_v = 1000
    elif t <= 14:
        q = rng.randint(200, 1000)
        max_v = 100000
    else:
        q = 50000 if t < 20 else 100000
        max_v = 1000000
    lines = [str(q)]
    for i in range(q):
        if i == 0 and t >= 15:
            l, r = 1, max_v
        else:
            l = rng.randint(1, max_v)
            r = rng.randint(l, max_v)
        lines.append(f"{l} {r}")
    return "\n".join(lines) + "\n"


def gen_de06_bai2(t: int, rng: random.Random) -> str:
    if t == 1:
        return "5 3\n1 2 8 4 9\n"
    if t <= 8:
        n = rng.randint(10, 1500)
        k = rng.randint(2, n)
        max_x = 10000
    elif t <= 14:
        n = rng.randint(5000, 20000)
        k = rng.randint(2, n)
        max_x = 10**7
    else:
        n = 100000 if t < 20 else 200000
        k = n if t == 19 else rng.randint(2, max(3, n // 10))
        max_x = 10**9
    xs = [rng.randint(0, max_x) for _ in range(n)]
    return f"{n} {k}\n" + " ".join(map(str, xs)) + "\n"


def gen_de06_bai3(t: int, rng: random.Random) -> str:
    if t == 1:
        return "6\n10 2 3 4 5 1\n"
    if t == 2:
        return "4\n100 1 2 3\n"
    if t <= 6:
        n = rng.randint(5, 20)
        max_a = 1000
    elif t <= 12:
        n = rng.randint(500, 2000)
        max_a = 10**6
    else:
        n = 50000 if t < 19 else 100000
        if t == 19:
            arr = list(range(n, 0, -1))
            return f"{n}\n" + " ".join(map(str, arr)) + "\n"
        if t == 20:
            arr = [10**9] + [i for i in range(1, n)]
            return f"{n}\n" + " ".join(map(str, arr)) + "\n"
        max_a = 10**9
    arr = [rng.randint(1, max_a) for _ in range(n)]
    return f"{n}\n" + " ".join(map(str, arr)) + "\n"


def gen_de06_bai4(t: int, rng: random.Random) -> str:
    if t == 1:
        return "3 4\n1 2 3\n2 3 1\n1 3 7\n2 1 5\n"
    if t == 2:
        return "1 0\n"
    if t <= 6:
        n = rng.randint(10, 100)
        m = rng.randint(n, 450)
    elif t <= 12:
        n = rng.randint(500, 2000)
        m = rng.randint(n * 2, 10000)
    else:
        n = 50000 if t < 20 else 100000
        m = 120000 if t < 20 else 200000
    edges = []
    if t != 19:
        cur = 1
        nodes = sorted(rng.sample(range(2, n), min(40, max(0, n - 2)))) + [n]
        for nxt in nodes:
            edges.append(f"{cur} {nxt} {rng.randint(1, 10**9)}")
            cur = nxt
    while len(edges) < m:
        u = rng.randint(1, n - 1 if t == 19 else n)
        v = rng.randint(1, n - 1 if t == 19 else n)
        w = rng.randint(1, 10**9)
        edges.append(f"{u} {v} {w}")
    return f"{n} {len(edges)}\n" + "\n".join(edges) + "\n"


def gen_de01_bai5(t: int, rng: random.Random) -> str:
    if t == 1:
        return "5 4\n1 2 3 4 5\n2 1 5\n1 3 10\n2 2 4\n2 1 5\n"
    if t <= 6:
        n, q = rng.randint(10, 200), rng.randint(20, 300)
        lo, hi = -1000, 1000
    elif t <= 12:
        n, q = rng.randint(2000, 10000), rng.randint(2000, 10000)
        lo, hi = -10**6, 10**6
    else:
        n = 100000 if t < 20 else 200000
        q = 100000 if t < 20 else 200000
        lo, hi = -10**9, 10**9
    arr = [str(rng.randint(lo, hi)) for _ in range(n)]
    lines = [f"{n} {q}", " ".join(arr)]
    for i in range(q):
        if i == q - 1 or rng.random() < 0.55:
            l = rng.randint(1, n)
            r = rng.randint(l, n)
            lines.append(f"2 {l} {r}")
        else:
            pos = rng.randint(1, n)
            val = rng.randint(lo, hi)
            lines.append(f"1 {pos} {val}")
    return "\n".join(lines) + "\n"


def gen_de02_bai5(t: int, rng: random.Random) -> str:
    if t == 1:
        return "ababa\naba\n"
    if t == 2:
        return "abcdefg\nxyz\n"
    if t <= 6:
        nt, np = rng.randint(20, 300), rng.randint(2, 15)
        alpha = "ab"
    elif t <= 12:
        nt, np = rng.randint(5000, 20000), rng.randint(5, 100)
        alpha = "abc"
    else:
        nt = 100000 if t < 20 else 200000
        if t == 19:
            return ("a" * nt) + "\n" + ("a" * 50000) + "\n"
        if t == 20:
            pat = "ab" * 250 + "c"
            txt = ("ab" * 1000 + "c") * 99 + "ab"
            return f"{txt[:nt]}\n{pat}\n"
        np = rng.randint(10, 500)
        alpha = "ab" if t % 2 == 0 else "abcd"
    pat = "".join(rng.choices(alpha, k=np))
    txt_chars = rng.choices(alpha, k=nt)
    txt = "".join(txt_chars)
    if t % 3 != 0 and nt > np * 3:
        # Cài thêm một số vị trí khớp chắc chắn
        pos = rng.randint(0, nt - np)
        txt = txt[:pos] + pat + txt[pos + np :]
    return f"{txt}\n{pat}\n"


def gen_de03_bai5(t: int, rng: random.Random) -> str:
    if t == 1:
        return "5 4\n5 2 8 1 9\n2 1 5\n1 4 7\n2 2 5\n2 3 5\n"
    if t <= 6:
        n, q = rng.randint(10, 200), rng.randint(20, 300)
        lo, hi = -1000, 1000
    elif t <= 12:
        n, q = rng.randint(2000, 10000), rng.randint(2000, 10000)
        lo, hi = -10**6, 10**6
    else:
        n = 100000 if t < 20 else 200000
        q = 100000 if t < 20 else 200000
        lo, hi = -10**9, 10**9
    arr = [str(rng.randint(lo, hi)) for _ in range(n)]
    lines = [f"{n} {q}", " ".join(arr)]
    for i in range(q):
        if i == q - 1 or rng.random() < 0.55:
            l = rng.randint(1, n)
            r = rng.randint(l, n)
            lines.append(f"2 {l} {r}")
        else:
            pos = rng.randint(1, n)
            val = rng.randint(lo, hi)
            lines.append(f"1 {pos} {val}")
    return "\n".join(lines) + "\n"


def gen_de04_bai5(t: int, rng: random.Random) -> str:
    if t == 1:
        return "5\n3 1 4 5 2\n"
    if t == 2:
        return "5\n1 2 3 4 5\n"
    if t <= 6:
        n = rng.randint(10, 200)
        lo, hi = -1000, 1000
    elif t <= 12:
        n = rng.randint(2000, 10000)
        lo, hi = -10**6, 10**6
    else:
        n = 100000 if t < 20 else 200000
        if t == 19:
            arr = list(range(n, 0, -1))
            return f"{n}\n" + " ".join(map(str, arr)) + "\n"
        lo, hi = -10**9, 10**9
    arr = [rng.randint(lo, hi) for _ in range(n)]
    return f"{n}\n" + " ".join(map(str, arr)) + "\n"


def gen_de05_bai5(t: int, rng: random.Random) -> str:
    if t == 1:
        return "5 5\n1 1 2\n1 2 3\n2 1 3\n2 1 4\n3 2\n"
    if t <= 6:
        n, q = rng.randint(10, 200), rng.randint(20, 400)
    elif t <= 12:
        n, q = rng.randint(2000, 10000), rng.randint(3000, 15000)
    else:
        n = 100000 if t < 20 else 200000
        q = 100000 if t < 20 else 200000
    lines = [f"{n} {q}"]
    for i in range(q):
        r = rng.random()
        if i == q - 1:
            lines.append(f"3 {rng.randint(1, n)}")
        elif r < 0.45:
            lines.append(f"1 {rng.randint(1, n)} {rng.randint(1, n)}")
        elif r < 0.75:
            lines.append(f"2 {rng.randint(1, n)} {rng.randint(1, n)}")
        else:
            lines.append(f"3 {rng.randint(1, n)}")
    return "\n".join(lines) + "\n"


def gen_de06_bai5(t: int, rng: random.Random) -> str:
    if t == 1:
        return "4 3\npython\npycharm\npascal\npytorch\npy\npa\ncpp\n"
    if t <= 6:
        n, q = rng.randint(10, 100), rng.randint(10, 100)
        max_len = 12
        pool = "abcdef"
    elif t <= 12:
        n, q = rng.randint(1000, 5000), rng.randint(1000, 5000)
        max_len = 12
        pool = "abcdefgh"
    else:
        n = 15000 if t < 20 else 25000
        q = 15000 if t < 20 else 25000
        max_len = 10
        pool = "abcdefghij"
    prefixes = ["".join(rng.choices(pool, k=rng.randint(2, 4))) for _ in range(min(50, max(5, n // 10)))]
    words = []
    for _ in range(n):
        pre = rng.choice(prefixes)
        suf = "".join(rng.choices(pool, k=rng.randint(1, max(1, max_len - len(pre)))))
        words.append(pre + suf)
    queries = []
    for i in range(q):
        if i % 5 == 0:
            queries.append("z" + "".join(rng.choices(pool, k=rng.randint(2, 5))))
        else:
            w = rng.choice(words)
            queries.append(w[: rng.randint(1, len(w))])
    return f"{n} {q}\n" + "\n".join(words) + "\n" + "\n".join(queries) + "\n"


GENERATORS: Dict[Tuple[str, int], Callable[[int, random.Random], str]] = {
    ("DE01", 1): gen_de01_bai1,
    ("DE01", 2): gen_de01_bai2,
    ("DE01", 3): gen_de01_bai3,
    ("DE01", 4): gen_de01_bai4,
    ("DE01", 5): gen_de01_bai5,
    ("DE02", 1): gen_de02_bai1,
    ("DE02", 2): gen_de02_bai2,
    ("DE02", 3): gen_de02_bai3,
    ("DE02", 4): gen_de02_bai4,
    ("DE02", 5): gen_de02_bai5,
    ("DE03", 1): gen_de03_bai1,
    ("DE03", 2): gen_de03_bai2,
    ("DE03", 3): gen_de03_bai3,
    ("DE03", 4): gen_de03_bai4,
    ("DE03", 5): gen_de03_bai5,
    ("DE04", 1): gen_de04_bai1,
    ("DE04", 2): gen_de04_bai2,
    ("DE04", 3): gen_de04_bai3,
    ("DE04", 4): gen_de04_bai4,
    ("DE04", 5): gen_de04_bai5,
    ("DE05", 1): gen_de05_bai1,
    ("DE05", 2): gen_de05_bai2,
    ("DE05", 3): gen_de05_bai3,
    ("DE05", 4): gen_de05_bai4,
    ("DE05", 5): gen_de05_bai5,
    ("DE06", 1): gen_de06_bai1,
    ("DE06", 2): gen_de06_bai2,
    ("DE06", 3): gen_de06_bai3,
    ("DE06", 4): gen_de06_bai4,
    ("DE06", 5): gen_de06_bai5,
}


def compile_cpp(cpp_path: Path, bin_path: Path) -> None:
    res = subprocess.run(
        ["g++", "-O2", "-std=c++17", str(cpp_path), "-o", str(bin_path)],
        capture_output=True,
        text=True,
    )
    if res.returncode != 0:
        raise RuntimeError(f"Lỗi biên dịch {cpp_path}:\n{res.stderr}")


def run_solution(cmd: List[str], inp_bytes: bytes, timeout: float = 10.0) -> Tuple[str, float]:
    t0 = time.perf_counter()
    res = subprocess.run(cmd, input=inp_bytes, capture_output=True, timeout=timeout)
    dt = time.perf_counter() - t0
    if res.returncode != 0:
        raise RuntimeError(f"Lỗi chạy {' '.join(cmd)}:\n{res.stderr.decode('utf-8', errors='replace')}")
    return res.stdout.decode("utf-8").strip(), dt


def main() -> None:
    parser = argparse.ArgumentParser(description="Sinh & kiểm chứng 600 bộ test chuẩn Themis 1.9 (5 bài/đề)")
    parser.add_argument("--exam", type=str, default=None, help="Chỉ chạy cho 1 thư mục đề (vd: de-01)")
    parser.add_argument("--only-bai", type=int, default=None, choices=[1, 2, 3, 4, 5], help="Chỉ chạy cho 1 số bài (1..5)")
    parser.add_argument("--no-cpp", action="store_true", help="Bỏ qua đối chiếu C++17 nếu máy không cài g++")
    args = parser.parse_args()

    use_cpp = (not args.no_cpp) and (shutil.which("g++") is not None)
    TASKS_DIR.mkdir(parents=True, exist_ok=True)

    selected = [e for e in EXAMS if args.exam is None or e[0] == args.exam]
    if not selected:
        print(f"Không tìm thấy bộ đề: {args.exam}", file=sys.stderr)
        sys.exit(1)

    prob_indices = [args.only_bai] if args.only_bai is not None else [1, 2, 3, 4, 5]

    total_tests = 0
    total_start = time.perf_counter()
    print("=" * 78)
    print("SINH & KIỂM CHỨNG BỘ TEST THEMIS 1.9 – EXAM_MODE=5_PROBLEMS_20PTS (600 TEST)")
    print("Trọng số: BAI1:4.5 | BAI2:4.5 | BAI3:4.0 | BAI4:4.0 | BAI5:3.0 (20 test/bài)")
    print(f"Chế độ đối chiếu C++17: {'BẬT (g++ -O2 -std=c++17)' if use_cpp else 'TẮT (chỉ Python 3)'}")
    print("=" * 78)

    with tempfile.TemporaryDirectory(prefix="hsg_cpp_bins_") as tmpdir:
        tmp_path = Path(tmpdir)
        for exam_dir_name, code in selected:
            exam_path = EXAM_BANK_DIR / exam_dir_name
            for prob_idx in prob_indices:
                task_name = f"{code}_BAI{prob_idx}"
                py_sol = exam_path / "solutions_py" / f"BAI{prob_idx}.py"
                cpp_sol = exam_path / "solutions_cpp" / f"BAI{prob_idx}.cpp"
                cpp_bin = tmp_path / task_name

                if use_cpp:
                    compile_cpp(cpp_sol, cpp_bin)

                gen_fn = GENERATORS[(code, prob_idx)]
                rng = random.Random(20262027 + int(code[2:]) * 100 + prob_idx)

                max_py_ms = 0.0
                max_cpp_ms = 0.0

                for test_num in range(1, 21):
                    test_dir = TASKS_DIR / task_name / f"Test{test_num:02d}"
                    test_dir.mkdir(parents=True, exist_ok=True)

                    inp_text = gen_fn(test_num, rng)
                    inp_bytes = inp_text.encode("utf-8")
                    inp_file = test_dir / f"BAI{prob_idx}.INP"
                    out_file = test_dir / f"BAI{prob_idx}.OUT"
                    inp_file.write_bytes(inp_bytes)

                    py_out, py_dt = run_solution([sys.executable, str(py_sol)], inp_bytes)
                    max_py_ms = max(max_py_ms, py_dt * 1000.0)

                    if use_cpp:
                        cpp_out, cpp_dt = run_solution([str(cpp_bin)], inp_bytes)
                        max_cpp_ms = max(max_cpp_ms, cpp_dt * 1000.0)
                        if py_out != cpp_out:
                            raise AssertionError(
                                f"SAI KHÁC KẾT QUẢ tại {task_name}/Test{test_num:02d}!\n"
                                f"Python: {py_out[:200]!r}\nC++17 : {cpp_out[:200]!r}"
                            )

                    out_file.write_text(py_out + "\n", encoding="utf-8")
                    total_tests += 1

                cpp_info = f" | C++ max: {max_cpp_ms:6.1f} ms" if use_cpp else ""
                print(
                    f"[OK] {task_name:<10} : 20/20 test khớp 100% | "
                    f"Py max: {max_py_ms:6.1f} ms{cpp_info}"
                )

    elapsed = time.perf_counter() - total_start
    print("=" * 78)
    print(f"HOÀN TẤT: {total_tests} bộ test Themis 1.9 tại {TASKS_DIR} trong {elapsed:.2f}s!")
    print("=" * 78)


if __name__ == "__main__":
    main()
