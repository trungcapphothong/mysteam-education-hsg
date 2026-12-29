"""
Đề 02 - Bài 5: Khớp mẫu chuỗi tốc độ cao (BAI5.PY)
Thuật toán: Knuth-Morris-Pratt (KMP) với hàm tiền tố pi.
Độ phức tạp: O(|T| + |P|), Bộ nhớ: O(|P|).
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
    data, use_file = read_tokens("BAI5.INP")
    if len(data) < 2:
        return

    text = data[0]
    pat = data[1]
    m = len(pat)
    n = len(text)

    pi = [0] * m
    j = 0
    for i in range(1, m):
        while j > 0 and pat[i] != pat[j]:
            j = pi[j - 1]
        if pat[i] == pat[j]:
            j += 1
            pi[i] = j

    cnt = 0
    first_pos = -1
    last_pos = -1
    j = 0
    for i in range(n):
        ch = text[i]
        while j > 0 and ch != pat[j]:
            j = pi[j - 1]
        if ch == pat[j]:
            j += 1
            if j == m:
                pos = i - m + 2  # 1-indexed
                cnt += 1
                if first_pos == -1:
                    first_pos = pos
                last_pos = pos
                j = pi[j - 1]

    write_output("BAI5.OUT", f"{cnt} {first_pos} {last_pos}\n", use_file)


if __name__ == "__main__":
    solve()
