import Link from "next/link";
import { ArrowRight, Database, GitMerge, Lock, ServerCog } from "lucide-react";
import { InteractiveControlLoop } from "@/components/InteractiveControlLoop";

export default function PlatformPage() {
  return (
    <div className="bg-[#06090f] px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-widest text-blue-400 uppercase">
            Platform Architecture
          </p>
          <h1 className="font-serif-display mt-3 text-4xl text-white sm:text-6xl">
            How 14 deterministic microservices and an optional Ray/Keras ML sidecar eliminate blind
            recoveries.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-300">
            Every authority boundary in UACRF is enforced in code and database storage—never by
            gentlemen&apos;s agreements between teams.
          </p>
        </div>

        <div className="mt-12">
          <InteractiveControlLoop />
        </div>

        {/* Visual Architecture & Validation DAG Blueprints */}
        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <figure className="rounded-2xl border border-slate-800 bg-[#0b111c] p-5">
            <figcaption className="mb-4 flex items-center justify-between gap-2">
              <div>
                <p className="text-[11px] font-semibold tracking-widest text-emerald-400 uppercase">
                  Polyglot Control Plane Blueprint
                </p>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  14 Deterministic Microservices + Toggle-Gated Ray/Keras Sidecar
                </p>
              </div>
            </figcaption>
            <img
              src="/images/platform-architecture.svg"
              alt="UACRF 14-microservice polyglot control plane architecture diagram"
              className="h-auto w-full rounded-xl border border-slate-800/80"
            />
          </figure>

          <figure className="rounded-2xl border border-slate-800 bg-[#0b111c] p-5">
            <figcaption className="mb-4 flex items-center justify-between gap-2">
              <div>
                <p className="text-[11px] font-semibold tracking-widest text-blue-400 uppercase">
                  Patent P6 Post-Action Verification
                </p>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  8-Layer Journey Validation DAG &amp; Automatic Compensation Undo
                </p>
              </div>
            </figcaption>
            <img
              src="/images/p6-validation-dag.svg"
              alt="Patent P6 8-layer post-action validation DAG and automatic compensation flow"
              className="h-auto w-full rounded-xl border border-slate-800/80"
            />
          </figure>
        </div>

        {/* Polyglot Storage Matrix */}
        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Database,
              name: "PostgreSQL 17 (FORCE RLS)",
              role: "Authoritative Approvals, Nonces & Outbox",
              detail:
                "12 service schemas isolate tenants inside the database kernel via app.tenant_id RLS policies paired with transactional outbox rows.",
            },
            {
              icon: GitMerge,
              name: "Neo4j 5.26 (Sole Writer S06)",
              role: "Canonical 58-Node / 55-Edge Graph",
              detail:
                "Only graph-service writes Cypher, blocking unknown labels/PII keys and detecting out-of-band tampering (PROJECTED vs DRIFTED).",
            },
            {
              icon: Lock,
              name: "WORM Lock + OPA + Temporal",
              role: "Immutable Proof & Crash-Proof Sagas",
              detail:
                "Evidence locks in S3/GCS/Azure/OCI Object Lock, policy gates run through OPA Rego, and Temporal enforces 8-layer post-action rollback.",
            },
            {
              icon: ServerCog,
              name: "Optional Keras 3 + Ray Sidecar",
              role: "Data · Tune · Train · Serve (Default OFF)",
              detail:
                "Separate Python container behind dual toggles. Produces SHADOW anomaly forecasters gated by Brier/Fairness/Drift and auto-demotion.",
            },
          ].map((box) => (
            <div key={box.name} className="rounded-xl border border-slate-800 bg-[#0c121d] p-5">
              <box.icon className="h-5 w-5 text-emerald-400" />
              <h2 className="mt-3 text-sm font-bold text-white">{box.name}</h2>
              <p className="mt-1 text-xs font-medium text-blue-400">{box.role}</p>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{box.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-[#0c121d] p-7">
          <div>
            <h3 className="text-lg font-bold text-white">
              Want a guided walkthrough against your cloud estate?
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Share your target clouds (AWS, GCP, Azure, OCI, Kubernetes) and critical
              journeys to receive a tailored rollout blueprint.
            </p>
          </div>
          <Link
            href="/request?type=ARCHITECTURE_REVIEW"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-slate-950 hover:bg-slate-200"
          >
            Request Architecture Review <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
