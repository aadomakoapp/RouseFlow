/**
 * Centralized, typed access to environment variables.
 * Public (NEXT_PUBLIC_*) vars are inlined at build time and safe in the browser.
 * Server-only vars are read lazily inside functions so they never leak client-side.
 */

// ---- Public (browser-safe) -------------------------------------------------
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/$/, "");

export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || "";
export const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID || "";

/** RevenueCat Web Billing public API key (browser-safe). */
export const REVENUECAT_WEB_API_KEY =
  process.env.NEXT_PUBLIC_REVENUECAT_WEB_API_KEY || "";

// ---- Server-only -----------------------------------------------------------
export const serverEnv = {
  databaseUrl: () => process.env.DATABASE_URL || "",
  stripeSecretKey: () => process.env.STRIPE_SECRET_KEY || "",
  stripeWebhookSecret: () => process.env.STRIPE_WEBHOOK_SECRET || "",
  stripePriceId: () => process.env.STRIPE_PRICE_ID || "",
  // RevenueCat REST API v1 secret key — used to verify entitlements server-side.
  revenuecatSecretKey: () => process.env.REVENUECAT_SECRET_KEY || "",
  // Shared secret expected in the Authorization header of RevenueCat webhooks.
  revenuecatWebhookAuth: () => process.env.REVENUECAT_WEBHOOK_AUTH || "",
  resendApiKey: () => process.env.RESEND_API_KEY || "",
  emailFrom: () => process.env.EMAIL_FROM || "Rouse <hello@example.com>",
  adminPassword: () => process.env.ADMIN_PASSWORD || "",
  adminSessionSecret: () =>
    process.env.ADMIN_SESSION_SECRET || "insecure-dev-secret-change-me",
};

/** Whether real Stripe checkout is configured. */
export const isStripeEnabled = () => Boolean(process.env.STRIPE_SECRET_KEY);

/** Whether RevenueCat Web Billing is configured (drives the paywall CTA). */
export const isRevenueCatEnabled = () =>
  Boolean(process.env.NEXT_PUBLIC_REVENUECAT_WEB_API_KEY);

/** Whether a real Postgres store is configured (else local file fallback). */
export const isPostgresEnabled = () => Boolean(process.env.DATABASE_URL);
