import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  FileCheck2,
  GitBranch,
  KeyRound,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { InteractiveControlLoop } from "@/components/InteractiveControlLoop";

export default function HomePage() {
  return (
    <div>
      {/* HERO SECTION — Deep Obsidian Executive Canvas */}
      <section className="grid-backdrop relative overflow-hidden border-b border-slate-800/80 bg-[#06090f] px-6 pt-20 pb-24">
        <img
          src="/images/hero-artwork.jpg"
          alt="UACRF multi-cloud resilience control plane mesh"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-40"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#06090f] via-[#06090f]/85 to-[#06090f]/35" />
        <div className="relative mx-auto max-w-7xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Multi-Cloud Resilience &amp; Assurance Platform · Patented Architecture
          </div>

          <div className="mt-8 grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h1 className="font-serif-display text-5xl leading-[1.03] tracking-tight text-white sm:text-6xl lg:text-7xl">
                Operational resilience proved by{" "}
                <span className="italic text-emerald-400">cryptographic fact</span>, never
                dashboards or guesswork.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                <strong>UACRF</strong> unifies multi-cloud discovery, end-to-end dependency mapping,
                policy-enforced guardrails, dual-approved failover recovery, and continuous audit proof
                across <strong>AWS, Google Cloud, Azure, Oracle Cloud, Kubernetes,</strong> and
                enterprise <strong>AI systems</strong>.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/request?type=IMPLEMENTATION"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/15 transition hover:bg-emerald-400"
                >
                  Request Implementation
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/request?type=PILOT_ASSESSMENT"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/60 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
                >
                  Book Readiness Assessment
                </Link>
                <Link
                  href="/trust"
                  className="text-sm font-medium text-slate-300 underline underline-offset-4 hover:text-white"
                >
                  Explore Trust &amp; Compliance Center
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 rounded-2xl border border-slate-800/90 bg-[#0b111c]/88 p-6 backdrop-blur-md">
              <p className="text-[11px] font-semibold tracking-widest text-emerald-400 uppercase">
                Platform Guarantee
              </p>
              <p className="font-serif-display mt-2 text-2xl text-white">
                &ldquo;Advice is never authority.&rdquo;
              </p>
              <ul className="mt-4 space-y-2.5 text-xs text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  Missing health signals always pause risky automation rather than guessing green.
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  Every production recovery requires dual human custody and rolls back if probes fail.
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  Compliance receipts lock automatically in write-once storage for instant audit review.
                </li>
              </ul>
            </div>
          </div>

          {/* Connected Ecosystem Strip */}
          <div className="mt-16 grid grid-cols-2 gap-3 border-t border-slate-800/80 pt-8 text-xs font-medium text-slate-300 sm:grid-cols-3 lg:grid-cols-6">
            {[
              "AWS · EKS · KMS",
              "Google Cloud · GKE · Vertex",
              "Microsoft Azure · AKS",
              "Oracle Cloud · OKE · Vault",
              "Kubernetes · GitOps · Terraform",
              "Enterprise AI Governance",
            ].map((item) => (
              <div
                key={item}
                className="rounded-lg border border-slate-800/90 bg-slate-950/70 px-3 py-2.5 text-center"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE PRODUCT SUITE EXPLORER */}
      <section className="bg-[#06090f] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-emerald-400 uppercase">
              Product Suite
            </p>
            <h2 className="font-serif-display mt-2 text-4xl text-white sm:text-5xl">
              One control plane, four integrated product modules.
            </h2>
          </div>

          <InteractiveControlLoop />

          <figure className="mt-8 overflow-hidden rounded-2xl border border-slate-800 bg-[#0b111c] p-5">
            <figcaption className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold tracking-wider text-slate-300 uppercase">
                How UACRF Connects Discovery, Governance, Recovery &amp; Audit Proof
              </span>
              <Link href="/platform" className="font-medium text-emerald-400 hover:text-emerald-300">
                Explore Full Platform &amp; Recovery Guarantees &rarr;
              </Link>
            </figcaption>
            <img
              src="/images/platform-architecture.svg"
              alt="UACRF unified cloud resilience product architecture"
              className="h-auto w-full rounded-xl border border-slate-800/80"
            />
          </figure>
        </div>
      </section>

      {/* EDITORIAL IVORY BAND — Enterprise Outcomes & Differentiators */}
      <section className="bg-[#f6f5f0] px-6 py-24 text-slate-900">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-widest text-emerald-800 uppercase">
                Why Regulated Enterprises Choose UACRF
              </p>
              <h2 className="font-serif-display mt-3 text-4xl leading-tight text-slate-950 sm:text-5xl">
                Built for critical customer journeys where bad failovers cost millions.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Monitoring tools tell you CPU is busy. UACRF verifies true failover independence across
                clouds, stops silent configuration drift, enforces dual human authorization, and
                automates board- and regulator-ready assurance.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/platform"
                  className="rounded-full bg-slate-950 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800"
                >
                  Explore Platform Capabilities
                </Link>
                <Link
                  href="/request?type=ASSURANCE_PREVIEW"
                  className="rounded-full border border-[#d6d2c4] bg-white px-5 py-2.5 text-xs font-semibold text-slate-900 transition hover:border-slate-500"
                >
                  Request Auditor Dossier Sample
                </Link>
              </div>

              <figure className="mt-8 overflow-hidden rounded-2xl border border-[#e2dfd5] bg-white shadow-xs">
                <img
                  src="/images/trust-sculpture.jpg"
                  alt="Tamper-evident custody representing verifiable operational resilience"
                  className="aspect-video w-full object-cover"
                />
                <figcaption className="flex items-center justify-between border-t border-[#e2dfd5] bg-[#faf9f5] px-4 py-2 text-[11px] font-medium text-slate-600">
                  <span>Zero-Trust Execution Custody</span>
                  <span className="font-semibold text-emerald-700">Tamper-Evident WORM Proof</span>
                </figcaption>
              </figure>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {[
                {
                  icon: GitBranch,
                  title: "9-Domain Failover Certification",
                  body: "Catches hidden shared dependencies across Region, Zone, Cluster, Identity Provider, Encryption Key, DNS, Database, Release Pipeline, and AI Vendor.",
                },
                {
                  icon: KeyRound,
                  title: "Single-Use Approval Custody",
                  body: "Re-checks live blast radius right before recovery runs and consumes single-use cryptographic approval tokens atomically.",
                },
                {
                  icon: Layers,
                  title: "8-Layer Journey Verification",
                  body: "Validates Compute, Platform, App, Data, Security, AI Safety, Latency SLOs, and live customer traffic—rolling back automatically if probes fail.",
                },
                {
                  icon: Sparkles,
                  title: "Guardrailed AI Operations",
                  body: "Connects AI troubleshooting assistants behind strict privacy and network firewalls while preserving blocking security findings transparently.",
                },
                {
                  icon: FileCheck2,
                  title: "Tamper-Evident Compliance Receipts",
                  body: "Locks every assessment and failover verdict in write-once cloud storage so external auditors verify historical decisions in seconds.",
                },
                {
                  icon: Cpu,
                  title: "Optional Predictive Anomaly Intelligence",
                  body: "Forecasts emerging capacity or failure drift without ever allowing probabilistic scores to override deterministic safety rules.",
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-xl border border-[#e2dfd5] bg-white p-5 shadow-xs"
                >
                  <card.icon className="h-5 w-5 text-emerald-700" />
                  <h3 className="mt-3 text-sm font-bold text-slate-950">{card.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{card.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Regulatory Bar */}
          <div className="mt-16 rounded-2xl border border-[#e2dfd5] bg-white p-7 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                  Continuous Regulatory &amp; Standards Mapping
                </p>
                <p className="mt-1 text-sm font-medium text-slate-800">
                  Pre-mapped compliance frameworks, signed event notifications, and one-click OSCAL
                  audit exports.
                </p>
              </div>
              <Link
                href="/trust"
                className="text-xs font-semibold text-emerald-700 hover:text-emerald-800"
              >
                Explore Compliance Coverage &rarr;
              </Link>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {[
                "SOC 2 Type I & II",
                "ISO/IEC 27001",
                "ISO/IEC 22301",
                "ISO/IEC 42001 (AI)",
                "EU DORA",
                "UK PRA / FCA",
                "PCI DSS v4.0",
                "HIPAA / HITECH",
                "NIST AI RMF",
                "EU AI Act",
                "FedRAMP / FIPS 140-3",
                "NIST SSDF",
              ].map((badge) => (
                <span
                  key={badge}
                  className="rounded-md border border-[#e2dfd5] bg-[#faf9f5] px-3 py-1 text-xs font-medium text-slate-700"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM ACQUISITION CTA BAND */}
      <section className="border-t border-slate-800 bg-[#06090f] px-6 py-20">
        <div className="mx-auto max-w-5xl rounded-2xl border border-slate-800 bg-gradient-to-br from-[#0e1726] to-[#080d16] p-8 md:p-12">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-emerald-400 uppercase">
                <ShieldCheck className="h-4 w-4" /> Solutions Engineering &amp; Onboarding
              </div>
              <h2 className="font-serif-display mt-3 text-3xl text-white sm:text-4xl">
                Ready to deploy UACRF across your cloud or AI estate?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Request a tailored rollout plan, readiness assessment, or live auditor Assurance Room
                walkthrough. You get an immediate private tracking portal with direct access to our
                solutions team.
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3">
              <Link
                href="/request?type=IMPLEMENTATION"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                Start Implementation Request <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/track"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-700 px-6 py-3 text-xs font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
              >
                Track Existing Request
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
