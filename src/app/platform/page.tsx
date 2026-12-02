import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Cloud,
  Cpu,
  GitBranch,
  Lock,
  Minus,
  ShieldCheck,
} from "lucide-react";
import { ClosedLoopWorkflow } from "@/components/ClosedLoopWorkflow";
import { RecoveryPipelineExplorer } from "@/components/RecoveryPipelineExplorer";

const COMPARISON_ROWS = [
  {
    feature: "Read-only 9-domain dependency discovery",
    pilot: true,
    enterprise: true,
    sovereign: true,
  },
  {
    feature: "Shared encryption key, IdP & vendor detection",
    pilot: true,
    enterprise: true,
    sovereign: true,
  },
  {
    feature: "Continuous release drift & pre-deploy guardrails",
    pilot: false,
    enterprise: true,
    sovereign: true,
  },
  {
    feature: "Two-person recovery gates & < 60s auto-rollback",
    pilot: false,
    enterprise: true,
    sovereign: true,
  },
  {
    feature: "Watermarked Auditor Rooms & OSCAL exports",
    pilot: "Sample",
    enterprise: true,
    sovereign: true,
  },
  {
    feature: "Single-tenant VPC & customer-managed FIPS keys",
    pilot: false,
    enterprise: false,
    sovereign: true,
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
              <ShieldCheck className="h-3.5 w-3.5" /> Platform Deep Dive
            </div>
            <h1 className="font-display mt-4 text-4xl font-bold text-slate-950 sm:text-5xl lg:text-6xl">
              Every failover verified end-to-end before traffic trusts it.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Explore the closed-loop UACRF workflow, simulate 8-layer post-recovery probes, review
              supported integrations, and compare deployment editions.
            </p>

            <div className="mt-7 flex flex-wrap gap-2.5 text-xs font-semibold">
              <a
                href="#workflow"
                className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-slate-700 transition hover:border-slate-300 hover:text-slate-950"
              >
                4-Stage Workflow
              </a>
              <a
                href="#recovery"
                className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-slate-700 transition hover:border-slate-300 hover:text-slate-950"
              >
                8-Layer Recovery Safety
              </a>
              <a
                href="#integrations"
                className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-slate-700 transition hover:border-slate-300 hover:text-slate-950"
              >
                Integrations Hub
              </a>
              <a
                href="#editions"
                className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-slate-700 transition hover:border-slate-300 hover:text-slate-950"
              >
                Editions &amp; Comparison
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CLOSED-LOOP 4-STAGE PLATFORM WORKFLOW */}
      <section id="workflow" className="light-grid px-6 pt-16 pb-10">
        <div className="mx-auto max-w-7xl">
          <ClosedLoopWorkflow />
        </div>
      </section>

      {/* INTERACTIVE 8-LAYER RECOVERY VERIFICATION */}
      <section id="recovery" className="light-grid px-6 pt-6 pb-16">
        <div className="mx-auto max-w-7xl">
          <RecoveryPipelineExplorer />
        </div>
      </section>

      {/* CONNECTED INTEGRATIONS HUB */}
      <section id="integrations" className="border-y border-slate-200 bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-widest text-blue-600 uppercase">
                Ecosystem Compatibility
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold text-slate-950 sm:text-4xl">
                Connects to your existing clouds, pipelines, and GRC tools in minutes.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Zero agents on production application workloads. Authenticate cleanly over read-only
                cloud roles and signed webhooks.
              </p>
            </div>
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-700">
              Typical Pilot Setup: &lt; 15 Minutes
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
                  "Multi-cluster Ingress & DNS",
                ],
              },
              {
                icon: GitBranch,
                title: "Observability & GitOps",
                items: [
                  "Datadog & New Relic",
                  "OpenTelemetry & Prometheus",
                  "ArgoCD & Flux CD",
                  "Terraform & CloudFormation",
                  "PagerDuty & Slack Workflows",
                ],
              },
              {
                icon: Lock,
                title: "Identity & Key Custody",
                items: [
                  "Okta & SAML / OIDC SSO",
                  "Microsoft Entra ID",
                  "AWS KMS, Cloud KMS & HSM",
                  "Two-Person Approval Gates",
                  "Tamper-Proof Audit Vaults",
                ],
              },
              {
                icon: Cpu,
                title: "AI Safety & Compliance",
                items: [
                  "Vertex AI, Bedrock & OpenAI",
                  "Model Drift & PII Redaction",
                  "OSCAL 1.1.2 Automated SSP",
                  "Drata, Vanta & ServiceNow GRC",
                  "Signed Audit Event Feeds",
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

      {/* DEPLOYMENT EDITIONS + MATRIX */}
      <section id="editions" className="px-6 py-20">
        <div className="mx-auto max-w-7xl space-y-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-emerald-700 uppercase">
              Deployment Editions
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-slate-950 sm:text-4xl">
              Start with one critical journey or deploy enterprise-wide.
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {[
              {
                name: "Readiness Assessment",
                tag: "Read-Only Pilot",
                desc: "Prove failover independence for a single Tier-1 customer journey with zero write access.",
                features: [
                  "Automated 9-domain dependency map",
                  "Shared-fate bottleneck findings report",
                  "Board & regulator readiness scorecard",
                  "30-day sandbox onboarding support",
                ],
                cta: "Book Readiness Assessment",
                href: "/request?type=PILOT_ASSESSMENT",
                highlight: false,
              },
              {
                name: "Enterprise Control Plane",
                tag: "Most Popular",
                desc: "Full continuous assessment, release policy guardrails, guided recovery, and Assurance Rooms.",
                features: [
                  "Unlimited customer journeys & multi-cloud coverage",
                  "Two-person recovery custody & auto-rollback",
                  "Live watermarked Auditor Assurance Rooms",
                  "24/7 engineering support & custom GRC webhooks",
                ],
                cta: "Request Implementation",
                href: "/request?type=IMPLEMENTATION",
                highlight: true,
              },
              {
                name: "Dedicated / Sovereign Vault",
                tag: "Single-Tenant VPC",
                desc: "Customer-hosted or single-tenant VPC deployment with customer-managed HSM encryption.",
                features: [
                  "In-VPC or air-gapped sovereign deployment",
                  "Customer-managed FIPS 140-3 encryption keys",
                  "Custom OSCAL & FedRAMP artifact pipelines",
                  "Dedicated technical solutions architect",
                ],
                cta: "Scope Sovereign Rollout",
                href: "/request?type=ARCHITECTURE_REVIEW",
                highlight: false,
              },
            ].map((tier) => (
              <div
                key={tier.name}
                className={`flex flex-col justify-between rounded-2xl border p-7 ${
                  tier.highlight
                    ? "border-slate-950 bg-[#080e1a] text-white shadow-xl"
                    : "border-slate-200 bg-white text-slate-900 shadow-xs"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold">{tier.name}</h3>
                    <span
                      className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-semibold ${
                        tier.highlight
                          ? "bg-emerald-500/20 text-emerald-300"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {tier.tag}
                    </span>
                  </div>
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      tier.highlight ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {tier.desc}
                  </p>
                  <ul className="mt-6 space-y-2.5 text-xs">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            tier.highlight ? "text-emerald-400" : "text-emerald-600"
                          }`}
                        />
                        <span className={tier.highlight ? "text-slate-200" : "text-slate-700"}>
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
                      ? "bg-emerald-500 text-slate-950 hover:bg-emerald-400"
                      : "bg-slate-950 text-white hover:bg-slate-800"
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
                Capability Matrix Across Editions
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
                    <th className="px-4 py-3.5 text-center font-semibold">Sovereign VPC</th>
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
                        <CellValue val={row.sovereign} />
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
