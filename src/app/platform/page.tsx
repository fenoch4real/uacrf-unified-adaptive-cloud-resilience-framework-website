import Link from "next/link";
import { ArrowRight, Cpu, Database, GitMerge, Lock, ShieldCheck } from "lucide-react";
import { InteractiveControlLoop } from "@/components/InteractiveControlLoop";

export default function PlatformPage() {
  return (
    <div>
      {/* OBSIDIAN PLATFORM OVERVIEW */}
      <section className="bg-[#06090f] px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" /> Platform Architecture &amp; Capabilities
            </div>
            <h1 className="font-serif-display mt-4 text-4xl text-white sm:text-6xl">
              From continuous discovery to verified recovery and instant audit proof.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300">
              Every authority boundary in UACRF is enforced across policy, storage, and recovery
              execution—so teams gain speed without ever compromising safety or compliance.
            </p>
          </div>

          <div className="mt-12">
            <InteractiveControlLoop />
          </div>

          {/* Product Architecture & Verification Blueprints */}
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <figure className="rounded-2xl border border-slate-800 bg-[#0c121d] p-5">
              <figcaption className="mb-4">
                <p className="text-[11px] font-semibold tracking-widest text-emerald-400 uppercase">
                  Unified Platform Architecture
                </p>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  End-to-End Flow from Read-Only Cloud Discovery to Audit Assurance
                </p>
              </figcaption>
              <img
                src="/images/platform-architecture.svg"
                alt="UACRF unified cloud resilience product architecture"
                className="h-auto w-full rounded-xl border border-slate-800/80"
              />
            </figure>

            <figure className="rounded-2xl border border-slate-800 bg-[#0c121d] p-5">
              <figcaption className="mb-4">
                <p className="text-[11px] font-semibold tracking-widest text-blue-400 uppercase">
                  Automated Post-Recovery Assurance
                </p>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  8-Layer Customer Journey Verification &amp; Instant Rollback Protection
                </p>
              </figcaption>
              <img
                src="/images/p6-validation-dag.svg"
                alt="UACRF 8-layer post-recovery customer journey verification and automatic rollback"
                className="h-auto w-full rounded-xl border border-slate-800/80"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* WARM IVORY ENTERPRISE FOUNDATION BAND (Consistent with Home & Trust) */}
      <section className="bg-[#f6f5f0] px-6 py-20 text-slate-900">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-emerald-800 uppercase">
              Enterprise Foundations
            </p>
            <h2 className="font-serif-display mt-2 text-3xl text-slate-950 sm:text-4xl">
              Engineered for regulated cloud scale without operational overhead.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Database,
                name: "Zero-Trust Tenant Isolation",
                role: "Cryptographic Account & Data Custody",
                detail:
                  "Every enterprise workspace isolates approvals, readiness certificates, and event trails so cross-tenant leakage is structurally prevented.",
              },
              {
                icon: GitMerge,
                name: "Live Dependency Intelligence",
                role: "Continuously Reconciled Cloud Graph",
                detail:
                  "Maintains a clean canonical map of your customer journeys, detecting out-of-band cloud changes or missing assets the moment drift occurs.",
              },
              {
                icon: Lock,
                name: "Crash-Proof Policy & Recovery",
                role: "Deterministic Workflows + WORM Vault",
                detail:
                  "Enforces policy rules pre-deployment, protects failover steps with durable execution sagas, and locks audit receipts in immutable cloud storage.",
              },
              {
                icon: Cpu,
                name: "Safe Predictive Intelligence",
                role: "Optional Anomaly & Risk Forecasting",
                detail:
                  "Runs predictive risk models strictly in advisory shadow mode behind empirical accuracy gates—never overriding deterministic safety rules.",
              },
            ].map((box) => (
              <div
                key={box.name}
                className="rounded-xl border border-[#e2dfd5] bg-white p-5 shadow-xs"
              >
                <box.icon className="h-5 w-5 text-emerald-700" />
                <h3 className="mt-3 text-sm font-bold text-slate-950">{box.name}</h3>
                <p className="mt-1 text-xs font-semibold text-blue-700">{box.role}</p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{box.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* UNIFIED BOTTOM CTA BAND */}
      <section className="border-t border-slate-800 bg-[#06090f] px-6 py-20">
        <div className="mx-auto max-w-5xl rounded-2xl border border-slate-800 bg-gradient-to-br from-[#0e1726] to-[#080d16] p-8 md:p-10">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-wider text-emerald-400 uppercase">
                Tailored Solutions Walkthrough
              </p>
              <h3 className="font-serif-display mt-2 text-2xl text-white sm:text-3xl">
                Want a guided walkthrough against your cloud estate?
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Share your target clouds (AWS, GCP, Azure, OCI, Kubernetes) and critical journeys to
                receive a customized rollout blueprint.
              </p>
            </div>
            <Link
              href="/request?type=ARCHITECTURE_REVIEW"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              Request Solutions Review <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
