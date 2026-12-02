"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import {
  CheckCircle2,
  ExternalLink,
  LogOut,
  RefreshCw,
  Rocket,
  Save,
  Send,
  ShieldCheck,
} from "lucide-react";
import type {
  IntakeMetrics,
  IntakeRequestRecord,
  RequestMessageRecord,
  RequestStatus,
} from "@/lib/types";

interface OpsRequestItem extends IntakeRequestRecord {
  messages: RequestMessageRecord[];
}

export function OpsCommandDesk({
  operatorName,
  initialMetrics,
  initialRequests,
}: {
  operatorName: string;
  initialMetrics: IntakeMetrics;
  initialRequests: OpsRequestItem[];
}) {
  const router = useRouter();
  const [metrics, setMetrics] = useState(initialMetrics);
  const [requests, setRequests] = useState<OpsRequestItem[]>(initialRequests);
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [selectedId, setSelectedId] = useState<string | null>(initialRequests[0]?.id || null);

  const selected = requests.find((r) => r.id === selectedId) || requests[0] || null;

  const [editStatus, setEditStatus] = useState<RequestStatus>(selected?.status || "NEW");
  const [editNotes, setEditNotes] = useState<string>(selected?.internalNotes || "");
  const [replyBody, setReplyBody] = useState("");
  const [replyNextStatus, setReplyNextStatus] = useState<string>("");
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [banner, setBanner] = useState<string | null>(null);

  useEffect(() => {
    if (selected) {
      setEditStatus(selected.status);
      setEditNotes(selected.internalNotes);
    }
  }, [selected]);

  const reload = useCallback(
    async (filter = statusFilter) => {
      const resp = await fetch(`/api/ops/requests?status=${encodeURIComponent(filter)}`);
      if (resp.status === 401) {
        router.refresh();
        return;
      }
      const data = (await resp.json()) as {
        metrics?: IntakeMetrics;
        requests?: OpsRequestItem[];
      };
      if (data.metrics) setMetrics(data.metrics);
      if (data.requests) {
        setRequests(data.requests);
        if (data.requests.length > 0 && !data.requests.some((r) => r.id === selectedId)) {
          setSelectedId(data.requests[0].id);
        }
      }
    },
    [router, selectedId, statusFilter],
  );

  async function handleSaveControl() {
    if (!selected) return;
    setBusyAction("save");
    setBanner(null);
    try {
      const resp = await fetch(`/api/ops/requests/${selected.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: editStatus, internalNotes: editNotes }),
      });
      if (resp.ok) {
        setBanner(`Saved status (${editStatus}) and internal notes for ${selected.trackingCode}.`);
        await reload();
      }
    } finally {
      setBusyAction(null);
    }
  }

  async function handleSendReply(e: React.FormEvent) {
    e.preventDefault();
    if (!selected || !replyBody.trim()) return;
    setBusyAction("reply");
    setBanner(null);
    try {
      const resp = await fetch(`/api/ops/requests/${selected.id}/reply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: replyBody,
          nextStatus: replyNextStatus || undefined,
        }),
      });
      if (resp.ok) {
        setReplyBody("");
        setReplyNextStatus("");
        setBanner(`Sent official reply to ${selected.contactName} (${selected.trackingCode}).`);
        await reload();
      }
    } finally {
      setBusyAction(null);
    }
  }

  async function handlePromoteToS14() {
    if (!selected) return;
    setBusyAction("promote");
    setBanner(null);
    try {
      const resp = await fetch(`/api/ops/requests/${selected.id}/promote`, {
        method: "POST",
      });
      const data = (await resp.json()) as { outcome?: { message?: string } };
      setBanner(data.outcome?.message || "Promoted to S14.");
      await reload();
    } finally {
      setBusyAction(null);
    }
  }

  async function handleLogout() {
    await fetch("/api/ops/session", { method: "DELETE" });
    router.refresh();
  }

  return (
    <div className="bg-[#06090f] px-6 py-10">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Top Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-emerald-400 uppercase">
              <ShieldCheck className="h-4 w-4" /> Remote Operator Command Desk
            </div>
            <h1 className="font-serif-display mt-1 text-3xl text-white">
              Public Intake &amp; Resolution Queue
            </h1>
            <p className="text-xs text-slate-400">Signed in as {operatorName}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => reload()}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 px-3.5 py-1.5 text-xs text-slate-300 hover:border-slate-500 hover:text-white"
            >
              <RefreshCw className="h-3.5 w-3.5" /> Refresh
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 px-3.5 py-1.5 text-xs text-slate-300 hover:border-rose-500/60 hover:text-rose-300"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign Out
            </button>
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            ["Total Requests", metrics.total, "text-white"],
            ["New / Unread", metrics.newCount, "text-amber-300"],
            ["In Review", metrics.inReviewCount, "text-blue-300"],
            ["Proposal Sent", metrics.proposalSentCount, "text-indigo-300"],
            ["Onboarded", metrics.promotedCount, "text-emerald-300"],
            ["Resolved", metrics.resolvedCount, "text-slate-300"],
          ].map(([label, val, color]) => (
            <div key={String(label)} className="rounded-xl border border-slate-800 bg-[#0c121d] p-4">
              <div className="text-[11px] font-medium text-slate-400">{label}</div>
              <div className={`mt-1 text-2xl font-bold ${color}`}>{val}</div>
            </div>
          ))}
        </div>

        {banner && (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-200">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            <span>{banner}</span>
          </div>
        )}

        {/* Filter Bar */}
        <div className="flex flex-wrap gap-2">
          {[
            { key: "ALL", label: "All Requests" },
            { key: "NEW", label: "New" },
            { key: "IN_REVIEW", label: "In Review" },
            { key: "PROPOSAL_SENT", label: "Proposal Sent" },
            { key: "PROMOTED_TO_S14", label: "Onboarded" },
            { key: "RESOLVED", label: "Resolved" },
          ].map((st) => (
            <button
              key={st.key}
              type="button"
              onClick={async () => {
                setStatusFilter(st.key);
                await reload(st.key);
              }}
              className={`rounded-full px-3.5 py-1 text-xs font-semibold transition ${
                statusFilter === st.key
                  ? "bg-emerald-500 text-slate-950"
                  : "border border-slate-700 text-slate-400 hover:text-white"
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>

        {/* Split Inbox */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Request List */}
          <div className="lg:col-span-4 space-y-2.5">
            {requests.length === 0 ? (
              <div className="rounded-xl border border-slate-800 bg-[#0c121d] p-6 text-xs text-slate-400">
                No requests matching this filter yet.
              </div>
            ) : (
              requests.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full rounded-xl border p-4 text-left transition ${
                    selected?.id === item.id
                      ? "border-blue-500 bg-blue-950/20"
                      : "border-slate-800 bg-[#0c121d] hover:border-slate-600"
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-mono-code font-bold text-blue-400">
                      {item.trackingCode}
                    </span>
                    <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] text-slate-200">
                      {item.status}
                    </span>
                  </div>
                  <div className="mt-1.5 text-sm font-bold text-white">{item.organization}</div>
                  <div className="mt-0.5 text-xs text-slate-400">
                    {item.contactName} · {item.requestType}
                  </div>
                </button>
              ))
            )}
          </div>

          {/* Inspector & Remote Resolution Panel */}
          <div className="lg:col-span-8">
            {!selected ? (
              <div className="rounded-2xl border border-slate-800 bg-[#0c121d] p-8 text-sm text-slate-400">
                Select a request from the queue to inspect and respond.
              </div>
            ) : (
              <div className="space-y-5 rounded-2xl border border-slate-800 bg-[#0c121d] p-6">
                {/* Account Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono-code text-xs font-bold text-blue-400">
                        {selected.trackingCode}
                      </span>
                      <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] text-slate-300">
                        {selected.requestType}
                      </span>
                      <span className="rounded bg-emerald-950/60 px-2 py-0.5 text-[10px] text-emerald-300">
                        {selected.s14EngagementId ? "ONBOARDING ACTIVE" : "QUEUE ACTIVE"}
                      </span>
                    </div>
                    <h2 className="mt-1 text-2xl font-bold text-white">{selected.organization}</h2>
                    <p className="text-xs text-slate-400">
                      {selected.contactName} ({selected.contactRole}) · {selected.contactEmail}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Link
                      href={`/track/${selected.trackingCode}?token=${selected.accessToken}`}
                      target="_blank"
                      className="inline-flex items-center gap-1 rounded-full border border-slate-700 px-3 py-1.5 text-xs text-slate-300 hover:text-white"
                    >
                      Customer View <ExternalLink className="h-3 w-3" />
                    </Link>
                    <button
                      type="button"
                      disabled={busyAction !== null}
                      onClick={handlePromoteToS14}
                      className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-4 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-60"
                    >
                      <Rocket className="h-3.5 w-3.5" />
                      {selected.s14EngagementId ? "Re-Sync Onboarding" : "Provision Onboarding"}
                    </button>
                  </div>
                </div>

                {/* Scope Details */}
                <div className="grid gap-3 rounded-xl border border-slate-800 bg-[#080d16] p-4 text-xs sm:grid-cols-2">
                  <div>
                    <span className="text-slate-400">Critical Journey:</span>{" "}
                    <span className="font-medium text-white">{selected.criticalJourney}</span>
                  </div>
                  <div>
                    <span className="text-slate-400">Timeline:</span>{" "}
                    <span className="font-medium text-white">{selected.targetTimeline}</span>
                  </div>
                  <div>
                    <span className="text-slate-400">Clouds:</span>{" "}
                    <span className="text-slate-200">{selected.cloudProviders.join(", ")}</span>
                  </div>
                  <div>
                    <span className="text-slate-400">Compliance:</span>{" "}
                    <span className="text-slate-200">{selected.complianceTargets.join(", ")}</span>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-slate-400">Tools &amp; Constraints:</span>{" "}
                    <span className="text-slate-300">
                      {selected.currentTools || "None specified"} |{" "}
                      {selected.securityBlockers || "No blockers noted"}
                    </span>
                  </div>
                </div>

                {/* Operator Controls */}
                <div className="grid gap-3 rounded-xl border border-slate-800 bg-[#080d16] p-4 sm:grid-cols-12">
                  <div className="sm:col-span-4">
                    <label className="mb-1 block text-[11px] font-semibold text-slate-400 uppercase">
                      Lifecycle Status
                    </label>
                    <select
                      value={editStatus}
                      onChange={(e) => setEditStatus(e.target.value as RequestStatus)}
                      className="w-full rounded-lg border border-slate-700 bg-[#070b12] px-3 py-2 text-xs text-white"
                    >
                      <option value="NEW">New</option>
                      <option value="IN_REVIEW">In Review</option>
                      <option value="PROPOSAL_SENT">Proposal Sent</option>
                      <option value="PROMOTED_TO_S14">Onboarded</option>
                      <option value="RESOLVED">Resolved</option>
                    </select>
                  </div>
                  <div className="sm:col-span-6">
                    <label className="mb-1 block text-[11px] font-semibold text-slate-400 uppercase">
                      Private Internal Notes
                    </label>
                    <input
                      value={editNotes}
                      onChange={(e) => setEditNotes(e.target.value)}
                      placeholder="Architecture sizing, blockers, internal follow-ups..."
                      className="w-full rounded-lg border border-slate-700 bg-[#070b12] px-3 py-2 text-xs text-white"
                    />
                  </div>
                  <div className="flex items-end sm:col-span-2">
                    <button
                      type="button"
                      disabled={busyAction !== null}
                      onClick={handleSaveControl}
                      className="inline-flex w-full items-center justify-center gap-1 rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-700"
                    >
                      <Save className="h-3.5 w-3.5" /> Save
                    </button>
                  </div>
                </div>

                {/* Conversation History */}
                <div className="space-y-2.5">
                  <h3 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                    Public Thread &amp; Audit Events
                  </h3>
                  {selected.messages.map((m) => (
                    <div
                      key={m.id}
                      className={`rounded-xl border p-3.5 text-xs ${
                        m.senderType === "OPERATOR"
                          ? "border-emerald-500/30 bg-emerald-950/20"
                          : m.senderType === "SYSTEM"
                            ? "border-slate-800 bg-[#070b12] text-slate-400"
                            : "border-slate-700 bg-slate-900/50"
                      }`}
                    >
                      <div className="flex items-center justify-between font-semibold text-slate-200">
                        <span>
                          {m.senderName} ({m.senderType})
                        </span>
                        <span className="font-mono-code text-[10px] text-slate-500">
                          {new Date(m.createdAt).toLocaleString()}
                        </span>
                      </div>
                      <p className="mt-1.5 whitespace-pre-wrap text-sm text-slate-200">{m.body}</p>
                    </div>
                  ))}
                </div>

                {/* Remote Reply Composer */}
                <form onSubmit={handleSendReply} className="space-y-3 border-t border-slate-800 pt-4">
                  <label className="block text-xs font-semibold tracking-wider text-slate-300 uppercase">
                    Send Official Response to Customer Portal
                  </label>
                  <textarea
                    rows={3}
                    value={replyBody}
                    onChange={(e) => setReplyBody(e.target.value)}
                    placeholder="Write scoping recommendations, implementation timeline, or Assurance Room steps..."
                    className="w-full rounded-xl border border-slate-700 bg-[#070b12] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <select
                      value={replyNextStatus}
                      onChange={(e) => setReplyNextStatus(e.target.value)}
                      className="rounded-lg border border-slate-700 bg-[#070b12] px-3 py-2 text-xs text-slate-300"
                    >
                      <option value="">Keep status (auto-advance NEW -&gt; IN_REVIEW)</option>
                      <option value="PROPOSAL_SENT">Mark PROPOSAL_SENT</option>
                      <option value="RESOLVED">Mark RESOLVED</option>
                    </select>
                    <button
                      type="submit"
                      disabled={busyAction !== null}
                      className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-5 py-2 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-60"
                    >
                      <Send className="h-3.5 w-3.5" /> Send Reply Remotely
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
