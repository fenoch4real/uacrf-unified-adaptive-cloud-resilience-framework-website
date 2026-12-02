"use client";

import { useState } from "react";
import { CheckCircle2, Info } from "lucide-react";

interface ControlItem {
  id: string;
  framework: "SOC 2" | "ISO 27001" | "ISO 42001" | "EU DORA" | "HIPAA" | "FedRAMP";
  controlRef: string;
  title: string;
  enforcement: string;
  status: "Implemented" | "Baseline Profile";
}

const CONTROLS: ControlItem[] = [
  {
    id: "soc2-cc6",
    framework: "SOC 2",
    controlRef: "CC6.1 / CC6.3",
    title: "Logical Access & Tenant Isolation",
    enforcement:
      "Enforces row-level tenant isolation inside the database kernel, signed session tokens, and strict role grant validation.",
    status: "Implemented",
  },
  {
    id: "soc2-cc7",
    framework: "SOC 2",
    controlRef: "CC7.2 / CC7.3",
    title: "Anomaly Monitoring & Incident Response",
    enforcement:
      "Ingests telemetry across AWS, GCP, Azure, and OCI, issues signed continuity verdicts, and orchestrates crash-proof recovery sagas.",
    status: "Implemented",
  },
  {
    id: "soc2-cc8",
    framework: "SOC 2",
    controlRef: "CC8.1 / CC9.2",
    title: "Change Authorization & Bounded Recovery",
    enforcement:
      "Gates changes with deterministic policy checks, two-person recovery approvals, and 8-layer post-recovery customer verification.",
    status: "Implemented",
  },
  {
    id: "iso27001",
    framework: "ISO 27001",
    controlRef: "A.5.33 / A.8.15",
    title: "Protection of Records & Tamper-Proof Logs",
    enforcement:
      "Locks operational evidence blobs in immutable cloud Object Lock storage chained by SHA-256 canonical digests.",
    status: "Implemented",
  },
  {
    id: "iso42001",
    framework: "ISO 42001",
    controlRef: "A.6.1 / B.6",
    title: "AI Risk & Non-Authoritative Advisory",
    enforcement:
      "Sandboxes LLM advisors behind prompt-injection and PII firewalls while preserving dissenting safety findings transparently.",
    status: "Implemented",
  },
  {
    id: "dora",
    framework: "EU DORA",
    controlRef: "Art. 17 / Art. 25",
    title: "ICT Incident Recovery & Resilience Testing",
    enforcement:
      "Certifies 9-domain failover path independence and tests auto-compensating recovery workflows continuously.",
    status: "Implemented",
  },
  {
    id: "hipaa",
    framework: "HIPAA",
    controlRef: "164.312(a)(b)(e)",
    title: "PHI Masking, Audit Controls & Integrity",
    enforcement:
      "Masks sensitive PHI, PII, and credential patterns before persistence, paired with tamper-proof audit trails.",
    status: "Implemented",
  },
  {
    id: "fedramp",
    framework: "FedRAMP",
    controlRef: "AC-3 / AU-9 / SI-7",
    title: "Baseline Control Mapping, OSCAL 1.1.2 & Crypto Profile",
    enforcement:
      "Combines fail-closed access policy, configuration drift reconciliation, 3072-bit RSA FIPS profile, SBOM gates, and OSCAL 1.1.2 SSP export.",
    status: "Baseline Profile",
  },
];

const FILTERS = ["All", "SOC 2", "ISO 27001", "ISO 42001", "EU DORA", "HIPAA", "FedRAMP"] as const;

export function ComplianceCrosswalkExplorer() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  const visible =
    filter === "All" ? CONTROLS : CONTROLS.filter((c) => c.framework === filter);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-xs font-semibold tracking-widest text-emerald-700 uppercase">
            Verified Control Crosswalk
          </p>
          <h2 className="font-display mt-1.5 text-2xl font-bold text-slate-950">
            Implemented Regulatory &amp; Standards Mapping
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Filter strictly by the six regulatory standards directly mapped inside UACRF&apos;s
            assurance engine.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                filter === f
                  ? "bg-slate-950 text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {visible.map((item) => (
          <div
            key={item.id}
            className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 transition hover:border-slate-300 hover:bg-white"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-code text-xs font-bold text-blue-700">
                {item.framework} · {item.controlRef}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                <CheckCircle2 className="h-3 w-3" /> {item.status}
              </span>
            </div>
            <h3 className="mt-2.5 text-sm font-bold text-slate-950">{item.title}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{item.enforcement}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
        <span>
          <strong>Scope Transparency:</strong> UACRF enforces the technical controls, pre-storage
          PII/PHI scrubbing, SHA-256 tamper-evident evidence bundling, and OSCAL 1.1.2 baseline SSP
          output listed above. Formal third-party CPA / 3PAO attestations and hardware HSM
          certifications remain dependent on your deployed customer boundary and organizational
          audit.
        </span>
      </div>
    </div>
  );
}
