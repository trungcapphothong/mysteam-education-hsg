import Link from "next/link";
import {
  ArrowRight,
  BookMarked,
  CheckCircle2,
  Code2,
  ExternalLink,
  FileCheck2,
  Sparkles,
  Terminal,
  Timer,
  XCircle,
} from "lucide-react";
import { EXAM_BANK } from "@/lib/exam-bank";
import { ExamCountdown } from "@/components/ExamCountdown";
import { PythonCodeTracer } from "@/components/PythonCodeTracer";
import { LandingStickyToc } from "@/components/LandingStickyToc";

const COLAB_BASE =
  "https://colab.research.google.com/github/trungcapphothong/mysteam-education-hsg/blob/main/colab-notebooks";

const EXAM_COLAB_FILES: Record<string, string> = {
  "de-01": "01_Giai_De_01_HSG12_TPHCM.ipynb",
  "de-02": "02_Giai_De_02_HSG12_TPHCM.ipynb",
  "de-03": "03_Giai_De_03_HSG12_TPHCM.ipynb",
  "de-04": "04_Giai_De_04_HSG12_TPHCM.ipynb",
  "de-05": "05_Giai_De_05_HSG12_TPHCM.ipynb",
  "de-06-thi-thu-tong-hop": "06_Giai_De_06_Thi_Thu_26_01_2027.ipynb",
};

const EXTENDED_6_PROVINCES = [
  {
    code: "MR-01",
    style: "Cấu trúc 3 bài (7–7–6đ) · Tham khảo Hà Tĩnh",
    count: "3 bài",
    problems: [
      { idx: 1, name: "Đóng gói lô hàng tối ưu (Binary Search on Answer)", pts: "7,0đ" },
      { idx: 2, name: "Hành trình thu gom năng lượng (DP + Prefix Max)", pts: "7,0đ" },
      { idx: 3, name: "Phục hồi sự cố trạm mạng (DSU Offline ngược)", pts: "6,0đ" },
    ],
  },
  {
    code: "MR-02",
    style: "Cấu trúc 4 bài (5–5–5–5đ) · Tham khảo Hải Phòng",
    count: "4 bài",
    problems: [
      { idx: 1, name: "Xâu cân bằng dấu & tần suất (Stack)", pts: "5,0đ" },
      { idx: 2, name: "Số may mắn chia hết đặc biệt (Sàng ước)", pts: "5,0đ" },
      { idx: 3, name: "Cặp số K-chính phương (Thừa số & Hash Map)", pts: "5,0đ" },
      { idx: 4, name: "Dãy tiêu chuẩn dài nhất (Two Pointers + Deque)", pts: "5,0đ" },
    ],
  },
  {
    code: "MR-03",
    style: "Cấu trúc 3 bài (7–7–6đ) · Tham khảo Nghệ An",
    count: "3 bài",
    problems: [
      { idx: 1, name: "Số kỳ diệu đối xứng nguyên tố (Số học)", pts: "7,0đ" },
      { idx: 2, name: "Đa dạng hóa giỏ hàng (Sliding Window)", pts: "7,0đ" },
      { idx: 3, name: "Lắp ráp dây chuyền rô-bốt (Greedy Min-Heap)", pts: "6,0đ" },
    ],
  },
  {
    code: "MR-04",
    style: "Cấu trúc 4 bài (5–5–5–5đ) · Tham khảo Quảng Ninh",
    count: "4 bài",
    problems: [
      { idx: 1, name: "Đếm bội chung trong đoạn [L, R] (Bao hàm – Loại trừ)", pts: "5,0đ" },
      { idx: 2, name: "Điều phối chuyển hàng hai đầu (Greedy Sắp xếp)", pts: "5,0đ" },
      { idx: 3, name: "Chia dãy K đoạn tổng cực tiểu cực đại (Binary Search)", pts: "5,0đ" },
      { idx: 4, name: "Lộ trình trạm sạc xe điện (Dijkstra trạng thái)", pts: "5,0đ" },
    ],
  },
  {
    code: "MR-05",
    style: "Cấu trúc 4 bài (5–5–5–5đ) · Tham khảo Quảng Trị",
    count: "4 bài",
    problems: [
      { idx: 1, name: "Đếm cặp hoa đăng hài hòa (Hash Map tổng K)", pts: "5,0đ" },
      { idx: 2, name: "Tổng lợi nhuận lớn nhất có giãn cách (DP 1D)", pts: "5,0đ" },
      { idx: 3, name: "Chia đôi xâu đạt cân bằng ký tự (Prefix Frequency)", pts: "5,0đ" },
      { idx: 4, name: "Trạm trung chuyển ngắn nhất 2 chặng (Dijkstra 2 chiều)", pts: "5,0đ" },
    ],
  },
  {
    code: "MR-06",
    style: "Cấu trúc 5 bài (4,5–4,5–4–4–3đ) · Tham khảo Thanh Hóa",
    count: "5 bài",
    problems: [
      { idx: 1, name: "Tổng ước số trên đoạn [L, R] (Sàng tổng ước)", pts: "4,5đ" },
      { idx: 2, name: "Ghép đội tình nguyện viên (Greedy Two Pointers)", pts: "4,5đ" },
      { idx: 3, name: "Chuỗi ngày nóng lên liên tiếp (Monotonic Stack)", pts: "4,0đ" },
      { idx: 4, name: "Leo bậc thang né ô hỏng (DP Modulo 10^9+7)", pts: "4,0đ" },
      { idx: 5, name: "Đường huyết mạch kết nối toàn vùng (Kruskal MST)", pts: "3,0đ" },
    ],
  },
];

