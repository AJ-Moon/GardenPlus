"use client";

import { useEffect } from "react";
import Script from "next/script";
import { trackLead } from "@/lib/analytics";

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

/**
 * Site-wide lead tracking. One delegated listener records clicks on any
 * WhatsApp, tel: or mailto: link (header, footer, floating button, CTAs), so
 * no component needs its own handler. Loads GA4 only when the measurement ID
 * env var is set in Vercel.
 */
export function LeadTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) {
        const { inquiryCategory, inquiryEntry } = link.dataset;
        trackLead("click_whatsapp", {
          ...(inquiryCategory ? { category: inquiryCategory } : {}),
          ...(inquiryEntry ? { entry_point: inquiryEntry } : {}),
        });
      } else if (href.startsWith("tel:")) {
        trackLead("click_call");
      } else if (href.startsWith("mailto:")) {
        trackLead("click_email");
      }
    };
    document.addEventListener("click", onClick);
    return () =>
      document.removeEventListener("click", onClick);
  }, []);

  if (!GA_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
