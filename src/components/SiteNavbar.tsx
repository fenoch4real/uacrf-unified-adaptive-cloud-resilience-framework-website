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
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#06090f]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-500/40 bg-emerald-500/10 text-emerald-400 transition group-hover:border-emerald-400">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-sm font-bold tracking-[0.16em] text-white uppercase">
              UACRF
            </span>
            <span className="block text-[10px] tracking-wider text-slate-400 uppercase">
              Resilience Control Plane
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
                  active ? "text-emerald-400" : "text-slate-300 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/request"
            className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Request Demo &amp; Rollout
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </header>
  );
}
