"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  RotateCcw,
  ShieldCheck,
  Users,
} from "lucide-react";

const STAGES = [
  {
    id: "assess",
    step: "01",
    timing: "Days 1–4 · Zero Write Risk",
    title: "Read-Only Cloud & AI Assessment",
    icon: ClipboardCheck,
    summary:
      "Connect AWS, GCP, Azure, OCI, and OpenTelemetry feeds using strictly read-only IAM packs (zero production write permissions). Standardized IaC tags group microservices, databases, encryption keys, and AI workloads automatically for owner confirmation.",
    customerPersonas: "Cloud Security / IAM Lead · Platform SRE · MLOps Lead",
    uacrfPersonas: "Cloud & IAM Delivery Engineer · AI Resilience Advisor",
    surfaces: "/setup · /settings/connections · /services#promotion-inbox · /agents",
    deliverables: [
      "Read-only cloud discovery across 20 resource families",
      "Normalized AI agent & deterministic-fallback inventory",
      "PII/PHI scrubbing active at telemetry ingestion",
    ],
    guardrail: "Zero Day-1 write credentials required (`VERIFIED_READ_ONLY`).",
  },
  {
    id: "bia",
    step: "02",
    timing: "Week 1–2 · 60-Min Workshop",
    title: "Journey Mapping & Two-Person BIA",
    icon: Users,
    summary:
      "Product, SRE, and Finance/Risk teams meet for one structured 60-minute workshop to model priority Customer Journeys (such as Checkout or Claims), bind services + AI agents, and dual-approve financial or patient downtime tolerances before baseline scoring.",
    customerPersonas: "Product Journey Owner (Author) · Finance / Risk Lead (2nd Approver)",
    uacrfPersonas: "Principal Solutions Architect · Engagement Lead",
    surfaces: "/journeys · /dependencies · /ai-dependencies · /assess",
    deliverables: [
      "Two-person-approved Business Impact Profile ($/hr or patient exposure)",
      "9-Domain P5 Shared-Fate Scorecard catching shared KMS / IdP / DNS",
      "Week-2 Executive Assessment Readout & RS256-sealed P1 dossier",
    ],
    guardrail: "Self-approval blocked (HTTP 403); two distinct customer owners sign off BIA.",
  },
  {
    id: "monitor",
    step: "03",
    timing: "Weeks 2–4 · Continuous Truth",
    title: "24/7 Monitoring & Shift-Left CI Gate",
    icon: Activity,
    summary:
      "Graduate from point-in-time assessment into continuous monitoring across Prometheus, Datadog, PagerDuty, and multi-cloud telemetry. Stale or missing signals shift immediately to UNKNOWN, AI models stay in SHADOW with <= 0.15 drift guards, and Terraform PRs are checked pre-merge.",
    customerPersonas: "Platform / SRE Operator · DevOps Lead · AI Governance Lead",
    uacrfPersonas: "Solutions Architect · SRE Delivery Lead",
    surfaces: "/ · /control · /models · /settings/webhooks",
    deliverables: [
      "Live Journey Exposure & Service Fleet Heatmap (NORMAL / ELEVATED / UNKNOWN)",
      "Pre-merge CI/CD SPOF gate blocking shared KMS/IdP traps in PRs",
      "Verified AI fallback posture & automated SHADOW drift protection",
    ],
    guardrail: "Never fakes green on stale caches (> 300s flips automatically to UNKNOWN).",
  },
  {
    id: "recover",
    step: "04",
    timing: "Week 4+ · Guarded Execution",
    title: "Two-Person Policy & Safe Recovery",
    icon: RotateCcw,
    summary:
      "Run approved remediations safely in Human-in-the-Loop DRY_RUN_SIMULATED mode first. When ready, enable bounded Temporal sagas with OPA policy checks, topology-widening protection, Global Kill Switch, and 8-layer post-action auto-rollback.",
    customerPersonas: "SRE Operator (Proposer) · 2nd-Person SecOps Approver",
    uacrfPersonas: "Principal Architect · Temporal / Recovery Specialist",
    surfaces: "/control/approvals · /recover · /advisory",
    deliverables: [
      "Two-person authorization & single-use RS256 execution tokens",
      "8-layer verification (Infra -> App -> AI -> Synthetic Journey Probe)",
      "PITR database restore & k6 latency continuity receipts",
    ],
    guardrail: "Stale approvals auto-cancel if blast radius widens mid-flight (HTTP 409).",
  },
  {
    id: "audit",
    step: "05",
    timing: "Ongoing · Day-90 & Beyond",
    title: "Continuous Audit Proof & Expansion",
    icon: FileCheck2,
    summary:
      "Every telemetry check, policy decision, recovery seal, and Learn -> Adapt improvement writes directly to WORM storage and 13-framework OSCAL 1.1.2 packages. Share watermarked Assurance Rooms with external auditors and expand across business units quarterly.",
    customerPersonas: "GRC Compliance Lead · External Auditor (CPA/QSA/3PAO) · CFO",
    uacrfPersonas: "Engagement Lead · Compliance / OSCAL Lead",
    surfaces: "/evidence · /knowledge · /assurance · /settings/admin-suite",
    deliverables: [
      "On-demand OSCAL 1.1.2 SSP across SOC 2, DORA, HIPAA, ISO 42001 & FedRAMP",
      "Time-bounded, watermarked External Assurance Rooms",
      "Quarterly Value Review (QVR) tracking outages prevented & audit hours saved",
    ],
    guardrail: "RFC 8785 cryptographic replay verifies zero tampering on audit dossiers.",
  },
];

