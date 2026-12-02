"use client";

import { useState } from "react";
import { CheckCircle2, FileCheck2, Lock, ShieldCheck } from "lucide-react";

type TabId = "PATH" | "RECEIPT" | "OSCAL";

export function TrustReceiptPreview() {
  const [tab, setTab] = useState<TabId>("PATH");

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-slate-50 px-6 py-4">
        <div>
          <p className="text-[11px] font-semibold tracking-wider text-emerald-700 uppercase">
            Live Assurance Portal Preview
          </p>
          <h2 className="font-display mt-0.5 text-lg font-bold text-slate-950">
            What External Auditors Inspect Inside Your UACRF Room
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: "PATH" as TabId, label: "9-Domain Path Proof" },
            { id: "RECEIPT" as TabId, label: "Sealed Receipt" },
            { id: "OSCAL" as TabId, label: "Regulatory Export" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                tab === item.id
                  ? "bg-slate-950 text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6">
        {tab === "PATH" && (
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                Primary vs. Failover Domain Isolation
              </p>
              <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
                {[
                  "Region: Disjoint",
                  "Zone: Disjoint",
                  "Cluster: Disjoint",
                  "Identity: Isolated",
                  "KMS Key: Isolated",
                  "DNS: Independent",
                  "Data Sync: Verified",
                  "CI/CD: Decoupled",
                  "AI Vendor: Dual",
                ].map((axis) => (
                  <div
                    key={axis}
                    className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-2 font-medium text-slate-800"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    <span className="truncate">{axis}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-emerald-200 bg-emerald-50/70 p-5">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                  <ShieldCheck className="h-3.5 w-3.5" /> Certified Independent Failover
                </span>
                <h3 className="mt-3 text-base font-bold text-slate-950">
                  Checkout &amp; Card Settlement · Production Certificate
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Auditors verify at a glance that disaster recovery tests actually isolate KMS
                  encryption keys, identity providers, DNS routing, and cloud failure zones.
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-emerald-200 pt-3 text-xs font-semibold text-emerald-900">
                <span>Signed Two-Person Sign-Off</span>
                <span>Valid for DORA / SOC 2</span>
              </div>
            </div>
          </div>
        )}

        {tab === "RECEIPT" && (
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-5 text-slate-200">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400">
                <Lock className="h-3.5 w-3.5" /> Tamper-Proof Signed Compliance Receipt
              </span>
              <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                Signature Verified · Zero Tampering
              </span>
            </div>
            <div className="mt-4 grid gap-3 text-xs sm:grid-cols-3">
              <div className="rounded-lg bg-slate-900 p-3">
                <p className="text-slate-400">Approvers Verified</p>
                <p className="mt-1 font-semibold text-white">2 Independent Operators</p>
              </div>
              <div className="rounded-lg bg-slate-900 p-3">
                <p className="text-slate-400">Post-Action Proof</p>
                <p className="mt-1 font-semibold text-emerald-300">8 / 8 Layers Healthy</p>
              </div>
              <div className="rounded-lg bg-slate-900 p-3">
                <p className="text-slate-400">Retention Custody</p>
                <p className="mt-1 font-semibold text-white">Write-Once Cloud Lock</p>
              </div>
            </div>
          </div>
        )}

        {tab === "OSCAL" && (
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                title: "OSCAL 1.1.2 Package",
                desc: "Machine-readable System Security Plan & live control status exportable in seconds.",
              },
              {
                title: "Watermarked Evidence PDF",
                desc: "Executive summary bundle tailored per external auditor with expiry timestamp.",
              },
              {
                title: "Gap & Remediation Feed",
                desc: "Transparently flags unverified or drifting controls alongside remediation plans.",
              },
            ].map((card) => (
              <div key={card.title} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <FileCheck2 className="h-4 w-4 text-blue-600" />
                <h4 className="mt-2.5 text-sm font-bold text-slate-950">{card.title}</h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{card.desc}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
