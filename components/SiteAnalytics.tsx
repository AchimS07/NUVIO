'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { hasAnalyticsConsent, startMonitoring, trackPageView } from '@/lib/analytics';

// Renders nothing. Starts Firebase monitoring for visitors who already accepted, and logs App Router navigations.
export default function SiteAnalytics() {
  const pathname = usePathname();

  useEffect(() => {
    if (!hasAnalyticsConsent()) return;
    startMonitoring().then(() => trackPageView(pathname));
  }, [pathname]);

  return null;
}
