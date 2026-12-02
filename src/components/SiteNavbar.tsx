"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, ShieldCheck, X } from "lucide-react";

const REPO_URL =
  process.env.NEXT_PUBLIC_GITHUB_REPO_URL ||
  "https://github.com/fenoch4real/uacrf-unified-adaptive-cloud-resilience-framework";

const NAV_LINKS = [
  { href: "/platform", label: "Platform" },
  { href: "/guide", label: "Guide" },
  { href: "/#readiness-check", label: "Readiness Check" },
  { href: "/trust", label: "Trust & Compliance" },
  { href: "/track", label: "Track Request" },
];

export function SiteNavbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
        <Link href="/" className="group flex items-center gap-3" onClick={() => setMobileOpen(false)}>
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-950 text-emerald-400 shadow-xs transition group-hover:bg-slate-900">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <span className="font-display block text-sm font-bold tracking-[0.14em] text-slate-950 uppercase">
              UACRF
            </span>
            <span className="block text-[10px] font-medium tracking-wider text-slate-500 uppercase">
              Cloud Resilience Platform
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium md:flex">
          {NAV_LINKS.map((item) => {
            const isAnchor = item.href.includes("#");
            const active =
              !isAnchor && (pathname === item.href || pathname.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`transition ${
                  active
                    ? "font-semibold text-emerald-700"
                    : "text-slate-600 hover:text-slate-950"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="UACRF GitHub Repository"
            title="UACRF on GitHub"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-slate-300 hover:text-slate-950"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
              <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2.16c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.76 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.4-5.26 5.68.42.36.79 1.07.79 2.15v3.19c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
          </a>
          <Link
            href="/request?type=PILOT_ASSESSMENT"
            className="hidden text-xs font-semibold text-slate-700 transition hover:text-slate-950 lg:inline-block"
          >
            Book Pilot
          </Link>
          <Link
            href="/request"
            className="hidden items-center gap-1.5 rounded-full bg-slate-950 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-slate-800 sm:inline-flex"
          >
            Request Demo
            <ArrowUpRight className="h-3.5 w-3.5 text-emerald-400" />
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-700 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-6 py-4 md:hidden">
          <div className="flex flex-col space-y-3 text-sm font-medium">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1 text-slate-700 hover:text-slate-950"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/request"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white"
            >
              Request Demo <ArrowUpRight className="h-3.5 w-3.5 text-emerald-400" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
