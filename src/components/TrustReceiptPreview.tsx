"use client";

import { useState } from "react";
import { CheckCircle2, FileCheck2, Lock, ShieldCheck } from "lucide-react";

type TabId = "PATH" | "RECEIPT" | "OSCAL";

export function TrustReceiptPreview() {
  const [tab, setTab] = useState<TabId>("PATH");
  const [verifiedPulse, setVerifiedPulse] = useState(false);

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
            { id: "OSCAL" as TabId, label: "OSCAL 1.1.2 Export" },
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
                  "IdP: Isolated",
                  "KMS Key: Isolated",
                  "DNS: Independent",
                  "Data Store: Verified",
                  "Release: Decoupled",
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
                  Auditors verify directly that disaster recovery paths genuinely isolate KMS
                  encryption keys, identity providers, DNS routing, and cloud zones.
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-emerald-200 pt-3 text-xs font-semibold text-emerald-900">
                <span>Signed Two-Person Sign-Off</span>
                <span>EU DORA &amp; SOC 2 Mapped</span>
              </div>
            </div>
          </div>
        )}

        {tab === "RECEIPT" && (
          <div className="rounded-xl border border-slate-200 bg-slate-50/90 p-5 text-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700">
                <Lock className="h-3.5 w-3.5" /> Tamper-Proof Signed Compliance Receipt
              </span>
              <button
                type="button"
                onClick={() => setVerifiedPulse(true)}
                className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-800 transition hover:bg-emerald-100"
              >
                {verifiedPulse
                  ? "Verified Clean (SHA-256 Digest Matched)"
                  : "Verify Digest Integrity"}
              </button>
            </div>
            <div className="mt-4 grid gap-3 text-xs sm:grid-cols-3">
              <div className="rounded-lg border border-slate-200 bg-white p-3">
                <p className="text-slate-500">Approvers Verified</p>
                <p className="mt-1 font-semibold text-slate-950">2 Independent Operators</p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-3">
                <p className="text-slate-500">Post-Action Proof</p>
                <p className="mt-1 font-semibold text-emerald-700">8 / 8 Layers Healthy</p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-3">
                <p className="text-slate-500">Retention Lock</p>
                <p className="mt-1 font-semibold text-slate-950">Immutable Cloud Object Lock</p>
              </div>
            </div>
          </div>
        )}

        {tab === "OSCAL" && (
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                title: "OSCAL 1.1.2 Baseline SSP",
                desc: "Machine-readable System Security Plan & live implemented control statuses ready for compliance review.",
              },
              {
                title: "Watermarked Auditor Room",
                desc: "Time-bounded, read-only portal view branded per external auditor organization and expiry window.",
              },
              {
                title: "SBOM & Drift Verification",
                desc: "Bundles supply-chain CycloneDX SBOM artifacts, Trivy scan results, and live drift status checks.",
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
