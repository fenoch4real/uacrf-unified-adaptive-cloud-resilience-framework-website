"use client";

import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useState } from "react";
import { ArrowLeft, Loader2, Send, ShieldCheck } from "lucide-react";

interface PublicRequestSummary {
  trackingCode: string;
  requestType: string;
  status: string;
  organization: string;
  contactName: string;
  contactRole: string;
  cloudProviders: string[];
  complianceTargets: string[];
  criticalJourney: string;
  targetTimeline: string;
  s14EngagementId: string | null;
  createdAt: string;
}

interface ThreadMessage {
  id: string;
  senderType: "CUSTOMER" | "OPERATOR" | "SYSTEM";
  senderName: string;
  body: string;
  createdAt: string;
}

const STAGES = [
  { key: "NEW", label: "Request Submitted" },
  { key: "IN_REVIEW", label: "Engineering Review" },
  { key: "PROPOSAL_SENT", label: "Proposal & Scope" },
  { key: "PROMOTED_TO_S14", label: "Onboarding Active" },
];

function getStageIndex(status: string): number {
  if (status === "RESOLVED" || status === "PROMOTED_TO_S14") return 3;
  const idx = STAGES.findIndex((s) => s.key === status);
  return idx >= 0 ? idx : 0;
}

function TrackThreadInner() {
  const params = useParams<{ code: string }>();
  const searchParams = useSearchParams();
  const code = params.code;
  const token = searchParams.get("token") || "";

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [request, setRequest] = useState<PublicRequestSummary | null>(null);
  const [messages, setMessages] = useState<ThreadMessage[]>([]);
  const [reply, setReply] = useState("");
  const [sending, setSending] = useState(false);

  const loadThread = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const resp = await fetch(`/api/requests/${encodeURIComponent(code)}?token=${encodeURIComponent(token)}`);
      const data = (await resp.json()) as {
        error?: string;
        request?: PublicRequestSummary;
        messages?: ThreadMessage[];
      };
      if (!resp.ok || !data.request) {
        setError(data.error || "Unable to load tracking thread.");
        return;
      }
      setRequest(data.request);
      setMessages(data.messages || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error");
    } finally {
      setLoading(false);
    }
  }, [code, token]);

  useEffect(() => {
    loadThread();
  }, [loadThread]);

  async function sendReply(e: React.FormEvent) {
    e.preventDefault();
    if (!reply.trim()) return;
    setSending(true);
    try {
      const resp = await fetch(`/api/requests/${encodeURIComponent(code)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accessToken: token, message: reply }),
      });
      if (resp.ok) {
        setReply("");
        await loadThread();
      }
    } finally {
      setSending(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24 text-sm text-slate-500">
        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Loading request thread...
      </div>
    );
  }

  if (error || !request) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-rose-200 bg-white p-8 text-center shadow-xs">
        <p className="text-sm font-medium text-rose-700">{error || "Ticket not found."}</p>
        <Link href="/track" className="mt-4 inline-block text-xs font-semibold text-slate-900 underline">
          Try another code &amp; PIN
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/track"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition hover:text-slate-950"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Lookup Another Ticket
        </Link>
        <span className="font-mono-code rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
          STATUS: {request.status}
        </span>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <p className="font-mono-code text-xs font-semibold text-blue-600">
              {request.trackingCode}
            </p>
            <h1 className="font-display mt-1 text-2xl font-bold text-slate-950">
              {request.organization}
            </h1>
            <p className="mt-1 text-xs text-slate-600">
              {request.contactName} ({request.contactRole}) · Journey: {request.criticalJourney}
            </p>
          </div>
          {request.s14EngagementId && (
            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800">
              <ShieldCheck className="h-4 w-4" /> Onboarding Workspace Active
            </div>
          )}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2 border-t border-slate-100 pt-5 sm:grid-cols-4">
          {STAGES.map((stage, idx) => {
            const activeIdx = getStageIndex(request.status);
            const reached = idx <= activeIdx;
            return (
              <div
                key={stage.key}
                className={`rounded-xl border px-3 py-2.5 text-xs transition ${
                  reached
                    ? "border-emerald-200 bg-emerald-50/70 text-emerald-950"
                    : "border-slate-200 bg-slate-50 text-slate-400"
                }`}
              >
                <span className="block text-[10px] font-bold tracking-wider uppercase">
                  Step 0{idx + 1}
                </span>
                <span className="mt-0.5 block font-semibold">{stage.label}</span>
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium">
          {request.cloudProviders.map((c) => (
            <span key={c} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-slate-700">
              {c}
            </span>
          ))}
          {request.complianceTargets.map((f) => (
            <span key={f} className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-blue-700">
              {f}
            </span>
          ))}
        </div>
      </div>

      {/* Live Thread */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <h2 className="text-sm font-bold text-slate-950">Direct Solutions &amp; Customer Thread</h2>
        <div className="mt-4 space-y-3">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`rounded-xl border p-4 text-sm ${
                m.senderType === "OPERATOR"
                  ? "border-emerald-200 bg-emerald-50/70"
                  : m.senderType === "SYSTEM"
                    ? "border-slate-200 bg-slate-50 text-slate-600"
                    : "border-slate-200 bg-white"
              }`}
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-950">
                  {m.senderName}{" "}
                  <span className="ml-1 text-[10px] tracking-wider text-slate-500 uppercase">
                    ({m.senderType})
                  </span>
                </span>
                <span className="font-mono-code text-[11px] text-slate-400">
                  {new Date(m.createdAt).toLocaleString()}
                </span>
              </div>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
                {m.body}
              </p>
            </div>
          ))}
        </div>

        <form onSubmit={sendReply} className="mt-6 flex gap-2 border-t border-slate-100 pt-5">
          <input
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            placeholder="Write a follow-up question, scope update, or preferred kickoff window..."
            className="flex-1 rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none"
          />
          <button
            type="submit"
            disabled={sending}
            className="inline-flex items-center gap-1.5 rounded-full bg-slate-950 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60"
          >
            <Send className="h-3.5 w-3.5 text-emerald-400" /> Reply
          </button>
        </form>
      </div>
    </div>
  );
}

export default function TrackDetailPage() {
  return (
    <div className="light-grid px-6 py-12">
      <Suspense fallback={<div className="py-20 text-center text-sm text-slate-500">Loading...</div>}>
        <TrackThreadInner />
      </Suspense>
    </div>
  );
}
