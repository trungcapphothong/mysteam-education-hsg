"use client";

import { useEffect, useState } from "react";
import { Calendar, Clock, Play, RotateCcw } from "lucide-react";

const EXAM_DATE_ISO = "2027-01-26T07:30:00+07:00";

function formatExamTimer(seconds: number): string {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return [hrs, mins, secs].map((v) => String(v).padStart(2, "0")).join(":");
}

export function ExamCountdown() {
  const [daysLeft, setDaysLeft] = useState<number | null>(null);
  const [remaining, setRemaining] = useState<number>(120 * 60);
  const [running, setRunning] = useState<boolean>(false);

  useEffect(() => {
    const updateDays = () => {
      const target = new Date(EXAM_DATE_ISO).getTime();
      const diff = Math.max(0, Math.ceil((target - Date.now()) / (1000 * 60 * 60 * 24)));
      setDaysLeft(diff);
    };
    updateDays();
    const id = setInterval(updateDays, 60_000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  return (
    <div className="countdown-panel">
      <div className="countdown-label">
        <Calendar size={15} />
        <span>Ngày thi chính thức TP.HCM: 26/01/2027</span>
      </div>
      <div className="countdown-value">
        {daysLeft === null ? "Đang tính..." : `Còn ${daysLeft} ngày`}
      </div>
      <p className="countdown-meta">
        Mục tiêu: 120 phút · 04 bài độc lập (6–6–5–3) · Python 3.10+ / Themis 1.9
      </p>

      <div
        style={{
          marginTop: "0.95rem",
          paddingTop: "0.85rem",
          borderTop: "1px solid var(--border-light)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "0.5rem",
          flexWrap: "wrap",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.45rem" }}>
          <Clock size={16} />
          <span className="timer-digits" id="quick-120-timer">
            {formatExamTimer(remaining)}
          </span>
        </div>
        <div style={{ display: "flex", gap: "0.4rem" }}>
          <button
            type="button"
            id="btn-toggle-quick-timer"
            className="btn btn-primary"
            style={{ padding: "0.35rem 0.7rem", fontSize: "0.8rem" }}
            onClick={() => setRunning((r) => !r)}
          >
            <Play size={14} />
            {running ? "Tạm dừng" : "Bấm giờ 120p"}
          </button>
          <button
            type="button"
            id="btn-reset-quick-timer"
            className="btn btn-secondary"
            style={{ padding: "0.35rem 0.6rem", fontSize: "0.8rem" }}
            onClick={() => {
              setRunning(false);
              setRemaining(120 * 60);
            }}
            aria-label="Đặt lại đồng hồ 120 phút"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
