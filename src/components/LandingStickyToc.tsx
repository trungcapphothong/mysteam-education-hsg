"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BookOpen, ExternalLink, Terminal } from "lucide-react";

const TOC_ITEMS = [
  { id: "tong-quan", label: "Tổng quan chương trình" },
  { id: "kho-6-de-tphcm", label: "1. Kho 06 bộ đề TP.HCM (30 bài)" },
  { id: "chay-tay-python", label: "2. Chạy tay từng dòng Python 3" },
  { id: "bo-de-mo-rong-6-tinh", label: "3. Bộ đề mở rộng 6 tỉnh (23 bài)" },
  { id: "so-sanh-he-sinh-thai", label: "4. So sánh & Trợ lý thầy Điệp AI" },
  { id: "quy-trinh-4-buoc", label: "5. Quy trình 4 bước luyện thi" },
  { id: "bo-tai-lieu-giao-vien", label: "6. Bộ tài liệu Dạy · Ra đề · Chấm" },
  { id: "cau-hoi-thuong-gap", label: "7. Câu hỏi thường gặp (FAQ)" },
];

export function LandingStickyToc() {
  const [activeId, setActiveId] = useState("tong-quan");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-90px 0px -65% 0px", threshold: 0.05 }
    );

    TOC_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <aside className="landing-sidebar" aria-label="Mục lục và truy cập nhanh">
      <div className="sidebar-sticky">
        <div className="toc-card">
          <div className="toc-title">
            <BookOpen size={15} /> MỤC LỤC TRANG
          </div>
          <nav className="toc-list">
            {TOC_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`toc-link ${activeId === item.id ? "active" : ""}`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="sidebar-card">
          <div className="sidebar-card-title">Lối tắt Google Colab (1-Click)</div>
          <ul className="sidebar-links">
            <li>
              <a
                href="https://colab.research.google.com/github/trungcapphothong/mysteam-education-hsg/blob/main/colab-notebooks/00_HUONG_DAN_COLAB_VA_THEMIS_HSG12_TPHCM.ipynb"
                target="_blank"
                rel="noreferrer"
              >
                00. Hướng dẫn Colab &amp; 8 Template <ExternalLink size={12} />
              </a>
            </li>
            <li>
              <a
                href="https://colab.research.google.com/github/trungcapphothong/mysteam-education-hsg/blob/main/colab-notebooks/06_Giai_De_06_Thi_Thu_26_01_2027.ipynb"
                target="_blank"
                rel="noreferrer"
              >
                06. Đề thi thử cuối kỳ 26/01/2027 <ExternalLink size={12} />
              </a>
            </li>
            <li>
              <a
                href="https://colab.research.google.com/github/trungcapphothong/mysteam-education-hsg/blob/main/colab-notebooks/07_ThamDinh_Va_Giai_5_Bo_De_DOCX_ChuanHoa_HSG12_TPHCM.ipynb"
                target="_blank"
                rel="noreferrer"
              >
                07. 05 Đề DOCX chuẩn hóa Themis <ExternalLink size={12} />
              </a>
            </li>
            <li>
              <a
                href="https://colab.research.google.com/github/trungcapphothong/mysteam-education-hsg/blob/main/colab-notebooks/08_Bo_De_Luyen_Tap_Mo_Rong_6_Tinh_23_Bai_HSG12_TPHCM.ipynb"
                target="_blank"
                rel="noreferrer"
              >
                08. 06 Đề mở rộng 6 tỉnh (23 bài) <ExternalLink size={12} />
              </a>
            </li>
          </ul>
          <Link href="/tracer" className="btn btn-secondary" style={{ width: "100%", marginTop: "0.75rem", justifyContent: "center" }}>
            <Terminal size={14} /> Mở toàn màn hình Tracer
          </Link>
        </div>

        <div className="sidebar-instructor">
          <div className="instructor-badge">XMasterAI TMĐ · TT GDNN–GDTX Thủ Đức</div>
          <div className="instructor-name">Thầy Trương Minh Điệp</div>
          <p className="instructor-bio">
            Phụ trách bồi dưỡng đội tuyển HSG Tin học 12 TP.HCM (6 lớp 10A3, 10A5, 11A4, 12A2, 12T2, 12T3) theo Kế hoạch 9763/KH-SGDĐT.
          </p>
          <div className="instructor-meta">Google Workspace: admin@mysteam.education</div>
        </div>
      </div>
    </aside>
  );
}
