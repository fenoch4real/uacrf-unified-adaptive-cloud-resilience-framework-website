"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  Lock,
  RotateCcw,
  Shield,
  ShieldAlert,
} from "lucide-react";

type PillarKey = "ASSESS" | "CONTROL" | "RECOVER" | "ASSURANCE";

const PILLARS: Record<
  PillarKey,
  {
    tabLabel: string;
    badge: string;
    headline: string;
    summary: string;
    outcomes: string[];
    metrics: { label: string; value: string }[];
  }
> = {
  ASSESS: {
    tabLabel: "1. Assess",
    badge: "Failover Readiness",
    headline: "Find hidden single points of failure before an outage does.",
    summary:
      "Continuously maps how live customer journeys depend on cloud regions, identity providers, DNS, encryption keys, databases, and AI vendors—proving backup paths are genuinely independent.",
    outcomes: [
      "Tests 9 infrastructure & third-party fault domains automatically",
      "Catches shared KMS keys, DNS resolvers, and IdP bottlenecks early",
      "Produces signed readiness scorecards for engineering and board review",
    ],
    metrics: [
      { label: "Fault Domains Verified", value: "9 / 9 Axes" },
      { label: "Onboarding Footprint", value: "Read-Only" },
    ],
  },
  CONTROL: {
    tabLabel: "2. Control",
    badge: "Policy & Release Guardrails",
    headline: "Pause risky changes automatically when health signals go quiet.",
    summary:
      "Prevents teams or automation from acting on stale monitoring screens. Every high-impact production change requires verified telemetry, bounded blast radius, and dual human approval.",
    outcomes: [
      "Fails safely to HOLD whenever monitoring agents drop or lag",
      "Blocks deployments that silently expand cross-region blast radius",
      "Strictly separates change proposers from production approvers",
    ],
    metrics: [
      { label: "Approval Model", value: "Two-Person Gate" },
      { label: "Stale Telemetry Action", value: "Fail-Closed Hold" },
    ],
  },
  RECOVER: {
    tabLabel: "3. Recover",
    badge: "Guided Failover & Undo",
    headline: "Execute production recovery with automatic full-stack rollback.",
    summary:
      "Orchestrates step-by-step cloud and Kubernetes failovers using single-use tokens, then validates every stack layer through live synthetic customer checkout—rolling back automatically if probes fail.",
    outcomes: [
      "Single-use authorization prevents accidental duplicate or stale runs",
      "Verifies compute, data replication, security, AI, and live user journeys",
      "Triggers deterministic instant undo if end-to-end health degrades",
    ],
    metrics: [
      { label: "Verification Depth", value: "8 Mandatory Layers" },
      { label: "Mean Safe Rollback", value: "< 60 Seconds" },
    ],
  },
  ASSURANCE: {
    tabLabel: "4. Assurance",
    badge: "Continuous Audit Proof",
    headline: "Deliver auditor-ready compliance packages without manual screenshots.",
    summary:
      "Every readiness assessment, policy decision, and recovery action locks cleanly into immutable storage and flows straight into watermarked Auditor Rooms mapped to your regulatory mandates.",
    outcomes: [
      "Eliminates scramble before SOC 2, ISO 27001, DORA, PCI, HIPAA, and FedRAMP",
      "Shares live read-only Auditor Rooms with verifiable digital signatures",
      "Tracks AI model guardrails & dissenting security checks transparently",
    ],
    metrics: [
      { label: "Evidence Integrity", value: "Write-Once WORM" },
      { label: "Regulatory Crosswalk", value: "12+ Frameworks" },
    ],
  },
};

