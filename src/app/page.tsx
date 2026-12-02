import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  FileCheck2,
  GitBranch,
  HeartPulse,
  Layers,
  Lock,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  XCircle,
} from "lucide-react";
import { CenteredCommandStage } from "@/components/CenteredCommandStage";

export default function HomePage() {
  return (
    <div>
      {/* 1. HERO — Light-First Centered Stage + Widescreen Interactive Command Console */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white px-6 pt-16 pb-20">
        <div
          className="pointer-events-none absolute top-0 left-1/2 h-[420px] w-[860px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(16,185,129,0.22) 0%, rgba(37,99,235,0.14) 48%, rgba(255,255,255,0) 75%)",
          }}
        />

        <div className="relative mx-auto max-w-7xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-semibold text-slate-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Multi-Cloud Resilience &amp; Assurance Platform
          </div>

          <h1 className="font-display mx-auto mt-6 max-w-4xl text-4xl font-bold tracking-tight text-slate-950 sm:text-6xl lg:leading-[1.06]">
            Operational resilience proved continuously,{" "}
            <span className="text-emerald-600">never improvised in an outage.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Discover hidden cross-cloud bottlenecks before traffic fails, recover customer journeys
            safely with automatic rollback, and generate tamper-proof audit compliance automatically.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/request?type=IMPLEMENTATION"
              className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
            >
              Request Demo &amp; Rollout
              <ArrowRight className="h-4 w-4 text-emerald-400" />
            </Link>
            <Link
              href="/platform"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-300"
            >
              Explore Platform Architecture
            </Link>
          </div>

          <div className="mt-12">
            <CenteredCommandStage />
          </div>
        </div>
      </section>

      {/* 2. EXECUTIVE KPI STRIP — Measurable Outcomes */}
      <section className="border-b border-slate-200 bg-slate-50/70 px-6 py-10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 lg:grid-cols-4">
          {[
            { value: "9 Domains", label: "Checked per failover path before certification" },
            { value: "< 60s", label: "Automatic safe rollback when probes degrade" },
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

      {/* 3. ASYMMETRIC BENTO CAPABILITY GRID */}
      <section className="light-grid px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-widest text-emerald-700 uppercase">
                Platform Capabilities
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold text-slate-950 sm:text-4xl">
                Four guarantees built into one control plane.
              </h2>
            </div>
            <Link
              href="/platform"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-emerald-700"
            >
              Inspect 8-layer safety &amp; editions <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-12">
            {/* Bento Wide Top Left */}
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs lg:col-span-8">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-blue-600 uppercase">
                  <GitBranch className="h-4 w-4" /> 9-Domain Path Certification
                </span>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700">
                  Read-Only Discovery
                </span>
              </div>
              <h3 className="font-display mt-3 text-2xl font-bold text-slate-950">
                Catch shared encryption keys, IdPs, and DNS before an outage reveals them.
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
                Multi-region diagrams routinely overlook shared identity providers, KMS keys,
                CI/CD pipelines, and AI vendors. UACRF tests all 9 failure domains continuously
                before issuing a readiness certificate.
              </p>
              <div className="mt-5 grid grid-cols-3 gap-2 text-xs font-medium text-slate-700 sm:grid-cols-5">
                {["Region & Zone", "Kubernetes", "Identity (IdP)", "Encryption KMS", "AI Vendor"].map(
                  (tag) => (
                    <div
                      key={tag}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-center"
                    >
                      {tag}
                    </div>
                  ),
                )}
              </div>
            </div>

            {/* Bento Top Right Dark Custody Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#080e1a] p-7 text-white lg:col-span-4">
              <div>
                <Lock className="h-5 w-5 text-emerald-400" />
                <h3 className="font-display mt-4 text-xl font-bold">Two-Person Recovery Custody</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  Operators cannot self-approve high-risk failovers. Single-use tokens verify live
                  blast radius immediately before execution.
                </p>
              </div>
              <div className="mt-6 rounded-xl border border-slate-800 bg-slate-900/70 p-3 text-xs text-emerald-300">
                Missing telemetry automatically forces SAFE HOLD — zero blind automation.
              </div>
            </div>

            {/* Bento Bottom 3 Blocks */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-4">
              <RotateCcw className="h-5 w-5 text-emerald-600" />
              <p className="font-display mt-3 text-3xl font-bold text-slate-950">&lt; 60s</p>
              <h3 className="mt-1 text-base font-bold text-slate-950">Automatic Safe Rollback</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Validates 8 live stack layers through synthetic customer checkout and reverts
                automatically if end-to-end health degrades.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-4">
              <Sparkles className="h-5 w-5 text-blue-600" />
              <p className="font-display mt-3 text-3xl font-bold text-slate-950">Sandboxed AI</p>
              <h3 className="mt-1 text-base font-bold text-slate-950">
                Guardrailed AI Operations
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Connects troubleshooting AI advisors behind privacy &amp; security firewalls while
                keeping blocking safety findings visible.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-4">
              <FileCheck2 className="h-5 w-5 text-emerald-600" />
              <p className="font-display mt-3 text-3xl font-bold text-slate-950">OSCAL 1.1.2</p>
              <h3 className="mt-1 text-base font-bold text-slate-950">
                Watermarked Auditor Rooms
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Replaces manual screenshot hunts with write-once cryptographic audit trails mapped to
                DORA, SOC 2, HIPAA &amp; ISO.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BUILT FOR CRITICAL INDUSTRIES + STANDARDS STRIP */}
      <section className="border-y border-slate-200 bg-white px-6 py-20">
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
                outcome: "Isolate clinical workloads under HIPAA & HITRUST with automatic PII redaction.",
              },
              {
                icon: ShoppingBag,
                vertical: "Global SaaS & Payments",
                outcome: "Verify end-to-end checkout after every failover and auto-revert bad updates.",
              },
              {
                icon: Sparkles,
                vertical: "Enterprise AI & Platform Teams",
                outcome: "Keep AI advisors sandboxed inside empirical guardrails across model vendors.",
              },
            ].map((card) => (
              <div
                key={card.vertical}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition hover:border-emerald-300 hover:bg-white"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-xs ring-1 ring-slate-200">
                  <card.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-950">{card.vertical}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{card.outcome}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 px-6 py-4">
            <div className="flex items-center gap-3">
              <Layers className="h-5 w-5 text-blue-600" />
              <span className="text-sm font-semibold text-slate-900">
                Continuous control crosswalk across SOC 2, ISO 27001, DORA, PCI DSS, HIPAA, ISO
                42001 &amp; FedRAMP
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

      {/* 5. BEFORE VS AFTER BUYER COMPARISON */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-widest text-blue-600 uppercase">
              Why Teams Switch To UACRF
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-slate-950 sm:text-4xl">
              Static dashboards observe outages. UACRF prevents bad recoveries.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs">
              <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                Legacy Monitoring &amp; Wikis
              </p>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                {[
                  "Shows stale green status when monitoring collectors drop",
                  "Misses shared KMS keys & identity providers across DR regions",
                  "Relies on heroic manual runbooks during 3 AM incidents",
                  "Forces weeks of manual screenshots before SOC 2 / DORA audits",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-7 shadow-xs">
              <p className="text-xs font-bold tracking-wider text-emerald-700 uppercase">
                With UACRF Control Plane
              </p>
              <ul className="mt-4 space-y-3 text-sm text-slate-800">
                {[
                  "Fails safely to HOLD whenever live telemetry signals are missing",
                  "Continuously proves 9-domain independence before certifying DR",
                  "Executes dual-approved recovery with 8-layer probe auto-rollback",
                  "Generates write-once Auditor Rooms & OSCAL reports automatically",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2.5 font-medium">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BOTTOM ACQUISITION CTA */}
      <section className="px-6 pb-20">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 rounded-3xl bg-[#080e1a] p-8 text-white shadow-xl md:flex-row md:items-center md:p-12">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-emerald-400 uppercase">
              <ShieldCheck className="h-4 w-4" /> Start With Read-Only Onboarding
            </div>
            <h2 className="font-display mt-3 text-3xl font-bold sm:text-4xl">
              Certify your first customer journey this week.
            </h2>
            <p className="mt-3 text-sm text-slate-300">
              Schedule a 30-minute walkthrough or open a live implementation tracking request now.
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
              className="inline-flex items-center rounded-full border border-slate-600 px-6 py-3 text-xs font-semibold text-white hover:border-slate-400"
            >
              Track Request
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
