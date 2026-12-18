"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, CheckCircle2, MessageSquare, Search, ShieldCheck } from "lucide-react";

export default function TrackLookupPage() {
  const router = useRouter();
  const demoModeEnabled = process.env.NEXT_PUBLIC_DEMO_MODE !== "false";
  const [code, setCode] = useState("");
  const [token, setToken] = useState("");

  function handleLookup(e: React.FormEvent) {
    e.preventDefault();
    if (!code.trim()) return;
    router.push(`/track/${encodeURIComponent(code.trim())}?token=${encodeURIComponent(token.trim())}`);
  }

  return (
    <div className="light-grid px-6 py-16">
      <div className="mx-auto grid max-w-5xl items-center gap-8 lg:grid-cols-12">
        {/* Left Ticket Access Form */}
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-700">
            <Search className="h-3.5 w-3.5" /> Customer Request Portal
          </div>
          <h1 className="font-display mt-4 text-3xl font-bold text-slate-950">
            Track Your Implementation Request
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Enter your tracking code and private PIN to view milestone progress and message our
            solutions engineering team directly.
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
                type="password"
                autoComplete="off"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="Enter private PIN issued with your intake receipt"
                className="font-mono-code w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-950 focus:border-emerald-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Open Live Thread <ArrowRight className="h-4 w-4 text-emerald-400" />
              </button>
              {demoModeEnabled && (
                <button
                  type="button"
                  onClick={() => {
                    setCode("UACRF-2026-1042");
                    setToken("demo-pin-1042");
                  }}
                  className="rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-semibold text-slate-700 hover:border-slate-300"
                >
                  Use Sample Ticket
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Right Portal Capabilities & Milestones Overview */}
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-emerald-50/50 p-7 text-slate-900 shadow-sm lg:col-span-5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-emerald-700 uppercase">
            <ShieldCheck className="h-4 w-4" /> Portal Collaboration
          </div>
          <h2 className="font-display text-xl font-bold text-slate-950">
            Transparent kickoff from inquiry through go-live
          </h2>

          <div className="space-y-3 border-t border-slate-200 pt-4 text-xs">
            {[
              { step: "1. Request Logged", desc: "Private code & access PIN generated immediately." },
              { step: "2. Engineering Review", desc: "Cloud providers & critical journeys scoped cleanly." },
              { step: "3. Proposal & Timeline", desc: "Rollout milestones shared directly inside this thread." },
              { step: "4. Workspace Provisioned", desc: "Seamless handoff into your dedicated UACRF tenant." },
            ].map((item) => (
              <div key={item.step} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                <div>
                  <span className="font-semibold text-slate-950">{item.step}</span>
                  <p className="text-slate-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-xs text-slate-700">
            <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-800">
              <MessageSquare className="h-3.5 w-3.5" /> Direct Architect Thread
            </span>
            <p className="mt-1 text-slate-600">
              Ask security questions or update scheduling windows without losing email context.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
