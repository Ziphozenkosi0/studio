'use client';
import { FirebaseProvider, initializeFirebase } from '.';

const { firebaseApp, auth, firestore } = initializeFirebase();

export const FirebaseClientProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  return (
    <FirebaseProvider
      firebaseApp={firebaseApp}
      auth={auth}
      firestore={firestore}
    >
      {children}
    </FirebaseProvider>
  );
};
