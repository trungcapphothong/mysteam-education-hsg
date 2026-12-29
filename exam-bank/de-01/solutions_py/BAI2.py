"""
Đề 01 - Bài 2: Cặp chỉ số ổn định (BAI2.PY)
Thuật toán: Sắp xếp + Hai con trỏ (Two Pointers).
Độ phức tạp: O(N log N), Bộ nhớ: O(N).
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
    data, use_file = read_tokens("BAI2.INP")
    if not data:
        return

    n = int(data[0])
    k = int(data[1])
    arr = [int(x) for x in data[2 : 2 + n]]
    arr.sort()

    ans = 0
    l = 0
    for r in range(n):
        ar = arr[r]
        while ar - arr[l] > k:
            l += 1
        ans += r - l

    write_output("BAI2.OUT", f"{ans}\n", use_file)


if __name__ == "__main__":
    solve()
