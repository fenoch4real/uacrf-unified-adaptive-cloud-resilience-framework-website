"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, Lock, RotateCcw, Shield, ShieldAlert } from "lucide-react";

type PillarKey = "ASSESS" | "CONTROL" | "RECOVER" | "ASSURANCE";

const PILLARS: Record<
  PillarKey,
  {
    badge: string;
    title: string;
    promise: string;
    howItWorks: string;
    invariant: string;
    capabilities: string;
  }
> = {
  ASSESS: {
    badge: "Readiness Intelligence",
    title: "Prove failover paths truly avoid shared points of failure.",
    promise:
      "Multi-region cloud diagrams often hide shared identity providers, encryption keys, DNS routes, or AI vendors. UACRF tests 9 infrastructure and vendor dependency layers before certifying disaster readiness.",
    howItWorks:
      "Continuously discovers live assets and maps end-to-end business journeys into a unified dependency model—requiring independent technical verification before issuing signed readiness certificates.",
    invariant: "Shared encryption key or identity provider -> Flagged immediately with blast-radius trace",
    capabilities: "Asset Discovery · Journey Topology Mapping · Path Independence Certification",
  },
  CONTROL: {
    badge: "Change & Telemetry Guardrails",
    title: "Never mistake a quiet monitoring screen for a healthy system.",
    promise:
      "Conventional dashboards leave stale green indicators on screen when monitoring agents drop. UACRF fails closed immediately and gates high-impact actions behind policy verification and dual human approval.",
    howItWorks:
      "Enforces live policy rules across infrastructure, applications, databases, security, and AI workloads—automatically blocking deployments or failover tokens whenever risk scope expands unexpectedly.",
    invariant: "Missing or stale telemetry -> Fail-closed hold · Self-approval strictly prohibited",
    capabilities: "Live Telemetry Gate · Policy Enforcement · Two-Person Execution Custody",
  },
  RECOVER: {
    badge: "Guided Recovery & Rollback",
    title: "Controlled recovery with end-to-end verification and automatic undo.",
    promise:
      "A cloud provider returning '200 OK' does not guarantee customers can actually check out. UACRF orchestrates recovery step by step, checks every service layer afterward, and automatically reverts if live traffic fails.",
    howItWorks:
      "Authorizes recovery using single-use cryptographic approvals with strict blast-radius caps, running sequential health validations from compute through live customer journey probes.",
    invariant: "Customer journey probe degrades -> Automatic rollback restores known-good state",
    capabilities: "Bounded Recovery Workflows · Multi-Layer Health Check · Instant Safe Undo",
  },
  ASSURANCE: {
    badge: "Continuous Audit Proof",
    title: "Auditor-grade compliance proof generated as you operate.",
    promise:
      "Static screenshots and untested runbooks slow down every security review. UACRF binds live operational proof into write-once cloud storage and surfaces ready-to-review packages inside watermarked auditor portals.",
    howItWorks:
      "Rejects unverified synthetic claims, validates AI safety controls continuously, keeps dissenting security review findings transparent, and exports audit packages in standard regulatory formats.",
    invariant: "Write-Once Cloud Storage Lock · Tamper-Evident Receipts · OSCAL 1.1.2 Ready",
    capabilities: "Immutable Evidence Vault · Live Assurance Rooms · Automated Regulatory Reporting",
  },
};

export function InteractiveControlLoop() {
  const [active, setActive] = useState<PillarKey>("ASSESS");
  const [telemetryMissing, setTelemetryMissing] = useState(false);
  const [sharedKmsFault, setSharedKmsFault] = useState(false);

  const info = PILLARS[active];

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#0c121d] p-6 shadow-2xl md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div className="flex flex-wrap gap-2">
          {(Object.keys(PILLARS) as PillarKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setActive(key)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold tracking-wider uppercase transition ${
                active === key
                  ? "bg-emerald-500 text-slate-950"
                  : "border border-slate-700 text-slate-300 hover:border-slate-500 hover:text-white"
              }`}
            >
              {key}
            </button>
          ))}
        </div>

        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-300">
          {info.badge}
        </span>
      </div>

      <div className="mt-7 grid gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <h3 className="font-serif-display text-3xl leading-tight text-white md:text-4xl">
            {info.title}
          </h3>
          <p className="text-sm leading-relaxed text-slate-300 md:text-base">{info.promise}</p>
          <div className="rounded-xl border border-slate-800 bg-[#080d16] p-4">
            <p className="text-xs font-semibold tracking-wider text-blue-400 uppercase">
              How UACRF Delivers It
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{info.howItWorks}</p>
            <p className="mt-3 text-xs font-medium text-slate-400">{info.capabilities}</p>
          </div>
          <div className="flex items-center gap-2.5 text-xs font-medium text-emerald-300">
            <Lock className="h-4 w-4 shrink-0" />
            <span>{info.invariant}</span>
          </div>
        </div>

        {/* Interactive Fail-Closed Safety Preview */}
        <div className="rounded-xl border border-slate-800 bg-[#070b12] p-5 lg:col-span-5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
              Interactive Safety Preview
            </span>
            <button
              type="button"
              onClick={() => {
                setTelemetryMissing(false);
                setSharedKmsFault(false);
              }}
              className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-white"
            >
              <RotateCcw className="h-3 w-3" /> Reset
            </button>
          </div>

          <div className="mt-4 space-y-3">
            <label className="flex cursor-pointer items-center justify-between rounded-lg border border-slate-800 bg-slate-900/50 px-3.5 py-2.5 text-xs">
              <span className="text-slate-300">Simulate Missing Telemetry Probe</span>
              <input
                type="checkbox"
                checked={telemetryMissing}
                onChange={(e) => setTelemetryMissing(e.target.checked)}
                className="h-4 w-4 accent-amber-500"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between rounded-lg border border-slate-800 bg-slate-900/50 px-3.5 py-2.5 text-xs">
              <span className="text-slate-300">Simulate Shared Primary / Backup Encryption Key</span>
              <input
                type="checkbox"
                checked={sharedKmsFault}
                onChange={(e) => setSharedKmsFault(e.target.checked)}
                className="h-4 w-4 accent-amber-500"
              />
            </label>
          </div>

          <div className="mt-5 space-y-2.5 border-t border-slate-800 pt-4 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-400">Health Telemetry Gate:</span>
              {telemetryMissing ? (
                <span className="inline-flex items-center gap-1.5 rounded bg-amber-500/15 px-2.5 py-1 font-semibold text-amber-300">
                  <AlertTriangle className="h-3.5 w-3.5" /> HOLD (Fail-Closed Unknown)
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded bg-emerald-500/15 px-2.5 py-1 font-semibold text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" /> VERIFIED (All Probes Live)
                </span>
              )}
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-400">Failover Independence:</span>
              {sharedKmsFault ? (
                <span className="inline-flex items-center gap-1.5 rounded bg-rose-500/15 px-2.5 py-1 font-semibold text-rose-300">
                  <ShieldAlert className="h-3.5 w-3.5" /> AT RISK (Shared KMS)
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded bg-emerald-500/15 px-2.5 py-1 font-semibold text-emerald-300">
                  <Shield className="h-3.5 w-3.5" /> CERTIFIED (9 Domains Isolated)
                </span>
              )}
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-400">Recovery Execution:</span>
              <span className="font-medium text-slate-200">
                {telemetryMissing || sharedKmsFault
                  ? "BLOCKED — Human Review Required"
                  : "ARMED — Dual Approval Ready"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
