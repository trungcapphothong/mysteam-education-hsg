export interface SampleCase {
  name: string;
  input: string;
  output: string;
  explanation?: string;
}

export interface ProblemSpec {
  id: "BAI1" | "BAI2" | "BAI3" | "BAI4" | "BAI5";
  index: 1 | 2 | 3 | 4 | 5;
  themisCode: string;
  title: string;
  points: number;
  topic: string;
  complexity: string;
  timeLimitPySec: number;
  statement: string;
  inputFormat: string;
  outputFormat: string;
  subtasks: string[];
  samples: SampleCase[];
  hint: string;
}

export const EXAM_MODE = "5_PROBLEMS_20PTS" as const;
export const PROBLEM_WEIGHTS = {
  BAI1: 4.5,
  BAI2: 4.5,
  BAI3: 4.0,
  BAI4: 4.0,
  BAI5: 3.0,
} as const;

export interface ExamSet {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  isCapstone?: boolean;
  durationMinutes: 120;
  totalPoints: 20;
  problems: ProblemSpec[];
}

export const ALLOWED_CLASSES = ["12A2", "12T2", "12T3", "11A4", "10A5", "10A3"] as const;

export const EXAM_BANK: ExamSet[] = [
  {
    id: "de-01",
    code: "DE01",
    title: "Bộ đề số 01 – Nền tảng Sàng, Hai con trỏ & Đồ thị",
    subtitle: "Sàng nguyên tố · Two Pointers · DP Bảng 2 trạng thái · BFS Liên thông",
    durationMinutes: 120,
    totalPoints: 20,
    problems: [
      {
        id: "BAI1",
        index: 1,
        themisCode: "DE01_BAI1",
        title: "Số siêu nguyên tố mật mã",
        points: 4.5,
        topic: "Sàng Eratosthenes + Tổng chữ số + Prefix Sum",
        complexity: "O(M log log M + Q)",
        timeLimitPySec: 2.5,
        statement:
          "Một số nguyên dương p là số siêu nguyên tố mật mã nếu p là số nguyên tố và tổng các chữ số của p cũng là số nguyên tố. Cho Q truy vấn [L, R], đếm số lượng số siêu nguyên tố mật mã trong đoạn [L, R].",
        inputFormat: "Dòng 1: Q (1 ≤ Q ≤ 10^5). Q dòng sau: mỗi dòng gồm L, R (1 ≤ L ≤ R ≤ 10^6).",
        outputFormat: "Gồm Q dòng, mỗi dòng ghi kết quả truy vấn tương ứng.",
        subtasks: [
          "Subtask 1 (40% – Test01..08): Q ≤ 100, R ≤ 10^3",
          "Subtask 2 (30% – Test09..14): Q ≤ 10^3, R ≤ 10^5",
          "Subtask 3 (30% – Test15..20): Q ≤ 10^5, R ≤ 10^6",
        ],
        samples: [
          {
            name: "Ví dụ chuẩn",
            input: "3\n1 20\n20 30\n10 15",
            output: "5\n2\n1",
            explanation: "[1,20] có 2,3,5,7,11; [20,30] có 23,29; [10,15] có 11.",
          },
          {
            name: "Biên nhỏ",
            input: "2\n1 1\n2 7",
            output: "0\n4",
          },
        ],
        hint: "Sàng Eratosthenes bằng bytearray đến max(R), tính mảng dsum[i] = dsum[i//10] + i%10 rồi dựng mảng cộng dồn pref[i].",
      },
      {
        id: "BAI2",
        index: 2,
        themisCode: "DE01_BAI2",
        title: "Cặp chỉ số ổn định",
        points: 4.5,
        topic: "Sắp xếp + Hai con trỏ (Two Pointers)",
        complexity: "O(N log N)",
        timeLimitPySec: 2.5,
        statement:
          "Cho dãy N số nguyên A_1..A_N và số nguyên không âm K. Đếm số cặp chỉ số (i, j) với 1 ≤ i < j ≤ N thỏa mãn |A_i - A_j| ≤ K.",
        inputFormat: "Dòng 1: N, K (1 ≤ N ≤ 2·10^5, 0 ≤ K ≤ 10^9). Dòng 2: N số nguyên |A_i| ≤ 10^9.",
        outputFormat: "Một số nguyên duy nhất là số cặp thỏa mãn.",
        subtasks: [
          "Subtask 1 (40% – Test01..08): N ≤ 2000",
          "Subtask 2 (30% – Test09..14): N ≤ 2·10^4",
          "Subtask 3 (30% – Test15..20): N ≤ 2·10^5",
        ],
        samples: [
          {
            name: "Ví dụ chuẩn",
            input: "5 2\n1 5 3 4 2",
            output: "7",
          },
          {
            name: "K = 0 trùng lặp",
            input: "4 0\n5 5 5 1",
            output: "3",
          },
        ],
        hint: "Sắp xếp mảng tăng dần rồi trượt hai con trỏ l, r sao cho A[r] - A[l] ≤ K, cộng dồn (r - l).",
      },
      {
        id: "BAI3",
        index: 3,
        themisCode: "DE01_BAI3",
        title: "Hành trình robot thu năng lượng",
        points: 4.0,
        topic: "Quy hoạch động bảng 2 trạng thái (Rolling DP)",
        complexity: "O(M · N)",
        timeLimitPySec: 2.5,
        statement:
          "Robot đi từ (1,1) đến (M,N) trên lưới số nguyên A[M][N] (chỉ đi phải hoặc xuống). Robot được quyền chọn tối đa 1 ô trên đường đi để nhân đôi giá trị (2·A[i][j]). Tìm tổng năng lượng lớn nhất.",
        inputFormat: "Dòng 1: M, N (1 ≤ M, N ≤ 500). M dòng sau: mỗi dòng N số nguyên |A_ij| ≤ 10^9.",
        outputFormat: "Một số nguyên duy nhất là tổng năng lượng lớn nhất.",
        subtasks: [
          "Subtask 1 (30% – Test01..06): M, N ≤ 10",
          "Subtask 2 (30% – Test07..12): M, N ≤ 100, A_ij ≥ 0",
          "Subtask 3 (40% – Test13..20): M, N ≤ 500, |A_ij| ≤ 10^9",
        ],
        samples: [
          {
            name: "Ví dụ chuẩn",
            input: "2 3\n1 -5 4\n2 3 1",
            output: "10",
          },
          {
            name: "Ma trận toàn âm",
            input: "2 2\n-5 -2\n-1 -4",
            output: "-10",
          },
        ],
        hint: "Dùng 2 mảng 1D dp0[j] (chưa nhân đôi) và dp1[j] (đã nhân đôi 1 lần). Đáp án là max(dp0[N-1], dp1[N-1]).",
      },
      {
        id: "BAI4",
        index: 4,
        themisCode: "DE01_BAI4",
        title: "Mạng lưới trạm phát sóng Thủ Đức",
        points: 4.0,
        topic: "BFS liên thông & Đường đi ngắn nhất không trọng số",
        complexity: "O(N + M)",
        timeLimitPySec: 2.5,
        statement:
          "Cho đồ thị vô hướng N đỉnh, M cạnh và hai đỉnh S, T. Tính số thành phần liên thông C, kích thước thành phần lớn nhất MAX_SZ và độ dài đường đi ngắn nhất từ S đến T (hoặc -1 nếu không liên thông).",
        inputFormat: "Dòng 1: N, M, S, T (N ≤ 10^5, M ≤ 2·10^5). M dòng sau: u v.",
        outputFormat: "Một dòng ghi 3 số nguyên: C MAX_SZ DIST.",
        subtasks: [
          "Subtask 1 (30% – Test01..06): N ≤ 100, M ≤ 500",
          "Subtask 2 (30% – Test07..12): N ≤ 2000, M ≤ 10^4",
          "Subtask 3 (40% – Test13..20): N ≤ 10^5, M ≤ 2·10^5",
        ],
        samples: [
          {
            name: "Ví dụ chuẩn",
            input: "6 4 1 4\n1 2\n2 3\n3 4\n5 6",
            output: "2 4 3",
          },
          {
            name: "S = T, không cạnh",
            input: "3 0 2 2",
            output: "3 1 0",
          },
        ],
        hint: "Dùng BFS lặp với collections.deque (tránh DFS đệ quy gây tràn stack trên đường thẳng 10^5 đỉnh).",
      },
      {
        id: "BAI5",
        index: 5,
        themisCode: "DE01_BAI5",
        title: "Truy vấn tổng đoạn có cập nhật điểm (BIT)",
        points: 3.0,
        topic: "Cây Fenwick (Binary Indexed Tree – BIT)",
        complexity: "O((N + Q) log N)",
        timeLimitPySec: 2.5,
        statement:
          "Cho mảng N số nguyên A_1..A_N và Q truy vấn: '1 pos val' gán A[pos] = val; '2 l r' tính tổng A[l..r].",
        inputFormat: "Dòng 1: N, Q (N, Q ≤ 2·10^5). Dòng 2: N số nguyên |A_i| ≤ 10^9. Q dòng sau: truy vấn.",
        outputFormat: "Mỗi truy vấn loại 2 ghi kết quả trên một dòng.",
        subtasks: [
          "Subtask 1 (30% – Test01..06): N, Q ≤ 300",
          "Subtask 2 (30% – Test07..12): N, Q ≤ 10^4",
          "Subtask 3 (40% – Test13..20): N, Q ≤ 2·10^5",
        ],
        samples: [{ name: "Ví dụ chuẩn", input: "5 4\n1 2 3 4 5\n2 1 5\n1 3 10\n2 2 4\n2 1 5", output: "15\n16\n22" }],
        hint: "Khởi tạo cây Fenwick O(N); cập nhật điểm bằng diff = val - A[pos] và truy vấn prefix(r) - prefix(l-1).",
      },
    ],
  },
  {
    id: "de-02",
    code: "DE02",
    title: "Bộ đề số 02 – Xâu đối xứng, Tham lam, Knapsack & Dijkstra",
    subtitle: "Xâu đối xứng & GCD · Greedy Lịch trình · 0/1 Knapsack · Dijkstra đếm đường",
    durationMinutes: 120,
    totalPoints: 20,
    problems: [
      {
        id: "BAI1",
        index: 1,
        themisCode: "DE02_BAI1",
        title: "Mã đối xứng & Ước chung lớn nhất",
        points: 4.5,
        topic: "Bảng đếm tần suất 26 ký tự + Palindrome + GCD",
        complexity: "O(sum(|S|))",
        timeLimitPySec: 2.5,
        statement:
          "Cho T xâu chỉ gồm chữ cái thường. Với mỗi xâu, tìm độ dài lớn nhất L của xâu đối xứng ghép được từ các ký tự của xâu, và G là ước chung lớn nhất của các tần suất khác 0.",
        inputFormat: "Dòng 1: T (1 ≤ T ≤ 1000). T dòng sau: mỗi dòng 1 xâu S (tổng |S| ≤ 2·10^5).",
        outputFormat: "Gồm T dòng, mỗi dòng ghi L G.",
        subtasks: [
          "Subtask 1 (40% – Test01..08): T ≤ 20, |S| ≤ 100",
          "Subtask 2 (30% – Test09..14): T ≤ 200, sum(|S|) ≤ 2·10^4",
          "Subtask 3 (30% – Test15..20): T ≤ 1000, sum(|S|) ≤ 2·10^5",
        ],
        samples: [
          {
            name: "Ví dụ chuẩn",
            input: "2\nabccccdd\naabbcc",
            output: "7 1\n6 2",
          },
        ],
        hint: "Đếm tần suất 26 chữ cái: L = sum((f // 2) * 2) + (1 nếu có f lẻ); G = gcd toàn bộ các f > 0.",
      },
      {
        id: "BAI2",
        index: 2,
        themisCode: "DE02_BAI2",
        title: "Lập lịch hội thảo STEM",
        points: 4.5,
        topic: "Tham lam (Greedy – Activity Selection)",
        complexity: "O(N log N)",
        timeLimitPySec: 2.5,
        statement:
          "Cho N khoảng thời gian hội thảo [s_i, e_i). Chọn số lượng hội thảo nhiều nhất sao cho không có hai hội thảo nào trùng thời gian (cho phép e_i ≤ s_j).",
        inputFormat: "Dòng 1: N (1 ≤ N ≤ 2·10^5). N dòng sau: s_i e_i (0 ≤ s_i < e_i ≤ 10^9).",
        outputFormat: "Một số nguyên duy nhất là số hội thảo tối đa.",
        subtasks: [
          "Subtask 1 (40% – Test01..08): N ≤ 2000",
          "Subtask 2 (30% – Test09..14): N ≤ 2·10^4",
          "Subtask 3 (30% – Test15..20): N ≤ 2·10^5",
        ],
        samples: [
          {
            name: "Ví dụ chuẩn",
            input: "5\n1 4\n3 5\n0 6\n5 7\n8 9",
            output: "3",
          },
        ],
        hint: "Sắp xếp các cặp (e_i, s_i) theo e_i tăng dần và chọn tham lam mỗi khi s_i >= last_end.",
      },
      {
        id: "BAI3",
        index: 3,
        themisCode: "DE02_BAI3",
        title: "Balo thiết bị phòng Lab",
        points: 4.0,
        topic: "Quy hoạch động 0/1 Knapsack (Rolling Array 1D)",
        complexity: "O(N · W)",
        timeLimitPySec: 2.5,
        statement:
          "Có N thiết bị (w_i, v_i) và balo sức chứa W. Mỗi thiết bị chọn tối đa 1 lần. Tính tổng giá trị lớn nhất mang được.",
        inputFormat: "Dòng 1: N, W (N ≤ 200, W ≤ 10^4). N dòng sau: w_i v_i (v_i ≤ 10^9).",
        outputFormat: "Một số nguyên duy nhất là tổng giá trị lớn nhất.",
        subtasks: [
          "Subtask 1 (30% – Test01..06): N ≤ 18",
          "Subtask 2 (30% – Test07..12): N ≤ 100, W ≤ 1000",
          "Subtask 3 (40% – Test13..20): N ≤ 200, W ≤ 10^4, v_i ≤ 10^9",
        ],
        samples: [
          {
            name: "Ví dụ chuẩn",
            input: "3 8\n3 30\n4 50\n5 60",
            output: "90",
          },
        ],
        hint: "Dùng mảng dp[0..W], duyệt ngược c từ W về w_i để cập nhật dp[c] = max(dp[c], dp[c-w_i] + v_i).",
      },
      {
        id: "BAI4",
        index: 4,
        themisCode: "DE02_BAI4",
        title: "Đường giao hàng nhanh nhất",
        points: 4.0,
        topic: "Dijkstra Priority Queue + Đếm số đường đi ngắn nhất",
        complexity: "O((N + M) log N)",
        timeLimitPySec: 2.5,
        statement:
          "Cho đồ thị có hướng N đỉnh, M cạnh trọng số dương. Tìm độ dài đường đi ngắn nhất D từ 1 đến N và số lượng đường đi ngắn nhất đó modulo 10^9+7 (in -1 nếu không đi được).",
        inputFormat: "Dòng 1: N, M (N ≤ 10^5, M ≤ 2·10^5). M dòng sau: u v w (1 ≤ w ≤ 10^9).",
        outputFormat: "Ghi -1 hoặc D CNT.",
        subtasks: [
          "Subtask 1 (30% – Test01..06): N ≤ 100, M ≤ 500",
          "Subtask 2 (30% – Test07..12): N ≤ 2000, M ≤ 10^4",
          "Subtask 3 (40% – Test13..20): N ≤ 10^5, M ≤ 2·10^5",
        ],
        samples: [
          {
            name: "Ví dụ chuẩn",
            input: "4 5\n1 2 2\n1 3 2\n2 4 3\n3 4 3\n1 4 6",
            output: "5 2",
          },
        ],
        hint: "Trong Dijkstra: nếu nd < dist[v] thì đặt ways[v] = ways[u] và push heap; nếu nd == dist[v] chỉ cộng ways[v] = (ways[v] + ways[u]) % MOD.",
      },
      {
        id: "BAI5",
        index: 5,
        themisCode: "DE02_BAI5",
        title: "Khớp mẫu chuỗi tốc độ cao (KMP)",
        points: 3.0,
        topic: "Thuật toán Knuth-Morris-Pratt (KMP)",
        complexity: "O(|T| + |P|)",
        timeLimitPySec: 2.5,
        statement:
          "Cho chuỗi văn bản T và mẫu P (chữ cái thường). Đếm số lần xuất hiện của P trong T (cho phép gối nhau) và in vị trí đầu tiên, vị trí cuối cùng (1-indexed; in 0 -1 -1 nếu không có).",
        inputFormat: "Dòng 1: xâu T (|T| ≤ 2·10^5). Dòng 2: xâu P (|P| ≤ |T|).",
        outputFormat: "Một dòng ghi CNT FIRST LAST.",
        subtasks: [
          "Subtask 1 (30% – Test01..06): |T| ≤ 300",
          "Subtask 2 (30% – Test07..12): |T| ≤ 2·10^4",
          "Subtask 3 (40% – Test13..20): |T| ≤ 2·10^5",
        ],
        samples: [{ name: "Ví dụ chuẩn", input: "ababa\naba", output: "2 1 3" }],
        hint: "Dựng mảng tiền tố pi[] cho P rồi quét T; khi j == len(P), nhảy j = pi[j - 1] để bắt tiếp các mẫu gối nhau.",
      },
    ],
  },
  {
    id: "de-03",
    code: "DE03",
    title: "Bộ đề số 03 – Ước số, Prefix Sum, LCS & Minimax Path",
    subtitle: "Đồng dư & Ước số · Prefix Sum mod K · LCS Bit-Parallel · Minimax Path",
    durationMinutes: 120,
    totalPoints: 20,
    problems: [
      {
        id: "BAI1",
        index: 1,
        themisCode: "DE03_BAI1",
        title: "Tổng ước số & Đồng dư",
        points: 4.5,
        topic: "Sàng SPF / Sàng tổng ước số + Đồng dư 10^9+7",
        complexity: "O(M log log M + N log M)",
        timeLimitPySec: 2.5,
        statement:
          "Cho N số nguyên dương A_1..A_N và K. Tính S = (sum sigma(A_i)) mod (10^9+7) và số lượng phần tử có tổng các ước số dương sigma(A_i) chia hết cho K.",
        inputFormat: "Dòng 1: N, K (N ≤ 10^5, K ≤ 10^6). Dòng 2: N số nguyên dương A_i ≤ 10^6.",
        outputFormat: "Một dòng ghi S CNT.",
        subtasks: [
          "Subtask 1 (40% – Test01..08): N ≤ 1000, A_i ≤ 10^4",
          "Subtask 2 (30% – Test09..14): N ≤ 2·10^4, A_i ≤ 2·10^5",
          "Subtask 3 (30% – Test15..20): N ≤ 10^5, A_i ≤ 10^6",
        ],
        samples: [
          {
            name: "Ví dụ chuẩn",
            input: "4 3\n4 6 7 10",
            output: "45 2",
          },
        ],
        hint: "Sàng ước nguyên tố nhỏ nhất SPF đến max(A), tính sigma(x) bằng công thức nhân tính kết hợp dict cache.",
      },
      {
        id: "BAI2",
        index: 2,
        themisCode: "DE03_BAI2",
        title: "Đoạn con chia hết cho K",
        points: 4.5,
        topic: "Prefix Sum modulo K + Mảng vị trí đầu tiên",
        complexity: "O(N + K)",
        timeLimitPySec: 2.5,
        statement:
          "Cho mảng N số nguyên A_1..A_N (có thể âm) và K. Đếm số đoạn con liên tiếp có tổng chia hết cho K và tìm độ dài lớn nhất của một đoạn con như vậy (0 nếu không có).",
        inputFormat: "Dòng 1: N, K (N, K ≤ 2·10^5). Dòng 2: N số nguyên |A_i| ≤ 10^9.",
        outputFormat: "Một dòng ghi CNT MAX_LEN.",
        subtasks: [
          "Subtask 1 (40% – Test01..08): N ≤ 2000",
          "Subtask 2 (30% – Test09..14): N ≤ 2·10^4, A_i ≥ 0",
          "Subtask 3 (30% – Test15..20): N ≤ 2·10^5, |A_i| ≤ 10^9",
        ],
        samples: [
          {
            name: "Ví dụ chuẩn",
            input: "5 3\n1 2 3 -3 6",
            output: "10 5",
          },
        ],
        hint: "Lưu freq[r] và first_pos[r] cho số dư tiền tố r = pref % K (khởi tạo freq[0] = 1, first_pos[0] = 0).",
      },
      {
        id: "BAI3",
        index: 3,
        themisCode: "DE03_BAI3",
        title: "Chuỗi gen tương đồng",
        points: 4.0,
        topic: "Quy hoạch động LCS (Rolling 1D / Bit-Parallel)",
        complexity: "O(|X|·|Y|/64)",
        timeLimitPySec: 2.5,
        statement:
          "Cho hai xâu chữ cái in hoa X và Y (1 ≤ |X|, |Y| ≤ 2000). Tìm độ dài xâu con chung dài nhất (LCS) của X và Y.",
        inputFormat: "Dòng 1: xâu X. Dòng 2: xâu Y.",
        outputFormat: "Một số nguyên duy nhất là độ dài LCS.",
        subtasks: [
          "Subtask 1 (30% – Test01..06): |X|, |Y| ≤ 20",
          "Subtask 2 (30% – Test07..12): |X|, |Y| ≤ 300",
          "Subtask 3 (40% – Test13..20): |X|, |Y| ≤ 2000",
        ],
        samples: [
          {
            name: "Ví dụ chuẩn",
            input: "AGGTAB\nGXTXAYB",
            output: "4",
          },
        ],
        hint: "Trên Python 3, kỹ thuật Bit-Parallel LCS (dp = x & ~(x - ((dp << 1) | 1))) chạy cực nhanh < 0.03s cho N = 2000.",
      },
      {
        id: "BAI4",
        index: 4,
        themisCode: "DE03_BAI4",
        title: "Tuyến cáp chịu tải cực tiểu",
        points: 4.0,
        topic: "Minimax Path (Kruskal DSU / Modified Dijkstra)",
        complexity: "O(M log M)",
        timeLimitPySec: 2.5,
        statement:
          "Cho đồ thị vô hướng có trọng số N đỉnh, M cạnh và 2 đỉnh S, T. Tìm đường đi từ S đến T sao cho cạnh lớn nhất trên đường đi là nhỏ nhất có thể (0 nếu S=T, -1 nếu không liên thông).",
        inputFormat: "Dòng 1: N, M, S, T (N ≤ 10^5, M ≤ 2·10^5). M dòng sau: u v w (w ≤ 10^9).",
        outputFormat: "Một số nguyên duy nhất.",
        subtasks: [
          "Subtask 1 (30% – Test01..06): N ≤ 100, M ≤ 500",
          "Subtask 2 (30% – Test07..12): N ≤ 2000, M ≤ 10^4",
          "Subtask 3 (40% – Test13..20): N ≤ 10^5, M ≤ 2·10^5",
        ],
        samples: [
          {
            name: "Ví dụ chuẩn",
            input: "4 4 1 4\n1 2 5\n2 4 6\n1 3 3\n3 4 4",
            output: "4",
          },
        ],
        hint: "Sắp xếp cạnh tăng dần theo trọng số rồi gộp dần bằng DSU; dừng ngay khi find(S) == find(T).",
      },
      {
        id: "BAI5",
        index: 5,
        themisCode: "DE03_BAI5",
        title: "Truy vấn cực tiểu đoạn có cập nhật (Segment Tree)",
        points: 3.0,
        topic: "Cây phân đoạn lặp (Iterative Segment Tree – RMQ)",
        complexity: "O((N + Q) log N)",
        timeLimitPySec: 2.5,
        statement:
          "Cho mảng N số nguyên A_1..A_N và Q truy vấn: '1 pos val' gán A[pos] = val; '2 l r' tìm min(A[l..r]).",
        inputFormat: "Dòng 1: N, Q (N, Q ≤ 2·10^5). Dòng 2: N số nguyên |A_i| ≤ 10^9. Q dòng sau: truy vấn.",
        outputFormat: "Mỗi truy vấn loại 2 ghi giá trị nhỏ nhất trên một dòng.",
        subtasks: [
          "Subtask 1 (30% – Test01..06): N, Q ≤ 300",
          "Subtask 2 (30% – Test07..12): N, Q ≤ 10^4",
          "Subtask 3 (40% – Test13..20): N, Q ≤ 2·10^5",
        ],
        samples: [{ name: "Ví dụ chuẩn", input: "5 4\n5 2 8 1 9\n2 1 5\n1 4 7\n2 2 5\n2 3 5", output: "1\n2\n7" }],
        hint: "Dùng Iterative Segment Tree mảng 2*size (khử đệ quy hoàn toàn) để đạt tốc độ cao trên Python 3.",
      },
    ],
  },
  {
    id: "de-04",
    code: "DE04",
    title: "Bộ đề số 04 – Lũy thừa nhanh, Sliding Window, Chia kẹo & 2 phía",
    subtitle: "Lũy thừa nhanh · Sliding Window · Chia kẹo Bitset DP · Tô màu 2 phía",
    durationMinutes: 120,
    totalPoints: 20,
    problems: [
      {
        id: "BAI1",
        index: 1,
        themisCode: "DE04_BAI1",
        title: "Mã hóa lũy thừa nhanh",
        points: 4.5,
        topic: "Lũy thừa nhị phân (Binary Exponentiation)",
        complexity: "O(Q log b)",
        timeLimitPySec: 2.5,
        statement:
          "Cho Q truy vấn gồm ba số nguyên a, b, m. Tính a^b mod m (quy ước 0^0 = 1).",
        inputFormat: "Dòng 1: Q (Q ≤ 10^5). Q dòng sau: a b m (0 ≤ a, b ≤ 10^18, 1 ≤ m ≤ 10^9).",
        outputFormat: "Gồm Q dòng, mỗi dòng ghi a^b mod m.",
        subtasks: [
          "Subtask 1 (40% – Test01..08): Q ≤ 100, b ≤ 10^5",
          "Subtask 2 (30% – Test09..14): Q ≤ 10^4, a, b ≤ 10^9",
          "Subtask 3 (30% – Test15..20): Q ≤ 10^5, a, b ≤ 10^18, m ≤ 10^9",
        ],
        samples: [
          {
            name: "Ví dụ chuẩn",
            input: "4\n2 10 1000\n3 0 7\n0 0 5\n5 3 1",
            output: "24\n1\n1\n0",
          },
        ],
        hint: "Trong Python 3, hàm pow(a, b, m) viết bằng C cực nhanh và xử lý chuẩn cả 0^0 và m = 1.",
      },
      {
        id: "BAI2",
        index: 2,
        themisCode: "DE04_BAI2",
        title: "Cửa sổ năng lượng tối ưu",
        points: 4.5,
        topic: "Cửa sổ trượt (Sliding Window) trên dãy dương",
        complexity: "O(N)",
        timeLimitPySec: 2.5,
        statement:
          "Cho mảng N số nguyên dương A_1..A_N và S. Tìm độ dài nhỏ nhất MIN_LEN của đoạn con liên tiếp có tổng ≥ S (0 nếu không có) và đếm số đoạn con liên tiếp CNT_LE có tổng ≤ S.",
        inputFormat: "Dòng 1: N, S (N ≤ 2·10^5, S ≤ 10^15). Dòng 2: N số nguyên dương A_i ≤ 10^9.",
        outputFormat: "Một dòng ghi MIN_LEN CNT_LE.",
        subtasks: [
          "Subtask 1 (40% – Test01..08): N ≤ 2000",
          "Subtask 2 (30% – Test09..14): N ≤ 2·10^4",
          "Subtask 3 (30% – Test15..20): N ≤ 2·10^5, S ≤ 10^15",
        ],
        samples: [
          {
            name: "Ví dụ chuẩn",
            input: "5 7\n2 3 1 2 4",
            output: "3 12",
          },
        ],
        hint: "Chạy hai lượt cửa sổ trượt O(N): lượt 1 thu hẹp khi cur >= S; lượt 2 thu hẹp khi cur > S rồi cộng (r - l + 1).",
      },
      {
        id: "BAI3",
        index: 3,
        themisCode: "DE04_BAI3",
        title: "Chia gói học bổng cân bằng",
        points: 4.0,
        topic: "Subset Sum DP tối ưu Bitset",
        complexity: "O(N · Sum / 64)",
        timeLimitPySec: 2.5,
        statement:
          "Chia N gói học bổng giá trị A_1..A_N thành 2 nhóm sao cho độ chênh lệch tuyệt đối tổng giá trị hai nhóm là nhỏ nhất. In độ chênh lệch nhỏ nhất và tổng nhóm nhỏ hơn.",
        inputFormat: "Dòng 1: N (N ≤ 200). Dòng 2: N số nguyên dương A_i ≤ 500 (tổng ≤ 50000).",
        outputFormat: "Một dòng ghi DIFF SMALLER_SUM.",
        subtasks: [
          "Subtask 1 (30% – Test01..06): N ≤ 20",
          "Subtask 2 (30% – Test07..12): N ≤ 100, sum ≤ 5000",
          "Subtask 3 (40% – Test13..20): N ≤ 200, sum ≤ 50000",
        ],
        samples: [
          {
            name: "Ví dụ chuẩn",
            input: "4\n3 1 4 2",
            output: "0 5",
          },
        ],
        hint: "Python bitmask: dp = 1; với mỗi x: dp = (dp | (dp << x)) & mask; best = dp.bit_length() - 1.",
      },
      {
        id: "BAI4",
        index: 4,
        themisCode: "DE04_BAI4",
        title: "Phân nhóm đối kháng",
        points: 4.0,
        topic: "Kiểm tra đồ thị hai phía (BFS 2-Coloring)",
        complexity: "O(N + M)",
        timeLimitPySec: 2.5,
        statement:
          "Kiểm tra xem đồ thị vô hướng N đỉnh, M cạnh có thể tô 2 màu hay không. Nếu không ghi NO; nếu có ghi YES ở dòng 1 và số đỉnh tối đa ở nhóm đông hơn ở dòng 2.",
        inputFormat: "Dòng 1: N, M (N ≤ 10^5, M ≤ 2·10^5). M dòng sau: u v.",
        outputFormat: "NO hoặc YES kèm số đỉnh tối đa ở dòng 2.",
        subtasks: [
          "Subtask 1 (30% – Test01..06): N ≤ 100, M ≤ 500",
          "Subtask 2 (30% – Test07..12): N ≤ 2000, M ≤ 10^4",
          "Subtask 3 (40% – Test13..20): N ≤ 10^5, M ≤ 2·10^5",
        ],
        samples: [
          {
            name: "Ví dụ chuẩn",
            input: "5 3\n1 2\n2 3\n4 5",
            output: "YES\n3",
          },
        ],
        hint: "BFS tô 2 màu 0/1 trên từng thành phần liên thông; nếu gặp cạnh cùng màu thì NO, ngược lại cộng max(c0, c1).",
      },
      {
        id: "BAI5",
        index: 5,
        themisCode: "DE04_BAI5",
        title: "Đếm số cặp nghịch thế (Fenwick Tree)",
        points: 3.0,
        topic: "Nén tọa độ + Cây Fenwick (Inversion Count)",
        complexity: "O(N log N)",
        timeLimitPySec: 2.5,
        statement:
          "Cho mảng N số nguyên A_1..A_N. Đếm số cặp chỉ số (i, j) với 1 ≤ i < j ≤ N thỏa mãn A_i > A_j.",
        inputFormat: "Dòng 1: N (N ≤ 2·10^5). Dòng 2: N số nguyên |A_i| ≤ 10^9.",
        outputFormat: "Một số nguyên duy nhất là số cặp nghịch thế.",
        subtasks: [
          "Subtask 1 (30% – Test01..06): N ≤ 200",
          "Subtask 2 (30% – Test07..12): N ≤ 10^4",
          "Subtask 3 (40% – Test13..20): N ≤ 2·10^5",
        ],
        samples: [{ name: "Ví dụ chuẩn", input: "5\n3 1 4 5 2", output: "4" }],
        hint: "Nén tọa độ A về hạng 1..M; duyệt từng phần tử x (hạng r), cộng (seen - bit.sum(r)) rồi cập nhật bit.add(r, 1).",
      },
    ],
  },
  {
    id: "de-05",
    code: "DE05",
    title: "Bộ đề số 05 – Chuỗi đếm, Chặt nhị phân, DP 2D & Kruskal",
    subtitle: "Mảng đếm & Chuỗi · Chặt nhị phân kết quả · DP 2D vật cản · Kruskal/DSU",
    durationMinutes: 120,
    totalPoints: 20,
    problems: [
      {
        id: "BAI1",
        index: 1,
        themisCode: "DE05_BAI1",
        title: "Chuẩn hóa mật khẩu & Tần suất",
        points: 4.5,
        topic: "Mảng đếm ASCII 128 + Sliding Window độ dài K",
        complexity: "O(N)",
        timeLimitPySec: 2.5,
        statement:
          "Cho xâu S dài N (chữ cái + chữ số) và K. Tìm ký tự xuất hiện nhiều nhất BEST_CHAR (ưu tiên ASCII nhỏ nhất), số lần MAX_FREQ và số xâu con liên tiếp độ dài K gồm toàn ký tự đôi một phân biệt.",
        inputFormat: "Dòng 1: N, K (1 ≤ K ≤ N ≤ 2·10^5). Dòng 2: xâu S.",
        outputFormat: "Một dòng ghi BEST_CHAR MAX_FREQ DISTINCT_K.",
        subtasks: [
          "Subtask 1 (40% – Test01..08): N ≤ 2000",
          "Subtask 2 (30% – Test09..14): N ≤ 2·10^4, K ≤ 26",
          "Subtask 3 (30% – Test15..20): N ≤ 2·10^5, 1 ≤ K ≤ N",
        ],
        samples: [
          {
            name: "Ví dụ chuẩn",
            input: "7 3\nabacaba",
            output: "a 4 2",
          },
        ],
        hint: "Nếu K > 62 thì DISTINCT_K = 0; ngược lại trượt cửa sổ độ dài K với mảng đếm 128 phần tử.",
      },
      {
        id: "BAI2",
        index: 2,
        themisCode: "DE05_BAI2",
        title: "Phân bổ máy chủ xử lý",
        points: 4.5,
        topic: "Chặt nhị phân trên kết quả (Binary Search on Answer)",
        complexity: "O(N log(sum A))",
        timeLimitPySec: 2.5,
        statement:
          "Chia dãy N tác vụ A_1..A_N thành tối đa K đoạn liên tiếp sao cho tổng lớn nhất trong các đoạn là nhỏ nhất có thể.",
        inputFormat: "Dòng 1: N, K (1 ≤ K ≤ N ≤ 2·10^5). Dòng 2: N số nguyên dương A_i ≤ 10^9.",
        outputFormat: "Một số nguyên duy nhất.",
        subtasks: [
          "Subtask 1 (40% – Test01..08): N ≤ 200, K ≤ 20",
          "Subtask 2 (30% – Test09..14): N ≤ 2·10^4, A_i ≤ 10^4",
          "Subtask 3 (30% – Test15..20): N ≤ 2·10^5, A_i ≤ 10^9",
        ],
        samples: [
          {
            name: "Ví dụ chuẩn",
            input: "5 3\n7 2 5 10 8",
            output: "14",
          },
        ],
        hint: "Chặt nhị phân trên [max(A), sum(A)] với hàm kiểm tra tham lam đếm số đoạn cần thiết <= K.",
      },
      {
        id: "BAI3",
        index: 3,
        themisCode: "DE05_BAI3",
        title: "Đếm đường đi tránh chướng ngại vật",
        points: 4.0,
        topic: "Quy hoạch động 2D Rolling Array mod 10^9+7",
        complexity: "O(M · N)",
        timeLimitPySec: 2.5,
        statement:
          "Cho lưới M×N gồm ô trống '.' và vật cản '#'. Đếm số đường đi từ (1,1) đến (M,N) chỉ đi sang phải hoặc xuống dưới, modulo 10^9+7.",
        inputFormat: "Dòng 1: M, N (1 ≤ M, N ≤ 1000). M dòng sau: mỗi dòng N ký tự '.' hoặc '#'.",
        outputFormat: "Một số nguyên duy nhất là số đường đi modulo 10^9+7.",
        subtasks: [
          "Subtask 1 (30% – Test01..06): M, N ≤ 15",
          "Subtask 2 (30% – Test07..12): M, N ≤ 200",
          "Subtask 3 (40% – Test13..20): M, N ≤ 1000",
        ],
        samples: [
          {
            name: "Ví dụ chuẩn",
            input: "3 3\n...\n.#.\n...",
            output: "2",
          },
        ],
        hint: "Dùng mảng 1D dp[0..N-1]: nếu ô là '#' thì đặt dp[j] = 0, ngược lại dp[j] = (dp[j] + dp[j-1]) % MOD.",
      },
      {
        id: "BAI4",
        index: 4,
        themisCode: "DE05_BAI4",
        title: "Kết nối mạng cáp quang liên trường",
        points: 4.0,
        topic: "Cây khung nhỏ nhất Kruskal + DSU",
        complexity: "O(M log M)",
        timeLimitPySec: 2.5,
        statement:
          "Tìm cây khung nhỏ nhất (MST) của đồ thị vô hướng N đỉnh, M cạnh. Nếu không liên thông in -1; ngược lại in TOTAL_COST và cạnh lớn nhất MAX_EDGE trong MST (0 0 nếu N=1).",
        inputFormat: "Dòng 1: N, M (N ≤ 10^5, M ≤ 2·10^5). M dòng sau: u v w (w ≤ 10^9).",
        outputFormat: "Ghi -1 hoặc TOTAL_COST MAX_EDGE.",
        subtasks: [
          "Subtask 1 (30% – Test01..06): N ≤ 100, M ≤ 500",
          "Subtask 2 (30% – Test07..12): N ≤ 2000, M ≤ 10^4",
          "Subtask 3 (40% – Test13..20): N ≤ 10^5, M ≤ 2·10^5",
        ],
        samples: [
          {
            name: "Ví dụ chuẩn",
            input: "4 5\n1 2 1\n2 3 4\n1 3 3\n3 4 2\n2 4 5",
            output: "6 3",
          },
        ],
        hint: "Kruskal + DSU nén đường đi & gộp theo kích thước; cạnh cuối cùng thêm vào MST chính là MAX_EDGE.",
      },
      {
        id: "BAI5",
        index: 5,
        themisCode: "DE05_BAI5",
        title: "Liên thông động & Kích thước nhóm (Online DSU)",
        points: 3.0,
        topic: "Disjoint Set Union (DSU) truy vấn trực tuyến",
        complexity: "O(Q alpha(N))",
        timeLimitPySec: 2.5,
        statement:
          "Cho N máy tính ban đầu rời rạc và Q thao tác: '1 u v' nối u-v; '2 u v' in YES/NO nếu u,v cùng mạng; '3 u' in kích thước nhóm chứa u.",
        inputFormat: "Dòng 1: N, Q (N, Q ≤ 2·10^5). Q dòng sau: thao tác loại 1, 2 hoặc 3.",
        outputFormat: "Với mỗi truy vấn loại 2 hoặc 3, ghi kết quả trên một dòng.",
        subtasks: [
          "Subtask 1 (30% – Test01..06): N, Q ≤ 400",
          "Subtask 2 (30% – Test07..12): N, Q ≤ 15000",
          "Subtask 3 (40% – Test13..20): N, Q ≤ 2·10^5",
        ],
        samples: [{ name: "Ví dụ chuẩn", input: "5 5\n1 1 2\n1 2 3\n2 1 3\n2 1 4\n3 2", output: "YES\nNO\n3" }],
        hint: "Cài DSU không đệ quy với Path Compression (parent[x] = parent[parent[x]]) và mảng size[root].",
      },
    ],
  },
  {
    id: "de-06-thi-thu-tong-hop",
    code: "DE06",
    title: "Đề thi thử Tổng hợp số 06 – Chuẩn ngày thi 26/01/2027",
    subtitle: "Đề phân hóa Giải Nhất–Nhì–Ba · Nguyên tố đảo · Binary Search · BIT LIS · Dijkstra 2 tầng",
    isCapstone: true,
    durationMinutes: 120,
    totalPoints: 20,
    problems: [
      {
        id: "BAI1",
        index: 1,
        themisCode: "DE06_BAI1",
        title: "Mật mã nguyên tố đối xứng",
        points: 4.5,
        topic: "Sàng nguyên tố + Đảo chữ số + Prefix Sum",
        complexity: "O(M log log M + Q)",
        timeLimitPySec: 2.5,
        statement:
          "Cho Q truy vấn [L, R]. Đếm số lượng số nguyên tố p trong [L, R] sao cho số đảo ngược các chữ số của p cũng là số nguyên tố.",
        inputFormat: "Dòng 1: Q (Q ≤ 10^5). Q dòng sau: L, R (1 ≤ L ≤ R ≤ 10^6).",
        outputFormat: "Gồm Q dòng ghi kết quả từng truy vấn.",
        subtasks: [
          "Subtask 1 (40% – Test01..08): Q ≤ 100, R ≤ 10^3",
          "Subtask 2 (30% – Test09..14): Q ≤ 10^3, R ≤ 10^5",
          "Subtask 3 (30% – Test15..20): Q ≤ 10^5, R ≤ 10^6",
        ],
        samples: [
          {
            name: "Ví dụ chuẩn",
            input: "2\n1 20\n20 40",
            output: "7\n2",
          },
        ],
        hint: "Chú ý giới hạn sàng phải bao phủ được cả số đảo ngược (tối đa 10^6) ngay cả khi max(R) nhỏ.",
      },
      {
        id: "BAI2",
        index: 2,
        themisCode: "DE06_BAI2",
        title: "Trạm sạc xe điện thông minh",
        points: 4.5,
        topic: "Sắp xếp + Chặt nhị phân khoảng cách lớn nhất",
        complexity: "O(N log(max X))",
        timeLimitPySec: 2.5,
        statement:
          "Chọn K điểm trong N tọa độ X_1..X_N để đặt trạm sạc sao cho khoảng cách nhỏ nhất giữa hai trạm sạc bất kỳ là lớn nhất có thể.",
        inputFormat: "Dòng 1: N, K (2 ≤ K ≤ N ≤ 2·10^5). Dòng 2: N tọa độ 0 ≤ X_i ≤ 10^9.",
        outputFormat: "Một số nguyên duy nhất.",
        subtasks: [
          "Subtask 1 (40% – Test01..08): N ≤ 2000, X_i ≤ 10^4",
          "Subtask 2 (30% – Test09..14): N ≤ 2·10^4, X_i ≤ 10^7",
          "Subtask 3 (30% – Test15..20): N ≤ 2·10^5, X_i ≤ 10^9",
        ],
        samples: [
          {
            name: "Ví dụ chuẩn",
            input: "5 3\n1 2 8 4 9",
            output: "3",
          },
        ],
        hint: "Sắp xếp tọa độ tăng dần rồi chặt nhị phân dist trên [0, X[N-1] - X[0]] với kiểm tra đặt trạm tham lam.",
      },
      {
        id: "BAI3",
        index: 3,
        themisCode: "DE06_BAI3",
        title: "Dãy con tăng chặt cực đại",
        points: 4.0,
        topic: "Nén tọa độ + Fenwick Tree (LIS & Max-Sum IS)",
        complexity: "O(N log N)",
        timeLimitPySec: 2.5,
        statement:
          "Cho dãy N số nguyên dương A_1..A_N. Tìm đồng thời độ dài dãy con tăng chặt dài nhất MAX_LEN và tổng lớn nhất MAX_SUM của một dãy con tăng chặt bất kỳ.",
        inputFormat: "Dòng 1: N (1 ≤ N ≤ 10^5). Dòng 2: N số nguyên dương A_i ≤ 10^9.",
        outputFormat: "Một dòng ghi MAX_LEN MAX_SUM.",
        subtasks: [
          "Subtask 1 (30% – Test01..06): N ≤ 20",
          "Subtask 2 (30% – Test07..12): N ≤ 2000 (DP O(N^2))",
          "Subtask 3 (40% – Test13..20): N ≤ 10^5 (BIT O(N log N) – Phân hóa Giải Nhất)",
        ],
        samples: [
          {
            name: "Ví dụ 1",
            input: "6\n10 2 3 4 5 1",
            output: "4 14",
          },
          {
            name: "Ví dụ 2 (khác dãy tối ưu)",
            input: "4\n100 1 2 3",
            output: "3 100",
          },
        ],
        hint: "Nén tọa độ các phần tử về hạng 1..M rồi duy trì 2 cây Fenwick lấy max tiền tố [1..r-1] cho độ dài và tổng.",
      },
      {
        id: "BAI4",
        index: 4,
        themisCode: "DE06_BAI4",
        title: "Hành lang an toàn một vé giảm nửa",
        points: 4.0,
        topic: "Dijkstra đồ thị trạng thái 2 tầng (dist[u][0/1])",
        complexity: "O((N + M) log N)",
        timeLimitPySec: 2.5,
        statement:
          "Cho đồ thị có hướng N đỉnh, M cạnh trọng số dương. Tìm chi phí nhỏ nhất từ 1 đến N biết được dùng tối đa 1 lần giảm một nửa chi phí (w // 2) cho đúng 1 cạnh trên đường đi (-1 nếu không đi được).",
        inputFormat: "Dòng 1: N, M (N ≤ 10^5, M ≤ 2·10^5). M dòng sau: u v w (1 ≤ w ≤ 10^9).",
        outputFormat: "Một số nguyên duy nhất.",
        subtasks: [
          "Subtask 1 (30% – Test01..06): N ≤ 100, M ≤ 500",
          "Subtask 2 (30% – Test07..12): N ≤ 2000, M ≤ 10^4",
          "Subtask 3 (40% – Test13..20): N ≤ 10^5, M ≤ 2·10^5",
        ],
        samples: [
          {
            name: "Ví dụ chuẩn",
            input: "3 4\n1 2 3\n2 3 1\n1 3 7\n2 1 5",
            output: "2",
          },
        ],
        hint: "Mã hóa trạng thái (u << 1) | used (used = 0 chưa dùng vé, used = 1 đã dùng vé) rồi chạy Dijkstra với heapq.",
      },
      {
        id: "BAI5",
        index: 5,
        themisCode: "DE06_BAI5",
        title: "Bộ máy gợi ý từ khóa tốc độ cao (Trie)",
        points: 3.0,
        topic: "Cây tiền tố (Prefix Trie)",
        complexity: "O(sum(|W|) + sum(|P|))",
        timeLimitPySec: 2.5,
        statement:
          "Cho N từ khóa và Q truy vấn tiền tố P (chữ cái thường, tổng độ dài ≤ 3·10^5). Với mỗi P, in số lượng từ bắt đầu bằng P và độ dài lớn nhất trong các từ đó (0 0 nếu không khớp).",
        inputFormat: "Dòng 1: N, Q. N dòng sau: từ khóa W_i. Q dòng sau: tiền tố P_j.",
        outputFormat: "Gồm Q dòng, mỗi dòng ghi CNT MAX_LEN.",
        subtasks: [
          "Subtask 1 (30% – Test01..06): N, Q ≤ 100",
          "Subtask 2 (30% – Test07..12): N, Q ≤ 5000",
          "Subtask 3 (40% – Test13..20): Tổng độ dài ≤ 3·10^5",
        ],
        samples: [{ name: "Ví dụ chuẩn", input: "4 3\npython\npycharm\npascal\npytorch\npy\npa\ncpp", output: "3 7\n1 6\n0 0" }],
        hint: "Dựng Trie lưu cnt[u] và max_len[u] dọc đường đi khi chèn từng từ khóa; truy vấn tiền tố chỉ tốn O(|P|).",
      },
    ],
  },
];

export function getExamById(examId: string): ExamSet | undefined {
  return EXAM_BANK.find((exam) => exam.id === examId);
}

export function getStarterCode(problemId: string, language: "python" | "cpp"): string {
  if (language === "python") {
    return `import os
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
    data, use_file = read_tokens("${problemId}.INP")
    if not data:
        return
    # Viết thuật toán giải ${problemId} tại đây
    ans = ""
    write_output("${problemId}.OUT", f"{ans}\\n", use_file)


if __name__ == "__main__":
    solve()
`;
  }
  return `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    if (ifstream("${problemId}.INP").good()) {
        freopen("${problemId}.INP", "r", stdin);
        freopen("${problemId}.OUT", "w", stdout);
    }

    // Viết thuật toán giải ${problemId} tại đây

    return 0;
}
`;
}
