import os
import sys


def _setup_io():
    if os.path.exists("BAI3.INP"):
        sys.stdin = open("BAI3.INP", "r", encoding="utf-8")
        sys.stdout = open("BAI3.OUT", "w", encoding="utf-8")


def solve():
    _setup_io()
    data = sys.stdin.read().split()
    if not data:
        return
    n = int(data[0])
    NEG = -10**30
    best1 = NEG
    best2 = NEG
    for i in range(n):
        val = int(data[1 + i])
        col = int(data[1 + n + i])
        if col == 1:
            cand = val if best2 == NEG else (val if val > best2 + val else best2 + val)
            if cand > best1:
                best1 = cand
        else:
            cand = val if best1 == NEG else (val if val > best1 + val else best1 + val)
            if cand > best2:
                best2 = cand
    print(best1 if best1 > best2 else best2)


if __name__ == "__main__":
    solve()
