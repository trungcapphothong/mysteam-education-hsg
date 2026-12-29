"""
Đề 06 - Bài 5: Bộ máy gợi ý từ khóa tốc độ cao (BAI5.PY)
Thuật toán: Cây tiền tố (Trie) lưu số lượng từ & độ dài lớn nhất tại mỗi nút.
Độ phức tạp: O(sum(|W|) + sum(|P|)), Bộ nhớ: O(sum(|W|)).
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

    children = [{}]
    cnt = [0]
    max_len = [0]

    idx = 2
    for _ in range(n):
        w = data[idx]
        idx += 1
        lw = len(w)
        u = 0
        for b in w:
            nxt = children[u].get(b)
            if nxt is None:
                nxt = len(children)
                children[u][b] = nxt
                children.append({})
                cnt.append(0)
                max_len.append(0)
            u = nxt
            cnt[u] += 1
            if lw > max_len[u]:
                max_len[u] = lw

    out = []
    for _ in range(q):
        p = data[idx]
        idx += 1
        u = 0
        found = True
        for b in p:
            nxt = children[u].get(b)
            if nxt is None:
                found = False
                break
            u = nxt
        if found:
            out.append(f"{cnt[u]} {max_len[u]}")
        else:
            out.append("0 0")

    write_output("BAI5.OUT", "\n".join(out) + ("\n" if out else ""), use_file)


if __name__ == "__main__":
    solve()
