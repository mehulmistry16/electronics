import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_KEY
  ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY)
  : null;

export function initAdmin() {
  if (getApps().length === 0 && serviceAccount) {
    initializeApp({
      credential: cert(serviceAccount),
    });
  }
}

export function getAdminFirestore() {
  initAdmin();
  return getFirestore();
}
