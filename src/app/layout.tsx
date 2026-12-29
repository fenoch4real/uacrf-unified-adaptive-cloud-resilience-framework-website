import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNavbar } from "@/components/SiteNavbar";

export const metadata: Metadata = {
  title: "UACRF — Unified Adaptive Cloud Resilience Framework",
  description:
    "An independent operational resilience and executable governance control plane for multi-cloud and AI workloads: prove 9-axis failover independence, enforce policy-gated two-person recovery with 8-layer auto-rollback, and seal OSCAL 1.1.2 / WORM compliance proof.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-900 selection:bg-emerald-500/20 selection:text-slate-950">
        <SiteNavbar />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
