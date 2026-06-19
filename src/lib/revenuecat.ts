"use client";

/**
 * RevenueCat Web Billing client wrapper (browser-only).
 *
 * Replaces the old Stripe Checkout redirect: the founding offer is now bought
 * in-page via RevenueCat's hosted purchase flow. The visitor's session id is
 * used as the RevenueCat appUserId, so the web purchase ties back to the same
 * lead and (later) can be redeemed in the mobile app via a Redemption Link.
 *
 * The heavy @revenuecat/purchases-js SDK is imported lazily so it stays out of
 * the initial bundle until the user actually starts a purchase.
 */
import { pricing } from "@content/pricing";
import { REVENUECAT_WEB_API_KEY } from "@/lib/env";

/** Whether RevenueCat Web Billing is configured (public key present). */
export function isRevenueCatConfigured(): boolean {
  return Boolean(REVENUECAT_WEB_API_KEY);
}

// Track which appUserId the singleton SDK is currently configured for.
let configuredFor: string | null = null;

async function getPurchases(appUserId: string) {
  const { Purchases } = await import("@revenuecat/purchases-js");
  if (!Purchases.isConfigured()) {
    Purchases.configure({ apiKey: REVENUECAT_WEB_API_KEY, appUserId });
    configuredFor = appUserId;
  } else if (configuredFor !== appUserId) {
    await Purchases.getSharedInstance().changeUser(appUserId);
    configuredFor = appUserId;
  }
  return Purchases.getSharedInstance();
}

/** Resolve the package representing the founding offer from the offerings. */
async function getFoundingPackage(appUserId: string) {
  const purchases = await getPurchases(appUserId);
  const { offeringId, packageId } = pricing.revenuecat;
  const offerings = await purchases.getOfferings(
    offeringId ? { offeringIdentifier: offeringId } : undefined,
  );
  const offering = offeringId
    ? offerings.all[offeringId] ?? offerings.current
    : offerings.current;
  if (!offering) return null;
  const pkgs = offering.availablePackages;
  if (packageId) return pkgs.find((p) => p.identifier === packageId) ?? pkgs[0] ?? null;
  return pkgs[0] ?? null;
}

export interface PurchaseOutcome {
  status: "purchased" | "cancelled" | "error";
  /** Whether the configured entitlement is active after the purchase. */
  entitled: boolean;
  transactionId?: string;
  /** Amount paid, in the smallest currency unit (cents). */
  amount?: number;
  currency?: string;
  error?: string;
}

/**
 * Present RevenueCat's hosted checkout for the founding offer and report the
 * outcome. A user-cancelled purchase resolves with status "cancelled" (not an
 * error) so the UI can stay quiet.
 */
export async function purchaseFounding(opts: {
  appUserId: string;
  email?: string;
}): Promise<PurchaseOutcome> {
  const { ErrorCode, PurchasesError } = await import("@revenuecat/purchases-js");
  try {
    const purchases = await getPurchases(opts.appUserId);
    const pkg = await getFoundingPackage(opts.appUserId);
    if (!pkg) {
      return { status: "error", entitled: false, error: "No offering is configured yet." };
    }

    const result = await purchases.purchase({
      rcPackage: pkg,
      customerEmail: opts.email || undefined,
      metadata: { lead_id: opts.appUserId },
    });

    const entitled =
      pricing.revenuecat.entitlementId in result.customerInfo.entitlements.active;
    const price = pkg.webBillingProduct.price;
    return {
      status: "purchased",
      entitled,
      transactionId: result.storeTransaction.storeTransactionId,
      // amountMicros: $9.99 -> 9_990_000 micros -> 999 cents.
      amount: price ? Math.round(price.amountMicros / 10_000) : undefined,
      currency: price?.currency,
    };
  } catch (e) {
    if (e instanceof PurchasesError && e.errorCode === ErrorCode.UserCancelledError) {
      return { status: "cancelled", entitled: false };
    }
    const error = e instanceof Error ? e.message : "Purchase failed";
    return { status: "error", entitled: false, error };
  }
}
