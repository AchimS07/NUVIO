import { getApp, getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { getStorage, type FirebaseStorage } from 'firebase/storage';

// Firebase web config is public (shipped to every browser), so it is safe to commit.
// Env vars override it if set. measurementId is optional: Analytics fetches it when missing.
const config = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY ?? 'AIzaSyACNp9BzaM5qCq8Us6qXZVIwXTd4eMmKoM',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ?? 'nuvio-d2ed6.firebaseapp.com',
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ?? 'nuvio-d2ed6',
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ?? 'nuvio-d2ed6.firebasestorage.app',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID ?? '1:870795888346:web:96aa8d2153381bdaa687e3',
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || undefined,
};

export const firebaseEnabled = Boolean(config.apiKey && config.projectId);

export function getFirebaseApp(): FirebaseApp | null {
  if (!firebaseEnabled) return null;
  return getApps().length ? getApp() : initializeApp(config);
}

export function getFirebase(): { db: Firestore; storage: FirebaseStorage } | null {
  const app = getFirebaseApp();
  if (!app) return null;
  return { db: getFirestore(app), storage: getStorage(app) };
}
