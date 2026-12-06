import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5 text-slate-950">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-950 text-emerald-400">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <span className="font-display text-sm font-bold tracking-[0.14em] uppercase">UACRF</span>
          </div>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600">
            The enterprise cloud resilience platform for proving failover readiness, governing
            production recovery, and automating compliance assurance across multi-cloud and AI
            estates.
          </p>
          <p className="mt-4 text-xs text-slate-400">
            Grounded in peer-reviewed operational resilience research (Fabiyi &amp; Yeboah, 2026).{" "}
            <a
              href="https://github.com/fenoch4real/uacrf-unified-adaptive-cloud-resilience-framework"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-slate-600 underline underline-offset-4 hover:text-slate-950"
            >
              Open-Source Core on GitHub (AGPL-3.0)
            </a>
            {" · "}Dual-licensed for commercial &amp; managed enterprise use.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-wider text-slate-950 uppercase">Product</h3>
          <ul className="mt-3 space-y-2.5 text-sm">
            <li>
              <Link href="/platform" className="transition hover:text-slate-950">
                Platform Capabilities
              </Link>
            </li>
            <li>
              <Link href="/guide" className="transition hover:text-slate-950">
                Guide &amp; Chaos Sandbox
              </Link>
            </li>
            <li>
              <Link href="/platform#editions" className="transition hover:text-slate-950">
                Deployment Editions
              </Link>
            </li>
            <li>
              <Link href="/trust" className="transition hover:text-slate-950">
                Trust &amp; Compliance Center
              </Link>
            </li>
            <li>
              <Link href="/request?type=PILOT_ASSESSMENT" className="transition hover:text-slate-950">
                Readiness Assessment
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-wider text-slate-950 uppercase">
            Customer Portal
          </h3>
          <ul className="mt-3 space-y-2.5 text-sm">
            <li>
              <Link href="/request" className="transition hover:text-slate-950">
                Book Demo / Pilot
              </Link>
            </li>
            <li>
              <Link href="/track" className="transition hover:text-slate-950">
                Track Request Status
              </Link>
            </li>
            <li>
              <Link href="/ops" className="transition hover:text-emerald-700">
                Operator Sign-In (/ops)
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
