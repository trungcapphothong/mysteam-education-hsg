"""
Đề 04 - Bài 1: Mã hóa lũy thừa nhanh (BAI1.PY)
Thuật toán: Lũy thừa nhị phân pow(a, b, m) với quy ước 0^0 = 1.
Độ phức tạp: O(Q log b), Bộ nhớ: O(1).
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
    if not data:
        return

    q = int(data[0])
    out = []
    idx = 1
    for _ in range(q):
        a = int(data[idx])
        b = int(data[idx + 1])
        m = int(data[idx + 2])
        idx += 3
        out.append(str(pow(a, b, m)))

    write_output("BAI1.OUT", "\n".join(out) + "\n", use_file)


if __name__ == "__main__":
    solve()
