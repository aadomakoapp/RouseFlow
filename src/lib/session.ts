"use client";

/**
 * A stable per-visitor session id used as the lead's primary key, so a
 * visitor's quiz answers, email and purchase all attach to one row.
 */
const KEY = "pf_sid";

export function getSessionId(): string {
  if (typeof window === "undefined") return "";
  try {
    let id = window.localStorage.getItem(KEY);
    if (!id) {
      id = newId();
      window.localStorage.setItem(KEY, id);
    }
    return id;
  } catch {
    // Storage blocked — fall back to an ephemeral id for this page view.
    return newId();
  }
}

function newId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `pf_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}
