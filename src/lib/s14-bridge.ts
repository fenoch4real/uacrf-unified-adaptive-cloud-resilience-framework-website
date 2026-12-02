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
export async function promoteRequestToS14(req: IntakeRequestRecord): Promise<S14PromotionOutcome> {
  const baseUrl = (process.env.UACRF_S14_BASE_URL || "http://localhost:8093").replace(/\/+$/, "");
  const tenantId = process.env.UACRF_S14_TENANT_ID || "11111111-1111-7111-8111-111111111111";
  const environmentId = process.env.UACRF_S14_ENVIRONMENT_ID || "22222222-2222-7222-8222-222222222222";
  const bearer = process.env.UACRF_S14_BEARER_TOKEN || "";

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
    laborHours: 24,
    laborCostUsd: 3600,
    partnerCostUsd: 0,
    contractedRevenueUsd: 48000,
  };

  try {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (bearer) {
      headers.Authorization = `Bearer ${bearer}`;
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
    return {
      ok: true,
      engagementId: created.engagementId || null,
      syncStatus: "SYNCED_TO_S14",
      message: `Promoted directly into S14 reporting.commercial_engagement (${created.engagementId || "created"}).`,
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
