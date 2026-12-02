"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ShieldCheck } from "lucide-react";

const NAV_LINKS = [
  { href: "/platform", label: "Platform" },
  { href: "/trust", label: "Trust & Compliance" },
  { href: "/track", label: "Track Request" },
  { href: "/ops", label: "Operator Desk" },
];

export function SiteNavbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
        <Link href="/" className="group flex items-center gap-3">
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
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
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
          <Link
            href="/request?type=PILOT_ASSESSMENT"
            className="hidden text-xs font-semibold text-slate-700 transition hover:text-slate-950 sm:inline-block"
          >
            Readiness Check
          </Link>
          <Link
            href="/request"
            className="inline-flex items-center gap-1.5 rounded-full bg-slate-950 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-slate-800"
          >
            Request Demo
            <ArrowUpRight className="h-3.5 w-3.5 text-emerald-400" />
          </Link>
        </div>
      </div>
    </header>
  );
}
