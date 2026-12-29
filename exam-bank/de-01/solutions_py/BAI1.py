"""
Đề 01 - Bài 1: Số siêu nguyên tố mật mã (BAI1.PY)
Thuật toán: Sàng Eratosthenes + Tổng chữ số O(M) + Mảng cộng dồn O(1)/truy vấn.
Độ phức tạp: O(M log log M + Q), Bộ nhớ: O(M) với M = max(R) <= 10^6.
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
    queries = []
    max_r = 1
    idx = 1
    for _ in range(q):
        l = int(data[idx])
        r = int(data[idx + 1])
        idx += 2
        queries.append((l, r))
        if r > max_r:
            max_r = r

    limit = max(max_r, 60)
    is_prime = bytearray(b"\x01") * (limit + 1)
    is_prime[0] = 0
    is_prime[1] = 0
    p = 2
    while p * p <= limit:
        if is_prime[p]:
            start = p * p
            count = (limit - start) // p + 1
            is_prime[start : limit + 1 : p] = bytearray(count)
        p += 1

    dsum = [0] * (max_r + 1)
    pref = [0] * (max_r + 1)
    acc = 0
    for i in range(1, max_r + 1):
        s = dsum[i // 10] + (i % 10)
        dsum[i] = s
        if is_prime[i] and is_prime[s]:
            acc += 1
        pref[i] = acc

    out = [str(pref[r] - pref[l - 1]) for l, r in queries]
    write_output("BAI1.OUT", "\n".join(out) + "\n", use_file)


if __name__ == "__main__":
    solve()
