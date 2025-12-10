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

let firebaseApp: FirebaseApp | null = null;
let auth: Auth | null = null;
let firestore: Firestore | null = null;
let isConfigValid = false;

function initializeFirebase() {
  if (firebaseConfig.apiKey && !firebaseConfig.apiKey.includes('your-api-key')) {
    isConfigValid = true;
    if (getApps().length === 0) {
      firebaseApp = initializeApp(firebaseConfig as any);
    } else {
      firebaseApp = getApps()[0];
    }
    auth = getAuth(firebaseApp);
    firestore = getFirestore(firebaseApp);
  } else {
     console.error('Firebase API key is missing or invalid. Please check your .env file and ensure NEXT_PUBLIC_FIREBASE_API_KEY is set correctly.');
  }


  return { firebaseApp, auth, firestore, isConfigValid };
}

// Call initialization after everything is defined
initializeFirebase();

export { initializeFirebase, firebaseApp, auth, firestore, isConfigValid };
export * from './provider';
export * from './use-auth';
