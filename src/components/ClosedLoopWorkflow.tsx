"use client";

import { useState } from "react";
import { CheckCircle2, Cloud, FileCheck2, Lock, RotateCcw } from "lucide-react";

const PHASES = [
  {
    id: "discover",
    step: "01",
    label: "Discover & Map",
    icon: Cloud,
    headline: "Zero-agent dependency discovery mapped to customer journeys",
    summary:
      "UACRF connects over read-only cloud IAM roles and Kubernetes discovery APIs—automatically grouping microservices, databases, encryption keys, identity providers, and AI endpoints under business journeys.",
    inputs: ["Cloud Resource & IAM Graphs", "Kubernetes Ingress & Workloads", "Telemetry & Webhook Signals"],
    outputs: ["Unified Journey Dependency Map", "Automated Sensitive Data Scrubbing", "Real-Time Drift Detection"],
  },
  {
    id: "certify",
    step: "02",
    label: "Prove Isolation",
    icon: Lock,
    headline: "Catch hidden single points of failure before outages hit",
    summary:
      "Every primary-to-failover route is tested across 9 full-stack fault domains—ensuring backup paths never depend on a shared KMS key, IdP, DNS resolver, release pipeline, or AI vendor.",
    inputs: ["9 Fault-Domain Test Rules", "Cross-Region Key & Identity Graph", "Release Change Deltas"],
    outputs: ["Failover Independence Scorecard", "Blast-Radius Witness Path", "Pre-Merge Release Warnings"],
  },
  {
    id: "recover",
    step: "03",
    label: "Verify & Undo",
    icon: RotateCcw,
    headline: "Dual-approved failover with 8-layer probe & auto-rollback",
    summary:
      "Production failovers halt cleanly whenever health signals lag, enforce independent two-person approval, verify live customer checkout post-cutover, and automatically revert within seconds if probes degrade.",
    inputs: ["Two-Person Signed Token", "Live Pre-Flight Blast Check", "End-to-End Synthetic Probes"],
    outputs: ["Bounded Failover Execution", "Deterministic Auto-Rollback on Failure", "Zero Self-Approved Changes"],
  },
  {
    id: "prove",
    step: "04",
    label: "Certify Compliance",
    icon: FileCheck2,
    headline: "Continuous tamper-proof audit evidence without screenshot prep",
    summary:
      "Every readiness assessment, policy hold, and recovery event converts automatically into digitally signed evidence mapped across 13 frameworks including SOC 2, ISO 27001/22301/42001, DORA, PCI DSS v4.0, HIPAA, NIST AI RMF, FedRAMP, NIS2/NERC CIP, and NIST SSDF.",
    inputs: ["Verified Operational Checks", "Audit Trail Signatures", "Framework Control Crosswalks"],
    outputs: ["Watermarked Auditor Rooms", "OSCAL 1.1.2 Package Exports", "Board-Ready Resilience Reports"],
  },
];

export function ClosedLoopWorkflow() {
  const [activeId, setActiveId] = useState(PHASES[0].id);
  const phase = PHASES.find((p) => p.id === activeId) || PHASES[0];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-xs font-semibold tracking-widest text-emerald-700 uppercase">
            How UACRF Operates End-to-End
          </p>
          <h2 className="font-display mt-1.5 text-2xl font-bold text-slate-950 sm:text-3xl">
            Four connected stages from discovery to audit sign-off
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {PHASES.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setActiveId(p.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                activeId === p.id
                  ? "bg-slate-950 text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300"
              }`}
            >
              {p.step}. {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-7 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
            <phase.icon className="h-5 w-5" />
          </div>
          <h3 className="font-display mt-4 text-xl font-bold text-slate-950 sm:text-2xl">
            {phase.headline}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">{phase.summary}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
            <p className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
              Verified Inputs
            </p>
            <ul className="mt-3 space-y-2.5 text-xs text-slate-700">
              {phase.inputs.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5">
            <p className="text-[11px] font-bold tracking-wider text-emerald-800 uppercase">
              Guaranteed Outputs
            </p>
            <ul className="mt-3 space-y-2.5 text-xs font-medium text-slate-900">
              {phase.outputs.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
