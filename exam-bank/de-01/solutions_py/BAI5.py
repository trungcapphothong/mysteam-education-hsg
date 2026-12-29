"""
Đề 01 - Bài 5: Truy vấn tổng đoạn có cập nhật điểm (BAI5.PY)
Thuật toán: Cây Fenwick (Binary Indexed Tree – BIT).
Độ phức tạp: O((N + Q) log N), Bộ nhớ: O(N).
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
    if not data:
        return

    n = int(data[0])
    q = int(data[1])
    arr = [0] * (n + 1)
    bit = [0] * (n + 1)

    idx = 2
    for i in range(1, n + 1):
        val = int(data[idx])
        idx += 1
        arr[i] = val
        bit[i] += val
        nxt = i + (i & -i)
        if nxt <= n:
            bit[nxt] += bit[i]

    out = []
    for _ in range(q):
        t = int(data[idx])
        a = int(data[idx + 1])
        b = int(data[idx + 2])
        idx += 3
        if t == 1:
            diff = b - arr[a]
            arr[a] = b
            i = a
            while i <= n:
                bit[i] += diff
                i += i & -i
        else:
            sr = 0
            i = b
            while i > 0:
                sr += bit[i]
                i -= i & -i
            sl = 0
            i = a - 1
            while i > 0:
                sl += bit[i]
                i -= i & -i
            out.append(str(sr - sl))

    write_output("BAI5.OUT", "\n".join(out) + ("\n" if out else ""), use_file)


if __name__ == "__main__":
    solve()