export function InteractiveControlLoop() {
  const [active, setActive] = useState<PillarKey>("ASSESS");
  const [telemetryMissing, setTelemetryMissing] = useState(false);
  const [sharedKmsFault, setSharedKmsFault] = useState(false);

  const info = PILLARS[active];

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg shadow-slate-200/60">
      {/* Module Switcher Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-slate-50/70 px-6 py-4">
        <div className="flex flex-wrap gap-2">
          {(Object.keys(PILLARS) as PillarKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setActive(key)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                active === key
                  ? "bg-slate-950 text-white shadow-xs"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-950"
              }`}
            >
              {PILLARS[key].tabLabel}
            </button>
          ))}
        </div>

        <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          {info.badge}
        </span>
      </div>

      <div className="grid gap-8 p-6 md:p-8 lg:grid-cols-12">
        {/* Left Capability Details */}
        <div className="flex flex-col justify-between space-y-6 lg:col-span-7">
          <div>
            <h3 className="font-display text-2xl font-bold text-slate-950 md:text-3xl">
              {info.headline}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 md:text-base">
              {info.summary}
            </p>

            <ul className="mt-5 space-y-2.5">
              {info.outcomes.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
            <div className="flex flex-wrap gap-6">
              {info.metrics.map((m) => (
                <div key={m.label}>
                  <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                    {m.label}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-slate-950">{m.value}</p>
                </div>
              ))}
            </div>
            <Link
              href="/platform"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 transition hover:text-blue-700"
            >
              See workflow in action <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Right Interactive Product Simulator */}
        <div className="rounded-xl border border-slate-200 bg-slate-950 p-5 text-white lg:col-span-5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
              Interactive Guardrail Preview
            </span>
            <button
              type="button"
              onClick={() => {
                setTelemetryMissing(false);
                setSharedKmsFault(false);
              }}
              className="inline-flex items-center gap-1 text-[11px] text-slate-400 transition hover:text-white"
            >
              <RotateCcw className="h-3 w-3" /> Reset
            </button>
          </div>

          <div className="mt-4 space-y-2.5">
            <label className="flex cursor-pointer items-center justify-between rounded-lg border border-slate-800 bg-slate-900/70 px-3.5 py-2.5 text-xs transition hover:border-slate-700">
              <span className="text-slate-200">Simulate Missing Health Telemetry</span>
              <input
                type="checkbox"
                checked={telemetryMissing}
                onChange={(e) => setTelemetryMissing(e.target.checked)}
                className="h-4 w-4 accent-amber-500"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between rounded-lg border border-slate-800 bg-slate-900/70 px-3.5 py-2.5 text-xs transition hover:border-slate-700">
              <span className="text-slate-200">Simulate Shared Encryption Key Across Regions</span>
              <input
                type="checkbox"
                checked={sharedKmsFault}
                onChange={(e) => setSharedKmsFault(e.target.checked)}
                className="h-4 w-4 accent-rose-500"
              />
            </label>
          </div>

          <div className="mt-5 space-y-3 border-t border-slate-800 pt-4 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-400">Live Telemetry Gate</span>
              {telemetryMissing ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-2.5 py-1 font-semibold text-amber-300">
                  <AlertTriangle className="h-3.5 w-3.5" /> Paused (Fail-Closed)
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 font-semibold text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Verified Live
                </span>
              )}
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-400">Failover Path Status</span>
              {sharedKmsFault ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/15 px-2.5 py-1 font-semibold text-rose-300">
                  <ShieldAlert className="h-3.5 w-3.5" /> Risk · Shared KMS
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 font-semibold text-emerald-300">
                  <Shield className="h-3.5 w-3.5" /> Certified (9 Domains)
                </span>
              )}
            </div>

            <div className="flex items-center justify-between gap-2 rounded-lg bg-slate-900 px-3 py-2.5">
              <span className="inline-flex items-center gap-1.5 text-slate-300">
                <Lock className="h-3.5 w-3.5 text-emerald-400" /> Recovery Policy
              </span>
              <span className="font-semibold text-white">
                {telemetryMissing || sharedKmsFault ? "Hold · Review Needed" : "Dual Approval Armed"}
              </span>
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span className="inline-flex items-center gap-1">
                <FileCheck2 className="h-3.5 w-3.5 text-blue-400" /> Audit Receipt
              </span>
              <span>Tamper-Evident WORM Vault</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
