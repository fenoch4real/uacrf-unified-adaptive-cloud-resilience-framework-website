import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Check,
  CheckCircle2,
  Cloud,
  Cpu,
  EyeOff,
  FileCheck2,
  GitBranch,
  Layers,
  Lock,
  Minus,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { ClientAdoptionLoop } from "@/components/ClientAdoptionLoop";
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
      <section className="border-b border-slate-200 bg-white px-6 py-12">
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
          </div>
        </div>
      </section>

      {/* STICKY SECTION SUB-NAV */}
      <div className="sticky top-[61px] z-30 border-b border-slate-200 bg-white/95 px-6 py-3 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 text-xs font-semibold">
          <a
            href="#benefits"
            className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-slate-700 transition hover:border-emerald-300 hover:text-emerald-800"
          >
            1. Core Benefits
          </a>
          <a
            href="#landscape"
            className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-slate-700 transition hover:border-emerald-300 hover:text-emerald-800"
          >
            2. Environment Landscape
          </a>
          <a
            href="#workflow"
            className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-slate-700 transition hover:border-emerald-300 hover:text-emerald-800"
          >
            3. Operational Workflow
          </a>
          <a
            href="#adoption-loop"
            className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-slate-700 transition hover:border-emerald-300 hover:text-emerald-800"
          >
            3B. Client Onboarding Loop
          </a>
          <a
            href="#recovery"
            className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-slate-700 transition hover:border-emerald-300 hover:text-emerald-800"
          >
            4. 8-Layer Recovery
          </a>
          <a
            href="#integrations"
            className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-slate-700 transition hover:border-emerald-300 hover:text-emerald-800"
          >
            5. Verified Stack
          </a>
          <a
            href="#editions"
            className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-slate-700 transition hover:border-emerald-300 hover:text-emerald-800"
          >
            6. Deployment Editions
          </a>
        </div>
      </div>

      {/* REAL ENGINEERING & RELIABILITY BENEFITS */}
      <section id="benefits" className="light-grid px-6 pt-12 pb-6">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-widest text-emerald-700 uppercase">
              Why Platform Teams Adopt UACRF · 10 Problems Solved
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-slate-950 sm:text-4xl">
              Ten resilience, AI, and audit problems closed in one control plane.
            </h2>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {[
              {
                icon: ShieldAlert,
                pill: "44% detect >30 min",
                title: "1. End False-Green Monitoring Confidence",
                desc: "When telemetry collectors lag or drop, dashboards often display stale green metrics. UACRF rejects synthetic fallbacks and holds unsafe automation automatically until live signals confirm health.",
                stat: "60% take >30 min to resolve at $2M/hr median outage cost (New Relic, 2025).",
              },
              {
                icon: GitBranch,
                pill: "89% multi-cloud",
                title: "2. Expose Hidden Cross-Cloud Shared SPOFs",
                desc: "Prove whether primary and disaster-recovery regions secretly share an Identity Provider, KMS encryption key, DNS zone, CI runner, or third-party vendor before a live disruption exposes both.",
                stat: "~66% of outages involve 3rd parties (Uptime Inst.); 35.5% breaches (SecurityScorecard).",
              },
              {
                icon: Layers,
                pill: "57% >$100K outages",
                title: "3. Connect Infrastructure Signals to Business Journeys",
                desc: "Link cloud, Kubernetes, and AI workloads directly to Checkout, Payments, and Clinical Intake so teams see real customer impact instead of drowning in disconnected host alerts.",
                stat: "~1 in 5 (20%) major outages exceed $1M in impact (Uptime Institute, 2024–2025).",
              },
              {
                icon: Activity,
                pill: "87% avoidable",
                title: "4. Catch Silent Configuration Drift & Blast Widening",
                desc: "Continuously reconcile live cloud inventory against a canonical dependency graph to flag out-of-band configuration changes and cancel stale approvals if blast radius widens mid-incident.",
                stat: "68% (2024) / ~60% (2025) breaches involve human error & misconfig (Verizon DBIR).",
              },
              {
                icon: Lock,
                pill: "85% procedure gaps",
                title: "5. Prevent Runaway Automation & Self-Approval",
                desc: "Keep initial discovery strictly read-only with least-privilege IAM packs, zero-assumption policy checks, single-use execution tokens, and two-person approval queues that block self-signoff.",
                stat: "Major human-error outages rooted in flawed/unfollowed runbooks (Uptime Institute).",
              },
              {
                icon: RotateCcw,
                pill: "~40% low-tier CFR",
                title: "6. Verify Recovery Beyond '200 OK' With Safe Rollback",
                desc: "Operate safely in Human-in-the-Loop proposal and verification mode by default, or enable 8-layer validation workflows that verify end-to-end journey health and revert automatically on failure.",
                stat: "High delivery speed increases failure rate without verification gates (DORA, 2024).",
              },
              {
                icon: Cpu,
                pill: "63% lack AI policy",
                title: "7. Govern Enterprise AI & Shadow-AI Boundaries",
                desc: "Inventory AI agents and upstream model dependencies, screen outbound prompts through injection firewalls, preserve safety critic dissent, and demote drifting ML models out of authority.",
                stat: "20% faced shadow-AI breaches (+$670K); 97% lacked AI access controls (IBM, 2025).",
              },
              {
                icon: EyeOff,
                pill: "$4.44M avg breach",
                title: "8. Scrub Sensitive PII/PHI & Enforce Tenant Isolation",
                desc: "Redact payment cards, health records, and API keys before persistence or LLM routing while enforcing database-level row isolation cleanly between Sandbox labs and Live Production.",
                stat: "Global avg $4.44M / U.S. avg $10.22M data breach cost (IBM Cost of a Data Breach, 2025).",
              },
              {
                icon: FileCheck2,
                pill: "60–800+ audit hrs",
                title: "9. Eliminate Audit Screenshot Hunts & Tamper Risk",
                desc: "Seal readiness checks and policy holds automatically in write-once immutable storage with cryptographic signatures, exporting proof across 13 mandates and watermarked Assurance Rooms.",
                stat: "SOC 2 TCO $25K–$300K+; EU DORA Art. 35(8) up to 1% daily turnover penalties.",
              },
              {
                icon: Cloud,
                pill: "Zero Day-1 writes",
                title: "10. Fast Self-Serve Onboarding & Closed-Loop Learning",
                desc: "Launch in minutes via self-serve read-only cloud packs, Stripe-metered billing, and Sandbox labs—then turn post-incident lessons into dual-approved runbook and policy improvements.",
                stat: "~66% provider-linked disruptions & 87% preventable via stronger process loops (Uptime Inst.).",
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
                <p className="mt-4 border-t border-slate-100 pt-2.5 text-[11px] text-slate-600">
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

      {/* CLIENT ADOPTION LOOP: ASSESSMENT -> MONITORING -> RECOVERY -> AUDIT */}
      <section id="adoption-loop" className="border-y border-slate-200 bg-white px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <ClientAdoptionLoop />
        </div>
      </section>

      {/* INTERACTIVE 8-LAYER RECOVERY VERIFICATION */}
      <section id="recovery" className="light-grid px-6 pt-8 pb-16">
        <div className="mx-auto max-w-7xl">
          <RecoveryPipelineExplorer />
        </div>
      </section>

      {/* VERIFIED STACK & ADAPTERS */}
      <section id="integrations" className="border-y border-slate-200 bg-white px-6 py-14">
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
                      ? "bg-emerald-700 text-white shadow-xs hover:bg-emerald-700"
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