const FAQS = [
  {
    q: "Ngân hàng đề này có bám sát Kế hoạch 9763/KH-SGDĐT ngày 18/09/2026 của Sở GD&ĐT TP.HCM không?",
    a: "Có. Toàn bộ 06 bộ đề chính thức đều thiết kế đúng thời lượng 120 phút, tổng 20,0 điểm (5 bài trọng số 4,5–4,5–4,0–4,0–3,0), chấm tự động Themis 1.9 với hệ số thời gian Python 3 từ 2.0x đến 3.0x.",
  },
  {
    q: "Học viên khối GDTX chỉ học Python 3 có đủ sức đạt giải TP.HCM không?",
    a: "Hoàn toàn đủ sức. Mọi lời giải mẫu đều tối ưu sẵn Fast I/O (sys.stdin.read().split()), bytearray sieve, Bit-Parallel LCS, Iterative Segment Tree/DSU và được đối chiếu chéo 100% PASS với mã C++17 trên bộ test lớn.",
  },
  {
    q: "Widget 'Chạy tay từng dòng Python 3' giúp ích gì cho học viên và giáo viên?",
    a: "Giáo viên có thể chiếu trực tiếp trên lớp hoặc nhúng vào Google Sites / Google Colab, nhập dữ liệu mẫu nhỏ và bấm từng bước để học viên nhìn thấy ngay biến i, j, mid, dp, dist thay đổi trong bộ nhớ theo từng dòng code.",
  },
  {
    q: "Bộ đề mở rộng 6 tỉnh (23 bài) khác gì với 06 bộ đề chuẩn TP.HCM?",
    a: "06 bộ đề chuẩn TP.HCM (30 bài, 600 test Themis) bám sát cấu trúc 5 bài của đội tuyển TP.HCM. Bộ 06 đề mở rộng (23 bài mới biên soạn hoàn toàn độc lập, tham khảo khung cấu trúc 3–4–5 bài của 6 tỉnh 2026–2027) giúp học viên cọ xát đa dạng dạng bài trên Google Colab.",
  },
  {
    q: "Làm thế nào để chấm bài trên máy tính phòng tin học bằng phần mềm Themis 1.9?",
    a: "Mỗi bài đều có sẵn đoạn nạp File I/O tự động (đọc BAI1.INP..BAI5.INP và ghi BAI1.OUT..BAI5.OUT, tự fallback stdin khi chạy trên web/Colab). Giáo viên chỉ cần giải nén thư mục Tasks/ vào Themis 1.9 và bật Time Limit Factor = 2.5x cho Python.",
  },
  {
    q: "Trợ lý thầy Điệp AI (chế độ python-hsg12) có giải hộ nguyên bài không?",
    a: "Không. Trợ lý AI được cấu hình sư phạm để phân tích lỗi sai (WA/TLE/File I/O), gợi ý từng bước từ Subtask 1 đến Full 100% và tự động cộng 50 TMD-XP khi học viên hoàn thành bài nộp.",
  },
  {
    q: "Bộ tài liệu dành cho Giáo viên (Dạy – Ra đề – Chấm) bao gồm những gì?",
    a: "Gồm 03 tệp Word (.docx) in dùng ngay: Giáo án giảng dạy 12+4 tuần, Ngân hàng đề thi in phát học sinh (không lộ đáp án) kèm Ma trận đặc tả, Sổ tay Đáp án – Barem – Cài đặt Themis 1.9, cùng gói 230 test chấm thật (.INP/.OUT) và script chấm tự động.",
  },
  {
    q: "Học viên dùng điện thoại hoặc máy yếu không cài được Python có luyện tập được không?",
    a: "Được. Chỉ cần bấm nút 'Mở Google Colab' ở bất kỳ bộ đề nào (00 → 08), mọi bài toán đều có thể viết code, chạy thử và tự chấm Mini-Judge Themis 1.9 trực tiếp trên trình duyệt web hoàn toàn miễn phí.",
  },
];

