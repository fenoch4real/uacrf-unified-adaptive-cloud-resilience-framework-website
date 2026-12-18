"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, Copy, Loader2, Lock } from "lucide-react";
import type { RequestType } from "@/lib/types";

const REQUEST_TYPES: { key: RequestType; label: string; desc: string }[] = [
  {
    key: "IMPLEMENTATION",
    label: "Live Demo & Enterprise Rollout",
    desc: "Live platform walkthrough, full control plane, release policy guardrails & Auditor Rooms.",
  },
  {
    key: "PILOT_ASSESSMENT",
    label: "2-Week Readiness Pilot",
    desc: "Certify one critical business journey for hidden shared points of failure (read-only).",
  },
  {
    key: "ASSURANCE_PREVIEW",
    label: "Assurance Room Walkthrough",
    desc: "Preview live SOC 2, ISO 27001, DORA, HIPAA, ISO 42001 & FedRAMP/OSCAL exports.",
  },
  {
    key: "ARCHITECTURE_REVIEW",
    label: "Regulated Boundary / Dedicated VPC",
    desc: "Scope isolated boundary placement, 3072-bit RSA FIPS crypto & offline deterministic AI.",
  },
];

const CLOUDS = ["AWS", "GCP", "Azure", "OCI", "Kubernetes", "AI Agents / LLMs"];
const FRAMEWORKS = [
  "SOC 2 Type II",
  "ISO 27001",
  "ISO 42001 (AI)",
  "EU DORA",
  "HIPAA",
  "FedRAMP / OSCAL",
];

