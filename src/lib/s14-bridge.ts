import type { IntakeRequestRecord } from "./types";

export interface S14PromotionOutcome {
  ok: boolean;
  engagementId: string | null;
  syncStatus: string;
  message: string;
}

/**
 * Maps a qualified public website request onto UACRF S14's
 * CommercialLifecycleService (/v1/reporting/engagements) schema and dispatches it
 * over HTTPS/HTTP when UACRF_S14_BASE_URL is reachable.
 */
const DEFAULT_ESTIMATES_BY_TYPE: Record<
  IntakeRequestRecord["requestType"],
  { laborHours: number; laborCostUsd: number; partnerCostUsd: number; contractedRevenueUsd: number }
> = {
  IMPLEMENTATION: { laborHours: 80, laborCostUsd: 12000, partnerCostUsd: 0, contractedRevenueUsd: 48000 },
  PILOT_ASSESSMENT: { laborHours: 24, laborCostUsd: 3600, partnerCostUsd: 0, contractedRevenueUsd: 18000 },
  ASSURANCE_PREVIEW: { laborHours: 16, laborCostUsd: 2400, partnerCostUsd: 0, contractedRevenueUsd: 12000 },
  ARCHITECTURE_REVIEW: { laborHours: 12, laborCostUsd: 1800, partnerCostUsd: 0, contractedRevenueUsd: 9000 },
};

function parsePositiveEnvNumber(raw: string | undefined, fallback: number): number {
  if (!raw) return fallback;
  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : fallback;
}

