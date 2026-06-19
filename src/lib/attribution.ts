"use client";

import type { Attribution } from "./types";

/**
 * Captures and persists UTM + referral attribution in the browser so it can
 * be sent with the lead and analytics events through the whole funnel.
 *
 * Strategy: last-touch for UTM campaigns (the ad that drove the latest visit
 * is what matters for CAC), first-touch for referral code and landing context.
 */
const STORAGE_KEY = "pf_attr";

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
] as const;

export function getStoredAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Attribution) : {};
  } catch {
    return {};
  }
}

function save(attr: Attribution) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(attr));
  } catch {
    /* storage unavailable (private mode) — ignore */
  }
}

/**
 * Reads UTM/ref params from the current URL and merges them into stored
 * attribution. Call once on landing. Returns the resulting attribution.
 */
export function captureAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  const stored = getStoredAttribution();
  const next: Attribution = { ...stored };

  // Last-touch UTM: overwrite when a campaign param is present this visit.
  const incoming: Partial<Attribution> = {};
  for (const key of UTM_KEYS) {
    const v = params.get(key);
    if (v) incoming[key] = v;
  }
  if (Object.keys(incoming).length > 0) {
    Object.assign(next, incoming);
  }

  // First-touch landing context + referral code.
  const ref = params.get("ref") || params.get("referral");
  if (ref && !next.referred_by) next.referred_by = ref;
  if (!next.landing_path) next.landing_path = window.location.pathname;
  if (next.referrer === undefined) {
    next.referrer = document.referrer || "(direct)";
  }

  save(next);
  return next;
}
