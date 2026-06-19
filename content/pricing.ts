/**
 * Pricing & founding offer config.
 * Edit these to change the paywall, amounts, and urgency timer.
 * `amount` values are in the smallest currency unit (cents).
 */
export const pricing = {
  currency: "usd",
  currencySymbol: "$",

  /** The founding (pre-sale) lifetime offer shown on the paywall. */
  founding: {
    amount: 2400, // $24.00
    display: "$24",
    cadence: "one-time · lifetime access",
  },

  /** The "normal" price we anchor against (shown struck-through). */
  normal: {
    amount: 3999, // $39.99
    display: "$39.99",
    cadence: "per year",
  },

  /** Stripe product/line-item naming (used when STRIPE_PRICE_ID is not set). */
  product: {
    name: "Rouse: Founding Member (Lifetime + gua sha)",
    description:
      "Lifetime access to the Rouse app at the founding-member price, plus a real Rouse gua sha shipped to your door. Includes every reset routine, your personalized reset loop, progress tracking, and all future updates.",
  },

  /**
   * RevenueCat Web Billing config. These identifiers must match what you create
   * in the RevenueCat dashboard (Project → Entitlements / Offerings / Products).
   * The public Web Billing API key is set via NEXT_PUBLIC_REVENUECAT_WEB_API_KEY.
   */
  revenuecat: {
    /** Entitlement that unlocks access once purchased. */
    entitlementId: "founding",
    /** Specific offering id to show. Empty = use the dashboard's "current" offering. */
    offeringId: "",
    /** Specific package id within the offering. Empty = first available package. */
    packageId: "",
  },

  /** Rolling per-visitor urgency countdown, in minutes, on the paywall. */
  countdownMinutes: 15,

  /** Honest, swappable scarcity copy (clearly a placeholder you control). */
  foundingSeatsTotal: 500,
  foundingSeatsClaimed: 318, // placeholder — update or wire to live count

  guarantee: "7-day money-back guarantee. Cancel anytime, no questions asked.",

  perks: [
    "Lifetime access to every reset",
    "Your personalized reset loop",
    "A real Rouse gua sha, shipped to your door (Founding Members only)",
    "Early access before public launch",
    "Founding Member badge in the app",
  ],
} as const;

export type Pricing = typeof pricing;
