"""
Đề 05 - Bài 3: Đếm đường đi tránh chướng ngại vật (BAI3.PY)
Thuật toán: Quy hoạch động 2D tối ưu Rolling Array 1D O(N), modulo 10^9 + 7.
Độ phức tạp: O(M * N), Bộ nhớ: O(N).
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
    data, use_file = read_tokens("BAI3.INP")
    if not data:
        return

    m = int(data[0])
    n = int(data[1])
    grid = data[2 : 2 + m]

    if grid[0][0] == 35 or grid[m - 1][n - 1] == 35:  # ord('#') == 35
        write_output("BAI3.OUT", "0\n", use_file)
        return

    dp = [0] * n
    dp[0] = 1
    for i in range(m):
        row = grid[i]
        if row[0] == 35:
            dp[0] = 0
        for j in range(1, n):
            if row[j] == 35:
                dp[j] = 0
            else:
                v = dp[j] + dp[j - 1]
                dp[j] = v - MOD if v >= MOD else v

    write_output("BAI3.OUT", f"{dp[n - 1]}\n", use_file)


if __name__ == "__main__":
    solve()