export function RequestIntakeForm() {
  const searchParams = useSearchParams();
  const initialType = (searchParams.get("type") as RequestType | null) || "IMPLEMENTATION";
  const initialJourney = searchParams.get("journey") || "";
  const initialGaps = searchParams.get("gaps") || "";

  const [requestType, setRequestType] = useState<RequestType>(
    REQUEST_TYPES.some((t) => t.key === initialType) ? initialType : "IMPLEMENTATION",
  );
  const [organization, setOrganization] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactRole, setContactRole] = useState("VP Platform / SRE");
  const [cloudProviders, setCloudProviders] = useState<string[]>(["AWS", "Kubernetes"]);
  const [complianceTargets, setComplianceTargets] = useState<string[]>(["SOC 2 Type II"]);
  const [criticalJourney, setCriticalJourney] = useState(initialJourney);
  const [fundedProblem, setFundedProblem] = useState(
    initialGaps ? `Priority gaps identified via Readiness Check: ${initialGaps}` : "",
  );
  const [targetTimeline, setTargetTimeline] = useState("30–60 days");
  const [currentTools, setCurrentTools] = useState("");
  const [securityBlockers, setSecurityBlockers] = useState("");

  useEffect(() => {
    setRequestType(
      REQUEST_TYPES.some((t) => t.key === initialType) ? initialType : "IMPLEMENTATION",
    );
    if (initialJourney) {
      setCriticalJourney(initialJourney);
    }
    if (initialGaps) {
      setFundedProblem(`Priority gaps identified via Readiness Check: ${initialGaps}`);
    }
  }, [initialType, initialJourney, initialGaps]);

  const [step, setStep] = useState<1 | 2>(initialJourney || initialGaps ? 2 : 1);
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

  async function submitPayload() {
    setSubmitting(true);
    setError(null);
    const selectedLabel = REQUEST_TYPES.find((t) => t.key === requestType)?.label || requestType;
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
          criticalJourney: criticalJourney.trim() || "Primary Revenue / Core Service Journey",
          fundedProblem:
            fundedProblem.trim() || `${selectedLabel} requested via UACRF onboarding desk.`,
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

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await submitPayload();
  }

  function handleNextStep() {
    if (!organization.trim() || !contactName.trim() || !contactEmail.trim()) {
      setError("Please fill in Organization Name, Your Name, and Work Email first.");
      return;
    }
    setError(null);
    setStep(2);
  }

  if (created) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h2 className="font-display mt-4 text-3xl font-bold text-slate-950">
          Your UACRF Request Is Live
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-sm text-slate-600">
          Save your tracking code and private PIN below. Our engineering team reviews requests in
          our command desk and posts responses directly to your private thread.
        </p>

        <div className="mx-auto mt-6 max-w-md rounded-xl border border-slate-200 bg-slate-50 p-4 text-left">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Tracking Code</span>
            <span className="font-mono-code text-base font-bold text-emerald-700">
              {created.trackingCode}
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
            <span>Private PIN / Token</span>
            <span className="font-mono-code font-semibold text-slate-900">
              {created.accessToken}
            </span>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href={created.trackingUrl}
            className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800"
          >
            Open Live Status Thread <ArrowRight className="h-4 w-4 text-emerald-400" />
          </Link>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(
                `${window.location.origin}${created.trackingUrl}`,
              );
              setCopied(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-700 hover:border-slate-300"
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
      className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"
    >
      {/* 2-Step Progress Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setStep(1)}
            className={`rounded-full px-3 py-1 transition ${
              step === 1
                ? "bg-slate-950 text-white"
                : "border border-emerald-200 bg-emerald-50 text-emerald-800"
            }`}
          >
            1. Engagement &amp; Contact
          </button>
          <span className="text-slate-300">→</span>
          <button
            type="button"
            onClick={() => {
              if (step === 1) handleNextStep();
            }}
            className={`rounded-full px-3 py-1 transition ${
              step === 2
                ? "bg-slate-950 text-white"
                : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300"
            }`}
          >
            2. Architecture &amp; Scope (Optional)
          </button>
        </div>
        <span className="text-[11px] font-medium text-slate-500">Step {step} of 2</span>
      </div>

      {step === 1 && (
        <div className="space-y-6">
          {/* 1. Engagement Tier */}
          <div>
            <label className="text-xs font-bold tracking-wider text-slate-500 uppercase">
              Select Engagement Edition
            </label>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {REQUEST_TYPES.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setRequestType(t.key)}
                  className={`rounded-xl border p-4 text-left transition ${
                    requestType === t.key
                      ? "border-emerald-600 bg-emerald-50/70 ring-1 ring-emerald-600/20"
                      : "border-slate-200 bg-slate-50/60 hover:border-slate-300 hover:bg-white"
                  }`}
                >
                  <div className="text-sm font-bold text-slate-950">{t.label}</div>
                  <div className="mt-1 text-xs leading-relaxed text-slate-600">{t.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Contact & Organization */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Organization Name *
              </label>
              <input
                required
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="e.g. Acme Financial Clearing"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-500 focus:border-emerald-500 focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">Your Name *</label>
              <input
                required
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="e.g. Jordan Mercer"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-500 focus:border-emerald-500 focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">Work Email *</label>
              <input
                required
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="jordan@company.com"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-500 focus:border-emerald-500 focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">Role / Title</label>
              <input
                aria-label="Contact Role / Title"
                value={contactRole}
                onChange={(e) => setContactRole(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-950 focus:border-emerald-500 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
              {error}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Lock className="h-3.5 w-3.5 text-emerald-600" />
              Issues a private two-way tracking code immediately.
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleNextStep}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-slate-800 transition hover:border-slate-400"
              >
                Scope Cloud &amp; Compliance
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                Submit Request
              </button>
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6">
          {/* 3. Clouds & Compliance */}
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-xs font-bold tracking-wider text-slate-500 uppercase">
                Cloud &amp; Runtime Footprint
              </label>
              <div className="flex flex-wrap gap-2">
                {CLOUDS.map((cloud) => (
                  <button
                    key={cloud}
                    type="button"
                    onClick={() => toggleValue(cloudProviders, cloud, setCloudProviders)}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                      cloudProviders.includes(cloud)
                        ? "border border-emerald-600 bg-emerald-700 text-white"
                        : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300"
                    }`}
                  >
                    {cloud}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-bold tracking-wider text-slate-500 uppercase">
                Target Regulatory Mandates
              </label>
              <div className="flex flex-wrap gap-2">
                {FRAMEWORKS.map((fw) => (
                  <button
                    key={fw}
                    type="button"
                    onClick={() => toggleValue(complianceTargets, fw, setComplianceTargets)}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                      complianceTargets.includes(fw)
                        ? "border border-blue-600 bg-blue-600 text-white"
                        : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300"
                    }`}
                  >
                    {fw}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 4. Scope */}
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Primary Critical Customer Journey
                </label>
                <input
                  value={criticalJourney}
                  onChange={(e) => setCriticalJourney(e.target.value)}
                  placeholder="e.g. Checkout & Card Settlement"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-500 focus:border-emerald-500 focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Target Implementation Window
                </label>
                <select
                  value={targetTimeline}
                  onChange={(e) => setTargetTimeline(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-950 focus:border-emerald-500 focus:bg-white focus:outline-none"
                >
                  <option value="Immediate (Next 14 days)">Immediate (Next 14 days)</option>
                  <option value="30–60 days">30–60 days</option>
                  <option value="This Quarter (60–90 days)">This Quarter (60–90 days)</option>
                  <option value="Longer-Term Architecture Planning">Longer-Term Architecture Planning</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Resilience Goal or Failover Gap (Optional)
              </label>
              <textarea
                rows={3}
                value={fundedProblem}
                onChange={(e) => setFundedProblem(e.target.value)}
                placeholder="Describe your multi-cloud failover gaps, incident delays, audit blockers, or AI safety goals..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-500 focus:border-emerald-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Current Observability / GitOps Tools (Optional)
                </label>
                <input
                  value={currentTools}
                  onChange={(e) => setCurrentTools(e.target.value)}
                  placeholder="e.g. Datadog, OpenTelemetry, ArgoCD, PagerDuty"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-500 focus:border-emerald-500 focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Known Security / Residency Requirements (Optional)
                </label>
                <input
                  value={securityBlockers}
                  onChange={(e) => setSecurityBlockers(e.target.value)}
                  placeholder="e.g. EU residency, FIPS KMS, read-only OIDC"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-500 focus:border-emerald-500 focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>

          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
              {error}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-300"
            >
              ← Back to Contact Details
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              Submit Scoped Request
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
