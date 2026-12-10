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
  "Data Store",
  "Release",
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
    <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-lg shadow-slate-900/5">
      {/* Application Top Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>
          <span className="font-mono-code text-xs text-slate-500">
            {liveStatus.mode === "LIVE" ? `live.uacrf / ${journey.id}` : `tour-preview / ${journey.id}`}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${
              liveStatus.mode === "LIVE"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-amber-200 bg-amber-50 text-amber-900"
            }`}
          >
            <Radio className={`h-3 w-3 ${liveStatus.mode === "LIVE" ? "text-emerald-600" : "text-amber-600"}`} />
            {liveStatus.mode === "LIVE" ? "Live Telemetry Connected" : "Product Tour · Sample Scenario"}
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
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "text-slate-600 hover:bg-slate-200/70 hover:text-slate-950"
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
        <div className="border-b border-slate-200 bg-slate-50/70 p-5 text-xs lg:col-span-3 lg:border-r lg:border-b-0">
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
                      ? "border border-emerald-500/60 bg-white text-slate-950 shadow-xs ring-1 ring-emerald-500/20"
                      : "border border-transparent text-slate-600 hover:bg-white/80 hover:text-slate-950"
                  }`}
                >
                  <div>
                    <p className="font-semibold">{j.name}</p>
                    <p className="text-[10px] text-slate-500">{j.cloud}</p>
                  </div>
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isHealthy ? "bg-emerald-500" : "bg-rose-500"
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
                ? "border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
                : "border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100"
            }`}
          >
            {faultActive ? `Resolve ${journey.faultAxis} Fault` : `Inject ${journey.faultAxis} Fault`}
          </button>
        </div>

        {/* Main Workspace Canvas */}
        <div className="flex flex-col justify-between bg-white p-6 lg:col-span-9">
          {view === "graph" && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-semibold tracking-wider text-emerald-700 uppercase">
                    Live Continuity Certification
                  </span>
                  <h3 className="font-display mt-0.5 text-xl font-bold text-slate-950">
                    {journey.title}
                  </h3>
                </div>
                {faultActive ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700">
                    <AlertTriangle className="h-3.5 w-3.5" /> HOLD · {journey.faultLabel}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> CERTIFIED · 9 / 9 Domains Disjoint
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
                          ? "border-rose-300 bg-rose-50 text-rose-800"
                          : "border-slate-200 bg-slate-50/80 text-slate-800"
                      }`}
                    >
                      <span className="block text-[10px] font-normal text-slate-500">Domain</span>
                      <span className="mt-0.5 block">{axis}</span>
                    </div>
                  );
                })}
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-blue-700">
                    <Cloud className="h-3.5 w-3.5" /> Failover Pairing
                  </span>
                  <p className="mt-1 font-semibold text-slate-950">
                    {journey.primaryRegion} &rarr; {journey.standbyRegion}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                    <KeyRound className="h-3.5 w-3.5" /> Approval Policy
                  </span>
                  <p className="mt-1 font-semibold text-slate-950">
                    {faultActive ? "Paused (Manual Review Required)" : "Dual Approval + Auto-Undo"}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                    <Lock className="h-3.5 w-3.5" /> Compliance Scope
                  </span>
                  <p className="mt-1 font-semibold text-slate-950">{journey.frameworkCoverage}</p>
                </div>
              </div>
            </div>
          )}

          {view === "approvals" && (
            <div className="space-y-4 text-xs">
              <h3 className="font-display text-lg font-bold text-slate-950">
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
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3"
                  >
                    <span className="font-semibold text-emerald-700">{row.step}</span>
                    <span className="text-slate-700">{row.actor}</span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        faultActive && row.step !== "1. Proposer"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-emerald-100 text-emerald-800"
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
                <h3 className="font-display text-lg font-bold text-slate-950">
                  Watermarked Auditor Dossier · {journey.name}
                </h3>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-semibold text-emerald-800">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" /> OSCAL 1.1.2 Validated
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
                    className="rounded-xl border border-slate-200 bg-slate-50/80 p-4"
                  >
                    <p className="text-slate-500">{card.title}</p>
                    <p className="mt-1.5 text-sm font-bold text-slate-950">{card.stat}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Contextual Funnel Footer */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 text-xs">
            <span className="text-slate-500">{liveStatus.detail}</span>
            <Link
              href={`/request?type=PILOT_ASSESSMENT&journey=${encodeURIComponent(journey.name)}`}
              className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 transition hover:text-emerald-800"
            >
              Assess your own &ldquo;{journey.name}&rdquo; path <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
