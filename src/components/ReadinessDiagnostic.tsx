"use client";

import Link from "next/link";
import { useState } from "react";
import { AlertTriangle, ArrowRight, CheckCircle2, ShieldAlert } from "lucide-react";

const QUESTIONS = [
  {
    id: "shared_deps",
    riskLabel: "Unverified Shared Cloud Dependencies",
    prompt: "Do primary & backup regions still share an encryption vault, DNS, or identity provider?",
    weight: 30,
  },
  {
    id: "single_approver",
    riskLabel: "Unconstrained Single-Operator Recovery",
    prompt: "Can one engineer or script trigger production failover without independent verification?",
    weight: 25,
  },
  {
    id: "surface_checks",
    riskLabel: "Missing End-to-End Customer Verification",
    prompt: "Do recovery runbooks stop at HTTP 200 OK instead of verifying live customer checkout?",
    weight: 25,
  },
  {
    id: "manual_audits",
    riskLabel: "Manual Compliance Screenshot Prep",
    prompt: "Does your team gather SOC 2, DORA, or ISO resilience proof manually from runbooks?",
    weight: 20,
  },
] as const;

export function ReadinessDiagnostic() {
  const [risks, setRisks] = useState<Record<string, boolean>>({
    shared_deps: true,
    single_approver: true,
    surface_checks: false,
    manual_audits: true,
  });

  function toggle(id: string) {
    setRisks((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  const flagged = QUESTIONS.filter((q) => risks[q.id]);
  const penalty = flagged.reduce((sum, q) => sum + q.weight, 0);
  const score = Math.max(10, 100 - penalty);

  const summaryParam = flagged.map((f) => f.riskLabel).join("; ");

  return (
    <div
      id="readiness-check"
      className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
    >
      <div className="grid lg:grid-cols-12">
        {/* Left Interactive Questions */}
        <div className="space-y-4 p-6 md:p-8 lg:col-span-7">
          <div>
            <p className="text-xs font-semibold tracking-widest text-emerald-700 uppercase">
              Interactive Diagnostic
            </p>
            <h2 className="font-display mt-1.5 text-2xl font-bold text-slate-950 sm:text-3xl">
              Quick Failover &amp; Audit Readiness Check
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Toggle the gaps present in your current environment to see your estimated resilience
              score and recommended UACRF pilot focus.
            </p>
          </div>

          <div className="space-y-2.5 pt-2">
            {QUESTIONS.map((q) => {
              const active = !!risks[q.id];
              return (
                <label
                  key={q.id}
                  className={`flex cursor-pointer items-start justify-between gap-4 rounded-xl border p-4 transition ${
                    active
                      ? "border-amber-300 bg-amber-50/50"
                      : "border-slate-200 bg-slate-50/50 hover:border-slate-300"
                  }`}
                >
                  <div>
                    <span className="block text-xs font-bold text-slate-950">{q.prompt}</span>
                    <span className="mt-0.5 block text-[11px] text-slate-500">
                      Risk addressed: {q.riskLabel}
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={active}
                    onChange={() => toggle(q.id)}
                    className="mt-1 h-4 w-4 shrink-0 accent-amber-600"
                  />
                </label>
              );
            })}
          </div>
        </div>

        {/* Right Personalized Output Panel */}
        <div className="flex flex-col justify-between border-t border-slate-200 bg-[#080e1a] p-6 text-white md:p-8 lg:col-span-5 lg:border-t-0 lg:border-l">
          <div>
            <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Estimated Readiness Posture
            </p>
            <div className="mt-3 flex items-baseline gap-3">
              <span
                className={`font-display text-5xl font-bold ${
                  score >= 80
                    ? "text-emerald-400"
                    : score >= 50
                      ? "text-amber-300"
                      : "text-rose-400"
                }`}
              >
                {score}
              </span>
              <span className="text-sm text-slate-400">/ 100</span>
            </div>

            <div className="mt-5 space-y-2.5 border-t border-slate-800 pt-5 text-xs">
              {flagged.length === 0 ? (
                <div className="flex items-start gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-emerald-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>
                    Strong baseline posture. Use UACRF to keep continuous proof synced cleanly for
                    auditors across releases.
                  </span>
                </div>
              ) : (
                flagged.map((f) => (
                  <div
                    key={f.id}
                    className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 text-slate-200"
                  >
                    {score < 50 ? (
                      <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-rose-400" />
                    ) : (
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-300" />
                    )}
                    <span>{f.riskLabel}</span>
                  </div>
                ))
              )}
            </div>
          </div>

          <Link
            href={`/request?type=PILOT_ASSESSMENT${
              summaryParam ? `&gaps=${encodeURIComponent(summaryParam)}` : ""
            }`}
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            {flagged.length > 0
              ? `Fix ${flagged.length} Flagged Gap${flagged.length > 1 ? "s" : ""} With a Read-Only Pilot`
              : "Schedule Continuous Assurance Briefing"}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
