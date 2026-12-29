"""
Đề 01 - Bài 3: Hành trình robot thu năng lượng (BAI3.PY)
Thuật toán: Quy hoạch động 2 trạng thái (chưa / đã nhân đôi) + Rolling Array O(N).
Độ phức tạp: O(M * N), Bộ nhớ: O(N).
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
    data, use_file = read_tokens("BAI3.INP")
    if not data:
        return

    m = int(data[0])
    n = int(data[1])
    neg_inf = -(10**20)

    dp0 = [neg_inf] * n
    dp1 = [neg_inf] * n

    idx = 2
    for i in range(m):
        for j in range(n):
            val = int(data[idx])
            idx += 1
            if i == 0 and j == 0:
                dp0[0] = val
                dp1[0] = 2 * val
            else:
                up0 = dp0[j]
                up1 = dp1[j]
                if j > 0:
                    left0 = dp0[j - 1]
                    left1 = dp1[j - 1]
                    best0 = up0 if up0 > left0 else left0
                    best1 = up1 if up1 > left1 else left1
                else:
                    best0 = up0
                    best1 = up1
                dp0[j] = best0 + val
                c1 = best1 + val
                c2 = best0 + 2 * val
                dp1[j] = c1 if c1 > c2 else c2

    ans = dp0[n - 1] if dp0[n - 1] > dp1[n - 1] else dp1[n - 1]
    write_output("BAI3.OUT", f"{ans}\n", use_file)


if __name__ == "__main__":
    solve()
