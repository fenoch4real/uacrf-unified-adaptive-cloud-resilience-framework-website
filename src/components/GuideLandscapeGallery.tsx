"use client";

import { useState } from "react";
import { ArrowUpRight, Layers, Lock, ShieldCheck, Zap } from "lucide-react";

interface LandscapePlate {
  id: "ecosystem" | "control-plane" | "zero-trust" | "chaos";
  tab: string;
  eyebrow: string;
  title: string;
  image: string;
  alt: string;
  summary: string;
  highlights: string[];
  icon: typeof Layers;
}

const PLATES: LandscapePlate[] = [
  {
    id: "ecosystem",
    tab: "1. Ecosystem Loop",
    eyebrow: "UACRF Operating Model · Stages 01-05",
    title: "Closed-Loop Cloud Resilience & Critical Sector Map",
    image: "/images/uacrf-operating-landscape.svg",
    alt: "UACRF Closed-Loop Operating Model and Critical Sector Map",
    summary:
      "Shows how external outages and configuration drift flow through Continuous Observability, 9-Domain Assessment, Adaptive Decisions, Strict OPA + Two-Person Gates, Temporal Recovery, and back into Governance & Learn->Adapt.",
    highlights: [
      "Deterministic stages 01-05 never skip zero-assumption OPA checks or human approval on production changes.",
      "Learn -> Adapt closes post-incident findings into dual-approved threshold, runbook, or drill proposals.",
      "6 Sector Profiles enforce autonomy ceilings across Financial Services, Healthcare, Government, Telecom, Energy & General Enterprise.",
    ],
    icon: Layers,
  },
  {
    id: "control-plane",
    tab: "2. Control Plane Architecture",
    eyebrow: "Spring Modulith Architecture · 8 Child Modules (Core + Edge + 3 Pods + 3 Libs)",
    title: "Spring Modulith & Trust-Boundary Control Plane Blueprint",
    image: "/images/uacrf-control-plane-blueprint.svg",
    alt: "UACRF Spring Modulith and Trust-Boundary Control Plane Blueprint",
    summary:
      "Maps every module and datastore role: Operations Portal (PKCE OIDC) calls Edge Gateway (JWT enforcement), routing to the Spring Modulith control-core and isolated discovery, recovery & advisory pods backed by PostgreSQL 17 RLS, Neo4j 5.26, Kafka Outbox, WORM Object Lock, OPA 1.0.0 sidecar, Temporal 1.25, and optional Keras 3 + Ray ml-trainer.",
    highlights: [
      "PostgreSQL 17 with FORCE ROW LEVEL SECURITY owns tenants, rules, approvals, and single-use nonces.",
      "control-core (Graph module) is the sole Neo4j 5.26 writer enforcing the 58-label / 55-relationship ontology.",
      "ml-trainer (:8094) runs strictly in SHADOW advisory mode via Parquet or parameterized SQL exports.",
    ],
    icon: ShieldCheck,
  },
  {
    id: "zero-trust",
    tab: "3. Zero-Trust & 4-Cloud",
    eyebrow: "Enterprise Kubernetes · GCP · AWS · Azure · OCI",
    title: "Zero-Trust Network, Identity, OPA & Four-Cloud Separation",
    image: "/images/uacrf-zero-trust-deployment.svg",
    alt: "UACRF Zero-Trust Network, Identity, OPA and Four-Cloud Topology",
    summary:
      "Illustrates how Keycloak PKCE + Cloud HSM/Vault protect the private Kubernetes cluster (Istio STRICT mTLS + default-deny NetworkPolicy) while strictly isolating Read-Only Discovery from Single-Use Recovery Action roles across all 4 clouds.",
    highlights: [
      "control-core (Policy module) runs with a 127.0.0.1:8181 OPA sidecar configured for strict zero-assumption enforcement.",
      "Read-only discovery credentials can never mutate customer workloads.",
      "Recovery execution identities require a fresh single-use RS256 authorization nonce tied to graph revision.",
    ],
    icon: Lock,
  },
  {
    id: "chaos",
    tab: "4. Chaos Sandbox",
    eyebrow: "infra/chaos · Chaos Toolkit + Toxiproxy",
    title: "Chaos Simulation Sandbox & 5 Multi-Cloud Case Studies + Terraform Labs",
    image: "/images/uacrf-chaos-sandbox-blueprint.svg",
    alt: "UACRF Chaos Simulation Sandbox and Multi-Cloud Case Studies",
    summary:
      "Demonstrates how the Chaos Toolkit orchestrator and Toxiproxy inject real blackouts, latency, throttling, and OPA outages across Northstar Checkout, AWS Retail Store, GCP Online Boutique, Azure AKS Store Demo, and OCI Cloud Native.",
    highlights: [
      "12 automated experiments verify UNKNOWN fallback, zero-assumption OPA DENY, JWT blocks, mid-approval delta invalidation, and 8-layer auto-undo.",
      "Switches cleanly between local lightweight FastAPI targets, Terraform 4-cloud SPOF presets, and upstream cloud deployments.",
      "Outputs verified journals and Markdown/JSON/HTML Resilience Scorecards.",
    ],
    icon: Zap,
  },
];

export function GuideLandscapeGallery() {
  const [activeId, setActiveId] = useState<LandscapePlate["id"]>("ecosystem");
  const active = PLATES.find((p) => p.id === activeId) ?? PLATES[0];

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-slate-50/80 px-6 py-4">
        <div>
          <p className="text-[11px] font-bold tracking-widest text-emerald-700 uppercase">
            Visual Architecture Landscapes · Website Edition
          </p>
          <h3 className="font-display mt-0.5 text-lg font-bold text-slate-950 sm:text-xl">
            {active.title}
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {PLATES.map((plate) => {
            const Icon = plate.icon;
            const isSelected = plate.id === active.id;
            return (
              <button
                key={plate.id}
                type="button"
                onClick={() => setActiveId(plate.id)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                  isSelected
                    ? "border-emerald-500 bg-emerald-50 text-emerald-800 shadow-2xs"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-950"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {plate.tab}
              </button>
            );
          })}
        </div>
      </div>

      <div className="bg-slate-50/40 p-5 sm:p-7">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-xs">
          <img
            src={active.image}
            alt={active.alt}
            className="h-auto w-full rounded-xl"
          />
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold tracking-wider text-emerald-700 uppercase">
                {active.eyebrow}
              </span>
              <a
                href={active.image}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
              >
                Open full SVG <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{active.summary}</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-7">
            <p className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
              Key Guarantees Shown Here
            </p>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
              {active.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
