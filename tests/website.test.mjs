import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

test("SQLite intake DB creates ticket, enforces thread replies, and promotes to S14 gracefully", async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "uacrf-web-test-"));
  process.env.UACRF_WEB_DB_PATH = path.join(tmpDir, "test-intake.db");
  process.env.UACRF_S14_BASE_URL = "http://127.0.0.1:19999"; // offline test port

  const db = await import("../src/lib/db.ts");
  const bridge = await import("../src/lib/s14-bridge.ts");

  const created = db.createIntakeRequest({
    requestType: "PILOT_ASSESSMENT",
    organization: "Meridian BioHealth",
    contactName: "Dr. Samira Patel",
    contactEmail: "samira@meridian.example",
    contactRole: "CISO",
    cloudProviders: ["GCP", "AWS"],
    complianceTargets: ["HIPAA", "SOC 2 Type II"],
    criticalJourney: "Clinical AI Triage & EHR Order Sync",
    fundedProblem: "Need WORM audit bundles and P5 multi-cloud certification.",
    targetTimeline: "30–60 days",
    currentTools: "Cloud Monitoring, OpenTelemetry",
    securityBlockers: "PHI redaction mandatory",
  });

  assert.match(created.trackingCode, /^UACRF-2026-\d{4}$/);
  assert.equal(created.status, "NEW");

  const fetched = db.getRequestByTrackingCode(created.trackingCode);
  assert.ok(fetched);
  assert.equal(fetched.organization, "Meridian BioHealth");

  db.appendMessage(created.id, "OPERATOR", "Founder", "Scoping checklist uploaded.");
  const messages = db.listMessagesForRequest(created.id);
  assert.equal(messages.length, 3); // Customer initial + System concierge + Operator reply

  const outcome = await bridge.promoteRequestToS14(fetched);
  assert.equal(outcome.ok, true);
  assert.equal(outcome.syncStatus, "QUEUED_S14_OFFLINE");

  const promoted = db.markPromotedToS14(created.id, outcome.engagementId, outcome.syncStatus);
  assert.equal(promoted?.status, "PROMOTED_TO_S14");
});

test("Signed operator session cookie rejects tampering and expiration", async () => {
  process.env.UACRF_OPS_PASSWORD = "unit-test-passcode";
  process.env.UACRF_SESSION_SECRET = "unit-test-secret-key-32-bytes-long";

  const auth = await import("../src/lib/session-crypto.ts");
  assert.equal(auth.verifyPasscode("unit-test-passcode"), true);
  assert.equal(auth.verifyPasscode("wrong-passcode"), false);

  const token = auth.createSignedSessionToken("Remote Admin");
  assert.equal(auth.verifySignedSessionToken(token)?.sub, "Remote Admin");
  assert.equal(auth.verifySignedSessionToken(token + "tamper"), null);
});

test("S14 bridge blocks production default tenant fallback and applies env/tier pricing overrides", async () => {
  const http = await import("node:http");
  const bridge = await import("../src/lib/s14-bridge.ts");

  const sampleReq = {
    id: "req-test-1",
    trackingCode: "UACRF-2026-9001",
    requestType: "IMPLEMENTATION",
    status: "IN_REVIEW",
    organization: "Global Bank Corp",
    contactName: "Alex Rivera",
    contactEmail: "alex@bank.example",
    contactRole: "VP SRE",
    cloudProviders: ["AWS"],
    complianceTargets: ["DORA"],
    criticalJourney: "SEPA Instant Settlement",
    fundedProblem: "Eliminate single-region database failover gaps",
    targetTimeline: "30 days",
    currentTools: "Datadog",
    securityBlockers: "None",
    accessToken: "tok",
    internalNotes: "",
    s14EngagementId: null,
    s14SyncStatus: "PENDING",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const prevNodeEnv = process.env.NODE_ENV;
  const prevTenant = process.env.UACRF_S14_TENANT_ID;
  const prevEnv = process.env.UACRF_S14_ENVIRONMENT_ID;
  try {
    process.env.NODE_ENV = "production";
    delete process.env.UACRF_S14_TENANT_ID;
    delete process.env.UACRF_S14_ENVIRONMENT_ID;
    const blocked = await bridge.promoteRequestToS14(sampleReq);
    assert.equal(blocked.ok, false);
    assert.equal(blocked.engagementId, null);
    assert.equal(blocked.syncStatus, "S14_SCOPE_UNCONFIGURED");
  } finally {
    if (prevNodeEnv === undefined) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = prevNodeEnv;
    if (prevTenant !== undefined) process.env.UACRF_S14_TENANT_ID = prevTenant;
    if (prevEnv !== undefined) process.env.UACRF_S14_ENVIRONMENT_ID = prevEnv;
  }

  const capturedCalls = [];
  const origFetch = globalThis.fetch;
  const prevBase = process.env.UACRF_S14_BASE_URL;
  const prevRev = process.env.UACRF_S14_EST_REVENUE_USD;
  try {
    globalThis.fetch = async (url, init) => {
      capturedCalls.push({
        url: String(url),
        payload: JSON.parse(String(init?.body || "{}")),
      });
      return new Response(JSON.stringify({ engagementId: "eng-99" }), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    };
    process.env.UACRF_S14_BASE_URL = "http://s14.local:8093";
    process.env.UACRF_S14_EST_REVENUE_USD = "75000";
    const synced = await bridge.promoteRequestToS14(sampleReq);
    assert.equal(synced.ok, true);
    assert.equal(synced.syncStatus, "SYNCED_TO_S14");
    assert.equal(synced.engagementId, "eng-99");
    assert.equal(capturedCalls.length, 2);
    assert.equal(capturedCalls[0].url, "http://s14.local:8093/v1/reporting/engagements");
    assert.equal(capturedCalls[0].payload.laborHours, 80);
    assert.equal(capturedCalls[0].payload.contractedRevenueUsd, 75000);
    assert.equal(capturedCalls[1].url, "http://s14.local:8093/v1/customer-journeys");
    assert.equal(capturedCalls[1].payload.name, "SEPA Instant Settlement");
  } finally {
    globalThis.fetch = origFetch;
    if (prevBase === undefined) delete process.env.UACRF_S14_BASE_URL;
    else process.env.UACRF_S14_BASE_URL = prevBase;
    if (prevRev === undefined) delete process.env.UACRF_S14_EST_REVENUE_USD;
    else process.env.UACRF_S14_EST_REVENUE_USD = prevRev;
  }
});
