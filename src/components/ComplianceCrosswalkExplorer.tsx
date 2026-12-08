"use client";

import { useState } from "react";
import { CheckCircle2, Info } from "lucide-react";

type FrameworkName =
  | "SOC 2"
  | "ISO 27001"
  | "ISO 22301"
  | "GDPR / CCPA"
  | "ISO 42001"
  | "NIST AI RMF / EU AI Act"
  | "EU DORA"
  | "UK PRA / FCA / NYDFS"
  | "PCI DSS v4.0"
  | "HIPAA"
  | "FedRAMP"
  | "EU NIS2 / NERC CIP"
  | "NIST SSDF / SLSA";

interface ControlItem {
  id: string;
  framework: FrameworkName;
  controlRef: string;
  title: string;
  enforcement: string;
  status: "Technical Control Implemented" | "Implemented (CI + Core)";
}

const CONTROLS: ControlItem[] = [
  {
    id: "soc2-cc6",
    framework: "SOC 2",
    controlRef: "CC6.1 / CC6.3",
    title: "Logical Access & Tenant Isolation",
    enforcement:
      "Enforces PostgreSQL FORCE ROW LEVEL SECURITY, identity grant validation, and OAuth2/JWT tenant scoping at the gateway.",
    status: "Technical Control Implemented",
  },
  {
    id: "soc2-cc7",
    framework: "SOC 2",
    controlRef: "CC7.2 / CC7.3",
    title: "Anomaly Monitoring & Incident Response",
    enforcement:
      "Ingests telemetry across AWS, GCP, Azure, and OCI, issues signed continuity verdicts, and runs crash-proof Temporal recovery sagas.",
    status: "Technical Control Implemented",
  },
  {
    id: "soc2-cc8",
    framework: "SOC 2",
    controlRef: "CC8.1 / CC9.2",
    title: "Change Authorization & Bounded Recovery",
    enforcement:
      "Gates changes with deterministic OPA Rego checks, two-person recovery approvals, and 8-layer post-recovery customer verification.",
    status: "Technical Control Implemented",
  },
  {
    id: "iso27001",
    framework: "ISO 27001",
    controlRef: "A.5.33 / A.8.15",
    title: "Protection of Records & Tamper-Proof Logs",
    enforcement:
      "Locks operational evidence blobs in immutable cloud Object Lock storage chained by SHA-256 canonical digests.",
    status: "Technical Control Implemented",
  },
  {
    id: "iso22301",
    framework: "ISO 22301",
    controlRef: "Clause 8.4",
    title: "Business Continuity & Path Independence",
    enforcement:
      "Continuously certifies 9-domain failover isolation and runs auto-compensating Temporal continuity workflows.",
    status: "Technical Control Implemented",
  },
  {
    id: "gdpr",
    framework: "GDPR / CCPA",
    controlRef: "Art. 25 / Art. 32",
    title: "Privacy by Design & Pre-Storage Redaction",
    enforcement:
      "Redacts personal identifiers and secrets at ingress before storage, paired with strict PostgreSQL row-level isolation.",
    status: "Technical Control Implemented",
  },
  {
    id: "iso42001",
    framework: "ISO 42001",
    controlRef: "A.6.1 / B.6",
    title: "AI Risk & Non-Authoritative Advisory",
    enforcement:
      "Sandboxes LLM advisors behind prompt-injection and PII firewalls while preserving dissenting safety findings transparently.",
    status: "Technical Control Implemented",
  },
  {
    id: "nist-ai",
    framework: "NIST AI RMF / EU AI Act",
    controlRef: "GOVERN / MANAGE",
    title: "AI Model Cards, Drift Demotion & Human Oversight",
    enforcement:
      "Gates ML promotion by calibration/fairness/drift thresholds, auto-demotes drifted models, and keeps risk weights toggle-gated behind human floors.",
    status: "Technical Control Implemented",
  },
  {
    id: "dora",
    framework: "EU DORA",
    controlRef: "Art. 17 / Art. 25",
    title: "ICT Incident Recovery & Resilience Testing",
    enforcement:
      "Certifies 9-domain failover path independence and tests auto-compensating recovery workflows continuously.",
    status: "Technical Control Implemented",
  },
  {
    id: "pra-fca",
    framework: "UK PRA / FCA / NYDFS",
    controlRef: "23 NYCRR 500.16",
    title: "Impact Tolerance & Dual-Approved Recovery",
    enforcement:
      "Configures Financial Services sector impact tolerances, two-person authorization tokens, and capped execution blast radius.",
    status: "Technical Control Implemented",
  },
  {
    id: "pci-dss",
    framework: "PCI DSS v4.0",
    controlRef: "Req. 3.3 / Req. 10.2",
    title: "PAN Redaction & Immutable Audit Trails",
    enforcement:
      "Masks payment card numbers before storage, separates read discovery from action IAM roles, and seals WORM log digests.",
    status: "Technical Control Implemented",
  },
  {
    id: "hipaa",
    framework: "HIPAA",
    controlRef: "164.312(a)(b)(e)",
    title: "PHI Masking, Audit Controls & Integrity",
    enforcement:
      "Masks sensitive PHI, PII, and credential patterns before persistence, paired with Healthcare sector profiles and tamper-proof audit trails.",
    status: "Technical Control Implemented",
  },
  {
    id: "fedramp",
    framework: "FedRAMP",
    controlRef: "AC-3 / AU-9 / SI-7",
    title: "Baseline Control Mapping, OSCAL 1.1.2 & Crypto Profile",
    enforcement:
      "Combines zero-assumption access policy, drift reconciliation, 3072-bit RSA FIPS profile, SBOM gates, and OSCAL 1.1.2 SSP export.",
    status: "Technical Control Implemented",
  },
  {
    id: "nis2-cip",
    framework: "EU NIS2 / NERC CIP",
    controlRef: "Art. 21 / CIP-009",
    title: "Critical Sector Zero-Assumption & Human Gating",
    enforcement:
      "Halts unverified automation automatically on stale telemetry, models Telecom and Energy profiles, and requires human approval for boundary actions.",
    status: "Technical Control Implemented",
  },
  {
    id: "nist-ssdf",
    framework: "NIST SSDF / SLSA",
    controlRef: "PW.4 / SLSA-L3",
    title: "Supply-Chain Provenance & Build Verification",
    enforcement:
      "Enforces CodeQL Java SAST, Gitleaks secret scans, Trivy CVE checks, CycloneDX SBOM generation, and Cosign digest readiness in CI.",
    status: "Implemented (CI + Core)",
  },
];

