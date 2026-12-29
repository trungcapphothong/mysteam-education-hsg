"""
Đề 05 - Bài 2: Phân bổ máy chủ xử lý (BAI2.PY)
Thuật toán: Chặt nhị phân trên kết quả (Binary Search on Answer).
Độ phức tạp: O(N log(sum(A))), Bộ nhớ: O(N).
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
    arr = [int(x) for x in data[2 : 2 + n]]

    lo = max(arr)
    hi = sum(arr)

    while lo < hi:
        mid = (lo + hi) // 2
        segs = 1
        cur = 0
        for a in arr:
            if cur + a > mid:
                segs += 1
                cur = a
                if segs > k:
                    break
            else:
                cur += a
        if segs <= k:
            hi = mid
        else:
            lo = mid + 1

    write_output("BAI2.OUT", f"{lo}\n", use_file)


if __name__ == "__main__":
    solve()
