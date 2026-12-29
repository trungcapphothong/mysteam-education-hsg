import { execFile } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { NextResponse } from "next/server";
import { getExamById, type ProblemSpec } from "@/lib/exam-bank";
import { loadThemisSampleTests, type LoadedTestCase } from "@/lib/exam-files";

const execFileAsync = promisify(execFile);

interface SubmitPayload {
  examId?: string;
  problemId?: string;
  language?: "python" | "cpp";
  code?: string;
  studentId?: string;
  studentName?: string;
  className?: string;
  requestAiReview?: boolean;
}

interface TestResult {
  name: string;
  status: "AC" | "WA" | "TLE" | "RE" | "CE" | "SKIPPED";
  runtimeMs: number;
  expectedPreview?: string;
  actualPreview?: string;
  error?: string;
}

function normalizeOutput(raw: string): string {
  return raw
    .trim()
    .split(/\r?\n/)
    .map((line) => line.trimEnd())
    .join("\n");
}

function truncatePreview(text: string, maxLen = 48): string {
  const flat = text.replace(/\s+/g, " ").trim();
  return flat.length > maxLen ? `${flat.slice(0, maxLen)}...` : flat;
}

async function runSingleCase(
  cmd: string,
  args: string[],
  cwd: string,
  input: string,
  timeoutMs: number
): Promise<{ stdout: string; runtimeMs: number; errorType?: "TLE" | "RE"; errorMsg?: string }> {
  const start = performance.now();
  return new Promise((resolve) => {
    const child = execFile(
      cmd,
      args,
      { cwd, timeout: timeoutMs, maxBuffer: 4 * 1024 * 1024 },
      (err, stdout, stderr) => {
        const runtimeMs = performance.now() - start;
        if (err) {
          const isTimeout = err.killed || (err as NodeJS.ErrnoException).code === "ETIMEDOUT";
          resolve({
            stdout: "",
            runtimeMs,
            errorType: isTimeout ? "TLE" : "RE",
            errorMsg: isTimeout
              ? `Vượt quá giới hạn thời gian (${timeoutMs} ms)`
              : truncatePreview(stderr || err.message, 120),
          });
          return;
        }
        resolve({ stdout, runtimeMs });
      }
    );

    if (child.stdin) {
      child.stdin.write(input);
      child.stdin.end();
    }
  });
}

