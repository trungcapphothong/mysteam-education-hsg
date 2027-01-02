import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PyodideThemisJudge } from "@/components/PyodideThemisJudge";

export const metadata: Metadata = {
  title: "Chấm Python 3 WebAssembly (Pyodide · Themis 1.9) · mysteam.education",
  description:
    "Chạy và chấm thật mã nguồn Python 3 (File I/O BAIk.INP -> BAIk.OUT) ngay trên trình duyệt bằng Pyodide WebAssembly — 0đ máy chủ, không giới hạn học sinh.",
};

export default function PyodideJudgePage() {
  return (
    <div className="container">
      <div style={{ marginBottom: "1rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
        <Link href="/hsg-tphcm" className="btn btn-secondary">
          <ArrowLeft size={15} /> Quay lại trang chủ mysteam.education
        </Link>
        <span style={{ fontSize: "0.84rem", color: "var(--ink-muted)" }}>
          Hỗ trợ nhúng Google Sites &amp; GitHub Pages tại <code>/sites/pyodide-judge.html?embed=1</code>
        </span>
      </div>
      <PyodideThemisJudge />
    </div>
  );
}
