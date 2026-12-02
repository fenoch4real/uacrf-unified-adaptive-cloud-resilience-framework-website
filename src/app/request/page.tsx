import { Suspense } from "react";
import { ShieldCheck } from "lucide-react";
import { RequestIntakeForm } from "@/components/RequestIntakeForm";

export default function RequestPage() {
  return (
    <div className="bg-[#06090f] px-6 py-16">
      <div className="mx-auto max-w-4xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-300">
          <ShieldCheck className="h-3.5 w-3.5" /> Implementation &amp; Assessment Desk
        </div>
        <h1 className="font-serif-display mt-4 text-4xl text-white sm:text-5xl">
          Scope your UACRF implementation or assessment.
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-300">
          Tell us about your critical customer journeys, cloud providers, and compliance goals. You
          receive an instant private tracking ticket so our team can collaborate with you asynchronously
          from kickoff through launch.
        </p>

        <div className="mt-8">
          <Suspense
            fallback={
              <div className="rounded-2xl border border-slate-800 bg-[#0c121d] p-8 text-sm text-slate-400">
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
