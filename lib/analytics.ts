import { getAnalytics, isSupported, logEvent, type Analytics } from 'firebase/analytics';
import { getPerformance } from 'firebase/performance';
import { firebaseEnabled, getFirebaseApp } from './firebase';

export const CONSENT_STORAGE_KEY = 'nuvio-cookie-consent';

let started: Promise<void> | null = null;
let analytics: Analytics | null = null;
// Firebase logs the first page_view itself on init, so only later route changes are logged manually.
let lastPath: string | null = null;

export function hasAnalyticsConsent(): boolean {
  try {
    return localStorage.getItem(CONSENT_STORAGE_KEY) === 'accepted';
  } catch {
    return false;
  }
}

// Loads Firebase Analytics and Performance Monitoring once, and only after the visitor accepts the cookie banner.
export function startMonitoring(): Promise<void> {
  if (!firebaseEnabled || typeof window === 'undefined') return Promise.resolve();
  if (!started) {
    started = (async () => {
      const app = getFirebaseApp();
      if (!app) return;
      try {
        getPerformance(app);
      } catch {
        // Performance Monitoring is unavailable in this browser; keep going with Analytics.
      }
      if (await isSupported()) {
        analytics = getAnalytics(app);
        lastPath = window.location.pathname;
      }
    })();
  }
  return started;
}

export function trackPageView(path: string): void {
  if (!analytics || path === lastPath) return;
  lastPath = path;
  logEvent(analytics, 'page_view', {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });
}
