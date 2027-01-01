import os
import sys
from functools import cmp_to_key


def _setup_io():
    if os.path.exists("BAI2.INP"):
        sys.stdin = open("BAI2.INP", "r", encoding="utf-8")
        sys.stdout = open("BAI2.OUT", "w", encoding="utf-8")


def solve():
    _setup_io()
    data = sys.stdin.read().split()
    if not data:
        return
    n = int(data[0])
    p = [int(x) for x in data[1 : n + 1]]
    t = [int(x) for x in data[n + 1 : 2 * n + 1]]
    ships = list(zip(p, t))

    def cmp(a, b):
        # a trước b nếu P_a / T_a > P_b / T_b <=> P_a * T_b > P_b * T_a
        lhs = a[0] * b[1]
        rhs = b[0] * a[1]
        if lhs > rhs:
            return -1
        if lhs < rhs:
            return 1
        return 0

    ships.sort(key=cmp_to_key(cmp))
    elapsed = 0
    penalty = 0
    for pi, ti in ships:
        elapsed += ti
        penalty += pi * elapsed
    print(penalty)


if __name__ == "__main__":
    solve()
