import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  HeartPulse,
  Layers,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { HeroProductPreview } from "@/components/HeroProductPreview";
import { InteractiveControlLoop } from "@/components/InteractiveControlLoop";

export default function HomePage() {
  return (
    <div>
      {/* HERO — High-Impact Cloud Security Contrast + Live Product Console */}
      <section className="hero-grid relative overflow-hidden border-b border-slate-800 bg-[#080e1a] px-6 pt-16 pb-20 text-white">
        <img
          src="/images/hero-artwork.jpg"
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-25"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080e1a] via-[#080e1a]/92 to-[#080e1a]/65" />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Multi-Cloud Operational Resilience Platform
              </div>

              <h1 className="font-display mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.06]">
                Prove failover readiness{" "}
                <span className="text-emerald-400">before an outage hits.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                <strong>UACRF</strong> discovers hidden single points of failure across clouds, enforces
                dual-approved recovery with instant automatic rollback, and turns live operations into
                auditor-ready proof.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/request?type=IMPLEMENTATION"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
                >
                  Request Demo &amp; Rollout
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/request?type=PILOT_ASSESSMENT"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-600 bg-slate-900/70 px-6 py-3 text-sm font-semibold text-white transition hover:border-slate-400"
                >
                  Book Readiness Assessment
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> Read-only onboarding
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> Zero agent lock-in
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> AWS · GCP · Azure · OCI · K8s
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroProductPreview />
            </div>
          </div>
        </div>
      </section>

      {/* EXECUTIVE IMPACT METRICS STRIP — Clean White */}
      <section className="border-b border-slate-200 bg-white px-6 py-10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 lg:grid-cols-4">
          {[
            { value: "9 Domains", label: "Checked per failover path before certification" },
            { value: "< 60s", label: "Automatic rollback when customer probes degrade" },
            { value: "8 Layers", label: "Verified end-to-end after every recovery step" },
            { value: "100%", label: "Tamper-evident audit proof for DORA, SOC 2 & ISO" },
          ].map((stat) => (
            <div key={stat.label} className="border-l-2 border-emerald-500 pl-4">
              <p className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs leading-snug text-slate-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* INTERACTIVE PRODUCT SUITE — Light-First SaaS Canvas */}
      <section className="light-grid px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-emerald-700 uppercase">
              Unified Platform Suite
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-slate-950 sm:text-4xl">
              One control plane from readiness discovery to audit sign-off.
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Explore each module or trigger simulated faults to see how UACRF prevents silent
              failures.
            </p>
          </div>

          <InteractiveControlLoop />
        </div>
      </section>

      {/* 3-STEP ROLLOUT — How Teams Adopt UACRF Without Risk */}
      <section className="border-y border-slate-200 bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-widest text-blue-600 uppercase">
                Zero-Disruption Rollout
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold text-slate-950 sm:text-4xl">
                Go live on your first critical journey in days, not quarters.
              </h2>
            </div>
            <Link
              href="/platform"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-emerald-700"
            >
              Inspect architecture &amp; tiers <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                step: "01",
                tag: "Day 1 · Read-Only",
                title: "Connect clouds & critical journeys",
                desc: "Authenticate with least-privilege read-only access. UACRF discovers assets across AWS, GCP, Azure, OCI, Kubernetes, and AI vendors while masking sensitive data automatically.",
              },
              {
                step: "02",
                tag: "Week 1 · Continuous Proof",
                title: "Uncover hidden shared dependencies",
                desc: "Run automated 9-domain independence checks across regions, encryption keys, identity providers, DNS, and pipelines—pinpointing exactly where disaster recovery could stall.",
              },
              {
                step: "03",
                tag: "Ongoing · Governed Speed",
                title: "Enforce safe recovery & export audits",
                desc: "Gate high-risk production recoveries behind dual approval and 8-layer live health verification while publishing compliance receipts directly to your Auditor Room.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition hover:border-slate-300 hover:bg-white"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl font-bold text-slate-300">{item.step}</span>
                  <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-slate-700 ring-1 ring-slate-200">
                    {item.tag}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BUILT FOR CRITICAL INDUSTRIES — Concrete Buyer Outcomes */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-emerald-700 uppercase">
              Who Uses UACRF
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-slate-950 sm:text-4xl">
              Engineered for high-consequence industries and modern cloud teams.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Building2,
                vertical: "Financial Clearing & Banking",
                outcome: "Meet DORA, PRA & FFIEC impact tolerances with provable multi-cloud failover.",
              },
              {
                icon: HeartPulse,
                vertical: "Healthcare & Life Sciences",
                outcome: "Isolate clinical apps under HIPAA & HITRUST with automatic PII protection.",
              },
              {
                icon: ShoppingBag,
                vertical: "Global SaaS & Payments",
                outcome: "Verify end-to-end checkout after every failover and auto-revert bad changes.",
              },
              {
                icon: Sparkles,
                vertical: "Enterprise AI & Platform Teams",
                outcome: "Keep AI advisors sandboxed inside empirical guardrails across model vendors.",
              },
            ].map((card) => (
              <div
                key={card.vertical}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-emerald-300"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <card.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-950">{card.vertical}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{card.outcome}</p>
              </div>
            ))}
          </div>

          {/* Compact Compliance Strip */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center gap-3">
              <Layers className="h-5 w-5 text-blue-600" />
              <span className="text-sm font-semibold text-slate-900">
                Continuous audit alignment across SOC 2, ISO 27001, DORA, PCI DSS, HIPAA, ISO 42001
                &amp; FedRAMP
              </span>
            </div>
            <Link
              href="/trust"
              className="text-xs font-semibold text-emerald-700 hover:text-emerald-800"
            >
              Visit Trust &amp; Compliance Center &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* BOTTOM ACQUISITION CTA */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-6xl rounded-3xl bg-[#080e1a] p-8 text-white shadow-xl md:p-12">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-emerald-400 uppercase">
                <ShieldCheck className="h-4 w-4" /> Talk With UACRF Solutions Engineering
              </div>
              <h2 className="font-display mt-3 text-3xl font-bold text-white sm:text-4xl">
                Ready to see your own cloud estate in UACRF?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Schedule a 30-minute walkthrough or request a read-only readiness assessment for
                your highest-priority customer journey.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                href="/request?type=IMPLEMENTATION"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                Request Demo &amp; Rollout <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/track"
                className="inline-flex items-center rounded-full border border-slate-600 px-6 py-3 text-xs font-semibold text-slate-200 transition hover:border-slate-400 hover:text-white"
              >
                Track Request
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
