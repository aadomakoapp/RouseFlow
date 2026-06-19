import Stripe from "stripe";
import { serverEnv } from "./env";

/**
 * Lazily-constructed Stripe client (server-only).
 * Returns null when STRIPE_SECRET_KEY is not configured so the app can run
 * (and gracefully disable checkout) without payment keys.
 */
let _stripe: Stripe | null = null;

export function getStripe(): Stripe | null {
  const key = serverEnv.stripeSecretKey();
  if (!key) return null;
  if (!_stripe) {
    _stripe = new Stripe(key, {
      // Matches the version pinned by the installed stripe-node SDK.
      apiVersion: "2025-02-24.acacia" as Stripe.LatestApiVersion,
      appInfo: { name: "Rouse Funnel", version: "1.0.0" },
      typescript: true,
    });
  }
  return _stripe;
}
