import { NextResponse } from "next/server";
import { createIntakeRequest } from "@/lib/db";
import { notifyIntakeWebhook } from "@/lib/s14-bridge";
import type { RequestType } from "@/lib/types";

const VALID_TYPES = new Set<RequestType>([
  "IMPLEMENTATION",
  "PILOT_ASSESSMENT",
  "ASSURANCE_PREVIEW",
  "ARCHITECTURE_REVIEW",
]);

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Record<string, unknown>;
    const requestType = String(body.requestType || "IMPLEMENTATION") as RequestType;
    if (!VALID_TYPES.has(requestType)) {
      return NextResponse.json({ error: "Invalid requestType" }, { status: 400 });
    }

    const organization = String(body.organization || "").trim();
    const contactName = String(body.contactName || "").trim();
    const contactEmail = String(body.contactEmail || "").trim();
    const contactRole = String(body.contactRole || "Engineering Leader").trim();
    const criticalJourney = String(body.criticalJourney || "").trim();
    const fundedProblem = String(body.fundedProblem || "").trim();

    if (!organization || !contactName || !contactEmail.includes("@") || !criticalJourney || !fundedProblem) {
      return NextResponse.json(
        { error: "Please provide organization, contact name, valid work email, critical journey, and problem summary." },
        { status: 400 },
      );
    }

    const record = createIntakeRequest({
      requestType,
      organization,
      contactName,
      contactEmail,
      contactRole,
      cloudProviders: Array.isArray(body.cloudProviders) ? body.cloudProviders.map(String) : ["AWS"],
      complianceTargets: Array.isArray(body.complianceTargets) ? body.complianceTargets.map(String) : ["SOC 2 Type II"],
      criticalJourney,
      fundedProblem,
      targetTimeline: String(body.targetTimeline || "30–60 days"),
      currentTools: String(body.currentTools || ""),
      securityBlockers: String(body.securityBlockers || ""),
    });

    await notifyIntakeWebhook(record);

    return NextResponse.json(
      {
        id: record.id,
        trackingCode: record.trackingCode,
        accessToken: record.accessToken,
        trackingUrl: `/track/${record.trackingCode}?token=${record.accessToken}`,
        status: record.status,
      },
      { status: 201 },
    );
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Failed to submit intake request.";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
