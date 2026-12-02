import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNavbar } from "@/components/SiteNavbar";

export const metadata: Metadata = {
  title: "UACRF — Enterprise Cloud Resilience & Assurance Platform",
  description:
    "Prove failover readiness, enforce dual-approved production recovery with automatic rollback, and generate audit-ready compliance proof across multi-cloud and AI workloads.",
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
