import crypto from "node:crypto";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import type {
  IntakeMetrics,
  IntakeRequestRecord,
  RequestMessageRecord,
  RequestStatus,
  RequestType,
  SenderType,
} from "./types";

const require = createRequire(import.meta.url);
type SqliteDatabase = {
  exec(sql: string): void;
  prepare(sql: string): {
    run(...params: unknown[]): unknown;
    get(...params: unknown[]): Record<string, unknown> | undefined;
    all(...params: unknown[]): Record<string, unknown>[];
  };
};

let dbInstance: SqliteDatabase | null = null;

function getDb(): SqliteDatabase {
  if (dbInstance) return dbInstance;
  const dbPath = path.resolve(process.env.UACRF_WEB_DB_PATH || "./data/uacrf-website.db");
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  const { DatabaseSync } = require("node:sqlite") as {
    DatabaseSync: new (filename: string) => SqliteDatabase;
  };
  const db = new DatabaseSync(dbPath);
  db.exec(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS intake_requests (
      id TEXT PRIMARY KEY,
      tracking_code TEXT UNIQUE NOT NULL,
      request_type TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'NEW',
      organization TEXT NOT NULL,
      contact_name TEXT NOT NULL,
      contact_email TEXT NOT NULL,
      contact_role TEXT NOT NULL,
      cloud_providers TEXT NOT NULL,
      compliance_targets TEXT NOT NULL,
      critical_journey TEXT NOT NULL,
      funded_problem TEXT NOT NULL,
      target_timeline TEXT NOT NULL,
      current_tools TEXT NOT NULL,
      security_blockers TEXT NOT NULL,
      access_token TEXT NOT NULL,
      internal_notes TEXT NOT NULL DEFAULT '',
      s14_engagement_id TEXT,
      s14_sync_status TEXT NOT NULL DEFAULT 'NOT_PROMOTED',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS request_messages (
      id TEXT PRIMARY KEY,
      request_id TEXT NOT NULL,
      sender_type TEXT NOT NULL,
      sender_name TEXT NOT NULL,
      body TEXT NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (request_id) REFERENCES intake_requests(id) ON DELETE CASCADE
    );
  `);

  const countRow = db.prepare("SELECT COUNT(*) AS cnt FROM intake_requests").get();
  if (Number(countRow?.cnt ?? 0) === 0) {
    seedSampleRequests(db);
  }

  dbInstance = db;
  return db;
}

function seedSampleRequests(db: SqliteDatabase): void {
  const now = new Date().toISOString();
  const sampleId = crypto.randomUUID();
  db.prepare(`
    INSERT INTO intake_requests (
      id, tracking_code, request_type, status, organization, contact_name, contact_email,
      contact_role, cloud_providers, compliance_targets, critical_journey, funded_problem,
      target_timeline, current_tools, security_blockers, access_token, internal_notes,
      s14_engagement_id, s14_sync_status, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NULL, 'NOT_PROMOTED', ?, ?)
  `).run(
    sampleId,
    "UACRF-2026-1042",
    "IMPLEMENTATION",
    "IN_REVIEW",
    "Northbridge Clearing Corp",
    "Elena Vance",
    "elena.vance@northbridge-clearing.example",
    "VP of Platform Engineering",
    JSON.stringify(["AWS", "GCP", "Kubernetes"]),
    JSON.stringify(["EU DORA", "SOC 2 Type II", "ISO 27001"]),
    "Real-Time Cross-Border Wire & Settlement",
    "Need 9-domain path independence verification across GCP/AWS and two-person approval gates before automated failover.",
    "30–60 days (Pre-DORA Audit)",
    "Datadog, PagerDuty, ArgoCD, AWS EKS + GCP GKE",
    "Strict KMS key separation and zero outbound LLM PII leakage.",
    "demo-pin-1042",
    "Sample seeded record showing how public inquiries land in /ops before control-plane handoff.",
    now,
    now,
  );
  db.prepare(`
    INSERT INTO request_messages (id, request_id, sender_type, sender_name, body, created_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(
    crypto.randomUUID(),
    sampleId,
    "CUSTOMER",
    "Elena Vance",
    "We would like to scope a phased implementation starting with UACRF Assess on our payment settlement journey.",
    now,
  );
}

function mapRow(row: Record<string, unknown>): IntakeRequestRecord {
  return {
    id: String(row.id),
    trackingCode: String(row.tracking_code),
    requestType: String(row.request_type) as RequestType,
    status: String(row.status) as RequestStatus,
    organization: String(row.organization),
    contactName: String(row.contact_name),
    contactEmail: String(row.contact_email),
    contactRole: String(row.contact_role),
    cloudProviders: JSON.parse(String(row.cloud_providers || "[]")) as string[],
    complianceTargets: JSON.parse(String(row.compliance_targets || "[]")) as string[],
    criticalJourney: String(row.critical_journey),
    fundedProblem: String(row.funded_problem),
    targetTimeline: String(row.target_timeline),
    currentTools: String(row.current_tools),
    securityBlockers: String(row.security_blockers),
    accessToken: String(row.access_token),
    internalNotes: String(row.internal_notes || ""),
    s14EngagementId: row.s14_engagement_id ? String(row.s14_engagement_id) : null,
    s14SyncStatus: String(row.s14_sync_status || "NOT_PROMOTED"),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

function mapMessage(row: Record<string, unknown>): RequestMessageRecord {
  return {
    id: String(row.id),
    requestId: String(row.request_id),
    senderType: String(row.sender_type) as SenderType,
    senderName: String(row.sender_name),
    body: String(row.body),
    createdAt: String(row.created_at),
  };
}

export interface CreateIntakeInput {
  requestType: RequestType;
  organization: string;
  contactName: string;
  contactEmail: string;
  contactRole: string;
  cloudProviders: string[];
  complianceTargets: string[];
  criticalJourney: string;
  fundedProblem: string;
  targetTimeline: string;
  currentTools: string;
  securityBlockers: string;
}

export function createIntakeRequest(input: CreateIntakeInput): IntakeRequestRecord {
  const db = getDb();
  const id = crypto.randomUUID();
  const codeSuffix = crypto.randomInt(2000, 9999);
  const trackingCode = `UACRF-2026-${codeSuffix}`;
  const accessToken = crypto.randomBytes(6).toString("hex");
  const now = new Date().toISOString();

  db.prepare(`
    INSERT INTO intake_requests (
      id, tracking_code, request_type, status, organization, contact_name, contact_email,
      contact_role, cloud_providers, compliance_targets, critical_journey, funded_problem,
      target_timeline, current_tools, security_blockers, access_token, internal_notes,
      s14_engagement_id, s14_sync_status, created_at, updated_at
    ) VALUES (?, ?, ?, 'NEW', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '', NULL, 'NOT_PROMOTED', ?, ?)
  `).run(
    id,
    trackingCode,
    input.requestType,
    input.organization.trim(),
    input.contactName.trim(),
    input.contactEmail.trim(),
    input.contactRole.trim(),
    JSON.stringify(input.cloudProviders),
    JSON.stringify(input.complianceTargets),
    input.criticalJourney.trim(),
    input.fundedProblem.trim(),
    input.targetTimeline.trim(),
    input.currentTools.trim(),
    input.securityBlockers.trim(),
    accessToken,
    now,
    now,
  );

  db.prepare(`
    INSERT INTO request_messages (id, request_id, sender_type, sender_name, body, created_at)
    VALUES (?, ?, 'CUSTOMER', ?, ?, ?)
  `).run(crypto.randomUUID(), id, input.contactName.trim(), input.fundedProblem.trim(), now);

  db.prepare(`
    INSERT INTO request_messages (id, request_id, sender_type, sender_name, body, created_at)
    VALUES (?, ?, 'SYSTEM', 'UACRF Intake Concierge', ?, ?)
  `).run(
    crypto.randomUUID(),
    id,
    `Request ${trackingCode} received for ${input.organization.trim()}. An architect will review your ${input.criticalJourney.trim()} scope and respond directly in this portal.`,
    now,
  );

  return getRequestById(id)!;
}

export function listIntakeRequests(statusFilter?: string): IntakeRequestRecord[] {
  const db = getDb();
  if (statusFilter && statusFilter !== "ALL") {
    return db
      .prepare("SELECT * FROM intake_requests WHERE status = ? ORDER BY updated_at DESC")
      .all(statusFilter)
      .map(mapRow);
  }
  return db.prepare("SELECT * FROM intake_requests ORDER BY updated_at DESC").all().map(mapRow);
}

export function getRequestById(id: string): IntakeRequestRecord | null {
  const row = getDb().prepare("SELECT * FROM intake_requests WHERE id = ?").get(id);
  return row ? mapRow(row) : null;
}

export function getRequestByTrackingCode(code: string): IntakeRequestRecord | null {
  const row = getDb()
    .prepare("SELECT * FROM intake_requests WHERE UPPER(tracking_code) = UPPER(?)")
    .get(code.trim());
  return row ? mapRow(row) : null;
}

export function listMessagesForRequest(requestId: string): RequestMessageRecord[] {
  return getDb()
    .prepare("SELECT * FROM request_messages WHERE request_id = ? ORDER BY created_at ASC")
    .all(requestId)
    .map(mapMessage);
}

export function appendMessage(
  requestId: string,
  senderType: SenderType,
  senderName: string,
  body: string,
): RequestMessageRecord {
  const db = getDb();
  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  db.prepare(`
    INSERT INTO request_messages (id, request_id, sender_type, sender_name, body, created_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(id, requestId, senderType, senderName.trim(), body.trim(), now);
  db.prepare("UPDATE intake_requests SET updated_at = ? WHERE id = ?").run(now, requestId);
  return { id, requestId, senderType, senderName: senderName.trim(), body: body.trim(), createdAt: now };
}

export function updateRequestControlState(
  id: string,
  status: RequestStatus,
  internalNotes: string,
): IntakeRequestRecord | null {
  const db = getDb();
  const now = new Date().toISOString();
  db.prepare(
    "UPDATE intake_requests SET status = ?, internal_notes = ?, updated_at = ? WHERE id = ?",
  ).run(status, internalNotes, now, id);
  return getRequestById(id);
}

export function markPromotedToS14(
  id: string,
  engagementId: string | null,
  syncStatus: string,
): IntakeRequestRecord | null {
  const db = getDb();
  const now = new Date().toISOString();
  db.prepare(
    "UPDATE intake_requests SET status = 'PROMOTED_TO_S14', s14_engagement_id = ?, s14_sync_status = ?, updated_at = ? WHERE id = ?",
  ).run(engagementId, syncStatus, now, id);
  return getRequestById(id);
}

export function getIntakeMetrics(): IntakeMetrics {
  const all = listIntakeRequests();
  return {
    total: all.length,
    newCount: all.filter((r) => r.status === "NEW").length,
    inReviewCount: all.filter((r) => r.status === "IN_REVIEW").length,
    proposalSentCount: all.filter((r) => r.status === "PROPOSAL_SENT").length,
    promotedCount: all.filter((r) => r.status === "PROMOTED_TO_S14").length,
    resolvedCount: all.filter((r) => r.status === "RESOLVED").length,
  };
}
