"use client";

import { getStoredAttribution } from "./attribution";

/**
 * Analytics event layer for Meta Pixel + GA4.
 *
 * The base scripts are injected by <Analytics /> only after cookie consent is
 * granted. These helpers are safe to call anytime — they no-op until the
 * relevant library is present on window.
 */

// Meta standard + custom event names used across the funnel.
export const PixelEvent = {
  PageView: "PageView",
  ViewContent: "ViewContent",
  StartQuiz: "StartQuiz", // custom
  CompleteQuiz: "CompleteQuiz", // custom
  Lead: "Lead",
  InitiateCheckout: "InitiateCheckout",
  Purchase: "Purchase",
} as const;
export type PixelEventName = (typeof PixelEvent)[keyof typeof PixelEvent];

const STANDARD_EVENTS = new Set<string>([
  PixelEvent.PageView,
  PixelEvent.ViewContent,
  PixelEvent.Lead,
  PixelEvent.InitiateCheckout,
  PixelEvent.Purchase,
]);

// ---- Consent ---------------------------------------------------------------
const CONSENT_KEY = "pf_consent";
export type Consent = "granted" | "denied" | "unset";

export function getConsent(): Consent {
  if (typeof window === "undefined") return "unset";
  try {
    return (window.localStorage.getItem(CONSENT_KEY) as Consent) || "unset";
  } catch {
    return "unset";
  }
}

export function setConsent(value: Exclude<Consent, "unset">) {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    /* ignore */
  }
  // Let <Analytics /> react and inject/skip the scripts.
  window.dispatchEvent(new CustomEvent("pf-consent-change", { detail: value }));
}

export function hasConsent(): boolean {
  return getConsent() === "granted";
}

// ---- Globals injected by the vendor scripts --------------------------------
declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/** UTM context attached to every event for in-platform reporting. */
function attributionParams(): Record<string, string> {
  const a = getStoredAttribution();
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(a)) {
    if (v) out[k] = String(v);
  }
  return out;
}

/**
 * Fire an event to Meta Pixel and GA4 at once.
 * `name` may be a Meta standard event, a custom event, or any GA4 event name.
 */
export function track(
  name: PixelEventName | string,
  params: Record<string, unknown> = {},
) {
  if (typeof window === "undefined") return;
  const payload = { ...attributionParams(), ...params };

  // Meta Pixel
  if (typeof window.fbq === "function") {
    if (STANDARD_EVENTS.has(name)) {
      window.fbq("track", name, payload);
    } else {
      window.fbq("trackCustom", name, payload);
    }
  }

  // GA4
  if (typeof window.gtag === "function") {
    window.gtag("event", name, payload);
  }
}

export function pageView() {
  track(PixelEvent.PageView);
}
