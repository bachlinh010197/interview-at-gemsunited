'use client';

import Script from 'next/script';
import { analyticsConfig } from '@/lib/analytics/config';

export function Ga4() {
  if (!analyticsConfig.ga4.enabled) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${analyticsConfig.ga4.id}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${analyticsConfig.ga4.id}',{page_path:window.location.pathname});`}
      </Script>
    </>
  );
}
