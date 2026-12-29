"""
Đề 02 - Bài 4: Đường giao hàng nhanh nhất (BAI4.PY)
Thuật toán: Dijkstra với Priority Queue (heapq) + đếm số đường đi ngắn nhất mod 10^9+7.
Độ phức tạp: O((N + M) log N), Bộ nhớ: O(N + M).
"""
import heapq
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
        w = int(data[idx + 2])
        idx += 3
        adj[u].append((v, w))

    inf = 10**30
    dist = [inf] * (n + 1)
    ways = [0] * (n + 1)
    dist[1] = 0
    ways[1] = 1

    pq = [(0, 1)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue
        wu = ways[u]
        for v, w in adj[u]:
            nd = d + w
            if nd < dist[v]:
                dist[v] = nd
                ways[v] = wu
                heapq.heappush(pq, (nd, v))
            elif nd == dist[v]:
                ways[v] = (ways[v] + wu) % MOD

    if dist[n] == inf:
        write_output("BAI4.OUT", "-1\n", use_file)
    else:
        write_output("BAI4.OUT", f"{dist[n]} {ways[n]}\n", use_file)


if __name__ == "__main__":
    solve()
