import { CheckCircle2, Clock, Lock, ShieldCheck } from "lucide-react";
import { Suspense } from "react";
import { RequestIntakeForm } from "@/components/RequestIntakeForm";

export default function RequestPage() {
  return (
    <div className="grid min-h-[calc(100vh-70px)] lg:grid-cols-12">
      {/* Left Edge-to-Edge Executive Briefing Column */}
      <div className="flex flex-col justify-between border-b border-slate-200 bg-gradient-to-b from-slate-50 via-white to-emerald-50/40 px-8 py-14 text-slate-900 lg:col-span-5 lg:border-r lg:border-b-0 lg:px-12">
        <div className="space-y-7">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-800">
              <ShieldCheck className="h-3.5 w-3.5" /> Solutions &amp; Onboarding Desk
            </div>

            <h1 className="font-display mt-5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Start a readiness pilot or deploy UACRF across your cloud estate.
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Complete the intake to immediately open a private tracking portal and two-way message
              thread with UACRF solutions engineering.
            </p>
          </div>

          {/* Balanced 3-Step Onboarding Timeline */}
          <div className="space-y-4 border-t border-slate-200 pt-6">
            <p className="text-[11px] font-bold tracking-widest text-slate-500 uppercase">
              Your Onboarding Timeline
            </p>
            {[
              {
                when: "Immediately",
                title: "Private Tracking Portal Issued",
                desc: "Receive your unique ticket code and two-way thread right after submitting.",
              },
              {
                when: "Day 1 – Week 1",
                title: "30-Minute Walkthrough & Read-Only Scope",
                desc: "Confirm target customer journey and connect using short-lived read-only cloud roles.",
              },
              {
                when: "Week 2",
                title: "9-Domain Scorecard & Compliance Plan",
                desc: "Review flagged shared dependencies and your mapped 13-framework assurance path.",
              },
            ].map((step) => (
              <div
                key={step.when}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs"
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                    <Clock className="h-3 w-3" /> {step.when}
                  </span>
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                </div>
                <p className="mt-1.5 text-xs font-bold text-slate-950">{step.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 text-xs text-slate-700">
          <p className="inline-flex items-center gap-1.5 font-semibold text-emerald-800">
            <Lock className="h-3.5 w-3.5" /> Strict Zero-Trust Onboarding
          </p>
          <p className="mt-1.5 leading-relaxed text-slate-600">
            Pilot discovery uses zero production workload agents and masks sensitive PII, PHI, and
            credential fields automatically before persistence.
          </p>
        </div>
      </div>

      {/* Right Crisp Intake Workspace */}
      <div className="light-grid px-6 py-12 lg:col-span-7 lg:px-12">
        <div className="mx-auto max-w-2xl">
          <Suspense
            fallback={
              <div className="rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-500">
                Loading intake form...
              </div>
            }
          >
            <RequestIntakeForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
