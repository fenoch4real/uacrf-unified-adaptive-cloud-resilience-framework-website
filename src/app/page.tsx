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
import { ClientAdoptionLoop } from "@/components/ClientAdoptionLoop";
import { ExecutiveFaq } from "@/components/ExecutiveFaq";
import { InfrastructureBadges } from "@/components/InfrastructureBadges";
import { OutageStoryWalkthrough } from "@/components/OutageStoryWalkthrough";
import { ReadinessDiagnostic } from "@/components/ReadinessDiagnostic";
import { UacrfOperatingLandscape } from "@/components/UacrfOperatingLandscape";

export default function HomePage() {
  return (
    <div>
      {/* HERO — Bright Light-First Centered Stage + Full-Width Live Workspace */}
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
            Open-Source Core (AGPL-3.0) · Dual-Licensed Enterprise Platform
          </div>

          <h1 className="font-display mx-auto mt-6 max-w-4xl text-4xl font-bold tracking-tight text-slate-950 sm:text-6xl lg:leading-[1.06]">
            Cloud resilience proved live,
            <br />
            <span className="text-emerald-600">before an outage strikes.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            UACRF unifies <strong>operational resilience</strong> and{" "}
            <strong>executable governance</strong> in one out-of-band control plane—proving
            9-domain cross-cloud failover independence, gating recovery behind OPA policy and
            8-layer automatic rollback, and sealing WORM/OSCAL proof alongside your existing
            observability and GRC stack.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/request"
              className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
            >
              Book Demo / Pilot
              <ArrowRight className="h-4 w-4 text-emerald-400" />
            </Link>
            <a
              href="#readiness-check"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-300"
            >
              Run 60-Second Readiness Check
            </a>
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
          <InfrastructureBadges />
        </div>
      </section>

      {/* ASYMMETRIC BENTO FEATURE GRID */}
      <section className="light-grid px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-widest text-emerald-700 uppercase">
              What Makes UACRF Unique
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-slate-950 sm:text-4xl">
              Closed-loop operational resilience where monitoring, backups, and AI tools stop short.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-12">
            {/* Bento Wide Top Left */}
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs lg:col-span-8">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-blue-600 uppercase">
                  <GitBranch className="h-4 w-4" /> Unlike surface uptime checks
                </span>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700">
                  9-Domain Path Proof
                </span>
              </div>
              <h3 className="font-display mt-3 text-2xl font-bold text-slate-950">
                Catches hidden shared keys, identity, and DNS dependencies before failure strikes.
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
                Other tools ask &ldquo;Is Region B running?&rdquo; UACRF tests 9 full-stack fault
                domains—proving backup paths don&apos;t silently share an identity provider, KMS key,
                CI pipeline, or AI vendor with production.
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
              <p className="mt-4 border-t border-slate-100 pt-3 text-[11px] leading-relaxed text-slate-500">
                <strong className="text-slate-700">Industry benchmark:</strong> Roughly{" "}
                <strong>two-thirds (~66%)</strong> of publicly reported major infrastructure outages
                involve third-party cloud, network, or hosting providers{" "}
                <span className="text-slate-600">· Uptime Institute</span>
              </p>
            </div>

            {/* Bento Top Right */}
            <div className="flex flex-col justify-between rounded-2xl border border-blue-200 bg-gradient-to-br from-sky-50/80 via-white to-emerald-50/70 p-7 text-slate-950 shadow-xs lg:col-span-4">
              <div>
                <div className="flex items-center justify-between">
                  <Lock className="h-5 w-5 text-emerald-700" />
                  <span className="text-[11px] font-semibold tracking-wider text-emerald-700 uppercase">
                    Zero-Assumption Custody
                  </span>
                </div>
                <h3 className="font-display mt-4 text-xl font-bold text-slate-950">
                  Never runs blind when health signals lag
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Dashboards stay green on stale caches. UACRF halts automation automatically when
                  telemetry drops and requires independent two-person approval plus live blast-radius
                  checks before recovery runs.
                </p>
              </div>
              <div className="mt-6 rounded-xl border border-emerald-200 bg-white/90 p-3 text-xs font-medium text-emerald-800">
                Single-use tokens verify impact live — zero unverified runbook execution.
              </div>
            </div>

            {/* Bento Bottom 3 Cards */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-4">
              <div className="flex items-center justify-between">
                <RotateCcw className="h-5 w-5 text-emerald-600" />
                <span className="text-[11px] font-semibold text-slate-600 uppercase">
                  Beyond &ldquo;200 OK&rdquo;
                </span>
              </div>
              <p className="font-display mt-3 text-3xl font-bold text-slate-950">8-Layer Gate</p>
              <h3 className="mt-1 text-base font-bold text-slate-950">
                Post-Recovery Verification &amp; Auto-Undo
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Verifies infrastructure through real synthetic checkout probes after recovery—and
                automatically invokes compensation rollback if live journeys degrade.
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-4">
              <div>
                <div className="flex items-center justify-between">
                  <Sparkles className="h-5 w-5 text-blue-600" />
                  <span className="text-[11px] font-semibold text-slate-600 uppercase">
                    Safe Adaptive Speed
                  </span>
                </div>
                <p className="font-display mt-3 text-3xl font-bold text-slate-950">Sandboxed AI</p>
                <h3 className="mt-1 text-base font-bold text-slate-950">
                  AI That Accelerates Without Risking Policy
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Predictive risk scoring and LLM advisors troubleshoot incidents fast behind
                  privacy firewalls—while strict policy gates keep final control.
                </p>
              </div>
              <p className="mt-4 border-t border-slate-100 pt-3 text-[11px] leading-relaxed text-slate-500">
                <strong className="text-slate-700">20%</strong> of breached firms had shadow-AI
                incidents (+up to <strong className="text-slate-700">$670K</strong> cost);{" "}
                <strong className="text-slate-700">63%</strong> lacked AI governance{" "}
                <span className="text-slate-600">· IBM, 2025</span>
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-4">
              <div className="flex items-center justify-between">
                <FileCheck2 className="h-5 w-5 text-emerald-600" />
                <span className="text-[11px] font-semibold text-slate-600 uppercase">
                  Zero Audit Hunts
                </span>
              </div>
              <p className="font-display mt-3 text-3xl font-bold text-slate-950">OSCAL 1.1.2</p>
              <h3 className="mt-1 text-base font-bold text-slate-950">
                Tamper-Proof Auditor Rooms
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Turns live operations directly into digitally signed dossiers across 13 frameworks
                (SOC 2, ISO 27001/22301/42001, DORA, PCI DSS, HIPAA, NIST AI RMF &amp; FedRAMP)—no
                manual screenshots required.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* UACRF CLOSED-LOOP OPERATING MODEL & CRITICAL SECTOR LANDSCAPE */}
      <section id="operating-model" className="border-t border-slate-200 bg-slate-50/70 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 max-w-3xl">
            <p className="text-xs font-semibold tracking-widest text-emerald-700 uppercase">
              Full Operating Landscape · NJBEI 2026 Framework
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-slate-950 sm:text-4xl">
              How every UACRF component &amp; industry works together.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Based directly on the published UACRF operating model, this interactive map shows how
              observability, resilience intelligence, human-gated policy, multi-layer orchestration,
              learning, and governance protect critical digital services.
            </p>
          </div>
          <UacrfOperatingLandscape />
        </div>
      </section>

      {/* REAL-WORLD INCIDENT WALKTHROUGH */}
      <section className="border-t border-slate-200 bg-white px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <OutageStoryWalkthrough />
        </div>
      </section>

      {/* THREE-WAY CATEGORY COMPARISON */}
      <section className="border-y border-slate-200 bg-slate-50/70 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-widest text-blue-600 uppercase">
              Category Difference · Industry Outage Context
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-slate-950 sm:text-4xl">
              Why existing tools still leave critical resilience blind spots.
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
              <div>
                <p className="font-display text-3xl font-bold text-slate-950">57%</p>
                <p className="mt-0.5 text-xs font-semibold text-emerald-700">
                  Major outages &gt; $100K
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Up from 54% in 2024, while <strong>~1 in 5 (20%)</strong> major outages exceed{" "}
                  <strong>$1M</strong>.
                </p>
              </div>
              <p className="mt-3 border-t border-slate-100 pt-2 text-[10px] font-semibold tracking-wider text-slate-600 uppercase">
                Uptime Institute · 2024–2025
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
              <div>
                <p className="font-display text-3xl font-bold text-slate-950">60%</p>
                <p className="mt-0.5 text-xs font-semibold text-blue-700">
                  Resolve lag over 30 min
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  And <strong>44%</strong> take 30+ min just to detect high-impact outages (
                  <strong>$2M/hr</strong> median cost halved by full-stack visibility).
                </p>
              </div>
              <p className="mt-3 border-t border-slate-100 pt-2 text-[10px] font-semibold tracking-wider text-slate-600 uppercase">
                New Relic Forecast · 2025
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
              <div>
                <p className="font-display text-3xl font-bold text-slate-950">85%</p>
                <p className="mt-0.5 text-xs font-semibold text-amber-700">
                  Tied to procedure gaps
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Human-error major outages rooted in flawed/unfollowed runbooks;{" "}
                  <strong>87%</strong> of impactful outages were avoidable overall.
                </p>
              </div>
              <p className="mt-3 border-t border-slate-100 pt-2 text-[10px] font-semibold tracking-wider text-slate-600 uppercase">
                Uptime Institute · 2024–2025
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
              <div>
                <p className="font-display text-3xl font-bold text-slate-950">~66%</p>
                <p className="mt-0.5 text-xs font-semibold text-slate-700">
                  Third-party disruptions
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Major public outages involving third-party cloud, internet, telecom, or hosting
                  infrastructure dependencies.
                </p>
              </div>
              <p className="mt-3 border-t border-slate-100 pt-2 text-[10px] font-semibold tracking-wider text-slate-600 uppercase">
                Uptime Institute Analysis
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                Monitoring &amp; APM Dashboards
              </p>
              <h3 className="mt-1.5 text-base font-bold text-slate-900">
                Alerts you after trouble starts
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-600">
                {[
                  "Observes metrics & logs rather than proving DR independence",
                  "Can show misleading stale green status when agents lag",
                  "Leaves failover execution and rollback to manual scripts",
                  "Offers no ready-to-submit auditor compliance dossiers",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-600" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                Static DR Docs &amp; Backups
              </p>
              <h3 className="mt-1.5 text-base font-bold text-slate-900">
                Outdated the week after launch
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-600">
                {[
                  "Manual wikis drift out of sync with live cloud changes",
                  "Overlooks shared encryption keys, DNS & third-party vendors",
                  "Treats cloud API '200 OK' as proof customer traffic works",
                  "Forces frantic manual screenshot prep ahead of audits",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-600" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border-2 border-emerald-500 bg-emerald-50/40 p-6 shadow-sm">
              <p className="text-xs font-bold tracking-wider text-emerald-700 uppercase">
                With UACRF Control Plane
              </p>
              <h3 className="mt-1.5 text-base font-bold text-slate-950">
                Continuous proof, safe recovery &amp; audit clarity
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-800">
                {[
                  "Continuously proves 9-domain failover isolation before outages",
                  "Fails safe on missing signals and requires two-person approval",
                  "Verifies 8 full-stack layers and auto-reverts if probes fail",
                  "Publishes tamper-proof Auditor Rooms & OSCAL exports live",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2 font-medium">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FULL CLIENT ADOPTION LOOP (ASSESSMENT -> MONITORING -> RECOVERY -> AUDIT) */}
      <section id="how-clients-onboard" className="border-b border-slate-200 bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <ClientAdoptionLoop />
        </div>
      </section>

      {/* INTERACTIVE READINESS DIAGNOSTIC */}
      <section className="light-grid px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <ReadinessDiagnostic />
        </div>
      </section>

      {/* BUYER & SECURITY FAQ */}
      <section className="border-t border-slate-200 bg-white px-6 py-20">
        <ExecutiveFaq />
      </section>

      {/* BOTTOM CLEAN CTA */}
      <section className="bg-white px-6 pb-20">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 rounded-3xl border border-emerald-200 bg-gradient-to-r from-emerald-50/90 via-white to-sky-50/90 p-8 text-slate-950 shadow-sm md:flex-row md:items-center md:p-12">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-emerald-700 uppercase">
              <ShieldCheck className="h-4 w-4" /> Start With Read-Only Onboarding
            </div>
            <h2 className="font-display mt-3 text-3xl font-bold text-slate-950 sm:text-4xl">
              Certify your first customer journey this week.
            </h2>
            <p className="mt-3 text-sm text-slate-600">
              Schedule a 30-minute architecture walkthrough or open a tracking ticket right now.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              href="/request"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-6 py-3 text-xs font-semibold text-white shadow-xs transition hover:bg-emerald-700"
            >
              Book Demo / Pilot <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/track"
              className="inline-flex items-center rounded-full border border-slate-300 bg-white px-6 py-3 text-xs font-semibold text-slate-800 hover:border-slate-400"
            >
              Track Existing Request
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
