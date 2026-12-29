"""
Đề 01 - Bài 4: Mạng lưới trạm phát sóng Thủ Đức (BAI4.PY)
Thuật toán: BFS khử đệ quy đếm thành phần liên thông, kích thước lớn nhất và khoảng cách ngắn nhất S -> T.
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
    s = int(data[2])
    t = int(data[3])

    adj = [[] for _ in range(n + 1)]
    idx = 4
    for _ in range(m):
        u = int(data[idx])
        v = int(data[idx + 1])
        idx += 2
        adj[u].append(v)
        adj[v].append(u)

    visited = bytearray(n + 1)
    comp_cnt = 0
    max_sz = 0
    q = deque()

    for i in range(1, n + 1):
        if not visited[i]:
            comp_cnt += 1
            visited[i] = 1
            q.append(i)
            sz = 0
            while q:
                u = q.popleft()
                sz += 1
                for nxt in adj[u]:
                    if not visited[nxt]:
                        visited[nxt] = 1
                        q.append(nxt)
            if sz > max_sz:
                max_sz = sz

    dist = [-1] * (n + 1)
    dist[s] = 0
    q.append(s)
    while q:
        u = q.popleft()
        if u == t:
            break
        du = dist[u] + 1
        for nxt in adj[u]:
            if dist[nxt] == -1:
                dist[nxt] = du
                q.append(nxt)

    write_output("BAI4.OUT", f"{comp_cnt} {max_sz} {dist[t]}\n", use_file)


if __name__ == "__main__":
    solve()
