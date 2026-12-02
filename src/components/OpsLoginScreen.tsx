"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { KeyRound, Loader2, ShieldCheck } from "lucide-react";

export function OpsLoginScreen() {
  const router = useRouter();
  const [operatorName, setOperatorName] = useState("Oluwafemi Fabiyi (Lead Architect)");
  const [passcode, setPasscode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const resp = await fetch("/api/ops/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ operatorName, passcode }),
      });
      if (!resp.ok) {
        const data = (await resp.json()) as { error?: string };
        setError(data.error || "Invalid passcode.");
        return;
      }
      router.refresh();
    } catch {
      setError("Failed to authenticate.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="light-grid px-6 py-20">
      <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          <ShieldCheck className="h-3.5 w-3.5" /> Remote Operator Desk
        </div>
        <h1 className="font-display mt-4 text-3xl font-bold text-slate-950">Operator Sign-In</h1>
        <p className="mt-2 text-xs leading-relaxed text-slate-600">
          Authenticate to triage customer inquiries, reply directly to tracking threads, manage
          rollout notes, and provision active onboarding workspaces.
        </p>

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Operator Name (Shown on Replies)
            </label>
            <input
              required
              value={operatorName}
              onChange={(e) => setOperatorName(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-950 focus:border-emerald-500 focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">Passcode</label>
            <input
              required
              type="password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="Default dev passcode: uacrf-ops-dev-2026"
              className="font-mono-code w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-950 focus:border-emerald-500 focus:bg-white focus:outline-none"
            />
          </div>

          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-medium text-rose-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-xs font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <KeyRound className="h-4 w-4 text-emerald-400" />
            )}
            Unlock Command Desk
          </button>
        </form>
      </div>
    </div>
  );
}
