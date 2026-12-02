"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "Do we need to install invasive agents on our production servers or Kubernetes nodes?",
    a: "No. UACRF connects via read-only cloud IAM roles, Kubernetes discovery APIs, and existing observability webhooks (Datadog, OpenTelemetry, Prometheus, PagerDuty) so onboarding adds zero runtime overhead to application pods.",
  },
  {
    q: "What permissions does UACRF require during initial assessment?",
    a: "Read-only permissions only. The Readiness Assessment Pilot maps your dependencies and tests failover isolation across 9 domains without needing any write permissions to production infrastructure.",
  },
  {
    q: "How is UACRF different from Datadog, PagerDuty, or cloud backup tools?",
    a: "Monitoring and paging alert you when something breaks; backup tools store snapshots. UACRF verifies beforehand that your backup path has no hidden shared bottleneck, enforces two-person approvals with instant auto-rollback during failover, and automatically produces audit-ready evidence.",
  },
  {
    q: "Can AI recommendations override our security or failover rules?",
    a: "Never. AI advisors operate strictly inside privacy and security firewalls to speed up investigation and highlight risk. Deterministic policy checks and independent human custody always hold final authority.",
  },
  {
    q: "Can UACRF run inside our own VPC or sovereign cloud boundary?",
    a: "Yes. Organizations in financial clearing, healthcare, and public sectors can deploy the Dedicated / Sovereign Vault edition inside their own single-tenant VPC with customer-managed FIPS 140-3 keys.",
  },
];

export function ExecutiveFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-4xl">
      <div className="text-center">
        <p className="text-xs font-semibold tracking-widest text-blue-600 uppercase">
          Common Questions
        </p>
        <h2 className="font-display mt-2 text-3xl font-bold text-slate-950 sm:text-4xl">
          Architecture, security &amp; adoption FAQ
        </h2>
      </div>

      <div className="mt-8 space-y-3">
        {FAQS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.q}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
              >
                <span className="text-sm font-bold text-slate-950">{item.q}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                    isOpen ? "rotate-180 text-emerald-600" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="border-t border-slate-100 px-6 py-4 text-sm leading-relaxed text-slate-600">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
