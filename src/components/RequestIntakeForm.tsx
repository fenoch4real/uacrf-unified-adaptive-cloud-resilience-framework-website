"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { ArrowRight, CheckCircle2, Copy, Loader2, Lock } from "lucide-react";
import type { RequestType } from "@/lib/types";

const REQUEST_TYPES: { key: RequestType; label: string; desc: string }[] = [
  {
    key: "IMPLEMENTATION",
    label: "Full / Phased Platform Rollout",
    desc: "Deploy UACRF Assess, Control, Recover & Assurance across your cloud or Kubernetes estate.",
  },
  {
    key: "PILOT_ASSESSMENT",
    label: "Failover Readiness Assessment",
    desc: "Certify a critical customer journey against hidden shared points of failure across clouds.",
  },
  {
    key: "ASSURANCE_PREVIEW",
    label: "Assurance Room & Compliance Walkthrough",
    desc: "Preview live SOC 2, DORA, ISO 42001, and FedRAMP crosswalks alongside sample OSCAL exports.",
  },
  {
    key: "ARCHITECTURE_REVIEW",
    label: "AI Governance & Resilience Review",
    desc: "Scope guardrailed AI operations, empirical safety checks, or predictive anomaly forecasting.",
  },
];

const CLOUDS = ["AWS", "GCP", "Azure", "OCI", "Kubernetes", "AI Agents / LLMs"];
const FRAMEWORKS = [
  "SOC 2 Type II",
  "ISO 27001",
  "ISO 22301",
  "ISO 42001",
  "EU DORA",
  "HIPAA",
  "PCI DSS v4.0",
  "FedRAMP / FIPS 140-3",
];

