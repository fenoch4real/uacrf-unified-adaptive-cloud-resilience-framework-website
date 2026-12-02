import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#05070c] text-slate-400">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5 text-white">
            <ShieldCheck className="h-5 w-5 text-emerald-400" />
            <span className="text-sm font-bold tracking-[0.16em] uppercase">UACRF</span>
          </div>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
            Unified Adaptive Cloud Resilience Framework. Proof over promises across AWS, Google
            Cloud, Azure, OCI, Kubernetes, and protected AI agent workloads.
          </p>
          <p className="mt-4 text-xs text-slate-500">
            Based on peer-reviewed research: Fabiyi &amp; Yeboah (2026), <em>NJBEI Review</em> · NID:{" "}
            <span className="font-mono-code text-slate-400">nid/njbei.2026.0001</span>
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-wider text-white uppercase">Product</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/platform" className="hover:text-white">
                Assess · Control · Recover · Evidence
              </Link>
            </li>
            <li>
              <Link href="/trust" className="hover:text-white">
                Trust &amp; Regulatory Crosswalk
              </Link>
            </li>
            <li>
              <Link href="/request?type=PILOT_ASSESSMENT" className="hover:text-white">
                Book Journey Assessment
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-wider text-white uppercase">Channels</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/request" className="hover:text-white">
                Request Implementation
              </Link>
            </li>
            <li>
              <Link href="/track" className="hover:text-white">
                Customer Request Tracker
              </Link>
            </li>
            <li>
              <Link href="/ops" className="hover:text-emerald-300">
                Remote Operator Desk
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