export async function promoteRequestToS14(req: IntakeRequestRecord): Promise<S14PromotionOutcome> {
  const baseUrl = (process.env.UACRF_S14_BASE_URL || "http://localhost:8080").replace(/\/+$/, "");
  const isLoopbackBase = /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/i.test(baseUrl);
  const allowLocalDefault = process.env.UACRF_S14_ALLOW_LOCAL_DEFAULT === "true" && isLoopbackBase;
  const configuredTenantId = process.env.UACRF_S14_TENANT_ID?.trim() || "";
  const configuredEnvironmentId = process.env.UACRF_S14_ENVIRONMENT_ID?.trim() || "";
  if (process.env.NODE_ENV === "production" && !allowLocalDefault && (!configuredTenantId || !configuredEnvironmentId)) {
    return {
      ok: false,
      engagementId: null,
      syncStatus: "S14_SCOPE_UNCONFIGURED",
      message:
        "S14 promotion paused in production: configure UACRF_S14_TENANT_ID and UACRF_S14_ENVIRONMENT_ID for a target tenant scope.",
    };
  }
  const tenantId = configuredTenantId || "11111111-1111-7111-8111-111111111111";
  const environmentId = configuredEnvironmentId || "22222222-2222-7222-8222-222222222222";
  const bearer = process.env.UACRF_S14_BEARER_TOKEN || "";
  const tierDefaults = DEFAULT_ESTIMATES_BY_TYPE[req.requestType] || DEFAULT_ESTIMATES_BY_TYPE.PILOT_ASSESSMENT;
  const laborHours = parsePositiveEnvNumber(process.env.UACRF_S14_EST_LABOR_HOURS, tierDefaults.laborHours);
  const laborCostUsd = parsePositiveEnvNumber(process.env.UACRF_S14_EST_LABOR_COST_USD, tierDefaults.laborCostUsd);
  const partnerCostUsd = parsePositiveEnvNumber(
    process.env.UACRF_S14_EST_PARTNER_COST_USD,
    tierDefaults.partnerCostUsd
  );
  const contractedRevenueUsd = parsePositiveEnvNumber(
    process.env.UACRF_S14_EST_REVENUE_USD,
    tierDefaults.contractedRevenueUsd
  );

  const payload = {
    tenantId,
    environmentId,
    accountName: req.organization,
    targetSegment: req.complianceTargets.join(", ") || "Enterprise Multi-Cloud",
    buyerName: `${req.contactName} (${req.contactRole})`,
    championName: req.contactName,
    fundedProblem: `[${req.trackingCode} / ${req.requestType}] ${req.fundedProblem}`,
    criticalJourneyName: req.criticalJourney,
    currentTools: `${req.cloudProviders.join("/")} · ${req.currentTools || "Standard telemetry"}`,
    securityBlockers: req.securityBlockers || "Pending onboarding security review",
    raciOwner: "Founder / Account Lead",
    raciDependency: "S02/S06 Graph Steward",
    raciAccess: "S01 Identity Admin",
    raciEvidence: "S04 Evidence Steward",
    raciValidation: "S07 Independent Reviewer",
    raciApproval: "S10 Two-Person Approver",
    laborHours,
    laborCostUsd,
    partnerCostUsd,
    contractedRevenueUsd,
  };

  try {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (bearer) {
      headers.Authorization = `Bearer ${bearer}`;
    } else if (process.env.NODE_ENV !== "production" || isLoopbackBase) {
      headers["X-Dev-Tenant-Id"] = tenantId;
      headers["X-Dev-Actor-Id"] = "33333333-3333-7333-8333-333333333303";
      headers["X-Dev-Roles"] = "PLATFORM_ADMIN,OWNER,APPROVER,SRE";
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const resp = await fetch(`${baseUrl}/v1/reporting/engagements`, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (!resp.ok) {
      const errText = await resp.text();
      return {
        ok: false,
        engagementId: null,
        syncStatus: `S14_HTTP_${resp.status}`,
        message: `S14 responded HTTP ${resp.status}: ${errText.slice(0, 180)}`,
      };
    }

    const created = (await resp.json()) as { engagementId?: string };

    // Anchor the customer's named critical journey in S02 catalog so UX01 starts with it ready
    let journeyNote = "";
    try {
      const jResp = await fetch(`${baseUrl}/v1/customer-journeys`, {
        method: "POST",
        headers: {
          ...headers,
          "X-UACRF-Actor-Id": "33333333-3333-7333-8333-333333333303",
          "Idempotency-Key": `intake-${req.trackingCode}-journey`,
        },
        body: JSON.stringify({
          tenantId,
          environmentId,
          name: req.criticalJourney,
          purpose: `[${req.trackingCode}] ${req.fundedProblem}`,
          ownerId: "33333333-3333-7333-8333-333333333303",
          operatingWindow: "24x7",
        }),
      });
      if (jResp.ok) {
        journeyNote = ` + anchored journey "${req.criticalJourney}" in S02`;
      }
    } catch {
      // Non-fatal: commercial engagement already recorded
    }

    return {
      ok: true,
      engagementId: created.engagementId || null,
      syncStatus: "SYNCED_TO_S14",
      message: `Promoted directly into S14 reporting.commercial_engagement (${created.engagementId || "created"})${journeyNote}.`,
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return {
      ok: true,
      engagementId: null,
      syncStatus: "QUEUED_S14_OFFLINE",
      message: `Marked PROMOTED_TO_S14 locally (S14 endpoint ${baseUrl} offline right now: ${msg}). Ready to sync once control plane is running.`,
    };
  }
}

export async function notifyIntakeWebhook(req: IntakeRequestRecord): Promise<void> {
  const url = (process.env.UACRF_INTAKE_WEBHOOK_URL || "").trim();
  if (!url || !url.startsWith("https://")) return;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3000);
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        event: "uacrf.website.intake.created",
        trackingCode: req.trackingCode,
        requestType: req.requestType,
        organization: req.organization,
        contact: `${req.contactName} <${req.contactEmail}>`,
        criticalJourney: req.criticalJourney,
        clouds: req.cloudProviders,
        complianceTargets: req.complianceTargets,
        createdAt: req.createdAt,
      }),
      signal: controller.signal,
    });
    clearTimeout(timer);
  } catch {
    // Non-blocking notification — intake persistence never fails if webhook hiccups.
  }
}
