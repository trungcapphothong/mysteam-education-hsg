"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Cpu,
  Eye,
  EyeOff,
  Play,
  RotateCcw,
  Send,
  Sparkles,
  XCircle,
} from "lucide-react";
import {
  ALLOWED_CLASSES,
  type ExamSet,
  getStarterCode,
} from "@/lib/exam-bank";
import type { ReferenceSolutions } from "@/lib/exam-files";

interface TestCaseResult {
  name: string;
  status: "AC" | "WA" | "TLE" | "RE" | "CE" | "SKIPPED";
  runtimeMs: number;
  expectedPreview?: string;
  actualPreview?: string;
  error?: string;
}

interface SubmitResponse {
  ok: boolean;
  verdict: string;
  passed: number;
  total: number;
  estimatedScore: number;
  maxPoints: number;
  executionMode: "local-sandbox" | "static-only";
  testResults: TestCaseResult[];
  aiReview: {
    source: "ollama-qwen2.5-coder" | "static-analyzer";
    model: string;
    feedback: string;
  };
  xpDispatch: {
    awardedXp: number;
    dispatched: boolean;
    message: string;
  };
}

interface ExamWorkspaceProps {
  exam: ExamSet;
  referenceSolutions: Record<string, ReferenceSolutions>;
}

function formatTimer(sec: number): string {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return [h, m, s].map((v) => String(v).padStart(2, "0")).join(":");
}

