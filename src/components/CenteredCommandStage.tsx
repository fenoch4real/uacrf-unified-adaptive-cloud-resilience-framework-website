"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Cloud,
  KeyRound,
  Lock,
  Radio,
  ShieldCheck,
} from "lucide-react";

const VIEWS = [
  { id: "graph", label: "Topology & Path Proof" },
  { id: "approvals", label: "Two-Person Custody" },
  { id: "audit", label: "Verified Audit Receipts" },
] as const;

type ViewId = (typeof VIEWS)[number]["id"];

interface JourneyScenario {
  id: string;
  name: string;
  cloud: string;
  title: string;
  primaryRegion: string;
  standbyRegion: string;
  faultAxis: "KMS Key" | "DNS" | "IdP" | "AI Vendor";
  faultLabel: string;
  proposer: string;
  approvalAction: string;
  frameworkCoverage: string;
}

const JOURNEYS: JourneyScenario[] = [
  {
    id: "checkout",
    name: "Checkout & Settlement",
    cloud: "GCP -> AWS",
    title: "Checkout & Settlement · Multi-Cloud Failover Path",
    primaryRegion: "GCP us-central1 · GKE",
    standbyRegion: "AWS us-east-1 · EKS",
    faultAxis: "KMS Key",
    faultLabel: "Shared KMS Encryption Key",
    proposer: "Site Reliability On-Call",
    approvalAction: "Requested AWS Checkout Failover",
    frameworkCoverage: "EU DORA & SOC 2 Mapped",
  },
  {
    id: "wire",
    name: "Wire Clearing Core",
    cloud: "AWS -> OCI",
    title: "Wire Clearing Core · Sovereign Cross-Cloud Path",
    primaryRegion: "AWS us-east-1 · EKS",
    standbyRegion: "OCI us-ashburn-1 · OKE",
    faultAxis: "DNS",
    faultLabel: "Shared Authoritative DNS Provider",
    proposer: "Payments Infra Lead",
    approvalAction: "Requested OCI Clearing Shift",
    frameworkCoverage: "EU DORA & ISO 27001 Mapped",
  },
  {
    id: "clinical",
    name: "Clinical Records API",
    cloud: "Azure Dual",
    title: "Clinical Records API · HIPAA High-Availability Path",
    primaryRegion: "Azure East US · AKS",
    standbyRegion: "Azure Central US · AKS",
    faultAxis: "IdP",
    faultLabel: "Single-Tenant Identity Provider",
    proposer: "Cloud Platform Engineer",
    approvalAction: "Requested Central Region Failover",
    frameworkCoverage: "HIPAA Controls Mapped",
  },
  {
    id: "ai-gateway",
    name: "AI Inference Gateway",
    cloud: "Vertex -> Bedrock",
    title: "AI Inference Gateway · Multi-Vendor Safety Path",
    primaryRegion: "GCP Vertex AI · Shielded",
    standbyRegion: "AWS Bedrock · Isolated VPC",
    faultAxis: "AI Vendor",
    faultLabel: "Shared Upstream AI Quota Dependency",
    proposer: "MLOps Duty Engineer",
    approvalAction: "Requested Bedrock Model Failover",
    frameworkCoverage: "ISO 42001 AI Controls Mapped",
  },
];

const ALL_AXES = [
  "Region",
  "Zone",
  "Cluster",
  "IdP",
  "KMS Key",
  "DNS",
  "Database",
  "Pipeline",
  "AI Vendor",
] as const;

