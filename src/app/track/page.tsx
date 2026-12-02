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
    <div className="bg-[#06090f] px-6 py-20">
      <div className="mx-auto max-w-xl rounded-2xl border border-slate-800 bg-[#0c121d] p-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-300">
          <Search className="h-3.5 w-3.5" /> Customer Request Portal
        </div>
        <h1 className="font-serif-display mt-4 text-3xl text-white">
          Track Your Implementation Request
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-400">
          Enter your ticket code and private access PIN to check live rollout updates and message
          our solutions team directly. Pre-filled with a sample engagement so you can preview it
          right away.
        </p>

        <form onSubmit={handleLookup} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">Tracking Code</label>
            <input
              required
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="UACRF-2026-XXXX"
              className="font-mono-code w-full rounded-lg border border-slate-700 bg-[#070b12] px-3.5 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Private Access PIN / Token
            </label>
            <input
              required
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="e.g. demo-pin-1042"
              className="font-mono-code w-full rounded-lg border border-slate-700 bg-[#070b12] px-3.5 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Open Live Thread <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
