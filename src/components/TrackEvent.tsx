"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

/** Fires a single analytics event when mounted (e.g. ViewContent on a page). */
export default function TrackEvent({
  event,
  params,
}: {
  event: string;
  params?: Record<string, unknown>;
}) {
  useEffect(() => {
    track(event, params);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}
