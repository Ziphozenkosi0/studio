'use client';
import { useState, useEffect } from 'react';
import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import { useAuthContext } from './provider';

export const useAuth = () => {
  const auth = useAuthContext();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth) {
      // Firebase might not be initialized yet.
      // We'll rely on a later re-render once it is.
      setLoading(false); // Set loading to false if auth is not available.
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [auth]);

  const signUpWithEmail = async (
    email: string,
    password: string,
    displayName: string
  ) => {
    if (!auth) throw new Error('Firebase Auth not initialized');
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    await updateProfile(userCredential.user, { displayName });
    // Manually update the user state as onAuthStateChanged might be delayed
    setUser(userCredential.user);
    return userCredential;
  };

  const signInWithEmail = async (email: string, password: string) => {
    if (!auth) throw new Error('Firebase Auth not initialized');
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );
    setUser(userCredential.user);
    return userCredential;
  };

  const signOut = async () => {
    if (!auth) throw new Error('Firebase Auth not initialized');
    await firebaseSignOut(auth);
    setUser(null);
  };

  return {
    user,
    loading,
    signUpWithEmail,
    signInWithEmail,
    signOut,
  };
};
