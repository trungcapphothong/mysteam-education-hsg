"""
Đề 06 - Bài 3: Dãy con tăng chặt cực đại (BAI3.PY)
Thuật toán: Nén tọa độ + 2 cây Fenwick (BIT) tính đồng thời LIS và Max-Sum Increasing Subsequence.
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
    data, use_file = read_tokens("BAI3.INP")
    if not data:
        return

    n = int(data[0])
    arr = [int(x) for x in data[1 : 1 + n]]
    vals = sorted(set(arr))
    m = len(vals)

    bit_len = [0] * (m + 1)
    bit_sum = [0] * (m + 1)

    max_len = 0
    max_sum = 0

    for x in arr:
        r = bisect_left(vals, x) + 1
        # Truy vấn tiền tố [1..r-1]
        best_l = 0
        best_s = 0
        i = r - 1
        while i > 0:
            if bit_len[i] > best_l:
                best_l = bit_len[i]
            if bit_sum[i] > best_s:
                best_s = bit_sum[i]
            i -= i & -i

        cur_l = best_l + 1
        cur_s = best_s + x
        if cur_l > max_len:
            max_len = cur_l
        if cur_s > max_sum:
            max_sum = cur_s

        # Cập nhật tại hạng r
        i = r
        while i <= m:
            if cur_l > bit_len[i]:
                bit_len[i] = cur_l
            if cur_s > bit_sum[i]:
                bit_sum[i] = cur_s
            i += i & -i

    write_output("BAI3.OUT", f"{max_len} {max_sum}\n", use_file)


if __name__ == "__main__":
    solve()