export default function HsgTphcmPortalPage() {
  return (
    <div className="container">
      <div className="landing-layout">
        <div className="landing-main">
          {/* HERO CARD + 4 STAT TILES */}
          <section className="hero-premium" id="tong-quan">
            <div className="hero-top-grid">
              <div>
                <div className="hero-legal-line">
                  Kế hoạch 9763/KH-SGDĐT · Sở GD&amp;ĐT TP.HCM · MySTEAM Education
                </div>
                <h1>
                  Hệ sinh thái Bồi dưỡng &amp; Ngân hàng Đề HSG Tin học 12 TP.HCM (NH 2026–2027)
                </h1>
                <p className="hero-lead">
                  Trọn bộ <strong>06 bộ đề chuẩn Themis 1.9 (30 bài · 600 test)</strong> kết hợp{" "}
                  <strong>06 bộ đề luyện tập mở rộng (23 bài tham khảo cấu trúc 6 tỉnh)</strong>,
                  widget <strong>chạy tay từng dòng Python 3</strong> tương tác thật,{" "}
                  <strong>09 sổ tay Google Colab</strong> và{" "}
                  <strong>Bộ tài liệu Dạy – Ra đề – Chấm</strong> dành cho đội tuyển TT GDNN–GDTX
                  Thủ Đức (Thầy Trương Minh Điệp).
                </p>
                <div className="hero-cta-row">
                  <a href="#kho-6-de-tphcm" className="btn-hero-primary">
                    Vào kho 06 bộ đề TP.HCM <ArrowRight size={16} />
                  </a>
                  <a href="#chay-tay-python" className="btn-hero-ghost">
                    <Terminal size={15} /> Thử chạy tay từng dòng Python 3
                  </a>
                  <a
                    href={`${COLAB_BASE}/08_Bo_De_Luyen_Tap_Mo_Rong_6_Tinh_23_Bai_HSG12_TPHCM.ipynb`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-hero-ghost"
                  >
                    Mở Colab 23 bài mở rộng <ExternalLink size={14} />
                  </a>
                </div>
              </div>

              <ExamCountdown />
            </div>

            <div className="hero-stats-grid" aria-label="Chỉ số nổi bật của hệ sinh thái">
              <div className="hero-stat-tile">
                <div className="hero-stat-value">12 bộ đề</div>
                <div className="hero-stat-label">06 đề TP.HCM + 06 đề mở rộng 6 tỉnh</div>
              </div>
              <div className="hero-stat-tile">
                <div className="hero-stat-value">53 bài giải</div>
                <div className="hero-stat-label">Phân tầng Subtask · 830+ test Themis</div>
              </div>
              <div className="hero-stat-tile">
                <div className="hero-stat-value">Py3 · C++17</div>
                <div className="hero-stat-label">File I/O Themis 1.9 + chạy trên Colab</div>
              </div>
              <div className="hero-stat-tile">
                <div className="hero-stat-value">AI · 6 lớp</div>
                <div className="hero-stat-label">Trợ lý thầy Điệp 24/7 + kèm trực tiếp</div>
              </div>
            </div>
          </section>

          {/* SECTION 1: KHO 6 BỘ ĐỀ CHUẨN TP.HCM */}
          <section className="landing-section" id="kho-6-de-tphcm">
            <div className="sec-head">
              <div>
                <h2>1. Kho 06 Bộ đề Chuẩn HSG 12 TP.HCM (30 bài · 600 test Themis 1.9)</h2>
                <p>
                  Thời gian 120 phút · 05 bài/đề (4,5 – 4,5 – 4,0 – 4,0 – 3,0đ) · Đối chiếu chéo
                  Python 3 &amp; C++17 PASS 100%
                </p>
              </div>
              <Link href="/hsg-tphcm/de-06-thi-thu-tong-hop" className="btn btn-primary">
                Thi thử cuối kỳ 26/01/2027 <ArrowRight size={15} />
              </Link>
            </div>

            <div className="cards-2col">
              {EXAM_BANK.map((exam) => {
                const colabUrl = `${COLAB_BASE}/${EXAM_COLAB_FILES[exam.id] ?? "00_HUONG_DAN_COLAB_VA_THEMIS_HSG12_TPHCM.ipynb"}`;
                return (
                  <article key={exam.id} className="exam-showcase-card" id={`card-${exam.id}`}>
                    <div className={`exam-card-banner ${exam.isCapstone ? "capstone" : ""}`}>
                      <div>
                        <h3>{exam.title}</h3>
                        <div className="exam-card-banner-sub">{exam.subtitle}</div>
                      </div>
                      <span className="exam-badge-pill">
                        {exam.isCapstone ? "Thi thử 26/01" : "5 bài · 20đ"}
                      </span>
                    </div>

                    <div className="exam-card-body">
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

                      <div className="exam-card-actions">
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.65rem",
                            fontSize: "0.76rem",
                            color: "var(--ink-muted)",
                          }}
                        >
                          <span style={{ display: "inline-flex", alignItems: "center", gap: "0.2rem" }}>
                            <Timer size={13} /> 120p
                          </span>
                          <span style={{ display: "inline-flex", alignItems: "center", gap: "0.2rem" }}>
                            <FileCheck2 size={13} /> 100 test
                          </span>
                          <span style={{ display: "inline-flex", alignItems: "center", gap: "0.2rem" }}>
                            <Code2 size={13} /> Py3/C++
                          </span>
                        </div>
                        <div style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap" }}>
                          <a
                            href={colabUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn-secondary"
                            style={{ padding: "0.42rem 0.72rem", fontSize: "0.78rem" }}
                          >
                            Colab <ExternalLink size={12} />
                          </a>
                          <Link
                            href={`/hsg-tphcm/${exam.id}`}
                            id={`open-${exam.id}`}
                            className="btn btn-primary"
                            style={{ padding: "0.42rem 0.8rem", fontSize: "0.78rem" }}
                          >
                            Vào phòng thi <ArrowRight size={13} />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* SECTION 2: INTERACTIVE PYTHON 3 CODE TRACER */}
          <section className="landing-section" id="chay-tay-python">
            <div className="sec-head">
              <div>
                <h2>2. Widget "Chạy tay từng dòng Python 3" (Tương tác trực tiếp)</h2>
                <p>
                  Nhập dữ liệu tùy ý, bấm từng bước hoặc tự chạy để quan sát biến bộ nhớ và màn
                  hình kết quả — dùng chung cho Web App, Google Sites &amp; Google Colab
                </p>
              </div>
              <Link href="/tracer" className="btn btn-secondary">
                Mở toàn màn hình <ExternalLink size={14} />
              </Link>
            </div>

            <PythonCodeTracer />
          </section>

          {/* SECTION 3: EXTENDED 6 PROVINCES (23 PROBLEMS) */}
          <section className="landing-section" id="bo-de-mo-rong-6-tinh">
            <div className="sec-head">
              <div>
                <h2>3. Bộ đề Luyện tập Mở rộng (23 bài · Tham khảo cấu trúc 6 tỉnh 2026–2027)</h2>
                <p>
                  Biên soạn mới 100% theo chuẩn độ khó HSG 12 TP.HCM (Python 3 File I/O Themis 1.9),
                  kèm 230 bộ test thực tế và sổ tay Google Colab chạy chấm tự động
                </p>
              </div>
              <a
                href={`${COLAB_BASE}/08_Bo_De_Luyen_Tap_Mo_Rong_6_Tinh_23_Bai_HSG12_TPHCM.ipynb`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                Mở Colab giải trọn 23 bài <ExternalLink size={14} />
              </a>
            </div>

            <div className="cards-2col">
              {EXTENDED_6_PROVINCES.map((ex) => (
                <article key={ex.code} className="exam-showcase-card">
                  <div className="exam-card-banner extended">
                    <div>
                      <h3>Đề Mở Rộng {ex.code}</h3>
                      <div className="exam-card-banner-sub">{ex.style}</div>
                    </div>
                    <span className="exam-badge-pill">{ex.count}</span>
                  </div>
                  <div className="exam-card-body">
                    <ul className="problem-list">
                      {ex.problems.map((p) => (
                        <li key={p.idx}>
                          <span className="problem-name">
                            <strong>Bài {p.idx}:</strong> {p.name}
                          </span>
                          <span className="problem-pts">{p.pts}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="exam-card-actions">
                      <span style={{ fontSize: "0.76rem", color: "var(--ink-muted)" }}>
                        Python 3 · File I/O Themis 1.9 · 10 test/bài
                      </span>
                      <a
                        href={`${COLAB_BASE}/08_Bo_De_Luyen_Tap_Mo_Rong_6_Tinh_23_Bai_HSG12_TPHCM.ipynb`}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-secondary"
                        style={{ padding: "0.4rem 0.72rem", fontSize: "0.78rem" }}
                      >
                        Luyện trên Colab <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* SECTION 4: SIDE-BY-SIDE COMPARISON + AI MENTOR MOCKUP */}
          <section className="landing-section" id="so-sanh-he-sinh-thai">
            <div className="sec-head">
              <div>
                <h2>4. Khác biệt của Hệ sinh thái MySTEAM Education &amp; Trợ lý thầy Điệp AI</h2>
                <p>
                  Giải quyết triệt để 3 điểm nghẽn khi ôn thi HSG Tin học bằng Python 3 ở khối GDTX:
                  lệch File I/O, TLE trên dữ liệu lớn và bí hướng tối ưu Subtask
                </p>
              </div>
            </div>

            <div className="compare-grid">
              <div className="compare-card bad">
                <div className="compare-title">
                  <XCircle size={18} /> Tự ôn bằng file Word / PDF rời rạc
                </div>
                <ul className="compare-list">
                  <li>✕ Code mẫu chỉ dùng <code>stdin/stdout</code>, nộp vào Themis 1.9 bị 0 điểm NO OUTPUT.</li>
                  <li>✕ Thiếu bộ test lớn nên không phát hiện lỗi TLE Python hoặc tràn số biên.</li>
                  <li>✕ Đọc code đáp án dài nhưng không hiểu biến chạy ra sao ở từng vòng lặp.</li>
                  <li>✕ Hỏi bài trong nhóm chung dễ bị trôi tin hoặc chỉ nhận lời giải chép sẵn.</li>
                </ul>
              </div>

              <div className="compare-card good">
                <div className="compare-title">
                  <CheckCircle2 size={18} /> Hệ sinh thái MySTEAM Education (XMasterAI TMĐ)
                </div>
                <ul className="compare-list">
                  <li>✓ 100% bài giải có nạp File I/O Themis tự động + chạy thẳng trên Google Colab.</li>
                  <li>✓ Phân tầng rõ Subtask (40% → 70% → 100%) + Widget chạy tay từng dòng Python 3.</li>
                  <li>✓ 830+ test thật đã đối chiếu chéo tốc độ &amp; độ chính xác trước khi phát hành.</li>
                  <li>✓ Trợ lý thầy Điệp AI (<code>python-hsg12</code>) gợi ý từng bước + cộng 50 TMD-XP.</li>
                </ul>

                <div className="chat-mockup" aria-label="Minh họa hội thoại Trợ lý thầy Điệp AI">
                  <div className="chat-bubble student">
                    <strong>Học viên 12A2:</strong> Thầy ơi bài LCS 2000×2000 em viết 2 vòng for
                    Python bị TLE 1,7 giây ạ!
                  </div>
                  <div className="chat-bubble mentor">
                    <strong>
                      <Sparkles size={13} style={{ display: "inline", verticalAlign: "-2px" }} />{" "}
                      Trợ lý thầy Điệp (python-hsg12):
                    </strong>{" "}
                    Đúng hướng DP rồi! Để chạy dưới 50ms trong Python 3, em chuyển sang kỹ thuật{" "}
                    <strong>Bit-Parallel LCS</strong> bằng phép toán bit trên kiểu <code>int</code>{" "}
                    (xem Đề 03 – Bài 3 trên Colab). Thử viết lại dòng chuyển trạng thái rồi nộp kiểm
                    tra nhận +50 TMD-XP nhé!
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 5: 4-STEP WORKFLOW */}
          <section className="landing-section" id="quy-trinh-4-buoc">
            <div className="sec-head">
              <div>
                <h2>5. Quy trình 4 bước luyện thi thực chiến 120 phút</h2>
                <p>Áp dụng thống nhất cho cả 6 lớp đội tuyển 10A3, 10A5, 11A4, 12A2, 12T2, 12T3</p>
              </div>
            </div>

            <div className="steps-4grid">
              <div className="step-card">
                <div className="step-num">1</div>
                <h3>Mở đề &amp; Bấm giờ 120p</h3>
                <p>
                  Chọn 1 trong 06 bộ đề chuẩn TP.HCM hoặc 06 đề mở rộng trên web / Google Colab, đọc
                  kỹ ràng buộc Subtask.
                </p>
              </div>
              <div className="step-card">
                <div className="step-num">2</div>
                <h3>Chạy tay &amp; Lập trình Py3</h3>
                <p>
                  Dùng Widget chạy tay từng dòng kiểm chứng tư duy, viết <code>BAI1.PY..BAI5.PY</code>{" "}
                  chuẩn Fast I/O.
                </p>
              </div>
              <div className="step-card">
                <div className="step-num">3</div>
                <h3>Chấm tự động Themis 1.9</h3>
                <p>
                  Chạy Mini-Judge trên Colab hoặc nạp thư mục bài làm vào phòng máy Themis 1.9 (TL
                  Factor 2.5x).
                </p>
              </div>
              <div className="step-card">
                <div className="step-num">4</div>
                <h3>Hỏi Trợ lý AI &amp; Nhận XP</h3>
                <p>
                  Tối ưu các test còn WA/TLE cùng Trợ lý thầy Điệp và ghi nhận +50 TMD-XP theo dõi
                  tiến độ tuần.
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 6: TEACHER KIT (DẠY - RA ĐỀ - CHẤM) */}
          <section className="landing-section" id="bo-tai-lieu-giao-vien">
            <div className="sec-head">
              <div>
                <h2>6. Bộ Tài liệu Trọn gói cho Giáo viên (Dạy · Ra đề · Chấm)</h2>
                <p>
                  Xuất sẵn định dạng Word (<code>.docx</code>) in dùng ngay và bộ test chuẩn Themis
                  1.9 đồng bộ trên Google Drive (`admin@mysteam.education`)
                </p>
              </div>
            </div>

            <div className="teacher-kit-grid">
              <div className="kit-card">
                <div className="kit-tag">
                  <BookMarked size={13} style={{ display: "inline", verticalAlign: "-2px" }} /> Nghiệp
                  vụ 01 · DẠY
                </div>
                <h3>Giáo án Bồi dưỡng 12+4 Tuần (.docx)</h3>
                <p>
                  Kịch bản giảng dạy chi tiết từng buổi, hướng dẫn chiếu Widget Chạy tay từng dòng
                  Python 3 trên lớp và kế hoạch phân hóa 6 lớp đội tuyển.
                </p>
              </div>
              <div className="kit-card">
                <div className="kit-tag">
                  <FileCheck2 size={13} style={{ display: "inline", verticalAlign: "-2px" }} /> Nghiệp
                  vụ 02 · RA ĐỀ
                </div>
                <h3>Ngân hàng Đề in phát &amp; Ma trận (.docx)</h3>
                <p>
                  Đề thi sạch không lộ đáp án cho 06 đề mở rộng (23 bài) + ma trận trộn ngân hàng 53
                  bài chuẩn Kế hoạch 9763/KH-SGDĐT (120 phút – 20 điểm).
                </p>
              </div>
              <div className="kit-card">
                <div className="kit-tag">
                  <Code2 size={13} style={{ display: "inline", verticalAlign: "-2px" }} /> Nghiệp vụ
                  03 · CHẤM
                </div>
                <h3>Đáp án Barem (.docx) + 230 Test Themis (.zip)</h3>
                <p>
                  Lời giải phân tầng Subtask Python 3 File I/O, hướng dẫn cài Themis 1.9 (Python TL
                  Factor 2.5x), 230 test `.INP/.OUT` và script chấm hàng loạt.
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 7: FAQ ACCORDION */}
          <section className="landing-section" id="cau-hoi-thuong-gap">
            <div className="sec-head">
              <div>
                <h2>7. Câu hỏi thường gặp (FAQ)</h2>
                <p>Giải đáp nhanh cho học viên và giáo viên tổ Tin học</p>
              </div>
            </div>

            <div className="faq-list">
              {FAQS.map((item, idx) => (
                <details key={idx} className="faq-item" open={idx === 0}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>

        {/* RIGHT STICKY TOC SIDEBAR */}
        <LandingStickyToc />
      </div>
    </div>
  );
}
