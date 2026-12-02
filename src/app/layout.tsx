import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNavbar } from "@/components/SiteNavbar";

export const metadata: Metadata = {
  title: "UACRF — Unified Adaptive Cloud Resilience Framework",
  description:
    "Deterministic multi-cloud resilience control plane, two-person recovery governance, AI safety arbitration, and tamper-proof audit evidence.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col selection:bg-blue-500/30 selection:text-white">
        <SiteNavbar />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
