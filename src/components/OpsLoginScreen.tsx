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
    <div className="bg-[#06090f] px-6 py-20">
      <div className="mx-auto max-w-md rounded-2xl border border-slate-800 bg-[#0c121d] p-8 shadow-2xl">
        <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-emerald-400 uppercase">
          <ShieldCheck className="h-4 w-4" /> Remote Operator Command Desk
        </div>
        <h1 className="font-serif-display mt-3 text-3xl text-white">Operator Sign-In</h1>
        <p className="mt-2 text-xs leading-relaxed text-slate-400">
          Authenticate to triage public customer inquiries, reply to tracking threads, manage notes,
          and promote qualified deals directly into UACRF <code className="text-slate-300">S14</code>.
        </p>

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Operator Name (Shown on Replies)
            </label>
            <input
              required
              value={operatorName}
              onChange={(e) => setOperatorName(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-[#070b12] px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Passcode (<code className="text-slate-400">UACRF_OPS_PASSWORD</code>)
            </label>
            <input
              required
              type="password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="Default dev passcode: uacrf-ops-dev-2026"
              className="font-mono-code w-full rounded-lg border border-slate-700 bg-[#070b12] px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
            />
          </div>

          {error && (
            <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3.5 py-2 text-xs text-rose-300">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-xs font-bold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-60"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <KeyRound className="h-4 w-4" />}
            Unlock Command Desk
          </button>
        </form>
      </div>
    </div>
  );
}
