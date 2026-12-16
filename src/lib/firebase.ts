import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyBDdlUDvGB6fMz0qiIywufpfqIU8KhPik0',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'aodaivietnam-2a62f.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'aodaivietnam-2a62f',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'aodaivietnam-2a62f.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '269598135922',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:269598135922:web:799ef190e5fa78cc6114eb',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-108KF0SKL6',
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId
);

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;
