"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { GA4_ID, META_PIXEL_ID } from "@/lib/env";
import {
  type Consent,
  getConsent,
  pageView,
} from "@/lib/analytics";

/**
 * Loads the Meta Pixel + GA4 base scripts ONLY after the visitor grants cookie
 * consent (GDPR-friendly and required for Meta ad approval). Fires a PageView
 * on each client-side route change once loaded.
 */
export default function Analytics() {
  const [consent, setConsent] = useState<Consent>("unset");
  const pathname = usePathname();
  const firstLoad = useRef(true);

  // Sync consent on mount and whenever the banner changes it.
  useEffect(() => {
    setConsent(getConsent());
    const onChange = () => setConsent(getConsent());
    window.addEventListener("pf-consent-change", onChange);
    return () => window.removeEventListener("pf-consent-change", onChange);
  }, []);

  // SPA route-change PageViews (the base scripts fire the first one themselves).
  useEffect(() => {
    if (consent !== "granted") return;
    if (firstLoad.current) {
      firstLoad.current = false;
      return;
    }
    pageView();
  }, [pathname, consent]);

  if (consent !== "granted") return null;

  return (
    <>
      {META_PIXEL_ID && (
        <>
          <Script id="meta-pixel" strategy="afterInteractive">
            {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window,document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${META_PIXEL_ID}');fbq('track','PageView');`}
          </Script>
          <noscript>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              height="1"
              width="1"
              style={{ display: "none" }}
              alt=""
              src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
            />
          </noscript>
        </>
      )}

      {GA4_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
gtag('js',new Date());
gtag('config','${GA4_ID}',{anonymize_ip:true});`}
          </Script>
        </>
      )}
    </>
  );
}
