"""
Đề 02 - Bài 2: Lập lịch hội thảo STEM (BAI2.PY)
Thuật toán: Tham lam (Activity Selection) sắp xếp theo thời gian kết thúc tăng dần.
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
    intervals = []
    idx = 1
    for _ in range(n):
        s = int(data[idx])
        e = int(data[idx + 1])
        idx += 2
        intervals.append((e, s))

    intervals.sort()
    ans = 0
    last_end = -1
    for e, s in intervals:
        if s >= last_end:
            ans += 1
            last_end = e

    write_output("BAI2.OUT", f"{ans}\n", use_file)


if __name__ == "__main__":
    solve()
