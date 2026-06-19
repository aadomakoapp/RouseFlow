"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getConsent, setConsent } from "@/lib/analytics";
import { cookieConsent as copy } from "@content/site";

/**
 * GDPR-style consent banner. Analytics scripts (Meta Pixel, GA4) load only
 * after "Accept". Choice is remembered in localStorage.
 */
export default function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(getConsent() === "unset");
  }, []);

  if (!show) return null;

  const choose = (value: "granted" | "denied") => {
    setConsent(value);
    setShow(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-2xl animate-fade-up"
    >
      <div className="card flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:gap-4 sm:p-5">
        <p className="text-sm text-ink-soft">
          {copy.message}{" "}
          <Link href={copy.privacyHref} className="font-medium text-sage-700 underline">
            Privacy Policy
          </Link>
        </p>
        <div className="flex shrink-0 gap-2">
          <button onClick={() => choose("denied")} className="btn-secondary px-4 py-2 text-sm">
            {copy.decline}
          </button>
          <button onClick={() => choose("granted")} className="btn-primary px-5 py-2 text-sm">
            {copy.accept}
          </button>
        </div>
      </div>
    </div>
  );
}
