import os
import sys
from collections import deque


def _setup_io():
    if os.path.exists("BAI4.INP"):
        sys.stdin = open("BAI4.INP", "r", encoding="utf-8")
        sys.stdout = open("BAI4.OUT", "w", encoding="utf-8")


def bfs(n, adj, src):
    dist = [-1] * (n + 1)
    dist[src] = 0
    q = deque([src])
    while q:
        u = q.popleft()
        du = dist[u] + 1
        for v in adj[u]:
            if dist[v] == -1:
                dist[v] = du
                q.append(v)
    return dist


def solve():
    _setup_io()
    data = sys.stdin.read().split()
    if not data:
        return
    n = int(data[0])
    k = int(data[1])
    m = int(data[2])
    stops = [int(x) for x in data[3 : 3 + k + 1]]  # [S, d1, ..., dk]
    stops.append(stops[0])  # quay về S

    adj = [[] for _ in range(n + 1)]
    idx = 3 + k + 1
    while idx + 1 < len(data):
        u = int(data[idx])
        v = int(data[idx + 1])
        idx += 2
        adj[u].append(v)
        adj[v].append(u)

    cache = {}
    total = 0
    for i in range(len(stops) - 1):
        a, b = stops[i], stops[i + 1]
        if a not in cache:
            cache[a] = bfs(n, adj, a)
        d = cache[a][b]
        if d == -1:
            print(-1)
            return
        total += d
    print(total)


if __name__ == "__main__":
    solve()
