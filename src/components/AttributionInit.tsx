"use client";

import { useEffect } from "react";
import { captureAttribution } from "@/lib/attribution";

/**
 * Captures UTM + referral params on first landing, site-wide. Renders nothing.
 */
export default function AttributionInit() {
  useEffect(() => {
    captureAttribution();
  }, []);
  return null;
}
