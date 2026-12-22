"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, CheckCircle2, Radio, RotateCcw, ShieldCheck } from "lucide-react";

const STAGES = [
  { id: 1, name: "Infrastructure", mandatory: true, detail: "Compute & pod readiness precheck (node-pod-ready-check)" },
  { id: 2, name: "Platform", mandatory: true, detail: "Mesh ingress & workload routing precheck (mesh-ingress-route-check)" },
  { id: 3, name: "Application", mandatory: true, detail: "Live S05 HTTP error-rate window evaluation (http-error-rate-window)" },
  { id: 4, name: "Data Tier", mandatory: true, detail: "Live S04 persistence & schema readiness contract (db-schema-compat-check)" },
  { id: 5, name: "Security & mTLS", mandatory: true, detail: "SPIFFE mTLS identity attestation & P3 single-use authorization" },
  { id: 6, name: "AI Guardrails", mandatory: false, detail: "Advisory fallback & AI workload guard (non-blocking optional gate)" },
  { id: 7, name: "Experience SLO", mandatory: true, detail: "Live S05 error-budget stabilization check (error-budget-stabilized)" },
  { id: 8, name: "Journey Probe", mandatory: true, detail: "Synthetic end-to-end customer journey HTTP endpoint probe" },
];

export function RecoveryPipelineExplorer() {
  const [failedLayer, setFailedLayer] = useState<number | null>(null);
  const [telemetryMode, setTelemetryMode] = useState<"LIVE" | "SANDBOX">("SANDBOX");

  useEffect(() => {
    let active = true;
    fetch("/api/live-status")
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { mode?: "LIVE" | "SANDBOX" } | null) => {
        if (active && data?.mode) setTelemetryMode(data.mode);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-blue-600 uppercase">
              Post-Recovery Safety Simulator
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
              <Radio className="h-3 w-3 text-emerald-600" />
              {telemetryMode === "LIVE" ? "Live Telemetry Mode" : "Interactive Preview · Sample Data"}
            </span>
          </div>
          <h3 className="font-display mt-1 text-2xl font-bold text-slate-950">
            8-Layer Verification &amp; Automatic Compensation Rollback
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Cloud APIs returning &ldquo;200 OK&rdquo; does not prove your application works. Click any
            layer below to inspect the P6 validation DAG (7 mandatory + 1 optional AI gate) and how
            automatic compensation protects recovery transitions.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setFailedLayer(failedLayer === null ? 8 : null)}
          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
            failedLayer !== null
              ? "bg-slate-950 text-white hover:bg-slate-800"
              : "border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100"
          }`}
        >
          {failedLayer !== null ? (
            <>
              <RotateCcw className="h-3.5 w-3.5" /> Restore All Layers
            </>
          ) : (
            <>
              <AlertTriangle className="h-3.5 w-3.5" /> Simulate Silent Probe Failure
            </>
          )}
        </button>
      </div>

      {/* Interactive 8-Layer Cards */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
        {STAGES.map((stage) => {
          const isFailed = failedLayer === stage.id;
          const isSkipped = failedLayer !== null && stage.id > failedLayer;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setFailedLayer(isFailed ? null : stage.id)}
              className={`group rounded-xl border p-3.5 text-left transition ${
                isFailed
                  ? "border-rose-500 bg-rose-50 ring-2 ring-rose-500/20"
                  : isSkipped
                    ? "border-slate-200 bg-slate-50 opacity-55"
                    : "border-slate-200 bg-white hover:border-emerald-400 hover:bg-emerald-50/30"
              }`}
            >
              <div className="flex items-center justify-between text-[10px] font-bold tracking-wider uppercase">
                <span className={isFailed ? "text-rose-700" : "text-slate-600"}>
                  Layer {stage.id}
                </span>
                {isFailed ? (
                  <AlertTriangle className="h-3.5 w-3.5 text-rose-600" />
                ) : (
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                )}
              </div>
              <p className="mt-2 text-xs font-bold text-slate-950">{stage.name}</p>
              <p className="mt-1 text-[11px] leading-snug text-slate-500">{stage.detail}</p>
            </button>
          );
        })}
      </div>

      {/* Live Verdict Banner */}
      {(() => {
        const selectedStage = failedLayer !== null ? STAGES[failedLayer - 1] : null;
        const mandatoryFailure = Boolean(selectedStage && selectedStage.mandatory);
        const optionalWarning = Boolean(selectedStage && !selectedStage.mandatory);
        return (
          <div
            className={`mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border p-4 text-sm ${
              mandatoryFailure
                ? "border-rose-200 bg-rose-50 text-rose-950"
                : optionalWarning
                  ? "border-amber-200 bg-amber-50 text-amber-950"
                  : "border-emerald-200 bg-emerald-50 text-emerald-950"
            }`}
          >
            <div className="flex items-start gap-3">
              {mandatoryFailure ? (
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
              ) : optionalWarning ? (
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
              ) : (
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              )}
              <div>
                <p className="font-bold">
                  {mandatoryFailure && selectedStage
                    ? `Layer ${selectedStage.id} (${selectedStage.name}) Failed — Automatic Compensation Rollback Executed`
                    : optionalWarning && selectedStage
                      ? `Layer ${selectedStage.id} (${selectedStage.name}) Advisory Degraded — Optional Gate Did Not Block Mandatory Pass`
                      : "All Mandatory Proof Layers Verified — Compensation Not Needed"}
                </p>
                <p className="mt-0.5 text-xs opacity-85">
                  {mandatoryFailure
                    ? "UACRF marked execution COMPENSATED, invoked the provider compensation adapter to restore the prior verified state, and emitted an outbox audit event."
                    : optionalWarning
                      ? "CrossLayerValidator marks AI_WORKLOAD mandatory=false so bounded fallback posture logs a warning while mandatory S05/S04/Journey gates decide rollback."
                      : "DRY_RUN_SIMULATED previews this 8-layer DAG safely by default; LIVE_MUTATION_ENABLED requires customer execution IAM credentials. Click any layer above to simulate failure."}
                </p>
              </div>
            </div>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold shadow-xs">
              {mandatoryFailure
                ? "State: COMPENSATED"
                : optionalWarning
                  ? "Optional Advisory Warning"
                  : "Mandatory Gates Passed"}
            </span>
          </div>
        );
      })()}
    </div>
  );
}
