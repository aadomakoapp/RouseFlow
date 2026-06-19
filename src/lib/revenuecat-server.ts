/**
 * RevenueCat server-side helpers (REST API v1).
 *
 * Used to verify, server-side, that a visitor genuinely owns the founding
 * entitlement before we mark their lead as purchased — so the client can't
 * fake a purchase by calling our record endpoint directly. Requires
 * REVENUECAT_SECRET_KEY. When it's unset (e.g. local dev) verification is
 * skipped and the RevenueCat webhook remains the source of truth.
 *
 * Server-only module — never import from a "use client" component.
 */
import { serverEnv } from "./env";
import { pricing } from "@content/pricing";

const API_BASE = "https://api.revenuecat.com/v1";

export interface EntitlementCheck {
  /** Whether we were able to perform a real verification (secret set + call ok). */
  checked: boolean;
  /** Whether the founding entitlement is currently active. */
  active: boolean;
}

/** Verify the founding entitlement for an app user via the RevenueCat REST API. */
export async function verifyEntitlement(appUserId: string): Promise<EntitlementCheck> {
  const secret = serverEnv.revenuecatSecretKey();
  if (!secret) return { checked: false, active: false };
  try {
    const res = await fetch(
      `${API_BASE}/subscribers/${encodeURIComponent(appUserId)}`,
      { headers: { Authorization: `Bearer ${secret}` }, cache: "no-store" },
    );
    if (!res.ok) return { checked: false, active: false };
    const data = (await res.json()) as {
      subscriber?: { entitlements?: Record<string, { expires_date: string | null }> };
    };
    const ent = data.subscriber?.entitlements?.[pricing.revenuecat.entitlementId];
    if (!ent) return { checked: true, active: false };
    // A null expiry means lifetime / non-expiring (our one-time founding offer).
    const expiresMs = ent.expires_date ? Date.parse(ent.expires_date) : null;
    const active = expiresMs === null || (Number.isFinite(expiresMs) && expiresMs > Date.now());
    return { checked: true, active };
  } catch {
    return { checked: false, active: false };
  }
}
