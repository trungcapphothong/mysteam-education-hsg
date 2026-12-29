"""
Đề 02 - Bài 1: Mã đối xứng & Ước chung lớn nhất (BAI1.PY)
Thuật toán: Đếm tần suất 26 chữ cái thường + ghép xâu đối xứng dài nhất + math.gcd.
Độ phức tạp: O(sum(|S|) + 26*T), Bộ nhớ: O(1).
"""
import math
import os
import sys


def read_tokens(inp_name: str):
    if os.path.exists(inp_name):
        with open(inp_name, "rb") as f:
            return f.read().split(), True
    return sys.stdin.buffer.read().split(), False


def write_output(out_name: str, text: str, use_file: bool):
    if use_file:
        with open(out_name, "w", encoding="utf-8") as f:
            f.write(text)
    else:
        sys.stdout.write(text)


def solve():
    data, use_file = read_tokens("BAI1.INP")
    if not data:
        return

    t = int(data[0])
    out = []
    for i in range(1, t + 1):
        s = data[i]
        cnt = [0] * 26
        for b in s:
            cnt[b - 97] += 1
        pal_len = 0
        has_odd = False
        g = 0
        for f in cnt:
            if f:
                pal_len += (f // 2) * 2
                if f & 1:
                    has_odd = True
                g = math.gcd(g, f)
        if has_odd:
            pal_len += 1
        out.append(f"{pal_len} {g}")

    write_output("BAI1.OUT", "\n".join(out) + "\n", use_file)


if __name__ == "__main__":
    solve()
