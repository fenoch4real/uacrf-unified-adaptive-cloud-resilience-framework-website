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
      <div className="flex items-center justify-center py-24 text-sm text-slate-400">
        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Loading request thread...
      </div>
    );
  }

  if (error || !request) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-rose-500/30 bg-[#0c121d] p-8 text-center">
        <p className="text-sm text-rose-300">{error || "Ticket not found."}</p>
        <Link href="/track" className="mt-4 inline-block text-xs text-blue-400 underline">
          Try another code &amp; PIN
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/track" className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white">
          <ArrowLeft className="h-3.5 w-3.5" /> Lookup Another Ticket
        </Link>
        <span className="font-mono-code rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
          STATUS: {request.status}
        </span>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-[#0c121d] p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <p className="font-mono-code text-xs text-blue-400">{request.trackingCode}</p>
            <h1 className="mt-1 text-2xl font-bold text-white">{request.organization}</h1>
            <p className="mt-1 text-xs text-slate-400">
              {request.contactName} ({request.contactRole}) · Journey: {request.criticalJourney}
            </p>
          </div>
          {request.s14EngagementId && (
            <div className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs text-emerald-300">
              <ShieldCheck className="h-4 w-4" /> Onboarding Workspace Active
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-wrap gap-2 text-xs">
          {request.cloudProviders.map((c) => (
            <span key={c} className="rounded bg-slate-800 px-2.5 py-1 text-slate-300">
              {c}
            </span>
          ))}
          {request.complianceTargets.map((f) => (
            <span key={f} className="rounded bg-blue-950/60 px-2.5 py-1 text-blue-300">
              {f}
            </span>
          ))}
        </div>
      </div>

      {/* Live Thread */}
      <div className="rounded-2xl border border-slate-800 bg-[#0c121d] p-6">
        <h2 className="text-sm font-bold text-white">Direct Architect &amp; Customer Thread</h2>
        <div className="mt-4 space-y-3">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`rounded-xl border p-4 text-sm ${
                m.senderType === "OPERATOR"
                  ? "border-emerald-500/30 bg-emerald-950/20"
                  : m.senderType === "SYSTEM"
                    ? "border-slate-800 bg-[#070b12] text-slate-400"
                    : "border-slate-700 bg-slate-900/60"
              }`}
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-white">
                  {m.senderName}{" "}
                  <span className="ml-1 text-[10px] uppercase tracking-wider text-slate-400">
                    ({m.senderType})
                  </span>
                </span>
                <span className="font-mono-code text-[11px] text-slate-500">
                  {new Date(m.createdAt).toLocaleString()}
                </span>
              </div>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-200">{m.body}</p>
            </div>
          ))}
        </div>

        <form onSubmit={sendReply} className="mt-6 flex gap-2 border-t border-slate-800 pt-5">
          <input
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            placeholder="Write a follow-up question, architecture note, or schedule window..."
            className="flex-1 rounded-full border border-slate-700 bg-[#070b12] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none"
          />
          <button
            type="submit"
            disabled={sending}
            className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-5 py-2.5 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-60"
          >
            <Send className="h-3.5 w-3.5" /> Reply
          </button>
        </form>
      </div>
    </div>
  );
}

export default function TrackDetailPage() {
  return (
    <div className="bg-[#06090f] px-6 py-12">
      <Suspense fallback={<div className="py-20 text-center text-sm text-slate-400">Loading...</div>}>
        <TrackThreadInner />
      </Suspense>
    </div>
  );
}
