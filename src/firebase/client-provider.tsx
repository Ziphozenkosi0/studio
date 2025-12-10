'use client';
import { FirebaseProvider, initializeFirebase } from '.';

// This ensures that Firebase is only initialized once on the client
// and that the instance is reused across the app.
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
