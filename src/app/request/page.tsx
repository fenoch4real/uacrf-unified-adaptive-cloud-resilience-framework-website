import { Suspense } from "react";
import { CheckCircle2, Clock, Lock, ShieldCheck } from "lucide-react";
import { RequestIntakeForm } from "@/components/RequestIntakeForm";

export default function RequestPage() {
  return (
    <div className="light-grid px-6 py-14">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Executive Conversion & Assurance Column */}
          <div className="space-y-6 lg:col-span-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-700">
              <ShieldCheck className="h-3.5 w-3.5" /> Solutions &amp; Onboarding Desk
            </div>
            <h1 className="font-display text-3xl font-bold text-slate-950 sm:text-4xl">
              Scope your UACRF rollout or readiness pilot.
            </h1>
            <p className="text-sm leading-relaxed text-slate-600">
              Share your priority customer journey and compliance goals. You immediately receive a
              private tracking link so you can collaborate directly with our engineering team.
            </p>

            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <p className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                What Happens Next
              </p>
              {[
                {
                  icon: Clock,
                  title: "Instant Private Ticket",
                  desc: "Receive your encrypted tracking code and direct response thread right after submitting.",
                },
                {
                  icon: CheckCircle2,
                  title: "30-Minute Technical Session",
                  desc: "Review your failover architecture, shared-fate risks, and target compliance crosswalks.",
                },
                {
                  icon: Lock,
                  title: "Read-Only Pilot Option",
                  desc: "Test UACRF safely across one critical customer journey with zero production write access.",
                },
              ].map((step) => (
                <div key={step.title} className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                    <step.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-950">{step.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-8">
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
    </div>
  );
}
