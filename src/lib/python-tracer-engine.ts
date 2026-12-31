export type TracerAlgoId = "sieve" | "twopointers" | "bsearch" | "dp_coin" | "dijkstra";

export interface TraceStep {
  line: number; // 1-indexed
  vars: Record<string, string>;
  changed: string[];
  output: string[];
  explain: string;
}

export interface TracerAlgoSpec {
  id: TracerAlgoId;
  shortLabel: string;
  title: string;
  examRef: string;
  complexity: string;
  defaultInputA: string;
  defaultInputB: string;
  labelA: string;
  labelB: string;
  code: string[];
  generate: (inputA: string, inputB: string) => TraceStep[];
}

function diffVars(prev: Record<string, string>, curr: Record<string, string>): string[] {
  const out: string[] = [];
  for (const k of Object.keys(curr)) {
    if (prev[k] !== curr[k]) out.push(k);
  }
  return out;
}

function pushStep(
  steps: TraceStep[],
  line: number,
  vars: Record<string, string>,
  output: string[],
  explain: string
) {
  const prev = steps.length > 0 ? steps[steps.length - 1].vars : {};
  steps.push({
    line,
    vars: { ...vars },
    changed: diffVars(prev, vars),
    output: [...output],
    explain,
  });
}

function parseNums(raw: string, fallback: number[], maxLen = 10): number[] {
  const parsed = raw
    .trim()
    .split(/[\s,;]+/)
    .map((x) => Number(x))
    .filter((x) => Number.isFinite(x))
    .map((x) => Math.trunc(x));
  return parsed.length > 0 ? parsed.slice(0, maxLen) : fallback;
}

