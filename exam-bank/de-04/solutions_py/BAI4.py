"""
Đề 04 - Bài 4: Phân nhóm đối kháng (BAI4.PY)
Thuật toán: BFS kiểm tra đồ thị hai phía (Bipartite Coloring) & tối đa hóa tổng max(c0, c1).
Độ phức tạp: O(N + M), Bộ nhớ: O(N + M).
"""
from collections import deque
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
    data, use_file = read_tokens("BAI4.INP")
    if not data:
        return

    n = int(data[0])
    m = int(data[1])
    adj = [[] for _ in range(n + 1)]
    idx = 2
    for _ in range(m):
        u = int(data[idx])
        v = int(data[idx + 1])
        idx += 2
        adj[u].append(v)
        adj[v].append(u)

    color = [-1] * (n + 1)
    q = deque()
    max_group = 0

    for i in range(1, n + 1):
        if color[i] == -1:
            color[i] = 0
            q.append(i)
            cnt = [1, 0]
            while q:
                u = q.popleft()
                cu = color[u]
                nc = 1 - cu
                for v in adj[u]:
                    cv = color[v]
                    if cv == -1:
                        color[v] = nc
                        cnt[nc] += 1
                        q.append(v)
                    elif cv == cu:
                        write_output("BAI4.OUT", "NO\n", use_file)
                        return
            max_group += cnt[0] if cnt[0] > cnt[1] else cnt[1]

    write_output("BAI4.OUT", f"YES\n{max_group}\n", use_file)


if __name__ == "__main__":
    solve()
