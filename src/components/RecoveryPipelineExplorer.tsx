"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, CheckCircle2, Radio, RotateCcw, ShieldCheck } from "lucide-react";

const STAGES = [
  { id: 1, name: "Infrastructure", detail: "Multi-region compute, routing & VPC reachability" },
  { id: 2, name: "Platform", detail: "Kubernetes clusters, node pools & message queues" },
  { id: 3, name: "Application", detail: "Service health, API endpoints & pod readiness" },
  { id: 4, name: "Data Tier", detail: "Database primary/standby replication & pool lag" },
  { id: 5, name: "Identity & KMS", detail: "IAM role separation, TLS certificates & keys" },
  { id: 6, name: "AI Guardrails", detail: "Feature drift, policy filters & advisor checks" },
  { id: 7, name: "Experience SLO", detail: "P99 latency, error rate & checkout throughput" },
  { id: 8, name: "Customer Probe", detail: "Synthetic end-to-end payment transaction test" },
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
            8-Layer Verification &amp; Instant Rollback Protection
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Cloud APIs returning &ldquo;200 OK&rdquo; does not prove your application works. Click any
            layer below to see how UACRF catches hidden post-failover issues and restores state.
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
                <span className={isFailed ? "text-rose-700" : "text-slate-400"}>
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
      <div
        className={`mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border p-4 text-sm ${
          failedLayer !== null
            ? "border-rose-200 bg-rose-50 text-rose-950"
            : "border-emerald-200 bg-emerald-50 text-emerald-950"
        }`}
      >
        <div className="flex items-start gap-3">
          {failedLayer !== null ? (
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
          ) : (
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          )}
          <div>
            <p className="font-bold">
              {failedLayer !== null
                ? `Layer ${failedLayer} (${STAGES[failedLayer - 1]?.name}) Failed — Automatic Compensation Rollback Executed`
                : "All 8 Proof Layers Verified — Recovery Signed & Sealed"}
            </p>
            <p className="mt-0.5 text-xs opacity-85">
              {failedLayer !== null
                ? "UACRF immediately halted traffic cutover, restored the prior verified configuration, and attached full diagnostics to your incident ticket."
                : "Zero blind transitions. Click any layer above to simulate an unexpected post-recovery degradation."}
            </p>
          </div>
        </div>
        <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold shadow-xs">
          {failedLayer !== null ? "Safe Undo Triggered" : "Status: Production Healthy"}
        </span>
      </div>
    </div>
  );
}
