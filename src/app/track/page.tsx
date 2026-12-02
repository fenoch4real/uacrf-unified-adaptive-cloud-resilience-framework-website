"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Search } from "lucide-react";

export default function TrackLookupPage() {
  const router = useRouter();
  const [code, setCode] = useState("UACRF-2026-1042");
  const [token, setToken] = useState("demo-pin-1042");

  function handleLookup(e: React.FormEvent) {
    e.preventDefault();
    if (!code.trim()) return;
    router.push(`/track/${encodeURIComponent(code.trim())}?token=${encodeURIComponent(token.trim())}`);
  }

  return (
    <div className="light-grid px-6 py-20">
      <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-700">
          <Search className="h-3.5 w-3.5" /> Customer Request Portal
        </div>
        <h1 className="font-display mt-4 text-3xl font-bold text-slate-950">
          Track Your Implementation Request
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Enter your ticket code and private access PIN to view live onboarding updates and message
          our solutions team directly. Pre-filled with a sample engagement so you can preview it
          right away.
        </p>

        <form onSubmit={handleLookup} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Tracking Code
            </label>
            <input
              required
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="UACRF-2026-XXXX"
              className="font-mono-code w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-950 focus:border-emerald-500 focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Private Access PIN / Token
            </label>
            <input
              required
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="e.g. demo-pin-1042"
              className="font-mono-code w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-950 focus:border-emerald-500 focus:bg-white focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Open Live Thread <ArrowRight className="h-4 w-4 text-emerald-400" />
          </button>
        </form>
      </div>
    </div>
  );
}
