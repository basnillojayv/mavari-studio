import Script from "next/script";

import { publicEnvironment } from "@/lib/env";

/**
 * Google Analytics 4, loaded only in production and only when a measurement ID
 * is configured. Consent defaults to denied (privacy-first); a consent UI must
 * grant `analytics_storage` before data is collected (pre-launch requirement,
 * KNOWN_ISSUES.md). Vercel Analytics can be added with @vercel/analytics.
 */
export function Analytics() {
  const measurementId = publicEnvironment.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  if (process.env.NODE_ENV !== "production" || !measurementId) {
    return null;
  }

  return (
    <>
      <Script id="ga-consent-default" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          var savedConsent = window.localStorage.getItem('mavari:analytics-consent');
          gtag('consent', 'default', {
            analytics_storage: savedConsent === 'granted' ? 'granted' : 'denied'
          });
        `}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="afterInteractive"
      />
      <Script id="ga-init" strategy="afterInteractive">
        {`
          gtag('js', new Date());
          gtag('config', '${measurementId}', { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}