export function ExamWorkspace({ exam, referenceSolutions }: ExamWorkspaceProps) {
  const [activeProblemIdx, setActiveProblemIdx] = useState<number>(0);
  const [language, setLanguage] = useState<"python" | "cpp">("python");
  const [codeByKey, setCodeByKey] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    for (const p of exam.problems) {
      init[`${p.id}:python`] = getStarterCode(p.id, "python");
      init[`${p.id}:cpp`] = getStarterCode(p.id, "cpp");
    }
    return init;
  });

  // Đồng hồ đếm ngược đúng chuẩn 120 phút (7200 giây)
  const [secondsLeft, setSecondsLeft] = useState<number>(exam.durationMinutes * 60);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);

  // Thông tin học viên để ghi nhận TMD-XP
  const [studentId, setStudentId] = useState<string>("12T2-01");
  const [studentName, setStudentName] = useState<string>("Học viên đội tuyển");
  const [className, setClassName] = useState<string>("12T2");

  const [showSolution, setShowSolution] = useState<boolean>(false);
  const [requestAiReview, setRequestAiReview] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [resultByProblem, setResultByProblem] = useState<Record<string, SubmitResponse>>({});

  const problem = exam.problems[activeProblemIdx];
  const editorKey = `${problem.id}:${language}`;
  const currentCode = codeByKey[editorKey] ?? getStarterCode(problem.id, language);
  const currentResult = resultByProblem[problem.id];
  const refSol = referenceSolutions[problem.id];

  useEffect(() => {
    if (!timerRunning) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [timerRunning]);

  const totalEstimatedScore = useMemo(() => {
    return exam.problems.reduce((acc, p) => {
      const r = resultByProblem[p.id];
      return acc + (r ? r.estimatedScore : 0);
    }, 0);
  }, [exam.problems, resultByProblem]);

  async function handleSubmit() {
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/hsg/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          examId: exam.id,
          problemId: problem.id,
          language,
          code: currentCode,
          studentId: studentId.trim() || "HSG12-GUEST",
          studentName: studentName.trim() || "Học viên đội tuyển",
          className,
          requestAiReview,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitError(data.error || "Không thể chấm bài. Vui lòng thử lại.");
      } else {
        setResultByProblem((prev) => ({ ...prev, [problem.id]: data as SubmitResponse }));
      }
    } catch {
      setSubmitError("Lỗi kết nối tới máy chủ chấm bài /api/hsg/submit.");
    } finally {
      setSubmitting(false);
    }
  }

  function handleLoadReference() {
    const sampleRef = language === "python" ? refSol?.python : refSol?.cpp;
    if (sampleRef) {
      setCodeByKey((prev) => ({ ...prev, [editorKey]: sampleRef }));
    }
  }

  const isLowTime = secondsLeft <= 15 * 60;

  return (
    <div className="container">
      <div className="workspace-topbar">
        <div>
          <Link
            href="/hsg-tphcm"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.35rem",
              fontSize: "0.82rem",
              color: "var(--ink-secondary)",
              marginBottom: "0.25rem",
            }}
          >
            <ArrowLeft size={14} /> Quay lại kho 06 bộ đề
          </Link>
          <h1 style={{ fontSize: "1.22rem", fontWeight: 800, letterSpacing: "-0.02em" }}>
            {exam.title}
          </h1>
          <div style={{ fontSize: "0.82rem", color: "var(--ink-muted)" }}>
            Tổng điểm tạm tính: <strong>{totalEstimatedScore.toFixed(2)} / 20,00</strong> · Chuẩn
            9763/KH-SGDĐT (120 phút)
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", flexWrap: "wrap" }}>
          <div className={`timer-box ${isLowTime ? "warning" : ""}`} id="exam-countdown-box">
            <Clock size={18} />
            <span className="timer-digits">{formatTimer(secondsLeft)}</span>
          </div>
          <button
            type="button"
            id="btn-timer-toggle"
            className="btn btn-primary"
            onClick={() => setTimerRunning((v) => !v)}
          >
            <Play size={15} />
            {timerRunning ? "Tạm dừng" : "Bắt đầu 120p"}
          </button>
          <button
            type="button"
            id="btn-timer-reset"
            className="btn btn-secondary"
            onClick={() => {
              setTimerRunning(false);
              setSecondsLeft(exam.durationMinutes * 60);
            }}
            aria-label="Đặt lại đồng hồ"
          >
            <RotateCcw size={15} />
          </button>
        </div>
      </div>

      <div className="problem-tabs" role="tablist" aria-label="Danh sách 4 bài thi">
        {exam.problems.map((p, idx) => {
          const r = resultByProblem[p.id];
          return (
            <button
              key={p.id}
              type="button"
              role="tab"
              id={`tab-${p.id}`}
              aria-selected={idx === activeProblemIdx}
              className={`tab-btn ${idx === activeProblemIdx ? "active" : ""}`}
              onClick={() => {
                setActiveProblemIdx(idx);
                setShowSolution(false);
                setSubmitError(null);
              }}
            >
              <span>
                Bài {p.index}: {p.title}
              </span>
              <span style={{ opacity: 0.85, fontSize: "0.78rem" }}>({p.points.toFixed(1)}đ)</span>
              {r && r.verdict === "AC" && <CheckCircle2 size={15} />}
            </button>
          );
        })}
      </div>

      <div className="workspace-grid">
        {/* Cột trái: Đề bài, ví dụ, subtasks, hướng dẫn giải */}
        <section className="panel" aria-label="Nội dung đề bài">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "0.5rem",
              flexWrap: "wrap",
              marginBottom: "0.5rem",
            }}
          >
            <span className="badge badge-info">
              {problem.themisCode} · {problem.points.toFixed(1)} điểm
            </span>
            <span style={{ fontSize: "0.78rem", color: "var(--ink-muted)" }}>
              TL Python: {problem.timeLimitPySec}s · Mục tiêu: {problem.complexity}
            </span>
          </div>

          <h2>
            Bài {problem.index}: {problem.title}
          </h2>
          <p style={{ fontSize: "0.84rem", color: "var(--brand-primary)", fontWeight: 600 }}>
            Chủ đề: {problem.topic}
          </p>

          <h3>Đề bài</h3>
          <p className="prose">{problem.statement}</p>

          <h3>Dữ liệu vào ({problem.id}.INP / stdin)</h3>
          <p className="prose">{problem.inputFormat}</p>

          <h3>Dữ liệu ra ({problem.id}.OUT / stdout)</h3>
          <p className="prose">{problem.outputFormat}</p>

          <h3>Ví dụ kiểm thử</h3>
          {problem.samples.map((s, idx) => (
            <div key={idx} style={{ marginBottom: "0.75rem" }}>
              <div className="sample-grid">
                <div className="sample-box">
                  <div className="sample-box-label">
                    {s.name} – {problem.id}.INP
                  </div>
                  <pre>{s.input}</pre>
                </div>
                <div className="sample-box">
                  <div className="sample-box-label">
                    {s.name} – {problem.id}.OUT
                  </div>
                  <pre>{s.output}</pre>
                </div>
              </div>
              {s.explanation && (
                <p style={{ fontSize: "0.8rem", color: "var(--ink-muted)", marginTop: "0.3rem" }}>
                  Giải thích: {s.explanation}
                </p>
              )}
            </div>
          ))}

          <h3>Phân tầng Subtasks (20 bộ test Themis 1.9)</h3>
          <ul style={{ paddingLeft: "1.15rem", fontSize: "0.86rem", color: "var(--ink-secondary)" }}>
            {problem.subtasks.map((st, idx) => (
              <li key={idx}>{st}</li>
            ))}
          </ul>

          <div
            style={{
              marginTop: "1.15rem",
              paddingTop: "1rem",
              borderTop: "1px solid var(--border-light)",
            }}
          >
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              <button
                type="button"
                id="btn-toggle-solution"
                className="btn btn-secondary"
                onClick={() => setShowSolution((v) => !v)}
              >
                {showSolution ? <EyeOff size={15} /> : <Eye size={15} />}
                {showSolution ? "Ẩn gợi ý & lời giải mẫu" : "Xem gợi ý thuật toán & code mẫu"}
              </button>
              {showSolution && (refSol?.python || refSol?.cpp) && (
                <button
                  type="button"
                  id="btn-load-reference"
                  className="btn btn-ghost"
                  onClick={handleLoadReference}
                >
                  Nạp code mẫu {language === "python" ? "Python 3" : "C++17"} vào trình soạn thảo
                </button>
              )}
            </div>

            {showSolution && (
              <div className="result-box" style={{ marginTop: "0.75rem" }}>
                <p style={{ fontSize: "0.86rem", marginBottom: "0.6rem" }}>
                  <strong>Gợi ý chuẩn ({problem.complexity}):</strong> {problem.hint}
                </p>
                {(language === "python" ? refSol?.python : refSol?.cpp) && (
                  <pre
                    style={{
                      background: "var(--bg-code)",
                      color: "hsl(210, 30%, 92%)",
                      padding: "0.8rem",
                      borderRadius: "8px",
                      fontSize: "0.78rem",
                      overflowX: "auto",
                      maxHeight: "300px",
                    }}
                  >
                    {language === "python" ? refSol?.python : refSol?.cpp}
                  </pre>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Cột phải: Trình soạn thảo, nộp bài, chấm mẫu & Trợ lý thầy Điệp */}
        <section className="panel" aria-label="Nộp mã nguồn và chấm bài">
          <div className="form-row">
            <div className="field">
              <label htmlFor="student-id">Mã học viên</label>
              <input
                id="student-id"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                placeholder="VD: 12T2-01"
              />
            </div>
            <div className="field">
              <label htmlFor="student-name">Họ và tên</label>
              <input
                id="student-name"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Nguyễn Văn A"
              />
            </div>
            <div className="field">
              <label htmlFor="student-class">Lớp (TMD-XP)</label>
              <select
                id="student-class"
                value={className}
                onChange={(e) => setClassName(e.target.value)}
              >
                {ALLOWED_CLASSES.map((cls) => (
                  <option key={cls} value={cls}>
                    {cls}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="editor-toolbar">
            <div style={{ display: "flex", gap: "0.4rem" }}>
              <button
                type="button"
                id="lang-python"
                className={`btn ${language === "python" ? "btn-primary" : "btn-secondary"}`}
                style={{ padding: "0.4rem 0.8rem", fontSize: "0.82rem" }}
                onClick={() => setLanguage("python")}
              >
                Python 3.10+ (Fast I/O)
              </button>
              <button
                type="button"
                id="lang-cpp"
                className={`btn ${language === "cpp" ? "btn-primary" : "btn-secondary"}`}
                style={{ padding: "0.4rem 0.8rem", fontSize: "0.82rem" }}
                onClick={() => setLanguage("cpp")}
              >
                C++17 (GCC)
              </button>
            </div>

            <label
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                fontSize: "0.82rem",
                color: "var(--ink-secondary)",
                cursor: "pointer",
              }}
            >
              <input
                type="checkbox"
                checked={requestAiReview}
                onChange={(e) => setRequestAiReview(e.target.checked)}
              />
              Review bởi Trợ lý thầy Điệp (qwen2.5-coder:7b)
            </label>
          </div>

          <textarea
            id="code-editor"
            className="code-editor"
            value={currentCode}
            onChange={(e) =>
              setCodeByKey((prev) => ({ ...prev, [editorKey]: e.target.value }))
            }
            spellCheck={false}
            aria-label="Trình soạn thảo mã nguồn"
          />

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "0.75rem",
              marginTop: "0.85rem",
              flexWrap: "wrap",
            }}
          >
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() =>
                setCodeByKey((prev) => ({
                  ...prev,
                  [editorKey]: getStarterCode(problem.id, language),
                }))
              }
            >
              Khôi phục mẫu Fast I/O
            </button>

            <button
              type="button"
              id="btn-submit-code"
              className="btn btn-primary"
              disabled={submitting}
              onClick={handleSubmit}
            >
              <Send size={15} />
              {submitting ? "Đang chấm & phân tích..." : "Nộp bài & Chấm mẫu"}
            </button>
          </div>

          {submitError && (
            <div
              className="result-box"
              style={{
                borderColor: "var(--accent-crimson)",
                background: "var(--accent-crimson-soft)",
                color: "var(--accent-crimson)",
                fontSize: "0.86rem",
              }}
            >
              {submitError}
            </div>
          )}

          {currentResult && (
            <div className="result-box" id="judge-result-panel">
              <div className="verdict-row">
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <span
                    className={`badge ${
                      currentResult.verdict === "AC" ? "badge-ac" : "badge-wa"
                    }`}
                  >
                    {currentResult.verdict === "AC" ? (
                      <CheckCircle2 size={14} />
                    ) : (
                      <XCircle size={14} />
                    )}
                    {currentResult.verdict} ({currentResult.passed}/{currentResult.total} test)
                  </span>
                  <span style={{ fontSize: "0.86rem", fontWeight: 700 }}>
                    Điểm ước tính: {currentResult.estimatedScore.toFixed(2)} /{" "}
                    {currentResult.maxPoints.toFixed(1)}đ
                  </span>
                </div>

                {currentResult.xpDispatch.awardedXp > 0 && (
                  <span className="badge badge-info">
                    <Sparkles size={13} /> +{currentResult.xpDispatch.awardedXp} TMD-XP
                  </span>
                )}
              </div>

              <table className="test-table">
                <thead>
                  <tr>
                    <th>Test</th>
                    <th>Kết quả</th>
                    <th>Thời gian</th>
                    <th>Ghi chú</th>
                  </tr>
                </thead>
                <tbody>
                  {currentResult.testResults.map((tr) => (
                    <tr key={tr.name}>
                      <td>{tr.name}</td>
                      <td>
                        <strong
                          style={{
                            color:
                              tr.status === "AC"
                                ? "var(--brand-primary)"
                                : "var(--accent-crimson)",
                          }}
                        >
                          {tr.status}
                        </strong>
                      </td>
                      <td>{tr.runtimeMs.toFixed(1)} ms</td>
                      <td style={{ fontSize: "0.78rem", color: "var(--ink-secondary)" }}>
                        {tr.status === "AC"
                          ? "Khớp đáp án chuẩn"
                          : tr.error ||
                            `Kỳ vọng: ${tr.expectedPreview ?? "-"} | Nhận: ${tr.actualPreview ?? "-"}`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="ai-review-card">
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.4rem",
                    fontWeight: 700,
                    color: "var(--accent-navy)",
                    marginBottom: "0.4rem",
                  }}
                >
                  <Cpu size={15} />
                  <span>
                    Trợ lý thầy Điệp ({currentResult.aiReview.model} ·{" "}
                    {currentResult.aiReview.source === "ollama-qwen2.5-coder"
                      ? "AI Live"
                      : "Phân tích tĩnh cục bộ"}
                    )
                  </span>
                </div>
                <div>{currentResult.aiReview.feedback}</div>
              </div>

              <p style={{ fontSize: "0.76rem", color: "var(--ink-muted)", marginTop: "0.55rem" }}>
                TMD-XP Pipeline: {currentResult.xpDispatch.message}
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
