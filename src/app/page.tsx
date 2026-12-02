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
          alt="UACRF multi-cloud deterministic resilience topology"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-40"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#06090f] via-[#06090f]/85 to-[#06090f]/35" />
        <div className="relative mx-auto max-w-7xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/70 px-3.5 py-1 text-xs font-medium text-slate-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Multi-Cloud Operational Resilience · Patents P1–P7 · Peer-Reviewed NJBEI 2026
          </div>

          <div className="mt-8 grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h1 className="font-serif-display text-5xl leading-[1.03] tracking-tight text-white sm:text-6xl lg:text-7xl">
                Operational resilience proved by{" "}
                <span className="italic text-emerald-400">cryptographic fact</span>, never
                dashboards or guesswork.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                <strong>UACRF</strong> unifies multi-cloud discovery, dependency graph truth,
                deterministic control rules, two-person recovery authorization, and write-once
                compliance proof across <strong>AWS, Google Cloud, Azure, OCI, Kubernetes,</strong>{" "}
                and production <strong>AI Agents</strong>.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/request?type=IMPLEMENTATION"
                  className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
                >
                  Request Implementation
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/request?type=PILOT_ASSESSMENT"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/60 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
                >
                  Book Path Independence Assessment
                </Link>
                <Link
                  href="/trust"
                  className="text-sm font-medium text-slate-400 underline underline-offset-4 hover:text-white"
                >
                  Explore Trust &amp; Compliance Center
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 rounded-2xl border border-slate-800/90 bg-[#0b111c]/88 p-5 backdrop-blur-md">
              <p className="text-[11px] font-semibold tracking-widest text-slate-400 uppercase">
                Architectural Boundary
              </p>
              <p className="font-serif-display mt-2 text-2xl text-white">
                &ldquo;Advice is never authority.&rdquo;
              </p>
              <ul className="mt-4 space-y-2.5 text-xs text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  No AI agent or runbook can fake a missing operational health probe.
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  Single-use RS256 recovery tokens execute behind two-person gates &amp; auto-undo.
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  Every verdict replays deterministically and exports to WORM / OSCAL 1.1.2.
                </li>
              </ul>
            </div>
          </div>

          {/* Ecosystem Strip */}
          <div className="mt-16 grid grid-cols-2 gap-3 border-t border-slate-800/80 pt-8 text-xs text-slate-400 sm:grid-cols-3 lg:grid-cols-6">
            {[
              "AWS · EKS · Config · KMS",
              "GCP · GKE · Asset · Vertex",
              "Azure · AKS · Resource Graph",
              "OCI · OKE · Vault · Search",
              "Neo4j 5.26 · PG 17 RLS · OPA",
              "Temporal 1.25 · Keras 3 + Ray",
            ].map((item) => (
              <div
                key={item}
                className="font-mono-code rounded-lg border border-slate-800/90 bg-slate-950/60 px-3 py-2 text-center"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE ARCHITECTURE CONTROL LOOP */}
      <section className="bg-[#06090f] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-emerald-400 uppercase">
              Interactive Product Explorer
            </p>
            <h2 className="font-serif-display mt-2 text-4xl text-white sm:text-5xl">
              One resilience control plane, four modular product pillars.
            </h2>
          </div>

          <InteractiveControlLoop />

          <figure className="mt-8 overflow-hidden rounded-2xl border border-slate-800 bg-[#0b111c] p-5">
            <figcaption className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold tracking-wider text-slate-300 uppercase">
                Reference Topology · S01–S14 Polyglot Control Plane
              </span>
              <Link href="/platform" className="font-medium text-blue-400 hover:text-blue-300">
                Inspect P6 Validation DAG &amp; Storage Matrix &rarr;
              </Link>
            </figcaption>
            <img
              src="/images/platform-architecture.svg"
              alt="UACRF 14-microservice polyglot control plane architecture"
              className="h-auto w-full rounded-xl border border-slate-800/80"
            />
          </figure>
        </div>
      </section>

      {/* EDITORIAL IVORY BAND — Enterprise Trust, Outcomes & 7 Patents */}
      <section className="bg-[#f6f5f0] px-6 py-24 text-slate-900">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-widest text-blue-700 uppercase">
                Why Enterprises Replace Tool Sprawl with UACRF
              </p>
              <h2 className="font-serif-display mt-3 text-4xl leading-tight text-slate-950 sm:text-5xl">
                Built for regulated journeys where a bad failover costs millions.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Monitoring tools tell you CPU is busy. UACRF maps real customer journeys, detects
                silent topology drift, enforces dual human custody, and produces board- and
                auditor-grade proof automatically.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/platform"
                  className="rounded-full bg-slate-950 px-5 py-2.5 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  Deep Dive Architecture
                </Link>
                <Link
                  href="/request?type=ASSURANCE_PREVIEW"
                  className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-slate-900 hover:border-slate-500"
                >
                  Request Auditor Dossier Sample
                </Link>
              </div>

              <figure className="mt-8 overflow-hidden rounded-2xl border border-[#e2dfd5] bg-white shadow-xs">
                <img
                  src="/images/trust-sculpture.jpg"
                  alt="Cryptographic custody sculpture representing immutable UACRF assurance"
                  className="aspect-video w-full object-cover"
                />
                <figcaption className="flex items-center justify-between border-t border-[#e2dfd5] bg-[#faf9f5] px-4 py-2 text-[11px] font-medium text-slate-600">
                  <span>Zero-Trust Execution Custody</span>
                  <span className="font-mono-code text-emerald-700">RFC 8785 · WORM</span>
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
              {[
                {
                  icon: GitBranch,
                  title: "9-Axis Path Independence (P5)",
                  body: "Automatically exposes hidden shared fate across Region, Zone, Cluster, IdP, KMS Key, DNS, Data Store, Release, and Vendor.",
                },
                {
                  icon: KeyRound,
                  title: "Single-Use Execution Custody (P2 + P3)",
                  body: "Re-validates Neo4j blast radius immediately before execution and burns cryptographic nonces atomically in PostgreSQL.",
                },
                {
                  icon: Layers,
                  title: "8-Layer Journey Verification (P6)",
                  body: "Validates Infra -> Platform -> App -> Data -> Security -> AI -> SLO -> Synthetic Customer Probe, with instant compensation undo.",
                },
                {
                  icon: Sparkles,
                  title: "AI Advisors With Dissent Lock (P7)",
                  body: "Sandboxes external LLMs behind SSRF/PII firewalls and keeps blocking security Critic concerns visible regardless of agent votes.",
                },
                {
                  icon: FileCheck2,
                  title: "Replayable Sealed Receipts (P1 + P4)",
                  body: "RFC 8785 SHA-256 + RS256 DecisionEnvelopes and Object Lock WORM blobs detect any post-incident record tampering.",
                },
                {
                  icon: Cpu,
                  title: "Toggle-Gated Keras 3 + Ray Pipeline",
                  body: "Optional adaptive forecasting via Ray Data, Tune, Train & Serve—strictly gated to SHADOW mode until dual empirical approval.",
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-xl border border-[#e2dfd5] bg-white p-5 shadow-xs"
                >
                  <card.icon className="h-5 w-5 text-blue-700" />
                  <h3 className="mt-3 text-sm font-bold text-slate-950">{card.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{card.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Regulatory Bar */}
          <div className="mt-16 rounded-2xl border border-[#e2dfd5] bg-white p-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                  Unified Common Control Framework Mapping
                </p>
                <p className="mt-1 text-sm font-medium text-slate-800">
                  Pre-mapped compliance crosswalks, signed CloudEvents webhooks, and OSCAL 1.1.2 SSP export.
                </p>
              </div>
              <Link
                href="/trust"
                className="text-xs font-semibold text-blue-700 hover:text-blue-800"
              >
                Inspect Control Crosswalk &rarr;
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
                  className="rounded-md border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM ACQUISITION & REMOTE CHANNEL BAND */}
      <section className="border-t border-slate-800 bg-[#06090f] px-6 py-20">
        <div className="mx-auto max-w-5xl rounded-2xl border border-slate-800 bg-gradient-to-br from-[#0e1726] to-[#080d16] p-8 md:p-12">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-emerald-400 uppercase">
                <ShieldCheck className="h-4 w-4" /> Direct Architecture &amp; Implementation Desk
              </div>
              <h2 className="font-serif-display mt-3 text-3xl text-white sm:text-4xl">
                Ready to scope UACRF for your cloud estate or AI workloads?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Submit an implementation, pilot assessment, or compliance dossier request. You get a
                private live tracking ticket immediately, and our lead architect responds directly
                from the remote UACRF command desk.
              </p>
            </div>

            <div className="flex flex-col gap-3 shrink-0">
              <Link
                href="/request"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
              >
                Start Implementation Request
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/track"
                className="inline-flex items-center justify-center rounded-full border border-slate-700 px-6 py-3 text-sm font-medium text-slate-300 transition hover:border-slate-500 hover:text-white"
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
