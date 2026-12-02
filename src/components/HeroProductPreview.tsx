"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, Cloud, KeyRound, Lock, ShieldCheck } from "lucide-react";

export function HeroProductPreview() {
  const [simulateSharedKms, setSimulateSharedKms] = useState(false);

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0b1322]/95 shadow-2xl shadow-black/50 backdrop-blur-xl">
      {/* Window Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-[#070c16] px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="ml-2 text-xs font-semibold text-slate-200">
            UACRF Console · Checkout &amp; Settlement Journey
          </span>
        </div>

        <button
          type="button"
          onClick={() => setSimulateSharedKms((v) => !v)}
          className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
            simulateSharedKms
              ? "border border-amber-400/50 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25"
              : "border border-slate-700 bg-slate-800/80 text-slate-200 hover:border-slate-500"
          }`}
        >
          {simulateSharedKms ? "Restore Clean Failover" : "Simulate Hidden Fault"}
        </button>
      </div>

      {/* Live Path Topology Card */}
      <div className="space-y-4 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
              9-Domain Failover Analysis
            </p>
            <p className="mt-0.5 text-sm font-semibold text-white">
              GCP Primary &rarr; AWS Standby Continuity Check
            </p>
          </div>
          {simulateSharedKms ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/40 bg-rose-500/15 px-3 py-1 text-xs font-semibold text-rose-300">
              <AlertTriangle className="h-3.5 w-3.5" /> AT RISK · Shared KMS Key
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" /> CERTIFIED · 9/9 Domains Disjoint
            </span>
          )}
        </div>

        {/* Cloud Nodes Preview */}
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-800 bg-[#080d17] p-3.5">
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span className="inline-flex items-center gap-1.5 font-semibold text-blue-300">
                <Cloud className="h-3.5 w-3.5" /> Primary Production
              </span>
              <span>us-central1</span>
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-1.5 text-[11px]">
              <span className="rounded bg-slate-900 px-2 py-1 text-slate-300">Compute: GKE</span>
              <span className="rounded bg-slate-900 px-2 py-1 text-slate-300">IdP: Okta Prod</span>
              <span className="rounded bg-slate-900 px-2 py-1 text-slate-300">DNS: Global Anycast</span>
              <span
                className={`rounded px-2 py-1 font-medium ${
                  simulateSharedKms
                    ? "border border-rose-500/40 bg-rose-500/15 text-rose-200"
                    : "bg-slate-900 text-slate-300"
                }`}
              >
                KMS: {simulateSharedKms ? "shared-key-01" : "gcp-hsm-prod"}
              </span>
            </div>
          </div>

          <div
            className={`rounded-xl border p-3.5 transition ${
              simulateSharedKms
                ? "border-rose-500/40 bg-rose-950/20"
                : "border-emerald-500/30 bg-emerald-950/15"
            }`}
          >
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span
                className={`inline-flex items-center gap-1.5 font-semibold ${
                  simulateSharedKms ? "text-rose-300" : "text-emerald-300"
                }`}
              >
                <ShieldCheck className="h-3.5 w-3.5" /> Failover Target
              </span>
              <span>us-east-1</span>
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-1.5 text-[11px]">
              <span className="rounded bg-slate-900/90 px-2 py-1 text-slate-200">Compute: EKS</span>
              <span className="rounded bg-slate-900/90 px-2 py-1 text-slate-200">IdP: Isolated Entra</span>
              <span className="rounded bg-slate-900/90 px-2 py-1 text-slate-200">DNS: Route53 DR</span>
              <span
                className={`rounded px-2 py-1 font-medium ${
                  simulateSharedKms
                    ? "border border-rose-500/40 bg-rose-500/20 text-rose-200"
                    : "border border-emerald-500/30 bg-emerald-500/10 text-emerald-200"
                }`}
              >
                KMS: {simulateSharedKms ? "shared-key-01" : "aws-cmk-isolated"}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Guardrail Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#070b14] px-3.5 py-2.5 text-xs">
          <div className="flex items-center gap-2">
            <KeyRound className="h-3.5 w-3.5 text-emerald-400" />
            <span className="text-slate-300">
              {simulateSharedKms
                ? "Automation paused — rotate standby encryption key to unlock safe failover."
                : "Two-person recovery approval armed · Safe auto-rollback active."}
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400">
            <Lock className="h-3 w-3" /> Audit Receipt Sealed
          </span>
        </div>
      </div>
    </div>
  );
}
