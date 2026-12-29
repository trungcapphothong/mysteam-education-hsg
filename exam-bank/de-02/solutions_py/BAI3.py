"""
Đề 02 - Bài 3: Balo thiết bị phòng Lab (BAI3.PY)
Thuật toán: Quy hoạch động 0/1 Knapsack với mảng cuộn 1 chiều O(W).
Độ phức tạp: O(N * W), Bộ nhớ: O(W).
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

    n = int(data[0])
    cap = int(data[1])
    dp = [0] * (cap + 1)

    idx = 2
    for _ in range(n):
        w = int(data[idx])
        v = int(data[idx + 1])
        idx += 2
        if w <= cap:
            for c in range(cap, w - 1, -1):
                cand = dp[c - w] + v
                if cand > dp[c]:
                    dp[c] = cand

    write_output("BAI3.OUT", f"{dp[cap]}\n", use_file)


if __name__ == "__main__":
    solve()
