"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CheckCircle2, Cpu, FileCode2, Play, RotateCcw, ShieldCheck, Terminal, XCircle } from "lucide-react";

interface PyodideTestCase {
  name: string;
  inp: string;
  out: string;
}

interface PyodideProblem {
  exam_code: string;
  exam_title: string;
  bai: number;
  task_id: string;
  origin: string;
  upgrade: string;
  title: string;
  topic: string;
  points: number;
  complexity: string;
  statement: string;
  input_spec: string;
  output_spec: string;
  sample_in: string;
  sample_out: string;
  sample_explain: string;
  subtasks: string;
  analysis: string;
  solution: string;
  tests: PyodideTestCase[];
}

interface TestResultRow {
  idx: number;
  name: string;
  verdict: string;
  ms: number;
  detail: string;
}

function starterTemplate(bai: number) {
  return `import os
import sys

def _setup_io():
    if os.path.exists("BAI${bai}.INP"):
        sys.stdin = open("BAI${bai}.INP", "r", encoding="utf-8")
        sys.stdout = open("BAI${bai}.OUT", "w", encoding="utf-8")

def solve():
    _setup_io()
    data = sys.stdin.read().split()
    if not data:
        return
    # Viết thuật toán Python 3 tối ưu của bạn tại đây
    print(0)

if __name__ == "__main__":
    solve()
`;
}

