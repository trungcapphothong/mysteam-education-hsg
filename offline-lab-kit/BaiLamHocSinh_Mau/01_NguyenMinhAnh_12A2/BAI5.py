import heapq
import os
import sys


def _setup_io():
    if os.path.exists("BAI5.INP"):
        sys.stdin = open("BAI5.INP", "r", encoding="utf-8")
        sys.stdout = open("BAI5.OUT", "w", encoding="utf-8")


def dijkstra(n, adj, src):
    INF = 10**30
    dist = [INF] * (n + 1)
    dist[src] = 0
    pq = [(0, src)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue
        for v, w in adj[u]:
            nd = d + w
            if nd < dist[v]:
                dist[v] = nd
                heapq.heappush(pq, (nd, v))
    return dist


def solve():
    _setup_io()
    data = sys.stdin.read().split()
    if not data:
        return
    n = int(data[0])
    m = int(data[1])
    p = int(data[2])
    q = int(data[3])
    adj = [[] for _ in range(n + 1)]
    idx = 4
    for _ in range(m):
        u = int(data[idx])
        v = int(data[idx + 1])
        w = int(data[idx + 2])
        idx += 3
        adj[u].append((v, w))

    INF = 10**30
    d1 = dijkstra(n, adj, 1)
    dp = dijkstra(n, adj, p)
    dq = dijkstra(n, adj, q)
    dn = dijkstra(n, adj, n)

    c1 = d1[p] + dp[n] + dn[q] + dq[1]
    c2 = d1[q] + dq[n] + dn[p] + dp[1]
    ans = c1 if c1 < c2 else c2
    print(ans if ans < INF else -1)


if __name__ == "__main__":
    solve()
