"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, Cloud, KeyRound, Lock, ShieldCheck } from "lucide-react";

const VIEWS = [
  { id: "graph", label: "Topology & Path Proof" },
  { id: "approvals", label: "Two-Person Custody" },
  { id: "audit", label: "WORM Audit Receipts" },
] as const;

type ViewId = (typeof VIEWS)[number]["id"];

export function CenteredCommandStage() {
  const [view, setView] = useState<ViewId>("graph");
  const [faultActive, setFaultActive] = useState(false);

  return (
    <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-slate-200 bg-[#0b1220] text-white shadow-2xl shadow-slate-900/15 ring-1 ring-slate-900/5">
      {/* Application Top Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#070b14] px-5 py-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="font-mono-code text-xs text-slate-400">
            app.uacrf.io / workspace / global-clearing-prod
          </span>
        </div>

        <div className="flex items-center gap-2">
          {VIEWS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setView(item.id)}
              className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                view === item.id
                  ? "bg-emerald-500 text-slate-950"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Console Grid Body */}
      <div className="grid lg:grid-cols-12">
        {/* Left Navigation Sidebar */}
        <div className="border-b border-slate-800 bg-[#080d17] p-5 text-xs lg:col-span-3 lg:border-r lg:border-b-0">
          <p className="text-[10px] font-bold tracking-widest text-slate-500 uppercase">
            Protected Journeys
          </p>
          <div className="mt-3 space-y-1.5">
            {[
              { name: "Checkout & Settlement", cloud: "GCP -> AWS", healthy: !faultActive },
              { name: "Wire Clearing Core", cloud: "AWS -> OCI", healthy: true },
              { name: "Clinical Records API", cloud: "Azure Dual", healthy: true },
              { name: "AI Inference Gateway", cloud: "Vertex -> Bedrock", healthy: true },
            ].map((j, idx) => (
              <div
                key={j.name}
                className={`flex items-center justify-between rounded-xl px-3 py-2.5 ${
                  idx === 0
                    ? "border border-slate-700 bg-slate-900 text-white"
                    : "text-slate-400"
                }`}
              >
                <div>
                  <p className="font-semibold">{j.name}</p>
                  <p className="text-[10px] text-slate-500">{j.cloud}</p>
                </div>
                <span
                  className={`h-2 w-2 rounded-full ${
                    j.healthy ? "bg-emerald-400" : "bg-rose-400"
                  }`}
                />
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setFaultActive((v) => !v)}
            className="mt-5 w-full rounded-xl border border-slate-700 bg-slate-900/90 px-3 py-2 text-[11px] font-semibold text-slate-200 transition hover:border-slate-500"
          >
            {faultActive ? "Clear Simulated Key Fault" : "Inject Shared KMS Fault"}
          </button>
        </div>

        {/* Main Workspace Canvas */}
        <div className="p-6 lg:col-span-9">
          {view === "graph" && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-semibold tracking-wider text-emerald-400 uppercase">
                    Live Continuity Certification
                  </span>
                  <h3 className="font-display mt-0.5 text-xl font-bold text-white">
                    Checkout &amp; Settlement · Multi-Cloud Failover Path
                  </h3>
                </div>
                {faultActive ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/40 bg-rose-500/15 px-3 py-1 text-xs font-semibold text-rose-300">
                    <AlertTriangle className="h-3.5 w-3.5" /> HOLD · Shared Encryption Key
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" /> CERTIFIED · 9 / 9 Domains Disjoint
                  </span>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-9">
                {[
                  "Region",
                  "Zone",
                  "Cluster",
                  "IdP",
                  "KMS Key",
                  "DNS",
                  "Database",
                  "Pipeline",
                  "AI Vendor",
                ].map((axis) => {
                  const fail = faultActive && axis === "KMS Key";
                  return (
                    <div
                      key={axis}
                      className={`rounded-xl border p-2.5 text-center text-[11px] font-semibold ${
                        fail
                          ? "border-rose-500/60 bg-rose-500/15 text-rose-200"
                          : "border-slate-800 bg-[#080d17] text-slate-200"
                      }`}
                    >
                      <span className="block text-[10px] font-normal text-slate-400">Domain</span>
                      <span className="mt-0.5 block">{axis}</span>
                    </div>
                  );
                })}
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-800 bg-[#080d17] p-3.5 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-blue-400">
                    <Cloud className="h-3.5 w-3.5" /> Primary Region
                  </span>
                  <p className="mt-1 font-semibold text-white">GCP us-central1 · GKE</p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-[#080d17] p-3.5 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-emerald-400">
                    <KeyRound className="h-3.5 w-3.5" /> Approval Policy
                  </span>
                  <p className="mt-1 font-semibold text-white">
                    {faultActive ? "Paused (Manual Review)" : "Dual Approval + Auto-Undo"}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-[#080d17] p-3.5 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-emerald-400">
                    <Lock className="h-3.5 w-3.5" /> Audit Integrity
                  </span>
                  <p className="mt-1 font-semibold text-white">Signed · WORM Locked</p>
                </div>
              </div>
            </div>
          )}

          {view === "approvals" && (
            <div className="space-y-4 text-xs">
              <h3 className="font-display text-lg font-bold text-white">
                Two-Person Custody &amp; Safe Recovery Timeline
              </h3>
              <div className="space-y-2.5">
                {[
                  { step: "1. Proposer", actor: "Site Reliability On-Call", status: "Requested AWS Failover" },
                  { step: "2. Blast Check", actor: "UACRF Policy Gate", status: "Passed · Scope Unchanged" },
                  { step: "3. Reviewer", actor: "Security Lead (Independent)", status: "Approved Single-Use Token" },
                  { step: "4. Verification", actor: "8-Layer Live Customer Probe", status: "Healthy · No Undo Triggered" },
                ].map((row) => (
                  <div
                    key={row.step}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-[#080d17] px-4 py-3"
                  >
                    <span className="font-semibold text-emerald-400">{row.step}</span>
                    <span className="text-slate-300">{row.actor}</span>
                    <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {view === "audit" && (
            <div className="space-y-4 text-xs">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-bold text-white">
                  Watermarked Auditor Dossier · Ready to Share
                </h3>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-3 py-1 font-semibold text-emerald-300">
                  <ShieldCheck className="h-3.5 w-3.5" /> OSCAL 1.1.2 Validated
                </span>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { title: "DORA ICT Readiness", stat: "98.6% Covered" },
                  { title: "SOC 2 Type II Controls", stat: "Verified Continuously" },
                  { title: "Tamper Replay Check", stat: "100% Match (WORM)" },
                ].map((card) => (
                  <div
                    key={card.title}
                    className="rounded-xl border border-slate-800 bg-[#080d17] p-4"
                  >
                    <p className="text-slate-400">{card.title}</p>
                    <p className="mt-1.5 text-sm font-bold text-white">{card.stat}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
