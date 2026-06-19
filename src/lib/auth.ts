import crypto from "node:crypto";
import { serverEnv } from "./env";

/**
 * Minimal admin auth for the private /admin dashboard.
 *
 * On login we verify the password against ADMIN_PASSWORD and issue an
 * httpOnly cookie containing an HMAC token. The token is verified on each
 * admin API request. No DB/session table needed.
 */
export const ADMIN_COOKIE = "pf_admin";

/** Deterministic token derived from the configured password + secret. */
export function adminToken(): string {
  const secret = serverEnv.adminSessionSecret();
  const password = serverEnv.adminPassword();
  return crypto
    .createHmac("sha256", secret)
    .update(`admin:${password}`)
    .digest("hex");
}

/** Constant-time string comparison. */
function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ab.length !== bb.length) return false;
  return crypto.timingSafeEqual(ab, bb);
}

export function verifyPassword(input: string): boolean {
  const password = serverEnv.adminPassword();
  if (!password) return false; // not configured => locked
  return safeEqual(input, password);
}

export function verifyToken(token: string | undefined): boolean {
  if (!token) return false;
  if (!serverEnv.adminPassword()) return false;
  return safeEqual(token, adminToken());
}
