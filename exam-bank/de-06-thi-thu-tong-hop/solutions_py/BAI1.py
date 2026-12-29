"""
Đề 06 - Bài 1: Mật mã nguyên tố đối xứng (BAI1.PY)
Thuật toán: Sàng Eratosthenes + kiểm tra số đảo ngược nguyên tố + Prefix Sum.
Độ phức tạp: O(M log log M + Q), Bộ nhớ: O(M).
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

    # Giới hạn sàng phải đủ chứa số đảo ngược của mọi p <= max_r
    limit = min(1_000_000, max(100, 10 ** len(str(max_r))))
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

    pref = [0] * (max_r + 1)
    acc = 0
    for i in range(2, max_r + 1):
        if is_prime[i]:
            rev = int(str(i)[::-1])
            if is_prime[rev]:
                acc += 1
        pref[i] = acc

    out = [str(pref[r] - pref[l - 1]) for l, r in queries]
    write_output("BAI1.OUT", "\n".join(out) + "\n", use_file)


if __name__ == "__main__":
    solve()
