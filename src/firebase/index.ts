'use client';
import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';

export interface FirebaseConfig {
  apiKey?: string;
  authDomain?: string;
  projectId?: string;
  storageBucket?: string;
  messagingSenderId?: string;
  appId?: string;
}

const firebaseConfig: FirebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Immediately-invoked function to initialize Firebase and export the instances.
const { firebaseApp, auth, firestore, isConfigValid } = (() => {
  let app: FirebaseApp | null = null;
  let authInstance: Auth | null = null;
  let firestoreInstance: Firestore | null = null;
  let configIsValid = false;

  if (firebaseConfig.apiKey && !firebaseConfig.apiKey.includes('your-api-key')) {
    configIsValid = true;
    if (getApps().length === 0) {
      app = initializeApp(firebaseConfig as any);
    } else {
      app = getApps()[0];
    }
    authInstance = getAuth(app);
    firestoreInstance = getFirestore(app);
  } else {
    console.error('Firebase API key is missing or invalid. Please check your .env file and ensure NEXT_PUBLIC_FIREBASE_API_KEY is set correctly.');
  }

  return { 
    firebaseApp: app, 
    auth: authInstance, 
    firestore: firestoreInstance, 
    isConfigValid: configIsValid 
  };
})();

export { firebaseApp, auth, firestore, isConfigValid };

// Re-exporting providers and hooks
export * from './provider';
export * from './use-auth';
