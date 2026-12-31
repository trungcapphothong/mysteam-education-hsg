import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PythonCodeTracer } from "@/components/PythonCodeTracer";

export const metadata: Metadata = {
  title: "Chạy tay từng dòng Python 3 · mysteam.education",
  description:
    "Widget chạy tay từng dòng Python 3 tương tác trực tiếp 5 thuật toán trọng tâm HSG Tin học 12 TP.HCM (Sàng nguyên tố, Two Pointers, Binary Search, DP Đổi tiền, Dijkstra).",
};

export default function TracerStandalonePage() {
  return (
    <div className="container">
      <div style={{ marginBottom: "1rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
        <Link href="/hsg-tphcm" className="btn btn-secondary">
          <ArrowLeft size={15} /> Quay lại trang chủ mysteam.education
        </Link>
        <span style={{ fontSize: "0.84rem", color: "var(--ink-muted)" }}>
          Hỗ trợ nhúng Google Sites &amp; Google Colab tại <code>/sites/python-tracer.html?embed=1</code>
        </span>
      </div>
      <PythonCodeTracer />
    </div>
  );
}