const COMPLEXITY_TIERS = [
  {
    tier: "Tier 1 · Simple",
    window: "1–2 Weeks",
    scope: "1 Cloud · 1 Journey (4–8 services, 0–1 AI) · SaaS Read-Only Pilot",
    outcome: "First 9-domain P5 SPOF report & sealed P1 resilience scorecard",
    href: "/request?type=PILOT_ASSESSMENT",
  },
  {
    tier: "Tier 2 · Medium",
    window: "3–4 Weeks",
    scope: "2 Clouds + K8s · 2–3 Journeys · 2–3 AI Agents · CI SPOF Gate",
    outcome: "24/7 zero-assumption monitoring, PagerDuty freezes & PR guardrails",
    href: "/request?type=IMPLEMENTATION",
  },
  {
    tier: "Tier 3 · Complex",
    window: "4–6 Weeks",
    scope: "3–4 Clouds (AWS, GCP, Azure, OCI) · 4+ AI Agents · Customer Helm",
    outcome: "Customer-hosted Istio STRICT mTLS, verified AI fallbacks & HITL recovery",
    href: "/request?type=IMPLEMENTATION",
  },
  {
    tier: "Tier 4 · Highly Complex",
    window: "8–12 Weeks",
    scope: "Multi-BU Regulated Enclave · FIPS 140-3 · 10+ Journeys & AI Pipelines",
    outcome: "Temporal 8-layer auto-undo, max autonomy ceilings & 3PAO Assurance Rooms",
    href: "/request?type=ARCHITECTURE_REVIEW",
  },
];

export function ClientAdoptionLoop() {
  const [activeId, setActiveId] = useState(STAGES[0].id);
  const current = STAGES.find((s) => s.id === activeId) || STAGES[0];
  const Icon = current.icon;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-widest text-emerald-700 uppercase">
            End-to-End Customer Onboarding Loop · Assessment to Monitoring &amp; Audit
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold text-slate-950 sm:text-4xl">
            How organizations move onto UACRF — safely and without Day-1 write risk.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Because cloud APIs cannot guess business priority or financial tolerance on their own,
            every customer follows a transparent five-stage loop: start with a zero-write read-only
            assessment, confirm journeys and impact in one workshop, then scale into 24/7 monitoring,
            guarded recovery, and continuous audit proof.
          </p>
        </div>
        <Link
          href="/request"
          className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800"
        >
          Start Stage 1 Assessment <ArrowRight className="h-3.5 w-3.5 text-emerald-400" />
        </Link>
      </div>

      {/* Interactive 5-Stage Selector */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {STAGES.map((st) => {
            const StIcon = st.icon;
            const active = st.id === current.id;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => setActiveId(st.id)}
                className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition ${
                  active
                    ? "border-emerald-500 bg-emerald-50/70 shadow-xs ring-1 ring-emerald-500/40"
                    : "border-slate-200 bg-slate-50/70 hover:border-slate-300 hover:bg-white"
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={`text-[11px] font-bold tracking-wider uppercase ${
                      active ? "text-emerald-700" : "text-slate-500"
                    }`}
                  >
                    Stage {st.step}
                  </span>
                  <StIcon className={`h-4 w-4 ${active ? "text-emerald-700" : "text-slate-500"}`} />
                </div>
                <div className="mt-1.5 text-sm font-bold text-slate-950">{st.title}</div>
                <div className="mt-1 text-[11px] font-medium text-slate-600">{st.timing}</div>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detail Panel */}
        <div className="mt-6 grid gap-6 border-t border-slate-200 pt-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-800">
              <Icon className="h-3.5 w-3.5" /> Stage {current.step} · {current.timing}
            </div>
            <h3 className="font-display text-2xl font-bold text-slate-950">{current.title}</h3>
            <p className="text-sm leading-relaxed text-slate-600">{current.summary}</p>

            <div>
              <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                Concrete Stage Deliverables
              </p>
              <ul className="mt-2.5 space-y-2 text-xs text-slate-800">
                {current.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2 font-medium">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-5 text-xs lg:col-span-5">
            <div>
              <span className="font-bold tracking-wider text-slate-500 uppercase">
                Customer Personas Involved
              </span>
              <p className="mt-1 font-semibold text-slate-950">{current.customerPersonas}</p>
            </div>
            <div className="border-t border-slate-200 pt-3">
              <span className="font-bold tracking-wider text-slate-500 uppercase">
                UACRF Advisory &amp; Delivery Team
              </span>
              <p className="mt-1 font-semibold text-slate-950">{current.uacrfPersonas}</p>
            </div>
            <div className="border-t border-slate-200 pt-3">
              <span className="font-bold tracking-wider text-slate-500 uppercase">
                Active Platform Surfaces
              </span>
              <p className="font-mono-code mt-1 text-[11px] font-semibold text-blue-700">
                {current.surfaces}
              </p>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/90 p-3 text-emerald-900">
              <span className="inline-flex items-center gap-1.5 font-bold">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" /> Enforced Safety Boundary
              </span>
              <p className="mt-1 text-[11px] leading-relaxed">{current.guardrail}</p>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Complexity Blueprints */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {COMPLEXITY_TIERS.map((t) => (
          <div
            key={t.tier}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs transition hover:border-emerald-300"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-950">{t.tier}</span>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                  {t.window}
                </span>
              </div>
              <p className="mt-2.5 text-xs font-medium text-slate-800">{t.scope}</p>
              <p className="mt-2 text-[11px] leading-relaxed text-slate-600">{t.outcome}</p>
            </div>
            <Link
              href={t.href}
              className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
            >
              Scope This Tier <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
