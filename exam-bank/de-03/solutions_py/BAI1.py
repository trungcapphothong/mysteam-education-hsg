"""
Đề 03 - Bài 1: Tổng ước số & Đồng dư (BAI1.PY)
Thuật toán: Sàng ước nguyên tố nhỏ nhất (SPF) + công thức hàm nhân tính sigma(x) + memo.
Độ phức tạp: O(M log log M + N log M), Bộ nhớ: O(M).
"""
import os
import sys

MOD = 10**9 + 7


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

    n = int(data[0])
    k = int(data[1])
    arr = [int(x) for x in data[2 : 2 + n]]
    max_a = max(arr)

    spf = list(range(max_a + 1))
    p = 2
    while p * p <= max_a:
        if spf[p] == p:
            for j in range(p * p, max_a + 1, p):
                if spf[j] == j:
                    spf[j] = p
        p += 1

    cache = {1: 1}
    total_mod = 0
    cnt_div = 0

    for val in arr:
        s = cache.get(val)
        if s is None:
            x = val
            res = 1
            while x > 1:
                pr = spf[x]
                term = 1
                p_pow = 1
                while x % pr == 0:
                    x //= pr
                    p_pow *= pr
                    term += p_pow
                res *= term
            cache[val] = res
            s = res
        total_mod = (total_mod + s) % MOD
        if s % k == 0:
            cnt_div += 1

    write_output("BAI1.OUT", f"{total_mod} {cnt_div}\n", use_file)


if __name__ == "__main__":
    solve()
