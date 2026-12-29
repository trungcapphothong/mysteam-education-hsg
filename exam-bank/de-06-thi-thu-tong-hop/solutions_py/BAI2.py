"""
Đề 06 - Bài 2: Trạm sạc xe điện thông minh (BAI2.PY)
Thuật toán: Sắp xếp + Chặt nhị phân trên khoảng cách nhỏ nhất (Binary Search on Answer).
Độ phức tạp: O(N log(max X)), Bộ nhớ: O(N).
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
    data, use_file = read_tokens("BAI2.INP")
    if not data:
        return

    n = int(data[0])
    k = int(data[1])
    xs = [int(x) for x in data[2 : 2 + n]]
    xs.sort()

    lo = 0
    hi = xs[-1] - xs[0]
    ans = 0

    while lo <= hi:
        mid = (lo + hi) // 2
        placed = 1
        last = xs[0]
        for x in xs[1:]:
            if x - last >= mid:
                placed += 1
                last = x
                if placed == k:
                    break
        if placed >= k:
            ans = mid
            lo = mid + 1
        else:
            hi = mid - 1

    write_output("BAI2.OUT", f"{ans}\n", use_file)


if __name__ == "__main__":
    solve()
