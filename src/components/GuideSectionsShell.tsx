"use client";

import { useState } from "react";

const TABS = [
  { id: "all", label: "All Sections" },
  { id: "concepts", label: "1. Concepts & Architecture" },
  { id: "setup", label: "2. Platform Setup & Helm" },
  { id: "chaos", label: "3. Interactive Chaos Sandbox" },
] as const;

export type GuideTab = (typeof TABS)[number]["id"];

export function GuideSectionsShell({ children }: { children: React.ReactNode }) {
  const [tab, setTab] = useState<GuideTab>("all");

  return (
    <div data-guide-tab={tab} className="overflow-x-clip">
      <div className="sticky top-[61px] z-30 border-b border-slate-200 bg-white/95 px-6 py-3 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`rounded-full px-3.5 py-1.5 transition ${
                  tab === t.id
                    ? "bg-slate-950 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-300 hover:text-emerald-800"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <span className="text-[11px] font-medium text-slate-500">
            Filter view by role or jump directly via section anchors
          </span>
        </div>
      </div>

      <style jsx global>{`
        [data-guide-tab="concepts"] section[data-guide-group]:not([data-guide-group="concepts"]),
        [data-guide-tab="setup"] section[data-guide-group]:not([data-guide-group="setup"]),
        [data-guide-tab="chaos"] section[data-guide-group]:not([data-guide-group="chaos"]) {
          display: none;
        }
      `}</style>
      {children}
    </div>
  );
}
