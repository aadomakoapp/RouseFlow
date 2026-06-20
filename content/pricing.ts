/**
 * Pricing & founding offer config.
 * Edit these to change the paywall, amounts, and urgency timer.
 * `amount` values are in the smallest currency unit (cents).
 */
export const pricing = {
  currency: "usd",
  currencySymbol: "$",

  /** The founding (pre-sale) monthly price shown on the paywall. */
  founding: {
    amount: 599, // $5.99 / month
    display: "$5.99",
    cadence: "per month · founding price, locked for life",
  },

  /** What we anchor against: an in-person lymph coach (shown struck-through). */
  normal: {
    amount: 9000, // ~$90 a session
    display: "$90",
    cadence: "a session with a lymph coach",
  },

  /** Stripe product/line-item naming (used when STRIPE_PRICE_ID is not set). */
  product: {
    name: "Rouse: Founding Member",
    description:
      "Your everyday qi-gong: a guided treatment matched to how you feel, every day, for $5.99/month at the founding price (locked for life). Includes every reset (face lymph flow, breathwork, gentle movement, release), real-time recommendations, and your personal progress graph.",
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

  /**
   * The headline physical bonus — pulled OUT of the perks list and shown in its
   * own loud callout so it lands as a real, tangible "free gift," not a bullet.
   */
  bonus: {
    tag: "Free founding bonus",
    title: "A real Rouse gua sha, shipped to your door",
    detail:
      "The hand-finished stone tool that powers every reset. Yours free with Founding membership, shipped worldwide. Not sold separately yet.",
    note: "Founding Members only",
  },

  perks: [
    "A guided treatment matched to how you feel, in real time",
    "Every day logged into your personal progress graph",
    "All resets: face lymph flow, breathwork, gentle movement, release",
    "Founding price locked for life, $5.99/month, never goes up",
    "First access on launch day, before the public",
    "Founding Member badge in the app",
  ],
} as const;

export type Pricing = typeof pricing;
