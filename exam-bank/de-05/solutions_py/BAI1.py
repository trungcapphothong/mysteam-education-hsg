"""
Đề 05 - Bài 1: Chuẩn hóa mật khẩu & Tần suất (BAI1.PY)
Thuật toán: Mảng đếm 128 ASCII + Cửa sổ trượt cố định độ dài K.
Độ phức tạp: O(N), Bộ nhớ: O(1).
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
    data, use_file = read_tokens("BAI1.INP")
    if len(data) < 3:
        return

    n = int(data[0])
    k = int(data[1])
    s = data[2]

    freq = [0] * 128
    for b in s:
        freq[b] += 1

    best_code = 0
    max_freq = -1
    for code in range(128):
        if freq[code] > max_freq:
            max_freq = freq[code]
            best_code = code

    distinct_k = 0
    if k <= 62 and k <= n:
        win = [0] * 128
        distinct = 0
        for i in range(k):
            b = s[i]
            if win[b] == 0:
                distinct += 1
            win[b] += 1
        if distinct == k:
            distinct_k += 1
        for i in range(k, n):
            b_in = s[i]
            if win[b_in] == 0:
                distinct += 1
            win[b_in] += 1
            b_out = s[i - k]
            win[b_out] -= 1
            if win[b_out] == 0:
                distinct -= 1
            if distinct == k:
                distinct_k += 1

    write_output("BAI1.OUT", f"{chr(best_code)} {max_freq} {distinct_k}\n", use_file)


if __name__ == "__main__":
    solve()
