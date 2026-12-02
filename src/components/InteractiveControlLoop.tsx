"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, Lock, RotateCcw, Shield, ShieldAlert } from "lucide-react";

type PillarKey = "ASSESS" | "CONTROL" | "RECOVER" | "EVIDENCE";

const PILLARS: Record<
  PillarKey,
  {
    badge: string;
    title: string;
    promise: string;
    howItWorks: string;
    invariant: string;
    services: string;
  }
> = {
  ASSESS: {
    badge: "SKU-ASSESS · Patents P1 & P5",
    title: "Prove failover paths truly avoid shared failure domains.",
    promise:
      "Multi-region cloud diagrams lie when primary and backup routes secretly share an IdP, KMS key, DNS provider, or AI vendor. UACRF checks 9 fault axes before certifying continuity.",
    howItWorks:
      "Projects verified assets into a canonical 58-label / 55-relationship Neo4j topology, evaluates primary vs. fallback path independence, requires independent human review, and seals RFC 8785 + RS256 DecisionEnvelopes.",
    invariant: "Shared KMS_KEY or IDP -> Immediate NOT_INDEPENDENT flag with witness path",
    services: "S02 Catalog · S06 Graph · S07 Assessment",
  },
  CONTROL: {
    badge: "SKU-CONTROL · Appendix I & P2",
    title: "Never assume green when telemetry goes quiet.",
    promise:
      "Ordinary dashboards display stale green numbers when collectors drop. UACRF fails closed to UNKNOWN immediately and locks high-risk actions behind OPA Rego + two-person sign-off.",
    howItWorks:
      "Evaluates deterministic rules across Infrastructure, Platform, Application, Data, Security, and AI layers. Before issuing execution tokens, P2 checks whether topology widened since approval.",
    invariant: "Stale probe -> GOV-TEL-001 forces RiskState = UNKNOWN · SELF_APPROVAL_FORBIDDEN",
    services: "S05 Objectives · S10 Policy & Authority · OPA",
  },
  RECOVER: {
    badge: "SKU-RECOVER · Patents P3 & P6",
    title: "Crash-proof execution with automatic 8-layer rollback.",
    promise:
      "A cloud provider returning '200 OK' does not mean customer checkout works. Temporal sagas verify all 8 layers—and undo changes automatically if the live customer journey probe fails.",
    howItWorks:
      "Consumes single-use RS256 nonces, executes strict target- and traffic-capped cloud/Kubernetes adapters (dual-gated over DRY_RUN default), and runs CrossLayerValidator from Infra through Synthetic Customer Probe.",
    invariant: "Mandatory Layer 8 probe fails -> Automatic compensate() rollback executed",
    services: "S11 Recovery · Temporal 1.25 · AWS/GCP/Azure/OCI/K8s",
  },
  EVIDENCE: {
    badge: "SKU-EVIDENCE · Patents P4 & P7",
    title: "Tamper-proof audit rooms built automatically in real time.",
    promise:
      "Runbooks and LLM summaries can never be passed off as live operational proof. Verified artifacts lock into WORM Object Storage and flow cleanly into watermarked auditor portals.",
    howItWorks:
      "QualificationEngine rejects synthetic fallback claims (422), binds AI dependencies across 6 empirical checks, exports OSCAL 1.1.2 SSPs, and preserves blocking AI Critic dissent via P7 arbitration.",
    invariant: "No-Synthetic-Fallback · S3/GCS/Azure/OCI Object Lock WORM · OSCAL 1.1.2",
    services: "S04 Evidence · S08/S09 Governance · S14 Assurance Rooms",
  },
};

