"""
Đề 03 - Bài 5: Truy vấn cực tiểu trên đoạn có cập nhật (BAI5.PY)
Thuật toán: Cây phân đoạn lặp từ dưới lên (Iterative Segment Tree – RMQ).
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
    inf = 10**18

    size = 1
    while size < n:
        size <<= 1

    seg = [inf] * (2 * size)
    idx = 2
    for i in range(n):
        seg[size + i] = int(data[idx])
        idx += 1
    for i in range(size - 1, 0, -1):
        a = seg[i << 1]
        b = seg[(i << 1) | 1]
        seg[i] = a if a < b else b

    out = []
    for _ in range(q):
        t = int(data[idx])
        u = int(data[idx + 1])
        v = int(data[idx + 2])
        idx += 3
        if t == 1:
            p = size + u - 1
            seg[p] = v
            p >>= 1
            while p > 0:
                a = seg[p << 1]
                b = seg[(p << 1) | 1]
                seg[p] = a if a < b else b
                p >>= 1
        else:
            l = size + u - 1
            r = size + v - 1
            ans = inf
            while l <= r:
                if l & 1:
                    if seg[l] < ans:
                        ans = seg[l]
                    l += 1
                if not (r & 1):
                    if seg[r] < ans:
                        ans = seg[r]
                    r -= 1
                l >>= 1
                r >>= 1
            out.append(str(ans))

    write_output("BAI5.OUT", "\n".join(out) + ("\n" if out else ""), use_file)


if __name__ == "__main__":
    solve()
