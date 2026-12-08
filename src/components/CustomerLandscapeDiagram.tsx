"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Cloud, Cpu, Layers, Lock, ShieldCheck } from "lucide-react";

type NodeId = "estate" | "boundary" | "core" | "recovery" | "ai";

const NODE_DETAILS: Record<
  NodeId,
  {
    title: string;
    role: string;
    connection: string;
    detail: string;
    facts: string[];
  }
> = {
  estate: {
    title: "Your Cloud, Kubernetes & AI Workloads",
    role: "Connected Production Environment",
    connection: "AWS (EKS) · GCP (GKE) · Azure (AKS) · OCI (OKE) · OpenTelemetry",
    detail:
      "Your live customer applications stay untouched—no proprietary sidecar or kernel agent required on application containers.",
    facts: [
      "Read-only cloud credential pollers inspect topology & placement",
      "OpenTelemetry collectors stream infrastructure and application metrics",
      "Existing Vertex, Bedrock, OpenAI, Azure OpenAI & OCI GenAI endpoints stay monitored",
    ],
  },
  boundary: {
    title: "Zero-Trust Ingress & Privacy Scrubber",
    role: "Clean Security Separation",
    connection: "Keycloak OIDC / OAuth2 · PostgreSQL Row-Level Isolation · PII/PHI/PAN Scrubber",
    detail:
      "Every telemetry payload and inventory snapshot passes through pre-storage privacy scrubbing before touching UACRF storage—strictly separating read-only discovery identity from recovery keys.",
    facts: [
      "Automatically redacts emails, PHI, payment card numbers, and secrets",
      "Per-tenant row-level database isolation enforced in PostgreSQL",
      "Read-only discovery roles cannot authorize or run failovers",
    ],
  },
  core: {
    title: "UACRF Out-of-Band Resilience Core",
    role: "9-Domain Path Proof & Zero-Assumption Guardrails",
    connection: "Single-Writer Graph + Path Independence Engine + OPA Rego Policy Gate",
    detail:
      "Operates in an out-of-band control plane so a primary-region outage does not blind recovery. Continuously proves failover isolation across 9 fault domains and pauses automation whenever telemetry goes missing.",
    facts: [
      "Detects hidden shared KMS keys, IdPs, DNS, and release bottlenecks early",
      "Flags out-of-band cloud drift against certified topology automatically",
      "Requires independent two-person approval before releasing recovery tokens",
    ],
  },
  recovery: {
    title: "Deterministic Recovery & 8-Layer Probe",
    role: "Guided Failover Execution & Automatic Undo",
    connection: "Temporal Durable Workflows + Native Cloud Gateways + Synthetic Customer Probe",
    detail:
      "Re-checks live blast radius immediately before execution, runs bounded failover steps across AWS/GCP/Azure/OCI/K8s, verifies 8 stack layers through live customer tests, and auto-compensates on failure.",
    facts: [
      "Single-use signed tokens prevent accidental duplicate or stale failovers",
      "Validates Compute -> K8s -> App -> Data -> Security -> AI -> SLO -> User Probe",
      "Executes automatic compensation rollback if any mandatory layer degrades",
    ],
  },
  ai: {
    title: "Sandboxed AI Advisors & Outbound Assurance",
    role: "Safe Troubleshooting + Tamper-Proof Evidence",
    connection: "SSRF/PII AI Firewall + Optional Shadow ML + Object Lock / Webhooks",
    detail:
      "Accelerates operator triage without giving AI write control over production. Blocking critic concerns stay visible, while verified operations generate OSCAL 1.1.2 exports and HMAC-signed webhooks.",
    facts: [
      "AI recommendations can never override deterministic OPA safety rules",
      "Optional Keras + Ray predictive forecasting runs strictly in shadow advisory mode",
      "HMAC-SHA256 signed CloudEvents webhooks notify downstream engineering tools",
    ],
  },
};