export function PyodideThemisJudge() {
  const [problems, setProblems] = useState<PyodideProblem[]>([]);
  const [examFilter, setExamFilter] = useState("ALL");
  const [selectedTid, setSelectedTid] = useState("OL01_BAI1");
  const [code, setCode] = useState(starterTemplate(1));
  const [customInp, setCustomInp] = useState("");
  const [customOut, setCustomOut] = useState("");
  const [engineStatus, setEngineStatus] = useState<{ state: "idle" | "loading" | "ready" | "error"; message: string }>({
    state: "loading",
    message: "Đang khởi nạp CPython 3.12 WebAssembly (Pyodide)...",
  });
  const [running, setRunning] = useState(false);
  const [rows, setRows] = useState<TestResultRow[]>([]);
  const [summary, setSummary] = useState<{ passed: number; total: number; score: number; maxScore: number; maxMs: number } | null>(null);

  const workerRef = useRef<Worker | null>(null);
  const reqCounter = useRef(0);

  const spawnWorker = () => {
    if (workerRef.current) {
      workerRef.current.terminate();
    }
    const w = new Worker("/pyodide-worker.js");
    w.onmessage = (ev) => {
      if (ev.data?.type === "status") {
        setEngineStatus({
          state: ev.data.state === "ready" ? "ready" : "loading",
          message: ev.data.message,
        });
      }
    };
    w.onerror = (err) => {
      setEngineStatus({ state: "error", message: `Lỗi khởi tạo Pyodide Worker: ${err.message}` });
    };
    w.postMessage({ type: "init" });
    workerRef.current = w;
    return w;
  };

  useEffect(() => {
    fetch("/data/pyodide-problems.json")
      .then((r) => r.json())
      .then((data: PyodideProblem[]) => {
        setProblems(data);
        if (data[0]) {
          setSelectedTid(data[0].task_id);
          setCode(starterTemplate(data[0].bai));
          setCustomInp(data[0].sample_in);
        }
      })
      .catch(() => {
        setEngineStatus({ state: "error", message: "Không tải được dữ liệu 15 bài tập Pyodide." });
      });

    spawnWorker();
    return () => {
      workerRef.current?.terminate();
      workerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = useMemo(
    () => (examFilter === "ALL" ? problems : problems.filter((p) => p.exam_code === examFilter)),
    [problems, examFilter]
  );

  const current = useMemo(
    () => problems.find((p) => p.task_id === selectedTid) ?? problems[0] ?? null,
    [problems, selectedTid]
  );

  const handleSelectProblem = (tid: string) => {
    setSelectedTid(tid);
    const p = problems.find((x) => x.task_id === tid);
    if (p) {
      setCode(starterTemplate(p.bai));
      setCustomInp(p.sample_in);
      setCustomOut("");
      setRows([]);
      setSummary(null);
    }
  };

  const runOneInWorker = (payload: { code: string; bai: number; inp: string; expected: string; sandbox?: boolean }, timeoutMs = 3500) => {
    return new Promise<{ verdict: string; ms: number; detail: string; output: string }>((resolve) => {
      const w = workerRef.current ?? spawnWorker();
      const reqId = ++reqCounter.current;
      let settled = false;

      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        // Terminate infinite loop cleanly and respawn fresh Pyodide worker!
        setEngineStatus({ state: "loading", message: "Đã ngắt vòng lặp TLE — đang nạp lại nhân Pyodide..." });
        spawnWorker();
        resolve({
          verdict: "TLE",
          ms: timeoutMs,
          detail: `Quá giới hạn thời gian ${(timeoutMs / 1000).toFixed(1)}s (đã ngắt Web Worker an toàn)`,
          output: "",
        });
      }, timeoutMs);

      const onMsg = (ev: MessageEvent) => {
        const d = ev.data || {};
        if (d.type === "status") {
          setEngineStatus({ state: d.state === "ready" ? "ready" : "loading", message: d.message });
          return;
        }
        if (d.reqId !== reqId) return;
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        w.removeEventListener("message", onMsg);
        if (d.type === "error") {
          resolve({ verdict: "RE", ms: 0, detail: d.message || "Worker Error", output: "" });
        } else {
          resolve({ verdict: d.verdict, ms: d.ms, detail: d.detail, output: d.output || "" });
        }
      };

      w.addEventListener("message", onMsg);
      w.postMessage({ type: "run_test", reqId, ...payload });
    });
  };

  const handleGradeAll = async () => {
    if (!current || running) return;
    setRunning(true);
    setRows([]);
    setSummary(null);

    const outRows: TestResultRow[] = [];
    let passed = 0;
    let maxMs = 0;

    for (let i = 0; i < current.tests.length; i++) {
      const tc = current.tests[i];
      const res = await runOneInWorker({
        code,
        bai: current.bai,
        inp: tc.inp,
        expected: tc.out,
      });
      if (res.verdict === "AC") passed++;
      if (res.ms > maxMs) maxMs = res.ms;
      outRows.push({ idx: i + 1, name: tc.name, verdict: res.verdict, ms: res.ms, detail: res.detail });
      setRows([...outRows]);
    }

    const score = Math.round((current.points * passed * 100) / current.tests.length) / 100;
    setSummary({ passed, total: current.tests.length, score, maxScore: current.points, maxMs });
    setRunning(false);
  };

  const handleRunCustom = async () => {
    if (!current || running) return;
    setRunning(true);
    setCustomOut("Đang chạy CPython 3.12 WebAssembly...");
    const res = await runOneInWorker({
      code,
      bai: current.bai,
      inp: customInp,
      expected: "",
      sandbox: true,
    });
    setCustomOut(`[${res.verdict} · ${res.ms} ms · ${res.detail}]\n${res.output || "(không có dữ liệu xuất)"}`);
    setRunning(false);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
      {/* Hero status banner */}
      <div className="hero-premium" style={{ padding: "1.4rem 1.75rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
          <div>
            <div className="hero-legal-line">PYODIDE WEBASSEMBLY · CPYTHON 3.12 TRONG TRÌNH DUYỆT · 0Đ SERVER</div>
            <h1 style={{ fontSize: "1.55rem", marginBottom: "0.35rem" }}>
              Trình Chấm Python 3 chuẩn Themis 1.9 Không Cần Máy Chủ
            </h1>
            <p className="hero-lead" style={{ fontSize: "0.88rem" }}>
              Chạy thật CPython 3.12 ngay trên thiết bị học sinh bằng WebAssembly + Hệ thống tệp ảo{" "}
              <code>BAI1.INP → BAI1.OUT</code>. Tự động phát hiện <strong>AC / WA / NO_FILE / RE / TLE</strong> mà
              không tốn 1 đồng thuê server!
            </p>
          </div>
          <div
            style={{
              background: "rgba(15, 23, 42, 0.42)",
              border: "1px solid rgba(255,255,255,0.22)",
              borderRadius: "12px",
              padding: "0.75rem 1rem",
              display: "flex",
              alignItems: "center",
              gap: "0.6rem",
              fontSize: "0.84rem",
              fontWeight: 600,
              color: engineStatus.state === "ready" ? "#6ee7b7" : engineStatus.state === "error" ? "#fca5a5" : "#fde68a",
            }}
          >
            <Cpu size={18} />
            <span>{engineStatus.message}</span>
          </div>
        </div>
      </div>

      {/* Problem selector bar */}
      <div
        style={{
          background: "var(--bg-surface)",
          border: "1px solid var(--border-light)",
          borderRadius: "12px",
          padding: "0.95rem 1.15rem",
          display: "flex",
          gap: "0.85rem",
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
          {["ALL", "OL01", "OL02", "OL03"].map((ec) => (
            <button
              key={ec}
              type="button"
              className={`tracer-tab ${examFilter === ec ? "active" : ""}`}
              onClick={() => {
                setExamFilter(ec);
                const list = ec === "ALL" ? problems : problems.filter((p) => p.exam_code === ec);
                if (list[0]) handleSelectProblem(list[0].task_id);
              }}
            >
              {ec === "ALL" ? "Tất cả (15 bài)" : ec}
            </button>
          ))}
        </div>

        <select
          aria-label="Chọn bài toán chấm Pyodide"
          value={selectedTid}
          onChange={(e) => handleSelectProblem(e.target.value)}
          style={{
            flex: 1,
            minWidth: "260px",
            padding: "0.52rem 0.75rem",
            borderRadius: "8px",
            border: "1px solid var(--border-strong)",
            fontFamily: "inherit",
            fontSize: "0.88rem",
            fontWeight: 600,
          }}
        >
          {filtered.map((p) => (
            <option key={p.task_id} value={p.task_id}>
              {p.task_id} · {p.title} ({p.points.toFixed(1)}đ)
            </option>
          ))}
        </select>
      </div>

      {/* Split Workspace */}
      {current && (
        <div className="tracer-stage" style={{ padding: 0, gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.18fr)" }}>
          {/* Left: Problem Statement */}
          <div
            style={{
              background: "var(--bg-surface)",
              border: "1px solid var(--border-light)",
              borderRadius: "14px",
              padding: "1.25rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.75rem",
            }}
          >
            <div>
              <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--brand-primary)", textTransform: "uppercase" }}>
                {current.exam_code} · Bài {current.bai} · {current.points.toFixed(1)} điểm · {current.complexity}
              </div>
              <h2 style={{ fontSize: "1.2rem", fontWeight: 800, marginTop: "0.15rem" }}>{current.title}</h2>
              <p style={{ fontSize: "0.8rem", color: "var(--ink-muted)", marginTop: "0.2rem" }}>
                <strong>Nguồn:</strong> {current.origin}
              </p>
            </div>

            <div
              style={{
                background: "var(--brand-soft)",
                border: "1px solid #99f6e4",
                borderRadius: "10px",
                padding: "0.7rem 0.85rem",
                fontSize: "0.82rem",
                color: "#134e4a",
              }}
            >
              <strong>Nâng cấp HSG 12:</strong> {current.upgrade}
            </div>

            <p style={{ fontSize: "0.9rem", lineHeight: 1.65 }}>{current.statement}</p>

            <div style={{ fontSize: "0.85rem", display: "flex", flexDirection: "column", gap: "0.3rem" }}>
              <div>
                <strong>Input (<code>BAI{current.bai}.INP</code>):</strong> {current.input_spec}
              </div>
              <div>
                <strong>Output (<code>BAI{current.bai}.OUT</code>):</strong> {current.output_spec}
              </div>
              <div style={{ color: "var(--brand-primary)" }}>
                <strong>Subtasks:</strong> {current.subtasks}
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.65rem" }}>
              <div style={{ border: "1px solid var(--border-light)", borderRadius: "8px", padding: "0.6rem" }}>
                <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--ink-muted)", marginBottom: "0.3rem" }}>
                  Ví dụ BAI{current.bai}.INP
                </div>
                <pre style={{ fontSize: "0.78rem", whiteSpace: "pre-wrap" }}>{current.sample_in.trim()}</pre>
              </div>
              <div style={{ border: "1px solid var(--border-light)", borderRadius: "8px", padding: "0.6rem" }}>
                <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--ink-muted)", marginBottom: "0.3rem" }}>
                  Ví dụ BAI{current.bai}.OUT
                </div>
                <pre style={{ fontSize: "0.78rem", whiteSpace: "pre-wrap" }}>{current.sample_out.trim()}</pre>
              </div>
            </div>
            <p style={{ fontSize: "0.8rem", color: "var(--ink-muted)" }}>
              <em>Giải thích:</em> {current.sample_explain}
            </p>
          </div>

          {/* Right: Editor + Judge Results + Sandbox */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.95rem" }}>
            <div
              style={{
                background: "var(--bg-surface)",
                border: "1px solid var(--border-light)",
                borderRadius: "14px",
                padding: "1.1rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
                <strong style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", fontSize: "0.92rem" }}>
                  <FileCode2 size={16} /> Mã nguồn Python 3 (`BAI{current.bai}.py`)
                </strong>
                <div style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap" }}>
                  <button type="button" className="btn btn-secondary" onClick={() => setCode(starterTemplate(current.bai))}>
                    <RotateCcw size={14} /> Khung File I/O
                  </button>
                  <button type="button" className="btn btn-secondary" onClick={() => setCode(current.solution)}>
                    <ShieldCheck size={14} /> Nạp lời giải mẫu
                  </button>
                  <button type="button" className="btn btn-primary" disabled={running} onClick={handleGradeAll}>
                    <Play size={14} /> {running ? "Đang chấm WASM..." : `Chấm ${current.tests.length} test Themis`}
                  </button>
                </div>
              </div>

              <textarea
                className="code-editor"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Tab") {
                    e.preventDefault();
                    const el = e.currentTarget;
                    const st = el.selectionStart;
                    const en = el.selectionEnd;
                    setCode(code.slice(0, st) + "    " + code.slice(en));
                    requestAnimationFrame(() => {
                      el.selectionStart = el.selectionEnd = st + 4;
                    });
                  }
                }}
                spellCheck={false}
                style={{
                  width: "100%",
                  minHeight: "310px",
                  background: "var(--bg-code)",
                  color: "#e2e8f0",
                  borderRadius: "10px",
                  padding: "0.85rem 1rem",
                  border: "1px solid #1e293b",
                  fontSize: "0.84rem",
                  lineHeight: 1.6,
                }}
              />

              {/* Summary Verdict */}
              {summary && (
                <div
                  style={{
                    padding: "0.8rem 1rem",
                    borderRadius: "10px",
                    background: summary.passed === summary.total ? "#ecfdf5" : "#fff7ed",
                    border: `1px solid ${summary.passed === summary.total ? "#6ee7b7" : "#fdba74"}`,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "0.5rem",
                  }}
                >
                  <div style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", fontWeight: 800 }}>
                    {summary.passed === summary.total ? (
                      <CheckCircle2 size={18} color="#059669" />
                    ) : (
                      <XCircle size={18} color="#c2410c" />
                    )}
                    <span>
                      {summary.passed === summary.total ? "PASS 100% (AC)" : `Đạt ${summary.passed}/${summary.total} test`} —{" "}
                      {summary.score.toFixed(2)} / {summary.maxScore.toFixed(1)} điểm
                    </span>
                  </div>
                  <span style={{ fontSize: "0.82rem", fontFamily: "JetBrains Mono, monospace" }}>
                    Max runtime (WASM): {summary.maxMs.toFixed(1)} ms
                  </span>
                </div>
              )}

              {/* Per-Test Table */}
              {rows.length > 0 && (
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.82rem" }}>
                    <thead>
                      <tr style={{ background: "#f1f5f9", textAlign: "left" }}>
                        <th style={{ padding: "0.45rem 0.65rem", border: "1px solid var(--border-light)" }}>Test</th>
                        <th style={{ padding: "0.45rem 0.65rem", border: "1px solid var(--border-light)" }}>Phân loại</th>
                        <th style={{ padding: "0.45rem 0.65rem", border: "1px solid var(--border-light)" }}>Kết quả</th>
                        <th style={{ padding: "0.45rem 0.65rem", border: "1px solid var(--border-light)" }}>Thời gian</th>
                        <th style={{ padding: "0.45rem 0.65rem", border: "1px solid var(--border-light)" }}>Chi tiết</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((r) => (
                        <tr key={r.idx}>
                          <td style={{ padding: "0.45rem 0.65rem", border: "1px solid var(--border-light)" }}>Test {String(r.idx).padStart(2, "0")}</td>
                          <td style={{ padding: "0.45rem 0.65rem", border: "1px solid var(--border-light)" }}>{r.name}</td>
                          <td
                            style={{
                              padding: "0.45rem 0.65rem",
                              border: "1px solid var(--border-light)",
                              fontWeight: 800,
                              color: r.verdict === "AC" ? "#047857" : "#b91c1c",
                            }}
                          >
                            {r.verdict}
                          </td>
                          <td style={{ padding: "0.45rem 0.65rem", border: "1px solid var(--border-light)", fontFamily: "JetBrains Mono, monospace" }}>
                            {r.ms.toFixed(1)} ms
                          </td>
                          <td style={{ padding: "0.45rem 0.65rem", border: "1px solid var(--border-light)" }}>{r.detail}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Custom Input Sandbox */}
            <div
              style={{
                background: "var(--bg-surface)",
                border: "1px solid var(--border-light)",
                borderRadius: "14px",
                padding: "1rem 1.1rem",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.6rem" }}>
                <strong style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem", fontSize: "0.86rem" }}>
                  <Terminal size={15} /> Chạy thử với Input tự nhập (Sandbox CPython 3.12)
                </strong>
                <button type="button" className="btn btn-amber" disabled={running} onClick={handleRunCustom}>
                  Chạy thử Input này
                </button>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                <textarea
                  value={customInp}
                  onChange={(e) => setCustomInp(e.target.value)}
                  rows={4}
                  placeholder="Nhập dữ liệu đầu vào..."
                  style={{
                    fontFamily: "JetBrains Mono, monospace",
                    fontSize: "0.8rem",
                    padding: "0.55rem",
                    borderRadius: "8px",
                    border: "1px solid var(--border-strong)",
                  }}
                />
                <pre
                  style={{
                    background: "#0f172a",
                    color: "#6ee7b7",
                    borderRadius: "8px",
                    padding: "0.6rem",
                    fontSize: "0.8rem",
                    minHeight: "88px",
                    whiteSpace: "pre-wrap",
                    margin: 0,
                  }}
                >
                  {customOut || "(Kết quả chạy thử sẽ hiện tại đây...)"}
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
