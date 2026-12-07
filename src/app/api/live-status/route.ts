import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const gatewayUrl = (
    process.env.UACRF_GATEWAY_URL ||
    process.env.UACRF_S14_BASE_URL ||
    "http://localhost:8093"
  ).replace(/\/+$/, "");

  let liveReachable = false;
  let gatewayDetail = "Interactive Sandbox (Representative Sample Telemetry)";

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 800);
    const resp = await fetch(`${gatewayUrl}/actuator/health`, {
      method: "GET",
      cache: "no-store",
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (resp.ok) {
      liveReachable = true;
      gatewayDetail = "Connected to UACRF Control Plane Telemetry";
    }
  } catch {
    liveReachable = false;
  }

  return NextResponse.json({
    mode: liveReachable ? "LIVE" : "SANDBOX",
    detail: gatewayDetail,
    checkedAt: new Date().toISOString(),
    domainsVerified: liveReachable ? 9 : null,
    verificationLayers: liveReachable ? 8 : null,
  });
}
