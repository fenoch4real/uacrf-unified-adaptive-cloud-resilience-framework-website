import Link from "next/link";
import { ArrowRight, CheckCircle2, FileKey, ShieldCheck } from "lucide-react";
import { TrustReceiptPreview } from "@/components/TrustReceiptPreview";

export default function TrustCenterPage() {
  return (
    <div>
      {/* CLEAN LIGHT TRUST HEADER */}
      <section className="border-b border-slate-200 bg-white px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-800">
                <ShieldCheck className="h-4 w-4" /> UACRF Trust &amp; Assurance Center
              </div>
              <h1 className="font-display mt-4 text-4xl font-bold text-slate-950 sm:text-5xl lg:text-6xl">
                Zero-trust isolation, sealed receipts, and continuous compliance proof.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Designed for regulated financial institutions, healthcare systems, and external
                auditors who require verifiable, tamper-proof evidence instead of manual screenshots.
              </p>
            </div>

            <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-xs lg:col-span-5">
              <img
                src="/images/trust-sculpture.jpg"
                alt="Faceted glass and anodized slate custody vault representing tamper-evident assurance"
                className="aspect-video w-full object-cover"
              />
              <figcaption className="flex items-center justify-between border-t border-slate-200 bg-white px-4 py-2.5 text-[11px] font-medium text-slate-600">
                <span>Tamper-Proof Evidence Vault</span>
                <span className="font-semibold text-emerald-700">Digitally Signed &amp; Locked</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* SECURITY GUARANTEES + INTERACTIVE ASSURANCE ROOM PREVIEW */}
      <section className="light-grid px-6 py-16">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                title: "Verified Proof Over Static Claims",
                desc: "Untested runbooks or AI summaries never count as live readiness. Every status remains explicitly unverified until tested against live telemetry and locked cleanly.",
              },
              {
                title: "Mandatory Two-Person Custody",
                desc: "Read-only monitoring permissions stay separated from production recovery keys. Operators cannot self-approve privileged changes or disaster failovers.",
              },
              {
                title: "Dedicated Auditor Assurance Rooms",
                desc: "Share time-bounded, watermarked portals containing signed failover readiness proofs, OSCAL control reports, and transparent remediation plans.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <FileKey className="h-5 w-5 text-emerald-700" />
                <h2 className="mt-3 text-base font-bold text-slate-950">{item.title}</h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>

          <TrustReceiptPreview />

          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs">
            <h2 className="font-display text-xl font-bold text-slate-950">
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
                    "FIPS 140-3 Validated Crypto Profile",
                    "EU NIS2 & NERC CIP Dependency Proof",
                    "OSCAL 1.1.2 Automated SSP Output",
                  ],
                },
              ].map((col) => (
                <div key={col.wave} className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-xs font-bold tracking-wider text-emerald-700 uppercase">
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

          <div className="flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-[#080e1a] p-8 text-white shadow-xl md:p-10">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-wider text-emerald-400 uppercase">
                Live Auditor Walkthrough
              </p>
              <h3 className="font-display mt-2 text-2xl font-bold text-white sm:text-3xl">
                Need a sample Assurance Room or OSCAL package?
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Share your target regulatory mandates and we will prepare an interactive Assurance
                Room preview for your security and compliance leadership.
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