async function executeCodeOnTests(
  problem: ProblemSpec,
  language: "python" | "cpp",
  code: string,
  tests: LoadedTestCase[]
): Promise<{ mode: "local-sandbox" | "static-only"; results: TestResult[] }> {
  const isVercelServerless = process.env.VERCEL === "1";
  const enableJudge =
    process.env.ENABLE_LOCAL_JUDGE === "true" ||
    (!isVercelServerless && process.env.ENABLE_LOCAL_JUDGE !== "false");
  if (!enableJudge) {
    return {
      mode: "static-only",
      results: tests.map((t) => ({
        name: t.name,
        status: "SKIPPED",
        runtimeMs: 0,
        error: "Đang chạy trên Vercel Serverless (AI Review & phân tích tĩnh sẵn sàng; chấm Python/C++ trực tiếp khả dụng khi chạy phòng máy/Themis 1.9).",
      })),
    };
  }

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "hsg-judge-"));
  try {
    let runCmd = "python3";
    let runArgs: string[] = [];
    const timeoutMs = language === "python" ? Math.round(problem.timeLimitPySec * 1000) : 1500;

    if (language === "python") {
      const pyFile = path.join(tmpDir, `${problem.id}.py`);
      fs.writeFileSync(pyFile, code, "utf-8");
      runCmd = "python3";
      runArgs = ["-I", pyFile];
    } else {
      const cppFile = path.join(tmpDir, `${problem.id}.cpp`);
      const binFile = path.join(tmpDir, problem.id);
      fs.writeFileSync(cppFile, code, "utf-8");
      try {
        await execFileAsync("g++", ["-O2", "-std=c++17", cppFile, "-o", binFile], {
          cwd: tmpDir,
          timeout: 8000,
        });
      } catch (compileErr: unknown) {
        const stderr =
          (compileErr as { stderr?: string; message?: string })?.stderr ||
          (compileErr as { message?: string })?.message ||
          "Lỗi biên dịch C++17";
        return {
          mode: "local-sandbox",
          results: tests.map((t) => ({
            name: t.name,
            status: "CE",
            runtimeMs: 0,
            error: truncatePreview(stderr, 140),
          })),
        };
      }
      runCmd = binFile;
      runArgs = [];
    }

    const results: TestResult[] = [];
    for (const tc of tests) {
      const run = await runSingleCase(runCmd, runArgs, tmpDir, tc.input, timeoutMs);
      if (run.errorType) {
        results.push({
          name: tc.name,
          status: run.errorType,
          runtimeMs: run.runtimeMs,
          error: run.errorMsg,
        });
        continue;
      }
      const actual = normalizeOutput(run.stdout);
      const expected = normalizeOutput(tc.expected);
      if (actual === expected) {
        results.push({
          name: tc.name,
          status: "AC",
          runtimeMs: run.runtimeMs,
        });
      } else {
        results.push({
          name: tc.name,
          status: "WA",
          runtimeMs: run.runtimeMs,
          expectedPreview: truncatePreview(expected),
          actualPreview: truncatePreview(actual),
        });
      }
    }
    return { mode: "local-sandbox", results };
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

function buildStaticFeedback(
  problem: ProblemSpec,
  language: "python" | "cpp",
  code: string,
  passed: number,
  total: number
): string {
  const tips: string[] = [];
  if (passed === total && total > 0) {
    tips.push(`Bài làm đã vượt qua ${passed}/${total} bộ test mẫu chuẩn Themis 1.9!`);
  } else {
    tips.push(`Hiện đạt ${passed}/${total} test mẫu. Hãy kiểm tra lại trường hợp biên và định dạng xuất.`);
  }

  if (language === "python") {
    if (!code.includes("sys.stdin")) {
      tips.push(
        "• Khuyến nghị Fast I/O: dùng sys.stdin.buffer.read().split() thay cho input() lặp nhiều lần để tránh TLE trên Themis 1.9."
      );
    } else {
      tips.push("• Tốt: Mã nguồn đã áp dụng Fast I/O với sys.stdin.");
    }
    if (code.includes("def ") && code.includes("recursion")) {
      tips.push("• Lưu ý: Trên đồ thị lớn N = 10^5, nên ưu tiên BFS lặp với deque thay vì đệ quy.");
    }
  } else {
    if (!code.includes("sync_with_stdio")) {
      tips.push("• C++17: Nên bổ sung ios::sync_with_stdio(false); cin.tie(nullptr); để tối ưu tốc độ nhập xuất.");
    }
  }

  tips.push(`• Độ phức tạp mục tiêu: ${problem.complexity}. Gợi ý trọng tâm: ${problem.hint}`);
  return tips.join("\n");
}

async function requestTroLyThayDiepReview(
  problem: ProblemSpec,
  language: "python" | "cpp",
  code: string,
  passed: number,
  total: number
): Promise<{ source: "ollama-qwen2.5-coder" | "static-analyzer"; model: string; feedback: string }> {
  const baseUrl = process.env.OLLAMA_BASE_URL;
  const apiKey = process.env.OLLAMA_API_KEY;
  const model = process.env.OLLAMA_MODEL || "qwen2.5-coder:7b";

  if (!baseUrl) {
    return {
      source: "static-analyzer",
      model,
      feedback: buildStaticFeedback(problem, language, code, passed, total),
    };
  }

  const prompt = [
    `Bạn là Trợ lý thầy Điệp (chuyên gia HSG Tin học 12 TP.HCM – chuẩn 120 phút 9763/KH-SGDĐT).`,
    `Hãy nhận xét ngắn gọn (tối đa 5 gạch đầu dòng tiếng Việt) bài nộp ${language.toUpperCase()} cho bài "${problem.title}" (${problem.themisCode}, độ phức tạp mục tiêu ${problem.complexity}).`,
    `Kết quả test mẫu: ${passed}/${total} test đạt.`,
    `Tập trung vào: (1) tính đúng đắn & độ phức tạp, (2) bẫy tràn số/TLE/Fast I/O trên Themis 1.9, (3) gợi ý cải tiến ngắn gọn.`,
    `Mã nguồn:\n\`\`\`${language}\n${code.slice(0, 4500)}\n\`\`\``,
  ].join("\n");

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 7000);
    const endpoint = `${baseUrl.replace(/\/+$/, "")}/api/chat/completions`;
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (apiKey) headers.Authorization = `Bearer ${apiKey}`;

    const res = await fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify({
        model,
        messages: [
          {
            role: "system",
            content:
              "Bạn là Trợ lý thầy Điệp – Python & HSG 12 (TT GDNN-GDTX Thủ Đức). Trả lời súc tích, chuẩn thuật toán, động viên học viên.",
          },
          { role: "user", content: prompt },
        ],
        temperature: 0.2,
        max_tokens: 400,
      }),
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (res.ok) {
      const json = await res.json();
      const text: string | undefined =
        json?.choices?.[0]?.message?.content || json?.message?.content || json?.response;
      if (text && text.trim()) {
        return { source: "ollama-qwen2.5-coder", model, feedback: text.trim() };
      }
    }
  } catch {
    // Fallback an toàn về bộ phân tích tĩnh khi cụm Home Server chưa bật
  }

  return {
    source: "static-analyzer",
    model,
    feedback: buildStaticFeedback(problem, language, code, passed, total),
  };
}