const FILTERS: ("All" | FrameworkName)[] = [
  "All",
  "SOC 2",
  "ISO 27001",
  "ISO 22301",
  "GDPR / CCPA",
  "ISO 42001",
  "NIST AI RMF / EU AI Act",
  "EU DORA",
  "UK PRA / FCA / NYDFS",
  "PCI DSS v4.0",
  "HIPAA",
  "FedRAMP",
  "EU NIS2 / NERC CIP",
  "NIST SSDF / SLSA",
];

export function ComplianceCrosswalkExplorer() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  const visible =
    filter === "All" ? CONTROLS : CONTROLS.filter((c) => c.framework === filter);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
      <div className="flex flex-col gap-5 border-b border-slate-200 pb-6">
        <div>
          <p className="text-xs font-semibold tracking-widest text-emerald-700 uppercase">
            Verified Control Crosswalk
          </p>
          <h2 className="font-display mt-1.5 text-2xl font-bold text-slate-950">
            13 Regulatory Standards &amp; 15 Mapped Technical Controls
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Filter all 13 compliance standards directly mapped in UACRF&apos;s Assurance Engine (
            <code className="text-xs">ComplianceAssuranceService</code>) and CI pipeline.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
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
          PII/PHI/PAN scrubbing, SHA-256 tamper-evident evidence bundling, and OSCAL 1.1.2 baseline
          SSP output listed across all 13 standards. Formal third-party CPA, QSA, registrar, and
          3PAO attestations remain external Phase E4 audits executed on your deployed customer
          environment.
        </span>
      </div>
    </div>
  );
}
