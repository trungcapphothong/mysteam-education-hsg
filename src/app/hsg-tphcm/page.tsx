import Link from "next/link";
import { ArrowRight, Code2, FileCheck2, Timer } from "lucide-react";
import { EXAM_BANK } from "@/lib/exam-bank";
import { ExamCountdown } from "@/components/ExamCountdown";

export default function HsgTphcmPortalPage() {
  return (
    <div className="container">
      <section className="hero-banner">
        <div>
          <div className="hero-eyebrow">Kế hoạch 9763/KH-SGDĐT · Sở GD&amp;ĐT TP.HCM</div>
          <h1 className="hero-title">
            Ngân hàng 06 Bộ đề Bồi dưỡng HSG Tin học 12 cấp TP.HCM (NH 2026–2027)
          </h1>
          <p className="hero-desc">
            Hệ thống luyện thi thực chiến chế độ <strong>5_PROBLEMS_20PTS (120 phút – 05 bài – 20,0 điểm)</strong>{" "}
            dành cho đội tuyển TT GDNN–GDTX Thủ Đức. Hỗ trợ nộp code <strong>BAI1.PY..BAI5.PY</strong>{" "}
            (Python 3.10+) / <strong>C++17</strong>, chấm mẫu bộ test <strong>Themis 1.9</strong>{" "}
            (20 test/bài, TL Factor 2.0x–3.0x), nhận xét từ{" "}
            <strong>Trợ lý thầy Điệp (qwen2.5-coder:7b)</strong> và tự động cộng điểm{" "}
            <strong>TMD-XP</strong>.
          </p>
          <div className="spec-strip">
            <span className="spec-chip">Bài 1: 4,5đ · Số học &amp; Chuỗi</span>
            <span className="spec-chip">Bài 2: 4,5đ · CTDL &amp; Thuật toán</span>
            <span className="spec-chip">Bài 3: 4,0đ · Quy hoạch động</span>
            <span className="spec-chip">Bài 4: 4,0đ · Đồ thị chuyên sâu</span>
            <span className="spec-chip">Bài 5: 3,0đ · CTDL nâng cao (BIT/Seg/KMP/DSU/Trie)</span>
          </div>
        </div>

        <ExamCountdown />
      </section>

      <section aria-labelledby="exam-bank-heading">
        <div className="section-heading">
          <h2 id="exam-bank-heading">Kho 06 Bộ đề Chuẩn Themis 1.9 (30 bài · 600 bộ test)</h2>
          <p>Chọn bộ đề để mở phòng thi 120 phút, nộp BAI1.PY..BAI5.PY &amp; chấm tự động</p>
        </div>

        <div className="exam-grid">
          {EXAM_BANK.map((exam) => (
            <article key={exam.id} className="exam-card" id={`card-${exam.id}`}>
              <div className="exam-card-head">
                <div>
                  <span className={`exam-code ${exam.isCapstone ? "capstone" : ""}`}>
                    {exam.isCapstone ? `${exam.code} · Thi thử cuối kỳ` : `${exam.code} · 5 bài / 20đ`}
                  </span>
                  <h3 className="exam-title">{exam.title}</h3>
                  <p className="exam-theme">{exam.subtitle}</p>
                </div>
              </div>

              <ul className="problem-list">
                {exam.problems.map((p) => (
                  <li key={p.id}>
                    <span className="problem-name">
                      <strong>Bài {p.index}:</strong> {p.title}
                    </span>
                    <span className="problem-pts">{p.points.toFixed(1)}đ</span>
                  </li>
                ))}
              </ul>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "0.75rem",
                  marginTop: "auto",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    fontSize: "0.78rem",
                    color: "var(--ink-muted)",
                  }}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.25rem" }}>
                    <Timer size={14} /> 120p
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.25rem" }}>
                    <FileCheck2 size={14} /> 100 test
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.25rem" }}>
                    <Code2 size={14} /> Py3 / C++17
                  </span>
                </div>

                <Link
                  href={`/hsg-tphcm/${exam.id}`}
                  id={`open-${exam.id}`}
                  className="btn btn-primary"
                >
                  Vào phòng thi
                  <ArrowRight size={15} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