export function CustomerLandscapeDiagram() {
  const [selected, setSelected] = useState<NodeId>("core");
  const info = NODE_DETAILS[selected];

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-sm">
      <div className="border-b border-slate-200 bg-slate-50/70 px-6 py-5 md:px-8">
        <p className="text-xs font-semibold tracking-widest text-emerald-700 uppercase">
          Customer Integration Landscape
        </p>
        <h2 className="font-display mt-1.5 text-2xl font-bold text-slate-950 sm:text-3xl">
          How UACRF plugs safely into your existing cloud environment
        </h2>
        <p className="mt-1.5 text-sm text-slate-600">
          Select any stage in the flow below to inspect permissions, network isolation, and
          operational guarantees.
        </p>
      </div>

      <div className="p-6 md:p-8">
        {/* Visual Flow Pipeline Cards */}
        <div className="grid gap-3 lg:grid-cols-12 lg:items-stretch">
          {/* Step 1: Customer Estate */}
          <button
            type="button"
            onClick={() => setSelected("estate")}
            className={`rounded-xl border p-4 text-left transition lg:col-span-2 ${
              selected === "estate"
                ? "border-blue-500 bg-blue-50/70 ring-2 ring-blue-500/20"
                : "border-slate-200 bg-slate-50/70 hover:border-slate-300 hover:bg-white"
            }`}
          >
            <Cloud className="h-4 w-4 text-blue-600" />
            <p className="mt-2.5 text-[10px] font-bold tracking-wider text-slate-500 uppercase">
              Customer Estate
            </p>
            <p className="mt-0.5 text-xs font-bold text-slate-950">Clouds, K8s &amp; OTel</p>
            <p className="mt-1.5 text-[11px] text-slate-500">AWS · GCP · Azure · OCI</p>
          </button>

          <div className="hidden items-center justify-center text-slate-400 lg:flex">
            <ArrowRight className="h-4 w-4" />
          </div>

          {/* Step 2: Zero-Trust Boundary */}
          <button
            type="button"
            onClick={() => setSelected("boundary")}
            className={`rounded-xl border p-4 text-left transition lg:col-span-2 ${
              selected === "boundary"
                ? "border-amber-500 bg-amber-50/80 ring-2 ring-amber-500/20"
                : "border-slate-200 bg-slate-50/70 hover:border-slate-300 hover:bg-white"
            }`}
          >
            <Lock className="h-4 w-4 text-amber-600" />
            <p className="mt-2.5 text-[10px] font-bold tracking-wider text-slate-500 uppercase">
              Read-Only Ingress
            </p>
            <p className="mt-0.5 text-xs font-bold text-slate-950">Scrubber &amp; OIDC</p>
            <p className="mt-1.5 text-[11px] text-slate-500">Zero Workload Agents</p>
          </button>

          <div className="hidden items-center justify-center text-slate-400 lg:flex">
            <ArrowRight className="h-4 w-4" />
          </div>

          {/* Step 3: UACRF Core Control Plane */}
          <button
            type="button"
            onClick={() => setSelected("core")}
            className={`rounded-xl border p-4 text-left transition lg:col-span-2 ${
              selected === "core"
                ? "border-emerald-500 bg-emerald-50/70 ring-2 ring-emerald-500/20"
                : "border-slate-200 bg-slate-50/70 hover:border-slate-300 hover:bg-white"
            }`}
          >
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <p className="mt-2.5 text-[10px] font-bold tracking-wider text-slate-500 uppercase">
              Out-of-Band Core
            </p>
            <p className="mt-0.5 text-xs font-bold text-slate-950">Graph, Paths &amp; OPA</p>
            <p className="mt-1.5 text-[11px] text-slate-500">9-Domain + Two-Person</p>
          </button>

          <div className="hidden items-center justify-center text-slate-400 lg:flex">
            <ArrowRight className="h-4 w-4" />
          </div>

          {/* Step 4 & 5: Safe Recovery + Advisory/Evidence */}
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-1">
            <button
              type="button"
              onClick={() => setSelected("recovery")}
              className={`rounded-xl border p-3.5 text-left transition ${
                selected === "recovery"
                  ? "border-emerald-500 bg-emerald-50/70 ring-2 ring-emerald-500/20"
                  : "border-slate-200 bg-slate-50/70 hover:border-slate-300 hover:bg-white"
              }`}
            >
              <div className="flex items-center gap-2">
                <Layers className="h-3.5 w-3.5 text-emerald-600" />
                <span className="text-xs font-bold text-slate-950">
                  Temporal Recovery &amp; 8-Layer Undo
                </span>
              </div>
              <p className="mt-1 text-[11px] text-slate-500">
                Dual-gated cutover + auto-compensation
              </p>
            </button>

            <button
              type="button"
              onClick={() => setSelected("ai")}
              className={`rounded-xl border p-3.5 text-left transition ${
                selected === "ai"
                  ? "border-blue-500 bg-blue-50/70 ring-2 ring-blue-500/20"
                  : "border-slate-200 bg-slate-50/70 hover:border-slate-300 hover:bg-white"
              }`}
            >
              <div className="flex items-center gap-2">
                <Cpu className="h-3.5 w-3.5 text-blue-600" />
                <span className="text-xs font-bold text-slate-950">
                  Sandboxed AI + Audit Webhooks
                </span>
              </div>
              <p className="mt-1 text-[11px] text-slate-500">
                Advisory triage + Object Lock / OSCAL
              </p>
            </button>
          </div>
        </div>

        {/* Active Stage Inspector Panel */}
        <div className="mt-6 grid gap-6 rounded-xl border border-slate-200 bg-slate-50/70 p-6 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-7">
            <span className="text-[11px] font-bold tracking-wider text-emerald-700 uppercase">
              {info.role}
            </span>
            <h3 className="font-display text-xl font-bold text-slate-950">{info.title}</h3>
            <p className="font-mono-code text-[11px] text-blue-700">{info.connection}</p>
            <p className="pt-1 text-sm leading-relaxed text-slate-600">{info.detail}</p>
          </div>

          <div className="space-y-2.5 border-t border-slate-200 pt-4 text-xs lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
            <p className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
              How It Protects Your Environment
            </p>
            {info.facts.map((fact) => (
              <div key={fact} className="flex items-start gap-2 text-slate-700">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                <span>{fact}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
