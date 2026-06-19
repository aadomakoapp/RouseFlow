/**
 * Aggregates raw leads into the numbers shown on the admin dashboard:
 * totals, conversion rates, funnel drop-off by quiz step, UTM breakdown,
 * referral performance, and a recent-signups table. Server-only.
 */
import { steps } from "@content/quiz";
import { pricing } from "@content/pricing";
import type {
  DashboardStats,
  FunnelStep,
  Lead,
  RecentLead,
  ReferralRow,
  UtmRow,
} from "./types";

const STATUS_RANK: Record<Lead["status"], number> = {
  started: 1,
  lead: 2,
  checkout: 3,
  purchased: 4,
};

function pct(part: number, whole: number): number {
  if (whole <= 0) return 0;
  return Math.round((part / whole) * 1000) / 10; // one decimal place
}

export function computeStats(
  leads: Lead[],
  usingFileStore: boolean,
): DashboardStats {
  const started = leads.length;
  const leadCount = leads.filter(
    (l) => l.email || STATUS_RANK[l.status] >= STATUS_RANK.lead,
  ).length;
  const checkouts = leads.filter(
    (l) => STATUS_RANK[l.status] >= STATUS_RANK.checkout,
  ).length;
  const purchases = leads.filter((l) => l.status === "purchased");
  const revenueCents = purchases.reduce((sum, l) => sum + (l.amount ?? 0), 0);

  // ---- Funnel drop-off by quiz step ----
  const funnel: FunnelStep[] = steps.map((step, index) => {
    const reached = leads.filter((l) => l.max_step >= index).length;
    return {
      index,
      id: step.id,
      label: step.reportLabel,
      reached,
      pctOfStart: pct(reached, started),
      dropFromPrev: 0, // filled below
    };
  });
  for (let i = 1; i < funnel.length; i++) {
    const prev = funnel[i - 1].reached;
    const cur = funnel[i].reached;
    funnel[i].dropFromPrev = prev > 0 ? pct(prev - cur, prev) : 0;
  }

  // ---- UTM breakdown ----
  const utmMap = new Map<string, UtmRow>();
  for (const l of leads) {
    const source = l.utm_source || "(direct)";
    const medium = l.utm_medium || "(none)";
    const campaign = l.utm_campaign || "(none)";
    const key = `${source}|${medium}|${campaign}`;
    const row =
      utmMap.get(key) ??
      { source, medium, campaign, visitors: 0, leads: 0, purchases: 0, revenue: 0 };
    row.visitors += 1;
    if (l.email || STATUS_RANK[l.status] >= STATUS_RANK.lead) row.leads += 1;
    if (l.status === "purchased") {
      row.purchases += 1;
      row.revenue += (l.amount ?? 0) / 100;
    }
    utmMap.set(key, row);
  }
  const utm = [...utmMap.values()].sort((a, b) => b.visitors - a.visitors);

  // ---- Referrals ----
  const refMap = new Map<string, ReferralRow>();
  for (const l of leads) {
    if (!l.referred_by) continue;
    const row =
      refMap.get(l.referred_by) ??
      { code: l.referred_by, referredVisitors: 0, referredPurchases: 0 };
    row.referredVisitors += 1;
    if (l.status === "purchased") row.referredPurchases += 1;
    refMap.set(l.referred_by, row);
  }
  const referrals = [...refMap.values()].sort(
    (a, b) => b.referredVisitors - a.referredVisitors,
  );

  // ---- Recent signups ----
  const recent: RecentLead[] = leads.slice(0, 50).map((l) => ({
    id: l.id,
    email: l.email,
    status: l.status,
    goal: l.goal,
    source: l.utm_source,
    campaign: l.utm_campaign,
    referred_by: l.referred_by,
    amount: l.amount,
    created_at: l.created_at,
  }));

  return {
    generatedAt: new Date().toISOString(),
    usingFileStore,
    totals: {
      started,
      leads: leadCount,
      checkouts,
      purchases: purchases.length,
      revenue: Math.round((revenueCents / 100) * 100) / 100,
      currency: pricing.currency.toUpperCase(),
    },
    rates: {
      quizToLead: pct(leadCount, started),
      leadToPurchase: pct(purchases.length, leadCount),
      overall: pct(purchases.length, started),
    },
    funnel,
    utm,
    referrals,
    recent,
  };
}
