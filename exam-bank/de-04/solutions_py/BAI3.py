"""
Đề 04 - Bài 3: Chia gói học bổng cân bằng (BAI3.PY)
Thuật toán: Subset Sum DP tối ưu Bitset bằng số nguyên lớn Python.
Độ phức tạp: O(N * Sum / 64), Bộ nhớ: O(Sum / 8).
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
    if not data:
        return

    n = int(data[0])
    arr = [int(x) for x in data[1 : 1 + n]]
    total = sum(arr)
    half = total // 2
    mask = (1 << (half + 1)) - 1

    dp = 1
    for x in arr:
        dp = (dp | (dp << x)) & mask

    best = dp.bit_length() - 1
    diff = total - 2 * best
    write_output("BAI3.OUT", f"{diff} {best}\n", use_file)


if __name__ == "__main__":
    solve()
