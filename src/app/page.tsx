import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  GitBranch,
  Lock,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  XCircle,
} from "lucide-react";
import { CenteredCommandStage } from "@/components/CenteredCommandStage";

export default function HomePage() {
  return (
    <div>
      {/* OPTION B HERO — Bright Light-First Centered Stage + Full-Width Live Workspace */}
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

      {/* ECOSYSTEM & STANDARDS RIBBON */}
      <section className="border-b border-slate-200 bg-slate-50/70 px-6 py-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 text-xs font-semibold text-slate-500">
          <span className="tracking-wider uppercase">Built For Modern Infrastructure</span>
          <div className="flex flex-wrap items-center gap-3 text-slate-700">
            {[
              "AWS & EKS",
              "Google Cloud & GKE",
              "Azure & AKS",
              "OCI & OKE",
              "SOC 2 · ISO 27001 · DORA",
              "ISO 42001 · FedRAMP",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-slate-200 bg-white px-3 py-1"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ASYMMETRIC BENTO FEATURE GRID */}
      <section className="light-grid px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-emerald-700 uppercase">
              Platform Capabilities
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-slate-950 sm:text-4xl">
              Four guarantees built into one control plane.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-12">
            {/* Bento Wide Top Left */}
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs lg:col-span-8">
              <div className="flex items-center justify-between">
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
                Multi-region architecture diagrams frequently overlook shared identity providers, KMS
                keys, deployment pipelines, and AI vendors. UACRF tests all 9 failure domains before
                issuing a readiness certificate.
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

            {/* Bento Top Right */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#080e1a] p-7 text-white lg:col-span-4">
              <div>
                <Lock className="h-5 w-5 text-emerald-400" />
                <h3 className="font-display mt-4 text-xl font-bold">
                  Two-Person Recovery Custody
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  Operators cannot self-approve high-risk failovers. Single-use tokens verify live
                  blast radius right before execution.
                </p>
              </div>
              <div className="mt-6 rounded-xl border border-slate-800 bg-slate-900/70 p-3 text-xs text-emerald-300">
                Missing telemetry automatically forces SAFE HOLD — zero blind automation.
              </div>
            </div>

            {/* Bento Bottom 3 Cards */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-4">
              <RotateCcw className="h-5 w-5 text-emerald-600" />
              <p className="font-display mt-3 text-3xl font-bold text-slate-950">&lt; 60s</p>
              <h3 className="mt-1 text-base font-bold text-slate-950">
                Automatic Safe Rollback
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Checks 8 live layers through synthetic checkout probes and reverts automatically if
                customer journeys degrade.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-4">
              <Sparkles className="h-5 w-5 text-blue-600" />
              <p className="font-display mt-3 text-3xl font-bold text-slate-950">Sandboxed AI</p>
              <h3 className="mt-1 text-base font-bold text-slate-950">
                Guardrailed AI Governance
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Isolates external LLM advisors behind security firewalls while keeping blocking
                safety findings transparent.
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
                DORA, SOC 2 &amp; ISO.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BEFORE VS AFTER COMPARISON TABLE */}
      <section className="border-y border-slate-200 bg-white px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-widest text-blue-600 uppercase">
              Why UACRF Exists
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-slate-950 sm:text-4xl">
              Static dashboards observe outages. UACRF prevents bad recoveries.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-7">
              <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                Legacy Monitoring &amp; Wikis
              </p>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                {[
                  "Displays stale green status when monitoring collectors drop",
                  "Hides shared KMS keys & identity providers across DR regions",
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

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-7">
              <p className="text-xs font-bold tracking-wider text-emerald-700 uppercase">
                With UACRF Control Plane
              </p>
              <ul className="mt-4 space-y-3 text-sm text-slate-800">
                {[
                  "Fails safely to HOLD whenever live telemetry signals are missing",
                  "Continuously proves 9-domain independence before certifying DR",
                  "Executes dual-approved recovery with 8-layer probe auto-rollback",
                  "Generates write-once Auditor Rooms & OSCAL reports in real time",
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

      {/* BOTTOM CLEAN CTA */}
      <section className="px-6 py-20">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 rounded-3xl bg-[#080e1a] p-8 text-white shadow-xl md:flex-row md:items-center md:p-12">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-emerald-400 uppercase">
              <ShieldCheck className="h-4 w-4" /> Start With Read-Only Onboarding
            </div>
            <h2 className="font-display mt-3 text-3xl font-bold sm:text-4xl">
              Certify your first customer journey this week.
            </h2>
            <p className="mt-3 text-sm text-slate-300">
              Schedule a 30-minute architecture walkthrough or open a tracking ticket right now.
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
              href="/request?type=PILOT_ASSESSMENT"
              className="inline-flex items-center rounded-full border border-slate-600 px-6 py-3 text-xs font-semibold text-white hover:border-slate-400"
            >
              Book Readiness Pilot
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
