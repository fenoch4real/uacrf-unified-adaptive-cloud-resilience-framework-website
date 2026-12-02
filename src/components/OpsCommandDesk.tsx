"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import {
  CheckCircle2,
  ExternalLink,
  LogOut,
  Radio,
  RefreshCw,
  Rocket,
  Save,
  Search,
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
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [bridgeMode, setBridgeMode] = useState<"LIVE" | "SANDBOX">("SANDBOX");
  const [selectedId, setSelectedId] = useState<string | null>(initialRequests[0]?.id || null);

  const visibleRequests = requests.filter((r) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      r.organization.toLowerCase().includes(q) ||
      r.trackingCode.toLowerCase().includes(q) ||
      r.contactName.toLowerCase().includes(q) ||
      r.criticalJourney.toLowerCase().includes(q)
    );
  });

  const selected =
    visibleRequests.find((r) => r.id === selectedId) || visibleRequests[0] || null;

  useEffect(() => {
    fetch("/api/live-status")
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { mode?: "LIVE" | "SANDBOX" } | null) => {
        if (d?.mode) setBridgeMode(d.mode);
      })
      .catch(() => {});
  }, []);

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
      setBanner(data.outcome?.message || "Workspace onboarding provisioned.");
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
    <div className="light-grid px-6 py-10">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Top Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              <ShieldCheck className="h-3.5 w-3.5" /> Remote Operator Command Desk
            </div>
            <h1 className="font-display mt-2 text-3xl font-bold text-slate-950">
              Customer Intake &amp; Onboarding Queue
            </h1>
            <p className="text-xs text-slate-500">Signed in as {operatorName}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${
                bridgeMode === "LIVE"
                  ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                  : "border-slate-200 bg-white text-slate-600"
              }`}
            >
              <Radio className="h-3.5 w-3.5 text-emerald-600" />
              {bridgeMode === "LIVE" ? "Control Plane Connected" : "Local SQLite Queue Mode"}
            </span>
            <button
              type="button"
              onClick={() => reload()}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:border-slate-300"
            >
              <RefreshCw className="h-3.5 w-3.5" /> Refresh
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:border-rose-300 hover:text-rose-700"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign Out
            </button>
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            ["Total Requests", metrics.total, "text-slate-950"],
            ["New / Unread", metrics.newCount, "text-amber-600"],
            ["In Review", metrics.inReviewCount, "text-blue-600"],
            ["Proposal Sent", metrics.proposalSentCount, "text-indigo-600"],
            ["Onboarded", metrics.promotedCount, "text-emerald-700"],
            ["Resolved", metrics.resolvedCount, "text-slate-600"],
          ].map(([label, val, color]) => (
            <div key={String(label)} className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
              <div className="text-[11px] font-semibold text-slate-500">{label}</div>
              <div className={`font-display mt-1 text-2xl font-bold ${color}`}>{val}</div>
            </div>
          ))}
        </div>

        {banner && (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-900">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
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
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                statusFilter === st.key
                  ? "bg-slate-950 text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300"
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>

        {/* Split Inbox */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Request List */}
          <div className="space-y-2.5 lg:col-span-4">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search org, code, contact..."
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-3.5 pl-9 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none"
              />
            </div>

            {visibleRequests.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 text-xs text-slate-500">
                No requests matching this filter or search query.
              </div>
            ) : (
              visibleRequests.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full rounded-2xl border p-4 text-left transition ${
                    selected?.id === item.id
                      ? "border-emerald-600 bg-emerald-50/50 shadow-xs ring-1 ring-emerald-600/20"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-mono-code font-bold text-blue-600">
                      {item.trackingCode}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-semibold text-slate-700">
                      {item.status}
                    </span>
                  </div>
                  <div className="mt-1.5 text-sm font-bold text-slate-950">{item.organization}</div>
                  <div className="mt-0.5 text-xs text-slate-600">
                    {item.contactName} · {item.requestType}
                  </div>
                </button>
              ))
            )}
          </div>

          {/* Inspector & Remote Resolution Panel */}
          <div className="lg:col-span-8">
            {!selected ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-500">
                Select a request from the queue to inspect and respond.
              </div>
            ) : (
              <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                {/* Account Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-code text-xs font-bold text-blue-600">
                        {selected.trackingCode}
                      </span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-semibold text-slate-700">
                        {selected.requestType}
                      </span>
                      <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                        {selected.s14EngagementId ? "ONBOARDING ACTIVE" : "QUEUE ACTIVE"}
                      </span>
                    </div>
                    <h2 className="font-display mt-1.5 text-2xl font-bold text-slate-950">
                      {selected.organization}
                    </h2>
                    <p className="text-xs text-slate-600">
                      {selected.contactName} ({selected.contactRole}) · {selected.contactEmail}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Link
                      href={`/track/${selected.trackingCode}?token=${selected.accessToken}`}
                      target="_blank"
                      className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-slate-300"
                    >
                      Customer View <ExternalLink className="h-3 w-3" />
                    </Link>
                    <button
                      type="button"
                      disabled={busyAction !== null}
                      onClick={handlePromoteToS14}
                      className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-500 disabled:opacity-60"
                    >
                      <Rocket className="h-3.5 w-3.5" />
                      {selected.s14EngagementId ? "Re-Sync Onboarding" : "Provision Onboarding"}
                    </button>
                  </div>
                </div>

                {/* Scope Details */}
                <div className="grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs sm:grid-cols-2">
                  <div>
                    <span className="font-semibold text-slate-500">Critical Journey:</span>{" "}
                    <span className="font-semibold text-slate-950">{selected.criticalJourney}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-slate-500">Timeline:</span>{" "}
                    <span className="font-semibold text-slate-950">{selected.targetTimeline}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-slate-500">Clouds:</span>{" "}
                    <span className="text-slate-800">{selected.cloudProviders.join(", ")}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-slate-500">Compliance:</span>{" "}
                    <span className="text-slate-800">{selected.complianceTargets.join(", ")}</span>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="font-semibold text-slate-500">Tools &amp; Constraints:</span>{" "}
                    <span className="text-slate-700">
                      {selected.currentTools || "None specified"} |{" "}
                      {selected.securityBlockers || "No blockers noted"}
                    </span>
                  </div>
                </div>

                {/* Operator Controls */}
                <div className="grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-12">
                  <div className="sm:col-span-4">
                    <label className="mb-1 block text-[11px] font-bold text-slate-500 uppercase">
                      Lifecycle Status
                    </label>
                    <select
                      value={editStatus}
                      onChange={(e) => setEditStatus(e.target.value as RequestStatus)}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900"
                    >
                      <option value="NEW">New</option>
                      <option value="IN_REVIEW">In Review</option>
                      <option value="PROPOSAL_SENT">Proposal Sent</option>
                      <option value="PROMOTED_TO_S14">Onboarded</option>
                      <option value="RESOLVED">Resolved</option>
                    </select>
                  </div>
                  <div className="sm:col-span-6">
                    <label className="mb-1 block text-[11px] font-bold text-slate-500 uppercase">
                      Private Internal Notes
                    </label>
                    <input
                      value={editNotes}
                      onChange={(e) => setEditNotes(e.target.value)}
                      placeholder="Sizing notes, blockers, next steps..."
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900"
                    />
                  </div>
                  <div className="flex items-end sm:col-span-2">
                    <button
                      type="button"
                      disabled={busyAction !== null}
                      onClick={handleSaveControl}
                      className="inline-flex w-full items-center justify-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-900 hover:bg-slate-100"
                    >
                      <Save className="h-3.5 w-3.5" /> Save
                    </button>
                  </div>
                </div>

                {/* Conversation History */}
                <div className="space-y-2.5">
                  <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                    Customer Thread &amp; Audit Events
                  </h3>
                  {selected.messages.map((m) => (
                    <div
                      key={m.id}
                      className={`rounded-xl border p-3.5 text-xs ${
                        m.senderType === "OPERATOR"
                          ? "border-emerald-200 bg-emerald-50/70"
                          : m.senderType === "SYSTEM"
                            ? "border-slate-200 bg-slate-50 text-slate-600"
                            : "border-slate-200 bg-white"
                      }`}
                    >
                      <div className="flex items-center justify-between font-semibold text-slate-950">
                        <span>
                          {m.senderName}{" "}
                          <span className="text-[10px] font-medium text-slate-500">
                            ({m.senderType})
                          </span>
                        </span>
                        <span className="font-mono-code text-[10px] text-slate-400">
                          {new Date(m.createdAt).toLocaleString()}
                        </span>
                      </div>
                      <p className="mt-1.5 whitespace-pre-wrap text-sm text-slate-700">{m.body}</p>
                    </div>
                  ))}
                </div>

                {/* Remote Reply Composer */}
                <form onSubmit={handleSendReply} className="space-y-3 border-t border-slate-100 pt-4">
                  <label className="block text-xs font-bold tracking-wider text-slate-500 uppercase">
                    Send Official Response to Customer Portal
                  </label>
                  <textarea
                    rows={3}
                    value={replyBody}
                    onChange={(e) => setReplyBody(e.target.value)}
                    placeholder="Write scoping recommendations, rollout timeline, or Assurance Room invite..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <select
                      value={replyNextStatus}
                      onChange={(e) => setReplyNextStatus(e.target.value)}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700"
                    >
                      <option value="">Keep status (auto-advance New -&gt; In Review)</option>
                      <option value="PROPOSAL_SENT">Mark Proposal Sent</option>
                      <option value="RESOLVED">Mark Resolved</option>
                    </select>
                    <button
                      type="submit"
                      disabled={busyAction !== null}
                      className="inline-flex items-center gap-1.5 rounded-full bg-slate-950 px-5 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60"
                    >
                      <Send className="h-3.5 w-3.5 text-emerald-400" /> Send Reply Remotely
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
