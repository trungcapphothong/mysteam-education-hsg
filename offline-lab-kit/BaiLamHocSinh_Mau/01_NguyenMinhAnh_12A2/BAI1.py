import os
import sys
from functools import cmp_to_key


def _setup_io():
    if os.path.exists("BAI1.INP"):
        sys.stdin = open("BAI1.INP", "r", encoding="utf-8")
        sys.stdout = open("BAI1.OUT", "w", encoding="utf-8")


def solve():
    _setup_io()
    data = sys.stdin.read().split()
    if not data:
        return
    n = int(data[0])
    arr = data[1 : n + 1]

    def cmp(x, y):
        if x + y > y + x:
            return -1
        if x + y < y + x:
            return 1
        return 0

    arr.sort(key=cmp_to_key(cmp))
    if arr and arr[0] == "0":
        print("0")
    else:
        print("".join(arr))


if __name__ == "__main__":
    solve()
