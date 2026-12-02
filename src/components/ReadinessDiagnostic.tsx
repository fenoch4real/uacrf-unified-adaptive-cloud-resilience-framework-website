"use client";

import Link from "next/link";
import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  Info,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";

type QuestionAxis = "FAILOVER" | "AUDIT";

interface DiagnosticQuestion {
  id: string;
  axis: QuestionAxis;
  shortName: string;
  riskLabel: string;
  prompt: string;
  capabilityTag: string;
}

const QUESTIONS: DiagnosticQuestion[] = [
  {
    id: "shared_deps",
    axis: "FAILOVER",
    shortName: "Path Isolation",
    riskLabel: "Unverified Shared Cloud Dependencies",
    prompt: "Do primary & backup regions still share an encryption vault, DNS, or identity provider?",
    capabilityTag: "9-Domain Path Proof",
  },
  {
    id: "single_approver",
    axis: "FAILOVER",
    shortName: "Dual Custody",
    riskLabel: "Unconstrained Single-Operator Recovery",
    prompt: "Can one engineer or script trigger production failover without independent verification?",
    capabilityTag: "Two-Person Policy Gate",
  },
  {
    id: "surface_checks",
    axis: "FAILOVER",
    shortName: "8-Layer Probe",
    riskLabel: "Missing End-to-End Customer Verification",
    prompt: "Do recovery runbooks stop at HTTP 200 OK instead of verifying live customer checkout?",
    capabilityTag: "Post-Recovery Probe & Undo",
  },
  {
    id: "manual_audits",
    axis: "AUDIT",
    shortName: "Audit Evidence",
    riskLabel: "Manual Compliance Screenshot Prep",
    prompt: "Does your team gather SOC 2, DORA, or ISO resilience proof manually from runbooks?",
    capabilityTag: "WORM Vault & OSCAL 1.1.2",
  },
];

