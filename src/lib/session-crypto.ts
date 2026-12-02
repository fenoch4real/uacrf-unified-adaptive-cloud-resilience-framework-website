import crypto from "node:crypto";

export const COOKIE_NAME = "uacrf_ops_session";
const SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours

function getSecret(): string {
  return process.env.UACRF_SESSION_SECRET || "uacrf-local-dev-session-secret-change-me";
}

export function getExpectedOpsPassword(): string {
  return process.env.UACRF_OPS_PASSWORD || "uacrf-ops-dev-2026";
}

export function verifyPasscode(candidate: string): boolean {
  const expected = Buffer.from(getExpectedOpsPassword(), "utf8");
  const actual = Buffer.from(candidate.trim(), "utf8");
  if (expected.length !== actual.length) return false;
  return crypto.timingSafeEqual(expected, actual);
}

export function createSignedSessionToken(operatorName = "Founder / Lead Architect"): string {
  const exp = Date.now() + SESSION_TTL_MS;
  const payload = Buffer.from(JSON.stringify({ sub: operatorName, exp }), "utf8").toString("base64url");
  const sig = crypto.createHmac("sha256", getSecret()).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export function verifySignedSessionToken(token: string | undefined): { sub: string } | null {
  if (!token || !token.includes(".")) return null;
  const [payload, sig] = token.split(".", 2);
  if (!payload || !sig) return null;
  const expectedSig = crypto.createHmac("sha256", getSecret()).update(payload).digest("base64url");
  const a = Buffer.from(sig, "utf8");
  const b = Buffer.from(expectedSig, "utf8");
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      sub?: string;
      exp?: number;
    };
    if (!parsed.exp || Date.now() > parsed.exp || !parsed.sub) return null;
    return { sub: parsed.sub };
  } catch {
    return null;
  }
}
