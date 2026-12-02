import { cookies } from "next/headers";
import { COOKIE_NAME, verifySignedSessionToken } from "./session-crypto";

export {
  COOKIE_NAME as SESSION_COOKIE_NAME,
  createSignedSessionToken,
  getExpectedOpsPassword,
  verifyPasscode,
  verifySignedSessionToken,
} from "./session-crypto";

export async function getActiveOperator(): Promise<{ sub: string } | null> {
  const jar = await cookies();
  return verifySignedSessionToken(jar.get(COOKIE_NAME)?.value);
}
