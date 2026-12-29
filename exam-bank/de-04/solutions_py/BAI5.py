"""
Đề 04 - Bài 5: Đếm số cặp nghịch thế (BAI5.PY)
Thuật toán: Nén tọa độ + Cây Fenwick (BIT).
Độ phức tạp: O(N log N), Bộ nhớ: O(N).
"""
from bisect import bisect_left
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
    data, use_file = read_tokens("BAI5.INP")
    if not data:
        return

    n = int(data[0])
    arr = [int(x) for x in data[1 : 1 + n]]
    vals = sorted(set(arr))
    m = len(vals)

    bit = [0] * (m + 1)
    inv = 0
    seen = 0
    for x in arr:
        r = bisect_left(vals, x) + 1
        le = 0
        i = r
        while i > 0:
            le += bit[i]
            i -= i & -i
        inv += seen - le
        seen += 1
        i = r
        while i <= m:
            bit[i] += 1
            i += i & -i

    write_output("BAI5.OUT", f"{inv}\n", use_file)


if __name__ == "__main__":
    solve()
