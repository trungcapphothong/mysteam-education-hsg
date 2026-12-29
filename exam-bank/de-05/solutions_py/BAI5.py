"""
Đề 05 - Bài 5: Kiểm tra liên thông động & Kích thước nhóm (BAI5.PY)
Thuật toán: Disjoint Set Union (DSU) nén đường đi và gộp theo kích thước.
Độ phức tạp: O(Q alpha(N)), Bộ nhớ: O(N).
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
    data, use_file = read_tokens("BAI5.INP")
    if not data:
        return

    n = int(data[0])
    q = int(data[1])
    parent = list(range(n + 1))
    size = [1] * (n + 1)

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    out = []
    idx = 2
    for _ in range(q):
        t = int(data[idx])
        if t == 1:
            u = int(data[idx + 1])
            v = int(data[idx + 2])
            idx += 3
            ru = find(u)
            rv = find(v)
            if ru != rv:
                if size[ru] < size[rv]:
                    ru, rv = rv, ru
                parent[rv] = ru
                size[ru] += size[rv]
        elif t == 2:
            u = int(data[idx + 1])
            v = int(data[idx + 2])
            idx += 3
            out.append("YES" if find(u) == find(v) else "NO")
        else:
            u = int(data[idx + 1])
            idx += 2
            out.append(str(size[find(u)]))

    write_output("BAI5.OUT", "\n".join(out) + ("\n" if out else ""), use_file)


if __name__ == "__main__":
    solve()
