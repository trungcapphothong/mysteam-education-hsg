"""
Đề 04 - Bài 2: Cửa sổ năng lượng tối ưu (BAI2.PY)
Thuật toán: Cửa sổ trượt (Sliding Window) 2 lượt O(N) trên dãy nguyên dương.
Độ phức tạp: O(N), Bộ nhớ: O(N).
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
    s = int(data[1])
    arr = [int(x) for x in data[2 : 2 + n]]

    # 1. Đoạn con ngắn nhất có tổng >= S
    min_len = n + 1
    cur = 0
    l = 0
    for r, val in enumerate(arr):
        cur += val
        while cur >= s:
            length = r - l + 1
            if length < min_len:
                min_len = length
            cur -= arr[l]
            l += 1
    if min_len == n + 1:
        min_len = 0

    # 2. Số đoạn con có tổng <= S
    cnt_le = 0
    cur = 0
    l = 0
    for r, val in enumerate(arr):
        cur += val
        while cur > s:
            cur -= arr[l]
            l += 1
        cnt_le += r - l + 1

    write_output("BAI2.OUT", f"{min_len} {cnt_le}\n", use_file)


if __name__ == "__main__":
    solve()