async function dispatchTmdXp(params: {
  studentId: string;
  studentName: string;
  className: string;
  problem: ProblemSpec;
  passed: number;
  total: number;
}): Promise<{ awardedXp: number; dispatched: boolean; message: string }> {
  const ratio = params.total > 0 ? params.passed / params.total : 0;
  if (ratio < 0.8) {
    return {
      awardedXp: 0,
      dispatched: false,
      message: "Cần đạt từ 80% bộ test mẫu trở lên để nhận thưởng TMD-XP.",
    };
  }

  const xpMap: Record<number, number> = { 1: 20, 2: 20, 3: 30, 4: 35, 5: 50 };
  const awardedXp = xpMap[params.problem.index] ?? 25;

  const allowedRaw = process.env.ALLOWED_CLASSES || "10A3,10A5,11A4,12A2,12T2,12T3";
  const allowedClasses = allowedRaw.split(",").map((c) => c.trim().toUpperCase());
  const normalizedClass = params.className.trim().toUpperCase();

  if (!allowedClasses.includes(normalizedClass)) {
    return {
      awardedXp,
      dispatched: false,
      message: `Lớp ${normalizedClass} không nằm trong danh sách ghi nhận tự động ALLOWED_CLASSES.`,
    };
  }

  const webhookUrl = process.env.N8N_WEBHOOK_URL;
  const webhookSecret = process.env.TMD_WEBHOOK_SECRET;
  if (!webhookUrl || !webhookSecret) {
    return {
      awardedXp,
      dispatched: false,
      message: `Đã tính +${awardedXp} TMD-XP cục bộ (chưa cấu hình N8N_WEBHOOK_URL / TMD_WEBHOOK_SECRET trên máy chủ).`,
    };
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-tmd-secret": webhookSecret,
      },
      body: JSON.stringify({
        student_id: params.studentId,
        student_name: params.studentName,
        class_name: normalizedClass,
        assistant_mode: "python-hsg12",
        action: `hsg12_ac_${params.problem.themisCode.toLowerCase()}`,
        xp: awardedXp,
      }),
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (res.ok) {
      return {
        awardedXp,
        dispatched: true,
        message: `Đã ghi nhận +${awardedXp} TMD-XP vào Google Sheets (tab TMD_XP_LOG) cho ${params.studentId}.`,
      };
    }
    return {
      awardedXp,
      dispatched: false,
      message: `Webhook n8n phản hồi mã HTTP ${res.status}; điểm +${awardedXp} TMD-XP được lưu tạm tại phiên.`,
    };
  } catch {
    return {
      awardedXp,
      dispatched: false,
      message: `Không thể kết nối n8n.thaydiep.pro; điểm +${awardedXp} TMD-XP sẽ đồng bộ lại sau.`,
    };
  }
}