export function ReadinessDiagnostic() {
  const [risks, setRisks] = useState<Record<string, boolean>>({
    shared_deps: true,
    single_approver: true,
    surface_checks: false,
    manual_audits: true,
  });

  function toggle(id: string) {
    setRisks((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  const flagged = QUESTIONS.filter((q) => risks[q.id]);
  const failoverQuestions = QUESTIONS.filter((q) => q.axis === "FAILOVER");
  const auditQuestions = QUESTIONS.filter((q) => q.axis === "AUDIT");

  const flaggedFailover = failoverQuestions.filter((q) => risks[q.id]);
  const flaggedAudit = auditQuestions.filter((q) => risks[q.id]);

  const failoverBand =
    flaggedFailover.length >= 2
      ? {
          state: "CRITICAL EXPOSURE",
          tone: "border-rose-200 bg-rose-50 text-rose-800",
          dot: "bg-rose-600",
          summary: `${flaggedFailover.length} of ${failoverQuestions.length} structural failover safeguards missing`,
        }
      : flaggedFailover.length === 1
        ? {
            state: "ELEVATED EXPOSURE",
            tone: "border-amber-200 bg-amber-50 text-amber-800",
            dot: "bg-amber-500",
            summary: `1 of ${failoverQuestions.length} structural failover safeguards missing`,
          }
        : {
            state: "SELF-REPORTED READY",
            tone: "border-emerald-200 bg-emerald-50 text-emerald-800",
            dot: "bg-emerald-600",
            summary: `All ${failoverQuestions.length} core failover safeguards reported in place`,
          };

  const auditBand =
    flaggedAudit.length > 0
      ? {
          state: "MANUAL AUDIT OVERHEAD",
          tone: "border-amber-200 bg-amber-50 text-amber-800",
          detail: "Compliance proof gathered manually from wikis & screenshots",
        }
      : {
          state: "AUTOMATED PROOF READY",
          tone: "border-emerald-200 bg-emerald-50 text-emerald-800",
          detail: "Continuous immutable vault + OSCAL 1.1.2 evidence pipeline",
        };

  const summaryParam = flagged.map((f) => f.riskLabel).join("; ");

  return (
    <div
      id="readiness-check"
      className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
    >
      <div className="grid lg:grid-cols-12">
        {/* Left Interactive Questions */}
        <div className="space-y-4 p-6 md:p-8 lg:col-span-7">
          <div>
            <p className="text-xs font-semibold tracking-widest text-emerald-700 uppercase">
              Interactive Diagnostic
            </p>
            <h2 className="font-display mt-1.5 text-2xl font-bold text-slate-950 sm:text-3xl">
              Quick Failover &amp; Audit Readiness Check
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Toggle the gaps present in your current environment to inspect operational failover
              exposure and audit overhead—with zero arbitrary weighting.
            </p>
          </div>

          <div className="space-y-2.5 pt-2">
            {QUESTIONS.map((q) => {
              const active = !!risks[q.id];
              return (
                <label
                  key={q.id}
                  className={`flex cursor-pointer items-start justify-between gap-4 rounded-xl border p-4 transition ${
                    active
                      ? "border-amber-300 bg-amber-50/50"
                      : "border-slate-200 bg-slate-50/50 hover:border-slate-300"
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold tracking-wider uppercase ${
                          q.axis === "FAILOVER"
                            ? "bg-blue-50 text-blue-700"
                            : "bg-slate-200/80 text-slate-700"
                        }`}
                      >
                        {q.axis === "FAILOVER" ? "Failover Control" : "Audit Evidence"}
                      </span>
                      <span className="text-[11px] font-medium text-slate-500">
                        {q.capabilityTag}
                      </span>
                    </div>
                    <span className="block text-xs font-bold text-slate-950">{q.prompt}</span>
                    <span className="block text-[11px] text-slate-500">
                      Risk addressed: {q.riskLabel}
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={active}
                    onChange={() => toggle(q.id)}
                    className="mt-1 h-4 w-4 shrink-0 accent-amber-600"
                  />
                </label>
              );
            })}
          </div>
        </div>

        {/* Right Structural Two-Axis Posture Panel */}
        <div className="flex flex-col justify-between border-t border-slate-200 bg-gradient-to-br from-emerald-50/70 via-white to-sky-50/70 p-6 text-slate-900 md:p-8 lg:col-span-5 lg:border-t-0 lg:border-l">
          <div>
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                Structural Readiness Posture
              </p>
              <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">
                2-Axis Self-Check
              </span>
            </div>

            {/* Axis 1: Operational Failover Control Gaps */}
            <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" /> Axis 1 · Failover Safety
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${failoverBand.tone}`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${failoverBand.dot}`} />
                  {failoverBand.state}
                </span>
              </div>
              <p className="mt-2 text-xs font-medium text-slate-800">{failoverBand.summary}</p>
              <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                {failoverQuestions.map((fq) => {
                  const isGap = !!risks[fq.id];
                  return (
                    <div
                      key={fq.id}
                      className={`rounded-lg border px-2 py-1 text-center text-[10px] font-semibold ${
                        isGap
                          ? "border-rose-200 bg-rose-50 text-rose-700"
                          : "border-emerald-200 bg-emerald-50 text-emerald-700"
                      }`}
                    >
                      {fq.shortName}: {isGap ? "Gap" : "Self-Reported"}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Axis 2: Audit & Evidence Overhead */}
            <div className="mt-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                  <FileCheck2 className="h-3.5 w-3.5 text-blue-600" /> Axis 2 · Audit Evidence
                </span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${auditBand.tone}`}
                >
                  {auditBand.state}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-slate-600">{auditBand.detail}</p>
            </div>

            {/* Flagged Controls List */}
            <div className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-xs">
              {flagged.length === 0 ? (
                <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-emerald-900">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>
                    No structural gaps self-reported. Connect read-only telemetry in a pilot to
                    verify these controls live across releases.
                  </span>
                </div>
              ) : (
                flagged.map((f) => (
                  <div
                    key={f.id}
                    className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-800 shadow-2xs"
                  >
                    <span className="flex items-center gap-2">
                      {f.axis === "FAILOVER" ? (
                        <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-rose-600" />
                      ) : (
                        <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-600" />
                      )}
                      <span>{f.riskLabel}</span>
                    </span>
                    <span className="text-[10px] font-medium text-slate-400">{f.shortName}</span>
                  </div>
                ))
              )}
            </div>

            <p className="mt-3 flex items-start gap-1.5 text-[11px] leading-relaxed text-slate-500">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
              <span>
                Categorical posture based strictly on flagged gaps (0 = Self-Reported Ready, 1 =
                Elevated, 2+ = Critical; even 1 shared dependency can cascade). Unchecked items
                remain self-reported until verified live.
              </span>
            </p>
          </div>

          <Link
            href={`/request?type=PILOT_ASSESSMENT${
              summaryParam ? `&gaps=${encodeURIComponent(summaryParam)}` : ""
            }`}
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-xs font-semibold text-white shadow-xs transition hover:bg-emerald-700"
          >
            {flagged.length > 0
              ? `Verify ${flagged.length} Flagged Gap${flagged.length > 1 ? "s" : ""} With a Read-Only Pilot`
              : "Verify Controls Live With a Read-Only Pilot"}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
