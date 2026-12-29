import Link from "next/link";
import { ArrowRight, Cpu, EyeOff, FileKey, ShieldCheck } from "lucide-react";
import { ComplianceCrosswalkExplorer } from "@/components/ComplianceCrosswalkExplorer";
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
                Zero-trust isolation, verified receipts, and transparent compliance proof.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Engineered for regulated financial, healthcare, government, and critical-infra
                teams—UACRF sits underneath your existing GRC tools (ServiceNow GRC, Vanta, Drata)
                and OpenTelemetry pipelines as the runtime enforcement and{" "}
                <strong>OSCAL 1.1.2 / WORM</strong> proof layer across all 13 frameworks (powered by
                patents P1–P7).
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

      {/* SECURITY GUARANTEES + INTERACTIVE PORTAL + VERIFIED CROSSWALK */}
      <section className="light-grid px-6 py-16">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: FileKey,
                title: "Verified Proof Only",
                desc: "Untested runbooks or AI summaries never pass compliance checks. Unverified assets remain flagged until checked live.",
              },
              {
                icon: ShieldCheck,
                title: "Two-Person Custody",
                desc: "Read-only monitoring permissions stay separate from recovery keys. Operators cannot self-approve failovers.",
              },
              {
                icon: EyeOff,
                title: "PII & PHI Redaction",
                desc: "Emails, health records, payment card fields, and API secrets are scrubbed automatically before storage or AI routing.",
              },
              {
                icon: Cpu,
                badge: "63% lack AI policy · IBM 2025",
                title: "Safe AI Boundary",
                desc: "External AI advisors run behind privacy & network firewalls and can never override deterministic security policies.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <item.icon className="h-5 w-5 text-emerald-700" />
                    {"badge" in item && item.badge && (
                      <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <h2 className="mt-3 text-base font-bold text-slate-950">{item.title}</h2>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <TrustReceiptPreview />

          <ComplianceCrosswalkExplorer />

          <div className="flex flex-wrap items-center justify-between gap-6 rounded-3xl border border-emerald-200 bg-gradient-to-r from-emerald-50/90 via-white to-sky-50/90 p-8 text-slate-950 shadow-sm md:p-10">
            <div className="max-w-xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <p className="text-xs font-semibold tracking-wider text-emerald-700 uppercase">
                  Live Auditor Walkthrough
                </p>
                <span className="rounded-full border border-emerald-200 bg-white px-2.5 py-0.5 text-[10px] font-semibold text-emerald-800">
                  EU DORA Art. 35(8): up to 1% daily turnover penalties
                </span>
              </div>
              <h3 className="font-display mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">
                Need a sample Assurance Room or OSCAL 1.1.2 SSP export?
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Share your target regulatory mandates and we will provision an interactive Assurance
                Room walkthrough for your security and audit leadership.
              </p>
            </div>
            <Link
              href="/request?type=ASSURANCE_PREVIEW"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-6 py-3 text-xs font-semibold text-white shadow-xs transition hover:bg-emerald-700"
            >
              Request Assurance Dossier <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
