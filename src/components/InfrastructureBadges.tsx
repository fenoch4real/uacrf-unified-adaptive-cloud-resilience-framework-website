import { ShieldCheck, SlidersHorizontal } from "lucide-react";

function AwsMark() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
      <path
        d="M10 3.2 14.8 5.9v5.4L10 14l-4.8-2.7V5.9L10 3.2Z"
        className="fill-slate-100 stroke-slate-700"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M5.2 5.9 10 8.6l4.8-2.7M10 8.6V14"
        className="stroke-slate-700"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M3.5 15.2c2 1.2 4.2 1.8 6.5 1.8 2.4 0 4.6-.6 6.5-1.8"
        className="stroke-amber-500"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function GcpMark() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
      <path
        d="M12.9 8.2a3.7 3.7 0 0 0-6.8-.9A3.1 3.1 0 0 0 6.5 13.5h6.7a2.7 2.7 0 0 0-.3-5.3Z"
        className="fill-blue-50 stroke-blue-600"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="9.9" r="1.4" className="fill-emerald-600" />
    </svg>
  );
}

function AzureMark() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
      <path d="M9.6 3.5 4.2 14.8h3.7l3.6-7.6-1.9-3.7Z" className="fill-sky-600" />
      <path d="M11.6 8.3 8.9 14.8h6.9L11.6 8.3Z" className="fill-blue-700" />
    </svg>
  );
}

function OciMark() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
      <rect
        x="2.8"
        y="6.2"
        width="14.4"
        height="7.6"
        rx="3.8"
        className="stroke-rose-600"
        strokeWidth="2"
      />
    </svg>
  );
}

const INFRA_ITEMS = [
  { label: "AWS & EKS", icon: <AwsMark /> },
  { label: "Google Cloud & GKE", icon: <GcpMark /> },
  { label: "Azure & AKS", icon: <AzureMark /> },
  { label: "OCI & OKE", icon: <OciMark /> },
  {
    label: "5 Sector Profiles",
    icon: <SlidersHorizontal className="h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />,
  },
  {
    label: "13 Compliance Crosswalks",
    icon: <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />,
  },
];

export function InfrastructureBadges() {
  return (
    <div className="flex flex-wrap items-center gap-2.5 text-slate-700">
      {INFRA_ITEMS.map((item) => (
        <span
          key={item.label}
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 shadow-2xs transition hover:border-slate-300"
        >
          {item.icon}
          <span>{item.label}</span>
        </span>
      ))}
    </div>
  );
}
