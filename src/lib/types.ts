/**
 * Shared types for the Rouse funnel.
 */

export type LeadStatus = "started" | "lead" | "checkout" | "purchased";

/** UTM + attribution captured on landing and persisted through the funnel. */
export interface Attribution {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  referrer?: string;
  landing_path?: string;
  /** Referral code of the person who referred this visitor (?ref=CODE). */
  referred_by?: string;
}

/** A single lead row in the data store. The id is the client-generated session id. */
export interface Lead {
  id: string;
  email: string | null;
  status: LeadStatus;
  /** Map of quiz step id -> answer value(s). */
  answers: Record<string, unknown>;
  /** Furthest quiz step index the visitor reached (0-based). */
  max_step: number;
  total_steps: number;
  /** The visitor's selected main goal, denormalized for quick reporting. */
  goal: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_term: string | null;
  utm_content: string | null;
  referrer: string | null;
  landing_path: string | null;
  /** This lead's own shareable referral code. */
  referral_code: string | null;
  /** Referral code of whoever referred them. */
  referred_by: string | null;
  user_agent: string | null;
  amount: number | null;
  currency: string | null;
  stripe_session_id: string | null;
  created_at: string;
  updated_at: string;
  purchased_at: string | null;
}

/** Payload accepted by POST /api/lead to create/update a lead. */
export interface LeadUpsert {
  id: string;
  email?: string | null;
  status?: LeadStatus;
  answers?: Record<string, unknown>;
  max_step?: number;
  total_steps?: number;
  goal?: string | null;
  attribution?: Attribution;
  referral_code?: string | null;
  user_agent?: string | null;
}

/** Aggregated numbers for the admin dashboard. */
export interface DashboardStats {
  generatedAt: string;
  usingFileStore: boolean;
  totals: {
    started: number;
    leads: number; // gave email
    checkouts: number;
    purchases: number;
    revenue: number; // in major currency units
    currency: string;
  };
  rates: {
    quizToLead: number; // leads / started
    leadToPurchase: number; // purchases / leads
    overall: number; // purchases / started
  };
  funnel: FunnelStep[];
  utm: UtmRow[];
  referrals: ReferralRow[];
  recent: RecentLead[];
}

export interface FunnelStep {
  index: number;
  id: string;
  label: string;
  reached: number;
  /** % of people who started the quiz that reached this step. */
  pctOfStart: number;
  /** % drop from the previous step. */
  dropFromPrev: number;
}

export interface UtmRow {
  source: string;
  medium: string;
  campaign: string;
  visitors: number;
  leads: number;
  purchases: number;
  revenue: number;
}

export interface ReferralRow {
  code: string;
  referredVisitors: number;
  referredPurchases: number;
}

export interface RecentLead {
  id: string;
  email: string | null;
  status: LeadStatus;
  goal: string | null;
  source: string | null;
  campaign: string | null;
  referred_by: string | null;
  amount: number | null;
  created_at: string;
}
