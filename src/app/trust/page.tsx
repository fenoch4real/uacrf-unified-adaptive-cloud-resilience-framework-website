import Link from "next/link";
import { ArrowRight, CheckCircle2, FileKey, ShieldCheck } from "lucide-react";

export default function TrustCenterPage() {
  return (
    <div className="bg-[#f6f5f0] px-6 py-16 text-slate-900">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-700/20 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
              <ShieldCheck className="h-4 w-4" /> UACRF Public Trust &amp; Assurance Center
            </div>
            <h1 className="font-serif-display mt-4 text-4xl text-slate-950 sm:text-6xl">
              Zero-trust isolation, cryptographic receipts, and continuous compliance readiness.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Designed from day one for regulated institutions, sovereign boundaries, and external
              auditors who demand verifiable proof rather than screenshots.
            </p>
          </div>

          <figure className="lg:col-span-5 overflow-hidden rounded-2xl border border-[#e2dfd5] bg-white shadow-xs">
            <img
              src="/images/trust-sculpture.jpg"
              alt="Faceted glass and anodized slate cryptographic custody vault sculpture"
              className="aspect-video w-full object-cover"
            />
            <figcaption className="flex items-center justify-between border-t border-[#e2dfd5] bg-[#faf9f5] px-4 py-2.5 text-[11px] font-medium text-slate-600">
              <span>Cryptographic Custody · P1–P7</span>
              <span className="font-mono-code text-emerald-700">RS256 + WORM Lock</span>
            </figcaption>
          </figure>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            {
              title: "No-Synthetic-Fallback (P4)",
              desc: "Unverified runbooks or LLM summaries cannot pass operational probe checks. Evidence stays explicitly UNKNOWN until empirically verified and SHA-256 locked in WORM storage.",
            },
            {
              title: "Two-Person Custody (NFR-SEC-003)",
              desc: "Read-only discovery identities stay physically separate from recovery execution keys. Nobody can self-approve a privilege grant or recovery action.",
            },
            {
              title: "Watermarked Assurance Rooms (S14)",
              desc: "Auditors inspect time-limited, read-only bundles containing signed RS256 DecisionEnvelopes, P5 path proofs, OSCAL 1.1.2 SSPs, and explicit missing-control disclosures.",
            },
          ].map((item) => (
            <div key={item.title} className="rounded-xl border border-[#e2dfd5] bg-white p-6">
              <FileKey className="h-5 w-5 text-blue-700" />
              <h2 className="mt-3 text-base font-bold text-slate-950">{item.title}</h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Cryptographic Proof & Path Independence Blueprint */}
        <figure className="mt-10 rounded-2xl border border-[#e2dfd5] bg-white p-6 shadow-xs">
          <figcaption className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-semibold tracking-widest text-blue-700 uppercase">
                Empirical Verification Evidence
              </p>
              <h2 className="mt-0.5 text-lg font-bold text-slate-950">
                P5 9-Axis Shared-Fate Independence Matrix &amp; P1 RS256 Sealed Receipt
              </h2>
            </div>
            <span className="font-mono-code rounded-full border border-emerald-700/20 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-800">
              OSCAL 1.1.2 Ready
            </span>
          </figcaption>
          <img
            src="/images/trust-assurance-proof.svg"
            alt="Patent P5 9-axis shared fate matrix and Patent P1 signed DecisionEnvelope verification receipt"
            className="h-auto w-full rounded-xl border border-slate-200"
          />
        </figure>

        <div className="mt-10 rounded-2xl border border-[#e2dfd5] bg-white p-7">
          <h2 className="text-lg font-bold text-slate-950">
            Three-Wave Common Control Framework Coverage
          </h2>
          <div className="mt-5 grid gap-6 md:grid-cols-3">
            {[
              {
                wave: "Wave 1 · Enterprise Baseline",
                items: [
                  "SOC 2 Type I & II (CC1–CC9)",
                  "ISO/IEC 27001 / 27017 / 27018",
                  "ISO/IEC 22301 Business Continuity",
                  "GDPR / CCPA-CPRA / ISO 27701",
                  "NIST SP 800-218 SSDF + SBOM + Cosign",
                ],
              },
              {
                wave: "Wave 2 · Financial & Regulated AI",
                items: [
                  "EU DORA Operational Resilience",
                  "UK PRA / FCA Impact Tolerances",
                  "FFIEC & NYDFS 23 NYCRR 500",
                  "PCI DSS v4.0 (PAN Redaction + mTLS)",
                  "ISO 42001 · NIST AI RMF · EU AI Act",
                ],
              },
              {
                wave: "Wave 3 · Healthcare, Energy & Public",
                items: [
                  "HIPAA / HITECH + HITRUST CSF",
                  "FedRAMP (NIST 800-53 Rev 5)",
                  "FIPS 140-3 3072-bit KMS Crypto Profile",
                  "EU NIS2 & NERC CIP Dependency Proof",
                  "OSCAL 1.1.2 Automated SSP Output",
                ],
              },
            ].map((col) => (
              <div key={col.wave} className="rounded-xl bg-[#f9f8f4] p-5">
                <p className="text-xs font-bold tracking-wider text-blue-800 uppercase">{col.wave}</p>
                <ul className="mt-3 space-y-2 text-xs text-slate-700">
                  {col.items.map((x) => (
                    <li key={x} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#0c121d] p-8 text-white">
          <div>
            <h3 className="text-xl font-bold">Need a preview Assurance Room or OSCAL SSP sample?</h3>
            <p className="mt-1 text-sm text-slate-300">
              Submit your compliance targets and we&apos;ll provision an interactive Assurance Room
              walkthrough for your security team.
            </p>
          </div>
          <Link
            href="/request?type=ASSURANCE_PREVIEW"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
          >
            Request Assurance Dossier <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
