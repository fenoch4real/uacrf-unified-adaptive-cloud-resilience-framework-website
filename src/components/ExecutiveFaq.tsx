"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "Do we need to install invasive agents on our production servers or Kubernetes nodes?",
    a: "No. UACRF connects via read-only cloud credential adapters, OpenTelemetry collectors, Kubernetes discovery, and webhook/inventory APIs—requiring zero proprietary pod agents on application workloads.",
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
    q: "Can UACRF run inside our own cloud boundary or an air-gapped environment?",
    a: "Yes. UACRF includes Terraform discovery modules and Helm deployment templates (with Kubernetes NetworkPolicy and Istio STRICT mTLS) supporting multi-cloud hosting as well as offline deterministic AI mode and 3072-bit RSA FIPS crypto profiles.",
  },
  {
    q: "Is UACRF open source, and how does AGPL-3.0 licensing work for enterprise buyers?",
    a: "Yes. The core control plane, OPA Rego guardrails, Chaos Sandbox, and Helm charts are open-source under GNU AGPL v3.0 so security and platform teams can inspect every safety mechanism on GitHub. For organizations wanting managed SaaS, zero-ops convenience, enterprise SLAs, or commercial procurement free of AGPL share-alike obligations, UACRF is dual-licensed under a standard Commercial Enterprise License.",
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
