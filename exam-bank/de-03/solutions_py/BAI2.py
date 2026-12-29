"""
Đề 03 - Bài 2: Đoạn con chia hết cho K (BAI2.PY)
Thuật toán: Prefix Sum modulo K + mảng đếm tần suất và vị trí xuất hiện đầu tiên.
Độ phức tạp: O(N + K), Bộ nhớ: O(K).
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

    freq = [0] * k
    first_pos = [-1] * k
    freq[0] = 1
    first_pos[0] = 0

    pref = 0
    cnt = 0
    max_len = 0

    for i in range(1, n + 1):
        pref = (pref + int(data[1 + i])) % k
        c = freq[pref]
        cnt += c
        freq[pref] = c + 1
        fp = first_pos[pref]
        if fp != -1:
            length = i - fp
            if length > max_len:
                max_len = length
        else:
            first_pos[pref] = i

    write_output("BAI2.OUT", f"{cnt} {max_len}\n", use_file)


if __name__ == "__main__":
    solve()
