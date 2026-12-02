import { CheckCircle2, Lock, ShieldCheck } from "lucide-react";
import { Suspense } from "react";
import { RequestIntakeForm } from "@/components/RequestIntakeForm";

export default function RequestPage() {
  return (
    <div className="grid min-h-[calc(100vh-70px)] lg:grid-cols-12">
      {/* Left Edge-to-Edge Executive Briefing Column */}
      <div className="flex flex-col justify-between bg-[#080e1a] px-8 py-14 text-white lg:col-span-5 lg:px-12">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5" /> Executive Scoping Briefing
          </div>

          <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Start a readiness pilot or deploy UACRF across your cloud estate.
          </h1>

          <p className="text-sm leading-relaxed text-slate-300">
            Complete the scoping intake to immediately open a private tracking portal and two-way
            message thread with UACRF solutions engineering.
          </p>

          <div className="space-y-3 border-t border-slate-800 pt-6 text-xs text-slate-300">
            {[
              "Instant private ticket & customer status link",
              "Read-only zero-write pilot option for fast risk discovery",
              "Custom DORA, SOC 2, ISO 42001 & FedRAMP readiness plan",
            ].map((item) => (
              <div key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-xs text-slate-300">
          <p className="inline-flex items-center gap-1.5 font-semibold text-emerald-300">
            <Lock className="h-3.5 w-3.5" /> Strict Zero-Trust Onboarding
          </p>
          <p className="mt-1.5 leading-relaxed text-slate-400">
            All pilot discoveries operate exclusively over short-lived read-only permissions with
            automatic secret and PII scrubbing.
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