export function RequestIntakeForm() {
  const searchParams = useSearchParams();
  const initialType = (searchParams.get("type") as RequestType | null) || "IMPLEMENTATION";

  const [requestType, setRequestType] = useState<RequestType>(
    REQUEST_TYPES.some((t) => t.key === initialType) ? initialType : "IMPLEMENTATION",
  );
  const [organization, setOrganization] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactRole, setContactRole] = useState("VP Platform / SRE");
  const [cloudProviders, setCloudProviders] = useState<string[]>(["AWS", "Kubernetes"]);
  const [complianceTargets, setComplianceTargets] = useState<string[]>(["SOC 2 Type II"]);
  const [criticalJourney, setCriticalJourney] = useState("");
  const [fundedProblem, setFundedProblem] = useState("");
  const [targetTimeline, setTargetTimeline] = useState("30–60 days");
  const [currentTools, setCurrentTools] = useState("");
  const [securityBlockers, setSecurityBlockers] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [created, setCreated] = useState<{
    trackingCode: string;
    accessToken: string;
    trackingUrl: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  function toggleValue(list: string[], value: string, setter: (next: string[]) => void) {
    setter(list.includes(value) ? list.filter((x) => x !== value) : [...list, value]);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const resp = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestType,
          organization,
          contactName,
          contactEmail,
          contactRole,
          cloudProviders: cloudProviders.length ? cloudProviders : ["AWS"],
          complianceTargets,
          criticalJourney,
          fundedProblem,
          targetTimeline,
          currentTools,
          securityBlockers,
        }),
      });
      const data = (await resp.json()) as {
        error?: string;
        trackingCode?: string;
        accessToken?: string;
        trackingUrl?: string;
      };
      if (!resp.ok || !data.trackingCode || !data.trackingUrl || !data.accessToken) {
        setError(data.error || "Failed to submit request.");
        return;
      }
      setCreated({
        trackingCode: data.trackingCode,
        accessToken: data.accessToken,
        trackingUrl: data.trackingUrl,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error submitting request.");
    } finally {
      setSubmitting(false);
    }
  }

  if (created) {
    return (
      <div className="rounded-2xl border border-emerald-500/40 bg-[#0b131e] p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h2 className="font-serif-display mt-4 text-3xl text-white">
          Your UACRF Request Is Live
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-sm text-slate-300">
          Save your tracking code and private token below. Our architecture team reviews requests
          directly in the remote command desk and posts updates straight to your live thread.
        </p>

        <div className="mx-auto mt-6 max-w-md rounded-xl border border-slate-700 bg-[#070b12] p-4 text-left">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Tracking Code</span>
            <span className="font-mono-code text-base font-bold text-emerald-300">
              {created.trackingCode}
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
            <span>Private PIN / Token</span>
            <span className="font-mono-code text-slate-200">{created.accessToken}</span>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href={created.trackingUrl}
            className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-2.5 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Open Live Status Thread <ArrowRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(
                `${window.location.origin}${created.trackingUrl}`,
              );
              setCopied(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 px-5 py-2.5 text-xs font-medium text-slate-200 hover:border-slate-500"
          >
            <Copy className="h-3.5 w-3.5" />
            {copied ? "Copied Link" : "Copy Private Link"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-8 rounded-2xl border border-slate-800 bg-[#0c121d] p-6 md:p-8"
    >
      {/* 1. Request Type */}
      <div>
        <label className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
          1. Select Engagement Channel
        </label>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {REQUEST_TYPES.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setRequestType(t.key)}
              className={`rounded-xl border p-4 text-left transition ${
                requestType === t.key
                  ? "border-emerald-500 bg-emerald-500/10"
                  : "border-slate-800 bg-[#080d16] hover:border-slate-600"
              }`}
            >
              <div className="text-sm font-bold text-white">{t.label}</div>
              <div className="mt-1 text-xs text-slate-400">{t.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* 2. Contact & Organization */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">
            Organization Name *
          </label>
          <input
            required
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="e.g. Acme Financial Clearing"
            className="w-full rounded-lg border border-slate-700 bg-[#070b12] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">Your Name *</label>
          <input
            required
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            placeholder="e.g. Jordan Mercer"
            className="w-full rounded-lg border border-slate-700 bg-[#070b12] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">Work Email *</label>
          <input
            required
            type="email"
            value={contactEmail}
            onChange={(e) => setContactEmail(e.target.value)}
            placeholder="jordan@company.com"
            className="w-full rounded-lg border border-slate-700 bg-[#070b12] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">Role / Title</label>
          <input
            value={contactRole}
            onChange={(e) => setContactRole(e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-[#070b12] px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
          />
        </div>
      </div>

      {/* 3. Clouds & Compliance */}
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-xs font-semibold tracking-wider text-slate-300 uppercase">
            Cloud &amp; Runtime Footprint
          </label>
          <div className="flex flex-wrap gap-2">
            {CLOUDS.map((cloud) => (
              <button
                key={cloud}
                type="button"
                onClick={() => toggleValue(cloudProviders, cloud, setCloudProviders)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                  cloudProviders.includes(cloud)
                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/50"
                    : "border border-slate-700 bg-[#070b12] text-slate-400 hover:text-white"
                }`}
              >
                {cloud}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-xs font-semibold tracking-wider text-slate-300 uppercase">
            Target Regulatory Mandates
          </label>
          <div className="flex flex-wrap gap-2">
            {FRAMEWORKS.map((fw) => (
              <button
                key={fw}
                type="button"
                onClick={() => toggleValue(complianceTargets, fw, setComplianceTargets)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                  complianceTargets.includes(fw)
                    ? "bg-blue-500/20 text-blue-300 border border-blue-500/50"
                    : "border border-slate-700 bg-[#070b12] text-slate-400 hover:text-white"
                }`}
              >
                {fw}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Technical Scope */}
      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Primary Critical Customer Journey *
            </label>
            <input
              required
              value={criticalJourney}
              onChange={(e) => setCriticalJourney(e.target.value)}
              placeholder="e.g. Checkout & Card Settlement"
              className="w-full rounded-lg border border-slate-700 bg-[#070b12] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Target Implementation Window
            </label>
            <select
              value={targetTimeline}
              onChange={(e) => setTargetTimeline(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-[#070b12] px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
            >
              <option value="Immediate (Next 14 days)">Immediate (Next 14 days)</option>
              <option value="30–60 days">30–60 days</option>
              <option value="This Quarter (60–90 days)">This Quarter (60–90 days)</option>
              <option value="Longer-Term Architecture Planning">Longer-Term Architecture Planning</option>
            </select>
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">
            What Problem or Resilience Goal Are We Solving? *
          </label>
          <textarea
            required
            rows={4}
            value={fundedProblem}
            onChange={(e) => setFundedProblem(e.target.value)}
            placeholder="Describe your multi-cloud failover gaps, incident delays, audit blockers, or AI agent safety goals..."
            className="w-full rounded-lg border border-slate-700 bg-[#070b12] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Current Observability / GitOps Tools (Optional)
            </label>
            <input
              value={currentTools}
              onChange={(e) => setCurrentTools(e.target.value)}
              placeholder="e.g. Datadog, OpenTelemetry, ArgoCD, PagerDuty"
              className="w-full rounded-lg border border-slate-700 bg-[#070b12] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Known Security / Residency Requirements (Optional)
            </label>
            <input
              value={securityBlockers}
              onChange={(e) => setSecurityBlockers(e.target.value)}
              placeholder="e.g. EU residency, FIPS 140-3 KMS, read-only OIDC"
              className="w-full rounded-lg border border-slate-700 bg-[#070b12] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs text-rose-300">
          {error}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-5">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Lock className="h-3.5 w-3.5 text-emerald-400" />
          Issues a private two-way tracking code &amp; syncs directly to UACRF&apos;s onboarding queue.
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/15 transition hover:bg-emerald-400 disabled:opacity-60"
        >
          {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
          Submit Implementation Request
        </button>
      </div>
    </form>
  );
}