export function InteractiveControlLoop() {
  const [active, setActive] = useState<PillarKey>("ASSESS");
  const [telemetryMissing, setTelemetryMissing] = useState(false);
  const [sharedKmsFault, setSharedKmsFault] = useState(false);

  const info = PILLARS[active];

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#0c121d] p-6 md:p-8 shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div className="flex flex-wrap gap-2">
          {(Object.keys(PILLARS) as PillarKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setActive(key)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold tracking-wider uppercase transition ${
                active === key
                  ? "bg-white text-slate-950"
                  : "border border-slate-700 text-slate-300 hover:border-slate-500 hover:text-white"
              }`}
            >
              {key}
            </button>
          ))}
        </div>

        <span className="font-mono-code rounded-md border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] text-emerald-300">
          {info.badge}
        </span>
      </div>

      <div className="mt-7 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-5">
          <h3 className="font-serif-display text-3xl leading-tight text-white md:text-4xl">
            {info.title}
          </h3>
          <p className="text-sm leading-relaxed text-slate-300 md:text-base">{info.promise}</p>
          <div className="rounded-xl border border-slate-800 bg-[#080d16] p-4">
            <p className="text-xs font-semibold tracking-wider text-blue-400 uppercase">
              Under the Hood
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{info.howItWorks}</p>
            <p className="font-mono-code mt-3 text-xs text-slate-400">{info.services}</p>
          </div>
          <div className="flex items-center gap-2.5 text-xs font-medium text-emerald-300">
            <Lock className="h-4 w-4 shrink-0" />
            <span>{info.invariant}</span>
          </div>
        </div>

        {/* Live Interactive Fail-Closed Architecture Simulator */}
        <div className="lg:col-span-5 rounded-xl border border-slate-800 bg-[#070b12] p-5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
              Live Determinism Simulator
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
              <span className="text-slate-300">Simulate Missing / Stale Telemetry Probe</span>
              <input
                type="checkbox"
                checked={telemetryMissing}
                onChange={(e) => setTelemetryMissing(e.target.checked)}
                className="h-4 w-4 accent-amber-500"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between rounded-lg border border-slate-800 bg-slate-900/50 px-3.5 py-2.5 text-xs">
              <span className="text-slate-300">Simulate Shared Primary/DR KMS Key</span>
              <input
                type="checkbox"
                checked={sharedKmsFault}
                onChange={(e) => setSharedKmsFault(e.target.checked)}
                className="h-4 w-4 accent-amber-500"
              />
            </label>
          </div>

          <div className="mt-5 space-y-2.5 border-t border-slate-800 pt-4 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">S05 Risk Verdict:</span>
              {telemetryMissing ? (
                <span className="font-mono-code inline-flex items-center gap-1.5 rounded bg-amber-500/15 px-2.5 py-1 font-semibold text-amber-300">
                  <AlertTriangle className="h-3.5 w-3.5" /> UNKNOWN (GOV-TEL-001)
                </span>
              ) : (
                <span className="font-mono-code inline-flex items-center gap-1.5 rounded bg-emerald-500/15 px-2.5 py-1 font-semibold text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" /> NORMAL (VERIFIED)
                </span>
              )}
            </div>

            <div className="flex items-center justify-between">
              <span className="text-slate-400">S07 P5 Path Cert:</span>
              {sharedKmsFault ? (
                <span className="font-mono-code inline-flex items-center gap-1.5 rounded bg-rose-500/15 px-2.5 py-1 font-semibold text-rose-300">
                  <ShieldAlert className="h-3.5 w-3.5" /> NOT_INDEPENDENT (KMS_KEY)
                </span>
              ) : (
                <span className="font-mono-code inline-flex items-center gap-1.5 rounded bg-emerald-500/15 px-2.5 py-1 font-semibold text-emerald-300">
                  <Shield className="h-3.5 w-3.5" /> CERTIFIED (9 Axes Disjoint)
                </span>
              )}
            </div>

            <div className="flex items-center justify-between">
              <span className="text-slate-400">S10 / S11 Automation:</span>
              <span className="font-mono-code text-slate-200">
                {telemetryMissing || sharedKmsFault
                  ? "BLOCKED — Human Review Required"
                  : "ELIGIBLE — Bounded + 2-Person Gate"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
