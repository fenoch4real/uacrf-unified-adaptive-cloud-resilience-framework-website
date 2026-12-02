import { Suspense } from "react";
import { RequestIntakeForm } from "@/components/RequestIntakeForm";

export default function RequestPage() {
  return (
    <div className="bg-[#06090f] px-6 py-16">
      <div className="mx-auto max-w-4xl">
        <p className="text-xs font-semibold tracking-widest text-emerald-400 uppercase">
          Customer Acquisition &amp; Implementation Desk
        </p>
        <h1 className="font-serif-display mt-2 text-4xl text-white sm:text-5xl">
          Scope your UACRF implementation or assessment.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          Tell us about your critical customer journeys, clouds, and compliance goals. You receive a
          live tracking ticket right away so we can collaborate asynchronously until launch.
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
