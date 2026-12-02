import Link from "next/link";
import { ArrowRight, CheckCircle2, FileKey, ShieldCheck } from "lucide-react";

export default function TrustCenterPage() {
  return (
    <div>
      {/* EDITORIAL IVORY TRUST HEADER & EVIDENCE */}
      <section className="bg-[#f6f5f0] px-6 py-16 text-slate-900">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-700/25 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-800">
                <ShieldCheck className="h-4 w-4" /> UACRF Trust &amp; Assurance Center
              </div>
              <h1 className="font-serif-display mt-4 text-4xl text-slate-950 sm:text-6xl">
                Zero-trust isolation, cryptographic receipts, and continuous compliance readiness.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Built from day one for regulated institutions, sovereign cloud boundaries, and
                external auditors who require verifiable proof rather than static screenshots.
              </p>
            </div>

            <figure className="overflow-hidden rounded-2xl border border-[#e2dfd5] bg-white shadow-xs lg:col-span-5">
              <img
                src="/images/trust-sculpture.jpg"
                alt="Faceted glass and anodized slate custody vault representing tamper-evident compliance"
                className="aspect-video w-full object-cover"
              />
              <figcaption className="flex items-center justify-between border-t border-[#e2dfd5] bg-[#faf9f5] px-4 py-2.5 text-[11px] font-medium text-slate-600">
                <span>Cryptographic Custody</span>
                <span className="font-semibold text-emerald-700">Signed + Write-Once WORM</span>
              </figcaption>
            </figure>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                title: "Verified Proof Over Static Claims",
                desc: "Untested runbooks or AI summaries never count as live assurance. Every status remains explicitly unverified until checked against real operations and locked into write-once storage.",
              },
              {
                title: "Mandatory Two-Person Custody",
                desc: "Read-only monitoring permissions stay strictly separated from recovery authorization keys. Operators cannot self-approve elevated access or production failover execution.",
              },
              {
                title: "Dedicated Auditor Assurance Rooms",
                desc: "External auditors inspect time-bounded, watermarked portals containing signed compliance receipts, failover independence proofs, OSCAL exports, and explicit gap disclosures.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-[#e2dfd5] bg-white p-6 shadow-xs"
              >
                <FileKey className="h-5 w-5 text-emerald-700" />
                <h2 className="mt-3 text-base font-bold text-slate-950">{item.title}</h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Cryptographic Proof & Path Independence Blueprint */}
          <figure className="mt-10 rounded-2xl border border-[#e2dfd5] bg-white p-6 shadow-xs">
            <figcaption className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-[11px] font-semibold tracking-widest text-emerald-700 uppercase">
                  Empirical Verification Evidence
                </p>
                <h2 className="mt-0.5 text-lg font-bold text-slate-950">
                  9-Domain Failover Independence Proof &amp; Sealed Audit Receipt
                </h2>
              </div>
              <span className="rounded-full border border-emerald-700/20 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-800">
                OSCAL 1.1.2 Ready
              </span>
            </figcaption>
            <img
              src="/images/trust-assurance-proof.svg"
              alt="9-domain failover independence proof and sealed compliance receipt verification"
              className="h-auto w-full rounded-xl border border-slate-200"
            />
          </figure>

          <div className="mt-10 rounded-2xl border border-[#e2dfd5] bg-white p-7 shadow-xs">
            <h2 className="text-lg font-bold text-slate-950">
              Comprehensive Regulatory &amp; Standards Coverage
            </h2>
            <div className="mt-5 grid gap-6 md:grid-cols-3">
              {[
                {
                  wave: "Enterprise Security & Continuity",
                  items: [
                    "SOC 2 Type I & II (CC1–CC9)",
                    "ISO/IEC 27001 / 27017 / 27018",
                    "ISO/IEC 22301 Business Continuity",
                    "GDPR / CCPA-CPRA / ISO 27701",
                    "NIST SSDF Secure Supply Chain",
                  ],
                },
                {
                  wave: "Financial & Regulated AI",
                  items: [
                    "EU DORA Operational Resilience",
                    "UK PRA / FCA Impact Tolerances",
                    "FFIEC & NYDFS 23 NYCRR 500",
                    "PCI DSS v4.0 Financial Workloads",
                    "ISO 42001 · NIST AI RMF · EU AI Act",
                  ],
                },
                {
                  wave: "Healthcare, Energy & Public Sector",
                  items: [
                    "HIPAA / HITECH + HITRUST CSF",
                    "FedRAMP (NIST 800-53 Rev 5)",
                    "FIPS 140-3 Validated Encryption Profile",
                    "EU NIS2 & NERC CIP Dependency Proof",
                    "OSCAL 1.1.2 Automated SSP Output",
                  ],
                },
              ].map((col) => (
                <div key={col.wave} className="rounded-xl border border-[#e2dfd5] bg-[#f9f8f4] p-5">
                  <p className="text-xs font-bold tracking-wider text-emerald-800 uppercase">
                    {col.wave}
                  </p>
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
        </div>
      </section>

      {/* UNIFIED OBSIDIAN BOTTOM CTA BAND */}
      <section className="border-t border-slate-800 bg-[#06090f] px-6 py-20">
        <div className="mx-auto max-w-5xl rounded-2xl border border-slate-800 bg-gradient-to-br from-[#0e1726] to-[#080d16] p-8 md:p-10">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-wider text-emerald-400 uppercase">
                Live Auditor Preview
              </p>
              <h3 className="font-serif-display mt-2 text-2xl text-white sm:text-3xl">
                Need a sample Assurance Room or OSCAL package?
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Share your compliance targets and receive an interactive Assurance Room walkthrough
                tailored to your security team.
              </p>
            </div>
            <Link
              href="/request?type=ASSURANCE_PREVIEW"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              Request Assurance Dossier <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