export const TRACER_ALGORITHMS: TracerAlgoSpec[] = [
  {
    id: "sieve",
    shortLabel: "1. Sàng nguyên tố",
    title: "Sàng Eratosthenes tìm số nguyên tố ≤ N",
    examRef: "Bài 1 (4,5đ) · Số học",
    complexity: "O(N log log N)",
    labelA: "Nhập N (5..25)",
    labelB: "Chế độ lọc",
    defaultInputA: "12",
    defaultInputB: "Nguyên tố <= N",
    code: [
      "n = int(input())",
      "is_prime = [True] * (n + 1)",
      "is_prime[0] = is_prime[1] = False",
      "for i in range(2, int(n ** 0.5) + 1):",
      "    if is_prime[i]:",
      "        for j in range(i * i, n + 1, i):",
      "            is_prime[j] = False",
      "primes = [x for x in range(2, n + 1) if is_prime[x]]",
      "print(len(primes), primes)",
    ],
    generate(inputA) {
      const n = Math.max(5, Math.min(25, Math.trunc(Number(inputA)) || 12));
      const steps: TraceStep[] = [];
      const out: string[] = [];
      const fmtMask = (arr: boolean[]) =>
        arr
          .map((v, idx) => (idx >= 2 && v ? String(idx) : null))
          .filter(Boolean)
          .join(", ");

      pushStep(steps, 1, { n: String(n) }, out, `Đọc giới hạn n = ${n}.`);
      const isPrime = new Array(n + 1).fill(true);
      pushStep(
        steps,
        2,
        { n: String(n), "ứng_viên": fmtMask(isPrime) },
        out,
        `Khởi tạo mảng đánh dấu is_prime độ dài ${n + 1} toàn True.`
      );
      isPrime[0] = false;
      isPrime[1] = false;
      pushStep(
        steps,
        3,
        { n: String(n), "ứng_viên": fmtMask(isPrime) },
        out,
        "Loại số 0 và 1 vì không phải số nguyên tố."
      );

      const lim = Math.floor(Math.sqrt(n));
      for (let i = 2; i <= lim; i++) {
        pushStep(
          steps,
          4,
          { n: String(n), i: String(i), "ứng_viên": fmtMask(isPrime) },
          out,
          `Xét i = ${i} (vòng lặp chạy tới floor(sqrt(${n})) = ${lim}).`
        );
        pushStep(
          steps,
          5,
          { n: String(n), i: String(i), "is_prime[i]": String(isPrime[i]), "ứng_viên": fmtMask(isPrime) },
          out,
          isPrime[i]
            ? `is_prime[${i}] = True → ${i} là số nguyên tố, bắt đầu gạch các bội từ ${i * i}.`
            : `is_prime[${i}] = False → ${i} đã bị gạch trước đó, bỏ qua.`
        );
        if (isPrime[i]) {
          for (let j = i * i; j <= n; j += i) {
            pushStep(
              steps,
              6,
              { n: String(n), i: String(i), j: String(j), "ứng_viên": fmtMask(isPrime) },
              out,
              `Duyệt bội j = ${j} của số nguyên tố ${i}.`
            );
            isPrime[j] = false;
            pushStep(
              steps,
              7,
              { n: String(n), i: String(i), j: String(j), "ứng_viên": fmtMask(isPrime) },
              out,
              `Gạch j = ${j} (đặt is_prime[${j}] = False).`
            );
          }
        }
      }

      const primes: number[] = [];
      for (let x = 2; x <= n; x++) if (isPrime[x]) primes.push(x);
      pushStep(
        steps,
        8,
        { n: String(n), primes: `[${primes.join(", ")}]` },
        out,
        `Thu được danh sách ${primes.length} số nguyên tố không vượt quá ${n}.`
      );
      out.push(`${primes.length} [${primes.join(", ")}]`);
      pushStep(
        steps,
        9,
        { n: String(n), count: String(primes.length), primes: `[${primes.join(", ")}]` },
        out,
        `Hoàn tất! In số lượng (${primes.length}) và danh sách các số nguyên tố.`
      );
      return steps;
    },
  },
  {
    id: "twopointers",
    shortLabel: "2. Hai con trỏ",
    title: "Two Pointers đếm cặp |A[j] - A[i]| ≤ K",
    examRef: "Bài 2 (4,5đ) · Đề 01",
    complexity: "O(N log N)",
    labelA: "Mảng A (tối đa 8 số)",
    labelB: "Chênh lệch K",
    defaultInputA: "1 5 2 8 4",
    defaultInputB: "3",
    code: [
      "a.sort()",
      "ans, j = 0, 0",
      "for i in range(len(a)):",
      "    while j < len(a) and a[j] - a[i] <= k:",
      "        j += 1",
      "    ans += (j - i - 1)",
      "print(ans)",
    ],
    generate(inputA, inputB) {
      const a = parseNums(inputA, [1, 5, 2, 8, 4], 8).sort((x, y) => x - y);
      const k = Math.max(0, Math.trunc(Number(inputB)) || 3);
      const n = a.length;
      const steps: TraceStep[] = [];
      const out: string[] = [];

      pushStep(steps, 1, { a: `[${a.join(", ")}]`, k: String(k) }, out, `Sắp xếp mảng tăng dần: [${a.join(", ")}].`);
      let ans = 0;
      let j = 0;
      pushStep(
        steps,
        2,
        { a: `[${a.join(", ")}]`, k: String(k), ans: "0", j: "0" },
        out,
        "Khởi tạo biến đếm ans = 0 và con trỏ phải j = 0 (không bao giờ lùi)."
      );

      for (let i = 0; i < n; i++) {
        pushStep(
          steps,
          3,
          { a: `[${a.join(", ")}]`, k: String(k), i: String(i), "a[i]": String(a[i]), j: String(j), ans: String(ans) },
          out,
          `Cố định đầu trái i = ${i} (a[${i}] = ${a[i]}), cần tìm các phần tử <= ${a[i] + k}.`
        );
        while (j < n && a[j] - a[i] <= k) {
          pushStep(
            steps,
            4,
            {
              a: `[${a.join(", ")}]`,
              i: String(i),
              j: String(j),
              "a[j]-a[i]": `${a[j] - a[i]} <= ${k}`,
              ans: String(ans),
            },
            out,
            `Thỏa mãn a[${j}] - a[${i}] = ${a[j]} - ${a[i]} = ${a[j] - a[i]} <= ${k} → đẩy j sang phải.`
          );
          j++;
          pushStep(
            steps,
            5,
            { a: `[${a.join(", ")}]`, i: String(i), j: String(j), ans: String(ans) },
            out,
            `Tăng con trỏ j lên ${j}.`
          );
        }
        const add = j - i - 1;
        ans += add;
        pushStep(
          steps,
          6,
          { a: `[${a.join(", ")}]`, i: String(i), j: String(j), "cặp_mới": String(add), ans: String(ans) },
          out,
          `Với a[${i}] = ${a[i]}, có ${add} phần tử bên phải ghép cặp hợp lệ → ans = ${ans}.`
        );
      }

      out.push(String(ans));
      pushStep(steps, 7, { ans: String(ans) }, out, `Kết thúc vòng lặp! Tổng số cặp thỏa mãn là ${ans}.`);
      return steps;
    },
  },
  {
    id: "bsearch",
    shortLabel: "3. Chặt nhị phân",
    title: "Binary Search on Answer — Cắt gỗ độ cao H",
    examRef: "Bài 2 (4,5đ) · Đề 04",
    complexity: "O(N log maxA)",
    labelA: "Các thanh gỗ a_i",
    labelB: "Lượng gỗ cần K",
    defaultInputA: "20 15 10 17",
    defaultInputB: "7",
    code: [
      "low, high, ans = 0, max(a), 0",
      "while low <= high:",
      "    mid = (low + high) // 2",
      "    wood = sum(x - mid for x in a if x > mid)",
      "    if wood >= k:",
      "        ans = mid; low = mid + 1",
      "    else:",
      "        high = mid - 1",
      "print(ans)",
    ],
    generate(inputA, inputB) {
      const a = parseNums(inputA, [20, 15, 10, 17], 8).map((x) => Math.max(1, x));
      const k = Math.max(1, Math.trunc(Number(inputB)) || 7);
      const steps: TraceStep[] = [];
      const out: string[] = [];
      let low = 0;
      let high = Math.max(...a);
      let ans = 0;

      pushStep(
        steps,
        1,
        { a: `[${a.join(", ")}]`, k: String(k), low: String(low), high: String(high), ans: String(ans) },
        out,
        `Đặt khoảng tìm kiếm chiều cao cưa [0, ${high}].`
      );

      while (low <= high) {
        pushStep(
          steps,
          2,
          { low: String(low), high: String(high), ans: String(ans), k: String(k) },
          out,
          `Khoảng tìm kiếm [${low}, ${high}] còn hợp lệ (low <= high).`
        );
        const mid = Math.floor((low + high) / 2);
        pushStep(
          steps,
          3,
          { low: String(low), mid: String(mid), high: String(high), ans: String(ans) },
          out,
          `Thử cắt tại độ cao giữa mid = (${low} + ${high}) // 2 = ${mid}.`
        );
        const wood = a.reduce((acc, x) => acc + (x > mid ? x - mid : 0), 0);
        pushStep(
          steps,
          4,
          { low: String(low), mid: String(mid), high: String(high), wood: String(wood), k: String(k), ans: String(ans) },
          out,
          `Tổng lượng gỗ thu được khi cưa ở độ cao ${mid} là wood = ${wood}.`
        );
        if (wood >= k) {
          pushStep(
            steps,
            5,
            { mid: String(mid), wood: `${wood} >= ${k}`, ans: String(ans) },
            out,
            `Đủ gỗ (${wood} >= ${k})! Ghi nhận ans = ${mid} và thử nâng lưỡi cưa cao hơn.`
          );
          ans = mid;
          low = mid + 1;
          pushStep(
            steps,
            6,
            { low: String(low), high: String(high), ans: String(ans) },
            out,
            `Cập nhật ans = ${ans}, dời cận dưới low = ${low}.`
          );
        } else {
          pushStep(
            steps,
            7,
            { mid: String(mid), wood: `${wood} < ${k}`, ans: String(ans) },
            out,
            `Thiếu gỗ (${wood} < ${k}) → cần hạ lưỡi cưa thấp xuống.`
          );
          high = mid - 1;
          pushStep(
            steps,
            8,
            { low: String(low), high: String(high), ans: String(ans) },
            out,
            `Thu hẹp cận trên high = ${high}.`
          );
        }
      }

      out.push(String(ans));
      pushStep(steps, 9, { ans: String(ans) }, out, `Hoàn tất chặt nhị phân! Chiều cao cưa lớn nhất là H = ${ans}.`);
      return steps;
    },
  },
  {
    id: "dp_coin",
    shortLabel: "4. Quy hoạch động",
    title: "DP Đổi tiền tối thiểu (Coin Change)",
    examRef: "Bài 3 (4,0đ) · Đề 04",
    complexity: "O(N × S)",
    labelA: "Các mệnh giá xu",
    labelB: "Tổng cần đổi S (1..12)",
    defaultInputA: "1 3 4",
    defaultInputB: "6",
    code: [
      "dp = [INF] * (S + 1); dp[0] = 0",
      "for c in coins:",
      "    for j in range(c, S + 1):",
      "        if dp[j - c] + 1 < dp[j]:",
      "            dp[j] = dp[j - c] + 1",
      "print(dp[S] if dp[S] < INF else -1)",
    ],
    generate(inputA, inputB) {
      const coins = Array.from(new Set(parseNums(inputA, [1, 3, 4], 4).filter((x) => x > 0))).sort((x, y) => x - y);
      const S = Math.max(1, Math.min(12, Math.trunc(Number(inputB)) || 6));
      const INF = 999;
      const dp = new Array(S + 1).fill(INF);
      dp[0] = 0;
      const fmtDp = () => "[" + dp.map((v) => (v >= INF ? "∞" : String(v))).join(", ") + "]";
      const steps: TraceStep[] = [];
      const out: string[] = [];

      pushStep(
        steps,
        1,
        { coins: `[${coins.join(", ")}]`, S: String(S), dp: fmtDp() },
        out,
        `Khởi tạo dp[0] = 0 (đổi tổng 0 cần 0 xu), các vị trí 1..${S} bằng ∞.`
      );

      for (const c of coins) {
        pushStep(
          steps,
          2,
          { c: String(c), dp: fmtDp() },
          out,
          `Xét mệnh giá xu c = ${c}.`
        );
        for (let j = c; j <= S; j++) {
          const cand = dp[j - c] + 1;
          pushStep(
            steps,
            3,
            { c: String(c), j: String(j), "dp[j-c]+1": cand >= INF ? "∞" : String(cand), "dp[j]": dp[j] >= INF ? "∞" : String(dp[j]), dp: fmtDp() },
            out,
            `Xét tổng j = ${j}: thử dùng thêm 1 xu mệnh giá ${c} từ trạng thái j - c = ${j - c}.`
          );
          if (cand < dp[j]) {
            pushStep(
              steps,
              4,
              { c: String(c), j: String(j), "so_sánh": `${cand} < ${dp[j] >= INF ? "∞" : dp[j]}`, dp: fmtDp() },
              out,
              `Tốt hơn! ${cand} xu ít hơn giá trị cũ ${dp[j] >= INF ? "∞" : dp[j]}.`
            );
            dp[j] = cand;
            pushStep(
              steps,
              5,
              { c: String(c), j: String(j), dp: fmtDp() },
              out,
              `Cập nhật dp[${j}] = ${dp[j]}.`
            );
          }
        }
      }

      const ans = dp[S] < INF ? dp[S] : -1;
      out.push(String(ans));
      pushStep(steps, 6, { "dp[S]": String(ans), dp: fmtDp() }, out, `Kết quả cuối cùng: cần ít nhất ${ans} đồng xu để đổi tổng ${S}.`);
      return steps;
    },
  },
  {
    id: "dijkstra",
    shortLabel: "5. Đồ thị Dijkstra",
    title: "Dijkstra tìm đường ngắn nhất 1 → 4",
    examRef: "Bài 4 (4,0đ) · Đề 02",
    complexity: "O((N + M) log N)",
    labelA: "Trọng số cạnh (1→2, 1→3, 3→2, 2→4, 3→4)",
    labelB: "Đỉnh đích N",
    defaultInputA: "4 1 2 1 5",
    defaultInputB: "4",
    code: [
      "dist = [INF] * 5; dist[1] = 0",
      "pq = [(0, 1)]",
      "while pq:",
      "    d, u = heapq.heappop(pq)",
      "    if d > dist[u]: continue",
      "    for v, w in adj[u]:",
      "        if d + w < dist[v]:",
      "            dist[v] = d + w; heapq.heappush(pq, (dist[v], v))",
      "print(dist[4])",
    ],
    generate(inputA) {
      const ws = parseNums(inputA, [4, 1, 2, 1, 5], 5).map((x) => Math.max(1, x));
      while (ws.length < 5) ws.push(2);
      const adj: Record<number, Array<[number, number]>> = {
        1: [
          [2, ws[0]],
          [3, ws[1]],
        ],
        2: [[4, ws[3]]],
        3: [
          [2, ws[2]],
          [4, ws[4]],
        ],
        4: [],
      };
      const INF = 999999;
      const dist = [INF, 0, INF, INF, INF];
      const pq: Array<[number, number]> = [[0, 1]];
      const fmtDist = () =>
        "[" + [1, 2, 3, 4].map((i) => `${i}:${dist[i] >= INF ? "∞" : dist[i]}`).join(", ") + "]";
      const fmtPq = () => "[" + pq.map(([d, u]) => `(${d},${u})`).join(", ") + "]";
      const steps: TraceStep[] = [];
      const out: string[] = [];

      pushStep(steps, 1, { dist: fmtDist() }, out, "Khởi tạo dist[1] = 0, các đỉnh còn lại bằng ∞.");
      pushStep(steps, 2, { dist: fmtDist(), pq: fmtPq() }, out, "Đưa đỉnh xuất phát (d=0, u=1) vào Min-Heap pq.");

      while (pq.length > 0) {
        pq.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
        pushStep(steps, 3, { dist: fmtDist(), pq: fmtPq() }, out, `Hàng đợi pq còn ${pq.length} phần tử → tiếp tục lấy đỉnh có d nhỏ nhất.`);
        const [d, u] = pq.shift()!;
        pushStep(steps, 4, { d: String(d), u: String(u), dist: fmtDist(), pq: fmtPq() }, out, `Rút (d=${d}, u=${u}) ra khỏi đầu Min-Heap.`);
        if (d > dist[u]) {
          pushStep(
            steps,
            5,
            { d: String(d), u: String(u), "dist[u]": String(dist[u]), pq: fmtPq() },
            out,
            `Bỏ qua bản ghi cũ vì d=${d} > dist[${u}]=${dist[u]}.`
          );
          continue;
        }
        for (const [v, w] of adj[u]) {
          pushStep(
            steps,
            6,
            { u: String(u), v: String(v), w: String(w), dist: fmtDist(), pq: fmtPq() },
            out,
            `Duyệt cạnh có hướng ${u} → ${v} với trọng số w = ${w}.`
          );
          const nd = d + w;
          if (nd < dist[v]) {
            pushStep(
              steps,
              7,
              { u: String(u), v: String(v), "d+w": `${nd} < ${dist[v] >= INF ? "∞" : dist[v]}`, dist: fmtDist() },
              out,
              `Tìm thấy đường ngắn hơn tới đỉnh ${v}: ${d} + ${w} = ${nd}!`
            );
            dist[v] = nd;
            pq.push([nd, v]);
            pq.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
            pushStep(
              steps,
              8,
              { u: String(u), v: String(v), dist: fmtDist(), pq: fmtPq() },
              out,
              `Cập nhật dist[${v}] = ${nd} và đẩy (${nd}, ${v}) vào pq.`
            );
          }
        }
      }

      out.push(String(dist[4]));
      pushStep(steps, 9, { "dist[4]": String(dist[4]), dist: fmtDist() }, out, `Hoàn tất Dijkstra! Khoảng cách ngắn nhất 1 → 4 là ${dist[4]}.`);
      return steps;
    },
  },
];
