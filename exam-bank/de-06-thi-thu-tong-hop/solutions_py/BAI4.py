"""
Đề 06 - Bài 4: Hành lang an toàn một vé giảm nửa (BAI4.PY)
Thuật toán: Dijkstra trên đồ thị trạng thái 2 tầng state = (u << 1) | used.
Độ phức tạp: O((N + M) log N), Bộ nhớ: O(N + M).
"""
import heapq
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
        w = int(data[idx + 2])
        idx += 3
        adj[u].append((v, w))

    inf = 10**30
    dist = [inf] * (2 * (n + 1))
    start = 1 << 1
    dist[start] = 0
    pq = [(0, start)]

    while pq:
        d, st = heapq.heappop(pq)
        if d > dist[st]:
            continue
        u = st >> 1
        used = st & 1
        if used == 0:
            for v, w in adj[u]:
                st0 = v << 1
                nd0 = d + w
                if nd0 < dist[st0]:
                    dist[st0] = nd0
                    heapq.heappush(pq, (nd0, st0))
                st1 = st0 | 1
                nd1 = d + (w >> 1)
                if nd1 < dist[st1]:
                    dist[st1] = nd1
                    heapq.heappush(pq, (nd1, st1))
        else:
            for v, w in adj[u]:
                st1 = (v << 1) | 1
                nd1 = d + w
                if nd1 < dist[st1]:
                    dist[st1] = nd1
                    heapq.heappush(pq, (nd1, st1))

    ans = min(dist[n << 1], dist[(n << 1) | 1])
    if ans == inf:
        write_output("BAI4.OUT", "-1\n", use_file)
    else:
        write_output("BAI4.OUT", f"{ans}\n", use_file)


if __name__ == "__main__":
    solve()
