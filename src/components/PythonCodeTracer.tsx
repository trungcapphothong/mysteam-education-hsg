"use client";

import { useEffect, useMemo, useState } from "react";
import { Pause, Play, RotateCcw, SkipBack, SkipForward, Terminal } from "lucide-react";
import { TRACER_ALGORITHMS, TracerAlgoId } from "@/lib/python-tracer-engine";

interface PythonCodeTracerProps {
  compact?: boolean;
  initialAlgo?: TracerAlgoId;
}

export function PythonCodeTracer({ compact = false, initialAlgo = "sieve" }: PythonCodeTracerProps) {
  const [algoId, setAlgoId] = useState<TracerAlgoId>(initialAlgo);
  const spec = useMemo(
    () => TRACER_ALGORITHMS.find((a) => a.id === algoId) ?? TRACER_ALGORITHMS[0],
    [algoId]
  );

  const [inputA, setInputA] = useState(spec.defaultInputA);
  const [inputB, setInputB] = useState(spec.defaultInputB);
  const [appliedA, setAppliedA] = useState(spec.defaultInputA);
  const [appliedB, setAppliedB] = useState(spec.defaultInputB);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(750);

  const steps = useMemo(() => spec.generate(appliedA, appliedB), [spec, appliedA, appliedB]);
  const current = steps[Math.min(stepIdx, steps.length - 1)] ?? steps[0];

  const handleSelectAlgo = (id: TracerAlgoId) => {
    const next = TRACER_ALGORITHMS.find((a) => a.id === id) ?? TRACER_ALGORITHMS[0];
    setAlgoId(id);
    setInputA(next.defaultInputA);
    setInputB(next.defaultInputB);
    setAppliedA(next.defaultInputA);
    setAppliedB(next.defaultInputB);
    setStepIdx(0);
    setPlaying(false);
  };

  const handleApplyInput = () => {
    setAppliedA(inputA);
    setAppliedB(inputB);
    setStepIdx(0);
    setPlaying(false);
  };

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= steps.length - 1) {
      setPlaying(false);
      return;
    }
    const id = setTimeout(() => {
      setStepIdx((s) => Math.min(s + 1, steps.length - 1));
    }, speedMs);
    return () => clearTimeout(id);
  }, [playing, stepIdx, steps.length, speedMs]);

  return (
    <div className={`tracer-shell ${compact ? "tracer-compact" : ""}`} id="python-code-tracer">
      <div className="tracer-topbar">
        <div>
          <div className="tracer-eyebrow">
            <Terminal size={14} /> Trình chạy tay từng dòng Python 3 · Trực quan hóa thuật toán HSG 12
          </div>
          <h3 className="tracer-heading">{spec.title}</h3>
        </div>
        <div className="tracer-meta-pills">
          <span className="tracer-pill">{spec.examRef}</span>
          <span className="tracer-pill mono">{spec.complexity}</span>
        </div>
      </div>

      <div className="tracer-tabs" role="tablist" aria-label="Chọn thuật toán chạy tay">
        {TRACER_ALGORITHMS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === algoId}
            className={`tracer-tab ${item.id === algoId ? "active" : ""}`}
            onClick={() => handleSelectAlgo(item.id)}
          >
            {item.shortLabel}
          </button>
        ))}
      </div>

      <div className="tracer-input-bar">
        <label className="tracer-field">
          <span>{spec.labelA}</span>
          <input
            type="text"
            value={inputA}
            onChange={(e) => setInputA(e.target.value)}
            aria-label={spec.labelA}
          />
        </label>
        {spec.id !== "sieve" && spec.id !== "dijkstra" && (
          <label className="tracer-field tracer-field-sm">
            <span>{spec.labelB}</span>
            <input
              type="text"
              value={inputB}
              onChange={(e) => setInputB(e.target.value)}
              aria-label={spec.labelB}
            />
          </label>
        )}
        <button type="button" className="btn btn-primary" onClick={handleApplyInput}>
          Nạp dữ liệu
        </button>
      </div>

      <div className="tracer-controls">
        <div className="tracer-btn-group">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setPlaying(false);
              setStepIdx((s) => Math.max(0, s - 1));
            }}
            disabled={stepIdx === 0}
          >
            <SkipBack size={15} /> Lùi bước
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              setPlaying(false);
              setStepIdx((s) => Math.min(steps.length - 1, s + 1));
            }}
            disabled={stepIdx >= steps.length - 1}
          >
            Bước tiếp <SkipForward size={15} />
          </button>
          <button
            type="button"
            className="btn btn-amber"
            onClick={() => {
              if (stepIdx >= steps.length - 1) setStepIdx(0);
              setPlaying((p) => !p);
            }}
          >
            {playing ? <Pause size={15} /> : <Play size={15} />}
            {playing ? "Tạm dừng" : "Tự chạy"}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setPlaying(false);
              setStepIdx(0);
            }}
          >
            <RotateCcw size={15} /> Chạy lại
          </button>
        </div>

        <div className="tracer-speed-wrap">
          <span className="tracer-step-counter">
            Bước <strong>{stepIdx + 1}</strong> / {steps.length}
          </span>
          <select
            aria-label="Tốc độ tự chạy"
            value={speedMs}
            onChange={(e) => setSpeedMs(Number(e.target.value))}
            className="tracer-speed-select"
          >
            <option value={1200}>Chậm (0.5x)</option>
            <option value={750}>Vừa (1.0x)</option>
            <option value={350}>Nhanh (2.0x)</option>
          </select>
        </div>
      </div>

      <div className="tracer-slider-row">
        <input
          type="range"
          min={0}
          max={Math.max(0, steps.length - 1)}
          value={stepIdx}
          onChange={(e) => {
            setPlaying(false);
            setStepIdx(Number(e.target.value));
          }}
          aria-label="Thanh trượt bước thực thi"
        />
      </div>

      <div className="tracer-stage">
        <div className="tracer-code-panel">
          <div className="tracer-panel-label">Mã nguồn Python 3 (dòng đang chạy nổi bật)</div>
          <pre className="tracer-code-list">
            {spec.code.map((lineText, idx) => {
              const lineNo = idx + 1;
              const isActive = current.line === lineNo;
              return (
                <div key={lineNo} className={`tracer-code-line ${isActive ? "active" : ""}`}>
                  <span className="tracer-gutter">{isActive ? "▶" : lineNo}</span>
                  <code>{lineText}</code>
                </div>
              );
            })}
          </pre>
        </div>

        <div className="tracer-inspector-panel">
          <div className="tracer-explain-box">
            <div className="tracer-box-title">Giải thích bước hiện tại (Dòng {current.line})</div>
            <p>{current.explain}</p>
          </div>

          <div className="tracer-vars-box">
            <div className="tracer-box-title">Bảng trạng thái biến trong bộ nhớ</div>
            <div className="tracer-vars-grid">
              {Object.entries(current.vars).map(([k, v]) => {
                const isChanged = current.changed.includes(k);
                return (
                  <div key={k} className={`tracer-var-card ${isChanged ? "changed" : ""}`}>
                    <span className="tracer-var-name">{k}</span>
                    <span className="tracer-var-val">{v}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="tracer-console-box">
            <div className="tracer-box-title">Màn hình kết quả (BAI.OUT / stdout)</div>
            <pre className="tracer-console-out">
              {current.output.length > 0 ? current.output.join("\n") : "(chưa in kết quả...)"}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
