"""
Đề 03 - Bài 4: Tuyến cáp chịu tải cực tiểu (BAI4.PY)
Thuật toán: Minimax Path bằng Kruskal + DSU (Path Compression + Union by Size).
Độ phức tạp: O(M log M + N alpha(N)), Bộ nhớ: O(N + M).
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
    data, use_file = read_tokens("BAI4.INP")
    if not data:
        return

    n = int(data[0])
    m = int(data[1])
    s = int(data[2])
    t = int(data[3])

    if s == t:
        write_output("BAI4.OUT", "0\n", use_file)
        return

    edges = []
    idx = 4
    for _ in range(m):
        u = int(data[idx])
        v = int(data[idx + 1])
        w = int(data[idx + 2])
        idx += 3
        edges.append((w, u, v))

    edges.sort()
    parent = list(range(n + 1))
    size = [1] * (n + 1)

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    ans = -1
    for w, u, v in edges:
        ru = find(u)
        rv = find(v)
        if ru != rv:
            if size[ru] < size[rv]:
                ru, rv = rv, ru
            parent[rv] = ru
            size[ru] += size[rv]
            if find(s) == find(t):
                ans = w
                break

    write_output("BAI4.OUT", f"{ans}\n", use_file)


if __name__ == "__main__":
    solve()
