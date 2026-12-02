import { NextResponse } from "next/server";
import { getActiveOperator } from "@/lib/auth";
import { appendMessage, getRequestByTrackingCode, listMessagesForRequest } from "@/lib/db";

export async function GET(req: Request, ctx: { params: Promise<{ code: string }> }) {
  const { code } = await ctx.params;
  const record = getRequestByTrackingCode(code);
  if (!record) {
    return NextResponse.json({ error: "Tracking code not found." }, { status: 404 });
  }

  const operator = await getActiveOperator();
  const url = new URL(req.url);
  const token = url.searchParams.get("token") || "";
  if (!operator && token !== record.accessToken) {
    return NextResponse.json({ error: "Valid access token required to inspect this request." }, { status: 401 });
  }

  const messages = listMessagesForRequest(record.id);
  return NextResponse.json({
    request: {
      trackingCode: record.trackingCode,
      requestType: record.requestType,
      status: record.status,
      organization: record.organization,
      contactName: record.contactName,
      contactRole: record.contactRole,
      cloudProviders: record.cloudProviders,
      complianceTargets: record.complianceTargets,
      criticalJourney: record.criticalJourney,
      targetTimeline: record.targetTimeline,
      s14EngagementId: record.s14EngagementId,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    },
    messages,
  });
}

export async function POST(req: Request, ctx: { params: Promise<{ code: string }> }) {
  const { code } = await ctx.params;
  const record = getRequestByTrackingCode(code);
  if (!record) {
    return NextResponse.json({ error: "Tracking code not found." }, { status: 404 });
  }

  const body = (await req.json()) as { accessToken?: string; message?: string };
  const operator = await getActiveOperator();
  if (!operator && (body.accessToken || "") !== record.accessToken) {
    return NextResponse.json({ error: "Invalid access token." }, { status: 401 });
  }

  const text = String(body.message || "").trim();
  if (!text) {
    return NextResponse.json({ error: "Reply message cannot be empty." }, { status: 400 });
  }

  const msg = appendMessage(record.id, "CUSTOMER", record.contactName, text);
  return NextResponse.json({ message: msg }, { status: 201 });
}
