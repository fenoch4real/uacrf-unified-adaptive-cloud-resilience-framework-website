import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Check,
  CheckCircle2,
  Cloud,
  Cpu,
  GitBranch,
  Lock,
  Minus,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { ClosedLoopWorkflow } from "@/components/ClosedLoopWorkflow";
import { CustomerLandscapeDiagram } from "@/components/CustomerLandscapeDiagram";
import { RecoveryPipelineExplorer } from "@/components/RecoveryPipelineExplorer";

const COMPARISON_ROWS = [
  {
    feature: "Read-only 9-domain dependency discovery (AWS, GCP, Azure, OCI)",
    pilot: true,
    enterprise: true,
    regulated: true,
  },
  {
    feature: "Shared encryption key, IdP, DNS & vendor detection",
    pilot: true,
    enterprise: true,
    regulated: true,
  },
  {
    feature: "Continuous release drift & OPA Rego policy guardrails",
    pilot: false,
    enterprise: true,
    regulated: true,
  },
  {
    feature: "Two-person recovery gates & 8-layer Temporal auto-rollback",
    pilot: false,
    enterprise: true,
    regulated: true,
  },
  {
    feature: "Out-of-band Helm + Istio STRICT mTLS customer-cloud placement",
    pilot: false,
    enterprise: true,
    regulated: true,
  },
  {
    feature: "Air-gappable Helm templates, Deterministic LLM & FIPS RSA-3072 profile",
    pilot: false,
    enterprise: false,
    regulated: true,
  },
];

function CellValue({ val }: { val: boolean | string }) {
  if (val === true) {
    return <Check className="mx-auto h-4 w-4 text-emerald-600" />;
  }
  if (val === false) {
    return <Minus className="mx-auto h-4 w-4 text-slate-300" />;
  }
  return <span className="text-xs font-semibold text-blue-600">{val}</span>;
}

