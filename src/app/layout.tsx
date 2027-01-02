import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "mysteam.education · HSG Tin học 12 TP.HCM (NH 2026–2027)",
  description:
    "Ngân hàng 06 bộ đề HSG Tin học 12 cấp TP.HCM chuẩn 120 phút theo Kế hoạch 9763/KH-SGDĐT – Hệ sinh thái XMasterAI TMĐ (Thầy Trương Minh Điệp, TT GDNN-GDTX Thủ Đức).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div className="top-ticker">
          <div className="top-ticker-inner">
            <span>
              Kỳ thi HSG Tin học 12 TP.HCM (KH 9763/KH-SGDĐT) · Ngày thi chính thức:{" "}
              <strong>26/01/2027</strong> · 120 phút · Themis 1.9
            </span>
            <a
              href="https://colab.research.google.com/github/trungcapphothong/mysteam-education-hsg/blob/main/colab-notebooks/08_Bo_De_Luyen_Tap_Mo_Rong_6_Tinh_23_Bai_HSG12_TPHCM.ipynb"
              target="_blank"
              rel="noreferrer"
              className="ticker-cta"
            >
              Mở Google Colab 23 bài mở rộng →
            </a>
          </div>
        </div>
        <header className="site-header">
          <div className="header-inner">
            <Link href="/hsg-tphcm" className="brand-lockup">
              <div className="brand-mark">TMĐ</div>
              <div>
                <div className="brand-title">mysteam.education · HSG Tin học 12 TP.HCM</div>
                <div className="brand-sub">
                  XMasterAI TMĐ · TT GDNN–GDTX Thủ Đức · Chuẩn 9763/KH-SGDĐT (120 phút)
                </div>
              </div>
            </Link>
            <nav className="nav-links" aria-label="Điều hướng chính">
              <Link href="/hsg-tphcm">Kho đề chuẩn</Link>
              <Link href="/pyodide-judge">Chấm Pyodide (0đ)</Link>
              <Link href="/tracer">Chạy tay Python 3</Link>
              <Link href="/hsg-tphcm/de-06-thi-thu-tong-hop">Thi thử 26/01/2027</Link>
              <a href="/sites/roadmap.html">Lịch 12+4 tuần</a>
              <a href="/sites/index.html">Google Sites</a>
            </nav>
          </div>
        </header>

        <main>{children}</main>

        <footer className="site-footer">
          <p>
            <strong>XMasterAI TMĐ</strong> – Thầy Trương Minh Điệp (TT GDNN–GDTX Thủ Đức) · Bồi
            dưỡng Học viên giỏi Tin học 12 TP.HCM theo Kế hoạch 9763/KH-SGDĐT (ngày thi 26/01/2027).
          </p>
                  <p style={{ marginTop: "0.35rem" }}>Tài khoản quản trị Google Workspace: <strong>admin@mysteam.education</strong></p>
        </footer>
      </body>
    </html>
  );
}
