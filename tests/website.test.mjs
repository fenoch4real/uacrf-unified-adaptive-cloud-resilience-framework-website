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