export default function PlatformPage() {
  return (
    <div>
      {/* CLEAN LIGHT PRODUCT HEADER */}
      <section className="border-b border-slate-200 bg-white px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-700">
              <ShieldCheck className="h-3.5 w-3.5" /> Operational Resilience Platform
            </div>
            <h1 className="font-display mt-4 text-4xl font-bold text-slate-950 sm:text-5xl lg:text-6xl">
              Stop failed cloud failovers before customer traffic feels them.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              See the engineering benefits UACRF brings to reliability and platform teams, how the
              out-of-band control plane connects into your cloud estate, and how 8-layer recovery
              verification prevents blind cutovers.
            </p>

            <div className="mt-7 flex flex-wrap gap-2.5 text-xs font-semibold">
              <a
                href="#benefits"
                className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-slate-700 transition hover:border-slate-300 hover:text-slate-950"
              >
                Core Engineering Benefits
              </a>
              <a
                href="#landscape"
                className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-slate-700 transition hover:border-slate-300 hover:text-slate-950"
              >
                Environment Landscape
              </a>
              <a
                href="#workflow"
                className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-slate-700 transition hover:border-slate-300 hover:text-slate-950"
              >
                Operational Workflow
              </a>
              <a
                href="#recovery"
                className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-slate-700 transition hover:border-slate-300 hover:text-slate-950"
              >
                8-Layer Recovery Safety
              </a>
              <a
                href="#editions"
                className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-slate-700 transition hover:border-slate-300 hover:text-slate-950"
              >
                Deployment Models
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* REAL ENGINEERING & RELIABILITY BENEFITS */}
      <section id="benefits" className="light-grid px-6 pt-16 pb-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-emerald-700 uppercase">
              Why Platform Teams Adopt UACRF
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-slate-950 sm:text-4xl">
              Built to eliminate silent failover traps and risky crisis execution.
            </h2>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: GitBranch,
                pill: "35.5% 3rd-party breaches",
                title: "Expose Hidden Shared Bottlenecks Early",
                desc: "Discover whether primary and disaster recovery paths secretly share a KMS key, DNS provider, identity provider, CI/CD release, or AI vendor before a real outage hits.",
                stat: "Reaching 46.7% in Energy & Utilities (SecurityScorecard).",
              },
              {
                icon: ShieldAlert,
                pill: "44% detect >30 min",
                title: "End False-Green Monitoring Confidence",
                desc: "When telemetry collectors lag or drop, dashboards can stay stale green. UACRF fails safely to hold unsafe automation until live signals confirm health.",
                stat: "High-impact outage detection lag benchmark (New Relic, 2025).",
              },
              {
                icon: RotateCcw,
                pill: "~40% low-tier CFR",
                title: "Automatic Rollback Beyond '200 OK'",
                desc: "Temporary cloud API success doesn't guarantee checkout works. UACRF verifies 8 layers—from compute up through live customer probes—and reverts on failure.",
                stat: "AI speed adds stability pressure without strong gates (DORA, 2024).",
              },
              {
                icon: Cloud,
                pill: "~66% provider-linked",
                title: "Out-of-Band Control Plane Resilience",
                desc: "Designed to run separate from your primary production workload clusters (Helm + Istio STRICT mTLS) so a single region failure doesn't disable your recovery controls.",
                stat: "Public disruptions involving cloud/network providers (Uptime Institute).",
              },
              {
                icon: Activity,
                pill: "87% avoidable",
                title: "Drift Detection on Live Topology",
                desc: "Continuously reconciles real cloud inventory against your certified dependency graph to catch silent out-of-band configuration changes automatically.",
                stat: "Preventable via stronger configuration & processes (Uptime Institute).",
              },
              {
                icon: Cpu,
                pill: "63% lack AI policy",
                title: "Safe AI Triage Without Risky Writes",
                desc: "Advisors summarize root cause using privacy-scrubbed prompts across Vertex, Bedrock, OpenAI, Azure, or OCI GenAI—while strict policy gates keep execution control.",
                stat: "20% of breached firms faced shadow-AI incidents (IBM, 2025).",
              },
            ].map((benefit) => (
              <div
                key={benefit.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-emerald-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                      <benefit.icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-semibold text-slate-600">
                      {benefit.pill}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-slate-950">{benefit.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{benefit.desc}</p>
                </div>
                <p className="mt-4 border-t border-slate-100 pt-2.5 text-[11px] text-slate-400">
                  {benefit.stat}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE CUSTOMER ENVIRONMENT LANDSCAPE */}
      <section id="landscape" className="light-grid px-6 py-8">
        <div className="mx-auto max-w-7xl">
          <CustomerLandscapeDiagram />
        </div>
      </section>

      {/* CLOSED-LOOP 4-STAGE PLATFORM WORKFLOW */}
      <section id="workflow" className="light-grid px-6 py-8">
        <div className="mx-auto max-w-7xl">
          <ClosedLoopWorkflow />
        </div>
      </section>

      {/* INTERACTIVE 8-LAYER RECOVERY VERIFICATION */}
      <section id="recovery" className="light-grid px-6 pt-8 pb-16">
        <div className="mx-auto max-w-7xl">
          <RecoveryPipelineExplorer />
        </div>
      </section>

      {/* VERIFIED STACK & ADAPTERS */}
      <section id="integrations" className="border-y border-slate-200 bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-widest text-blue-600 uppercase">
                Verified Stack &amp; Adapters
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold text-slate-950 sm:text-4xl">
                Connects directly into your cloud accounts, Kubernetes clusters, and AI gateways.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Uses read-only credential providers, OpenTelemetry instrumentation, Terraform
                discovery templates, Helm/Istio charts, and HMAC-signed webhooks.
              </p>
            </div>
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-700">
              No Proprietary Pod Agents Required
            </span>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Cloud,
                title: "Clouds & Kubernetes",
                items: [
                  "Amazon Web Services & EKS",
                  "Google Cloud & GKE",
                  "Microsoft Azure & AKS",
                  "Oracle Cloud & OKE",
                  "Kubernetes Workload Rollback",
                ],
              },
              {
                icon: GitBranch,
                title: "Telemetry, IaC & Policy",
                items: [
                  "OpenTelemetry Collector",
                  "Prometheus & Actuator Metrics",
                  "Terraform Discovery Modules",
                  "Helm Charts + Istio STRICT mTLS",
                  "OPA Rego + Temporal Workflows",
                ],
              },
              {
                icon: Lock,
                title: "Identity & Key Custody",
                items: [
                  "Keycloak OAuth2 / OIDC SSO",
                  "PostgreSQL Row-Level Isolation",
                  "Cloud KMS & 3072-Bit RSA Profile",
                  "Two-Person Approval Gates",
                  "S3 Object Lock Vault Support",
                ],
              },
              {
                icon: Cpu,
                title: "AI Gateways & Event Output",
                items: [
                  "Google Vertex AI & AWS Bedrock",
                  "Azure OpenAI, OpenAI & OCI GenAI",
                  "PII, PHI & Card-Field Redaction",
                  "Optional Shadow Keras/Ray ML",
                  "HMAC CloudEvents + OSCAL Export",
                ],
              },
            ].map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition hover:border-slate-300 hover:bg-white"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-slate-900 shadow-xs ring-1 ring-slate-200">
                  <group.icon className="h-4 w-4 text-emerald-600" />
                </div>
                <h3 className="mt-4 text-sm font-bold text-slate-950">{group.title}</h3>
                <ul className="mt-3 space-y-2 text-xs text-slate-600">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEPLOYMENT MODELS + MATRIX */}
      <section id="editions" className="px-6 py-20">
        <div className="mx-auto max-w-7xl space-y-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-widest text-emerald-700 uppercase">
                Deployment Topologies
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold text-slate-950 sm:text-4xl">
                Flexible placement from read-only pilot to isolated customer clouds.
              </h2>
              <p className="mt-2.5 text-sm text-slate-600">
                Inspect and self-host the open-source core under{" "}
                <span className="font-semibold text-slate-800">AGPL-3.0</span>, or operate under a{" "}
                <span className="font-semibold text-emerald-700">Commercial License</span> for
                managed SaaS, dedicated VPC hosting, SLAs, and procurement free of AGPL share-alike
                obligations.
              </p>
            </div>
            <Link
              href="/trust"
              className="text-xs font-semibold text-blue-600 hover:text-blue-700"
            >
              View compliance &amp; audit details in Trust Center &rarr;
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {[
              {
                name: "Readiness Assessment",
                tag: "Read-Only Pilot",
                desc: "Prove failover independence across 9 fault domains for a priority customer journey without write access.",
                features: [
                  "Read-only cloud credential inventory",
                  "Shared-fate KMS, IdP & DNS findings",
                  "Signed continuity readiness certificate",
                  "Zero workload disruption",
                ],
                cta: "Book Readiness Assessment",
                href: "/request?type=PILOT_ASSESSMENT",
                highlight: false,
              },
              {
                name: "Enterprise Control Plane",
                tag: "SaaS or Customer Cloud",
                desc: "Continuous dependency mapping, OPA policy guardrails, and crash-proof Temporal recovery with 8-layer auto-rollback.",
                features: [
                  "Multi-tenant PostgreSQL RLS isolation or dedicated stack",
                  "Deployable on AWS, GCP, Azure, or OCI via Helm + Terraform",
                  "Two-person recovery approvals & live blast check",
                  "HMAC CloudEvents webhooks & audit evidence exports",
                ],
                cta: "Request Implementation",
                href: "/request?type=IMPLEMENTATION",
                highlight: true,
              },
              {
                name: "Regulated Boundary Edition",
                tag: "Strict Isolation Profile",
                desc: "Separated boundary deployment engineered with 3072-bit RSA FIPS crypto profiles and offline deterministic AI mode.",
                features: [
                  "Air-gappable Helm & NetworkPolicy / Istio mTLS bundle",
                  "3072-bit RSA FIPS crypto profile support",
                  "Offline deterministic AI mode (no external LLM calls)",
                  "CycloneDX SBOM & Trivy supply-chain verification",
                ],
                cta: "Scope Regulated Rollout",
                href: "/request?type=ARCHITECTURE_REVIEW",
                highlight: false,
              },
            ].map((tier) => (
              <div
                key={tier.name}
                className={`flex flex-col justify-between rounded-2xl border p-7 ${
                  tier.highlight
                    ? "border-2 border-emerald-500 bg-gradient-to-b from-emerald-50/70 via-white to-white text-slate-950 shadow-md"
                    : "border-slate-200 bg-white text-slate-900 shadow-xs"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-slate-950">{tier.name}</h3>
                    <span
                      className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-semibold ${
                        tier.highlight
                          ? "border border-emerald-200 bg-emerald-100/80 text-emerald-800"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {tier.tag}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {tier.desc}
                  </p>
                  <ul className="mt-6 space-y-2.5 text-xs">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span className="text-slate-700">
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={tier.href}
                  className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold transition ${
                    tier.highlight
                      ? "bg-emerald-600 text-white shadow-xs hover:bg-emerald-700"
                      : "border border-slate-300 bg-slate-50 text-slate-900 hover:border-slate-400 hover:bg-white"
                  }`}
                >
                  {tier.cta} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>

          {/* Crisp Capability Comparison Table */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
            <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
              <h3 className="font-display text-base font-bold text-slate-950">
                Capability Matrix Across Deployment Models
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 bg-white text-slate-500 uppercase">
                  <tr>
                    <th className="px-6 py-3.5 font-semibold">Capability</th>
                    <th className="px-4 py-3.5 text-center font-semibold">Assessment Pilot</th>
                    <th className="px-4 py-3.5 text-center font-semibold text-emerald-700">
                      Enterprise
                    </th>
                    <th className="px-4 py-3.5 text-center font-semibold">Regulated Boundary</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.feature} className="hover:bg-slate-50/70">
                      <td className="px-6 py-3.5 font-medium text-slate-800">{row.feature}</td>
                      <td className="px-4 py-3.5 text-center">
                        <CellValue val={row.pilot} />
                      </td>
                      <td className="bg-emerald-50/30 px-4 py-3.5 text-center">
                        <CellValue val={row.enterprise} />
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        <CellValue val={row.regulated} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
