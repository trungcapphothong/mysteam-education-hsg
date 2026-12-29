"""
Đề 03 - Bài 3: Chuỗi gen tương đồng (BAI3.PY)
Thuật toán: Bit-Parallel LCS (Allison-Dix / Hyyrö) dùng số nguyên lớn Python.
Độ phức tạp: O(|X| * |Y| / 64), Bộ nhớ: O(|Y|).
"""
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
    data, use_file = read_tokens("BAI3.INP")
    if len(data) < 2:
        return

    s1 = data[0]
    s2 = data[1]
    if len(s1) < len(s2):
        s1, s2 = s2, s1

    pos = {}
    bit = 1
    for b in s2:
        pos[b] = pos.get(b, 0) | bit
        bit <<= 1

    dp = 0
    for b in s1:
        pm = pos.get(b)
        if pm:
            x = dp | pm
            dp = x & ~(x - ((dp << 1) | 1))

    write_output("BAI3.OUT", f"{dp.bit_count()}\n", use_file)


if __name__ == "__main__":
    solve()
