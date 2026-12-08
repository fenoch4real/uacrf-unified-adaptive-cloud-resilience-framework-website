"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, XCircle } from "lucide-react";

const SCENES = [
  {
    step: "01",
    tab: "Hidden Shared Risk",
    headline: "Before any outage: Primary & DR silently share one encryption key.",
    withoutUacrf:
      "Multi-region cloud diagrams show green across two regions. Nobody catches that disaster recovery still calls the primary KMS vault.",
    withUacrf:
      "UACRF flags the shared KMS dependency across 9 fault domains days in advance—before an outage reveals it.",
  },
  {
    step: "02",
    tab: "Telemetry Goes Quiet",
    headline: "11:42 PM: Monitoring collectors lag during a network brownout.",
    withoutUacrf:
      "Legacy dashboards keep showing cached green status, or automation triggers a risky regional failover off incomplete signals.",
    withUacrf:
      "UACRF immediately freezes unsafe automation (Zero-Assumption Hold) until live operational probes confirm clean telemetry.",
  },
  {
    step: "03",
    tab: "Human Custody Gate",
    headline: "11:48 PM: Engineering initiates emergency failover to standby cloud.",
    withoutUacrf:
      "An exhausted on-call engineer runs a wiki script alone while production dependencies have drifted since last month's release.",
    withUacrf:
      "Independent two-person approval plus an automatic live blast-radius check verify recovery scope right before execution.",
  },
  {
    step: "04",
    tab: "Live Customer Proof",
    headline: "11:51 PM: Cloud API reports 200 OK—but customer checkout hangs.",
    withoutUacrf:
      "Dashboard declares failover complete while real transactions drop silently for 40 minutes before customer support catches it.",
    withUacrf:
      "Layer 8 live checkout probe catches the stalled payment flow immediately, rolls back safely in under 60 seconds, and seals the audit trail.",
  },
];

export function OutageStoryWalkthrough() {
  const [idx, setIdx] = useState(0);
  const scene = SCENES[idx];

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 bg-slate-50/80 px-6 py-5 md:px-8">
        <p className="text-xs font-semibold tracking-widest text-blue-600 uppercase">
          Day-in-the-Life Walkthrough
        </p>
        <h2 className="font-display mt-1.5 text-2xl font-bold text-slate-950 sm:text-3xl">
          How UACRF stops a cascading failover failure in real time
        </h2>

        <div className="mt-5 grid gap-2 sm:grid-cols-4">
          {SCENES.map((item, i) => (
            <button
              key={item.step}
              type="button"
              onClick={() => setIdx(i)}
              className={`rounded-xl border px-4 py-3 text-left transition ${
                idx === i
                  ? "border-slate-950 bg-slate-950 text-white shadow-xs"
                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
              }`}
            >
              <span
                className={`block text-[10px] font-bold tracking-wider uppercase ${
                  idx === i ? "text-emerald-400" : "text-slate-400"
                }`}
              >
                Stage {item.step}
              </span>
              <span className="mt-0.5 block text-xs font-bold">{item.tab}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 md:p-8">
        <div className="flex items-center gap-2 text-xs font-semibold text-amber-700">
          <AlertTriangle className="h-4 w-4 shrink-0" />
          <span>{scene.headline}</span>
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-6">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-rose-700 uppercase">
              <XCircle className="h-4 w-4" /> Typical Outcome Without UACRF
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">{scene.withoutUacrf}</p>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-emerald-700 uppercase">
              <CheckCircle2 className="h-4 w-4" /> Outcome With UACRF
            </div>
            <p className="mt-3 text-sm leading-relaxed font-medium text-slate-900">
              {scene.withUacrf}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