export function CenteredCommandStage() {
  const [selectedJourneyId, setSelectedJourneyId] = useState<string>(JOURNEYS[0].id);
  const [view, setView] = useState<ViewId>("graph");
  const [faultActive, setFaultActive] = useState(false);
  const [liveStatus, setLiveStatus] = useState<{ mode: "LIVE" | "SANDBOX"; detail: string }>({
    mode: "SANDBOX",
    detail: "Interactive Sandbox · Representative Scenario",
  });

  useEffect(() => {
    let active = true;
    fetch("/api/live-status")
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { mode?: "LIVE" | "SANDBOX"; detail?: string } | null) => {
        if (active && data?.mode && data?.detail) {
          setLiveStatus({ mode: data.mode, detail: data.detail });
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const journey = JOURNEYS.find((j) => j.id === selectedJourneyId) || JOURNEYS[0];

  return (
    <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-slate-200 bg-[#0b1220] text-white shadow-2xl shadow-slate-900/15 ring-1 ring-slate-900/5">
      {/* Application Top Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#070b14] px-5 py-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="font-mono-code text-xs text-slate-400">
            app.uacrf.io / workspace / {journey.id}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
              liveStatus.mode === "LIVE"
                ? "bg-emerald-500/15 text-emerald-300"
                : "border border-slate-700 bg-slate-900 text-slate-300"
            }`}
          >
            <Radio className="h-3 w-3" />
            {liveStatus.mode === "LIVE" ? "Live Telemetry Connected" : "Interactive Sample Scenario"}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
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
      <div className="grid text-left lg:grid-cols-12">
        {/* Left Interactive Journey Selector */}
        <div className="border-b border-slate-800 bg-[#080d17] p-5 text-xs lg:col-span-3 lg:border-r lg:border-b-0">
          <p className="text-[10px] font-bold tracking-widest text-slate-500 uppercase">
            Select Customer Journey
          </p>
          <div className="mt-3 space-y-1.5">
            {JOURNEYS.map((j) => {
              const isSelected = j.id === journey.id;
              const isHealthy = !(isSelected && faultActive);
              return (
                <button
                  key={j.id}
                  type="button"
                  onClick={() => setSelectedJourneyId(j.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition ${
                    isSelected
                      ? "border border-slate-700 bg-slate-900 text-white shadow-xs"
                      : "border border-transparent text-slate-400 hover:bg-slate-900/50 hover:text-slate-200"
                  }`}
                >
                  <div>
                    <p className="font-semibold">{j.name}</p>
                    <p className="text-[10px] text-slate-500">{j.cloud}</p>
                  </div>
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isHealthy ? "bg-emerald-400" : "bg-rose-400"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setFaultActive((v) => !v)}
            className={`mt-5 w-full rounded-xl border px-3 py-2 text-[11px] font-semibold transition ${
              faultActive
                ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25"
                : "border-rose-500/40 bg-rose-500/10 text-rose-200 hover:bg-rose-500/20"
            }`}
          >
            {faultActive ? `Resolve ${journey.faultAxis} Fault` : `Inject ${journey.faultAxis} Fault`}
          </button>
        </div>

        {/* Main Workspace Canvas */}
        <div className="flex flex-col justify-between p-6 lg:col-span-9">
          {view === "graph" && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-semibold tracking-wider text-emerald-400 uppercase">
                    Live Continuity Certification
                  </span>
                  <h3 className="font-display mt-0.5 text-xl font-bold text-white">
                    {journey.title}
                  </h3>
                </div>
                {faultActive ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/40 bg-rose-500/15 px-3 py-1 text-xs font-semibold text-rose-300">
                    <AlertTriangle className="h-3.5 w-3.5" /> HOLD · {journey.faultLabel}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" /> CERTIFIED · 9 / 9 Domains Disjoint
                  </span>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-9">
                {ALL_AXES.map((axis) => {
                  const fail = faultActive && axis === journey.faultAxis;
                  return (
                    <div
                      key={axis}
                      className={`rounded-xl border p-2.5 text-center text-[11px] font-semibold transition ${
                        fail
                          ? "border-rose-500/70 bg-rose-500/20 text-rose-200"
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
                    <Cloud className="h-3.5 w-3.5" /> Failover Pairing
                  </span>
                  <p className="mt-1 font-semibold text-white">
                    {journey.primaryRegion} &rarr; {journey.standbyRegion}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-[#080d17] p-3.5 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-emerald-400">
                    <KeyRound className="h-3.5 w-3.5" /> Approval Policy
                  </span>
                  <p className="mt-1 font-semibold text-white">
                    {faultActive ? "Paused (Manual Review Required)" : "Dual Approval + Auto-Undo"}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-[#080d17] p-3.5 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-emerald-400">
                    <Lock className="h-3.5 w-3.5" /> Compliance Scope
                  </span>
                  <p className="mt-1 font-semibold text-white">{journey.frameworkCoverage}</p>
                </div>
              </div>
            </div>
          )}

          {view === "approvals" && (
            <div className="space-y-4 text-xs">
              <h3 className="font-display text-lg font-bold text-white">
                Two-Person Custody &amp; Safe Recovery Timeline · {journey.name}
              </h3>
              <div className="space-y-2.5">
                {[
                  { step: "1. Proposer", actor: journey.proposer, status: journey.approvalAction },
                  {
                    step: "2. Blast Check",
                    actor: "UACRF Policy Gate",
                    status: faultActive ? `Held · ${journey.faultLabel}` : "Passed · Scope Unchanged",
                  },
                  {
                    step: "3. Reviewer",
                    actor: "Security Lead (Independent)",
                    status: faultActive ? "Waiting for Remediation" : "Approved Single-Use Token",
                  },
                  {
                    step: "4. Verification",
                    actor: "8-Layer Live Customer Probe",
                    status: faultActive ? "Not Executed (Protected)" : "Healthy · Zero Undo Needed",
                  },
                ].map((row) => (
                  <div
                    key={row.step}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-[#080d17] px-4 py-3"
                  >
                    <span className="font-semibold text-emerald-400">{row.step}</span>
                    <span className="text-slate-300">{row.actor}</span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        faultActive && row.step !== "1. Proposer"
                          ? "bg-amber-500/15 text-amber-300"
                          : "bg-emerald-500/15 text-emerald-300"
                      }`}
                    >
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {view === "audit" && (
            <div className="space-y-4 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-white">
                  Watermarked Auditor Dossier · {journey.name}
                </h3>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-3 py-1 font-semibold text-emerald-300">
                  <ShieldCheck className="h-3.5 w-3.5" /> OSCAL 1.1.2 Validated
                </span>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { title: "Target Compliance", stat: journey.frameworkCoverage },
                  {
                    title: "Readiness Verdict",
                    stat: faultActive ? "HOLD (Gap Highlighted)" : "Verified Continuously",
                  },
                  { title: "Integrity Check", stat: "100% Tamper-Free" },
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

          {/* Contextual Funnel Footer */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4 text-xs">
            <span className="text-slate-400">{liveStatus.detail}</span>
            <Link
              href={`/request?type=PILOT_ASSESSMENT&journey=${encodeURIComponent(journey.name)}`}
              className="inline-flex items-center gap-1.5 font-semibold text-emerald-400 transition hover:text-emerald-300"
            >
              Assess your own &ldquo;{journey.name}&rdquo; path <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