export async function POST(req: Request) {
  let body: SubmitPayload;
  try {
    body = (await req.json()) as SubmitPayload;
  } catch {
    return NextResponse.json({ error: "Dữ liệu JSON không hợp lệ." }, { status: 400 });
  }

  const examId = body.examId?.trim() || "";
  const problemId = body.problemId?.trim() || "";
  const language: "python" | "cpp" = body.language === "cpp" ? "cpp" : "python";
  const code = typeof body.code === "string" ? body.code : "";

  if (!code.trim() || code.length > 64_000) {
    return NextResponse.json(
      { error: "Mã nguồn rỗng hoặc vượt quá giới hạn 64 KB." },
      { status: 400 }
    );
  }

  const exam = getExamById(examId);
  const problem = exam?.problems.find((p) => p.id === problemId);
  if (!exam || !problem) {
    return NextResponse.json({ error: "Không tìm thấy bộ đề hoặc bài toán yêu cầu." }, { status: 404 });
  }

  // Ưu tiên nạp 5 test đầu từ Themis workspace (Test01..Test05); fallback về ví dụ nhúng
  const themisTests = loadThemisSampleTests(problem.themisCode, problem.id, 5);
  const testSuite: LoadedTestCase[] =
    themisTests.length > 0
      ? themisTests
      : problem.samples.map((s, idx) => ({
          name: `Sample${String(idx + 1).padStart(2, "0")}`,
          input: s.input,
          expected: s.output,
        }));

  const execRes = await executeCodeOnTests(problem, language, code, testSuite);
  const total = execRes.results.length;
  const passed = execRes.results.filter((r) => r.status === "AC").length;

  let verdict = "WA";
  if (execRes.mode === "static-only") {
    verdict = "STATIC_REVIEW";
  } else if (passed === total && total > 0) {
    verdict = "AC";
  } else if (execRes.results.some((r) => r.status === "CE")) {
    verdict = "CE";
  } else if (execRes.results.some((r) => r.status === "TLE")) {
    verdict = "TLE";
  } else if (execRes.results.some((r) => r.status === "RE")) {
    verdict = "RE";
  }

  const estimatedScore = total > 0 ? Number(((passed / total) * problem.points).toFixed(2)) : 0;

  const aiReview =
    body.requestAiReview === false
      ? {
          source: "static-analyzer" as const,
          model: process.env.OLLAMA_MODEL || "qwen2.5-coder:7b",
          feedback: "Học viên đã tắt chế độ AI Review cho lần nộp này.",
        }
      : await requestTroLyThayDiepReview(problem, language, code, passed, total);

  const xpDispatch = await dispatchTmdXp({
    studentId: body.studentId?.trim() || "HSG12-GUEST",
    studentName: body.studentName?.trim() || "Học viên đội tuyển",
    className: body.className?.trim() || "12T2",
    problem,
    passed,
    total,
  });

  return NextResponse.json({
    ok: true,
    verdict,
    passed,
    total,
    estimatedScore,
    maxPoints: problem.points,
    executionMode: execRes.mode,
    testResults: execRes.results,
    aiReview,
    xpDispatch,
  });
}
