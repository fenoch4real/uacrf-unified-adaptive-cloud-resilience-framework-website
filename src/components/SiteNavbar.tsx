import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";

export function SiteNavbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#06090f]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3 group">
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

        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex">
          <Link href="/platform" className="transition hover:text-white">
            Platform
          </Link>
          <Link href="/trust" className="transition hover:text-white">
            Trust &amp; Compliance
          </Link>
          <Link href="/track" className="transition hover:text-white">
            Track Request
          </Link>
          <Link href="/ops" className="text-slate-400 transition hover:text-emerald-300">
            Operator Desk
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/request"
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-slate-200"
          >
            Request Implementation
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </header>
  );
}
