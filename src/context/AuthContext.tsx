import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  BOOTSTRAPPED_ADMIN_EMAIL,
  OperationType,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  testFirestoreConnection,
} from '../lib/firebase';
import { UserProfile } from '../types';

interface AuthContextValue {
  user: User | null;
  profile: UserProfile | null;
  authReady: boolean;
  isAdmin: boolean;
  signingIn: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<User | null>;
  signOut: () => Promise<void>;
  updateProfileFields: (fields: {
    displayName: string;
    whatsapp: string;
    companyName: string;
    location: string;
  }) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    void testFirestoreConnection();

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      setAuthError(null);

      if (!firebaseUser) {
        setProfile(null);
        setIsAdmin(false);
        setAuthReady(true);
        return;
      }

      try {
        // Check authoritative admin status
        const isBootstrappedAdmin =
          firebaseUser.emailVerified &&
          firebaseUser.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL;

        let hasAdminDoc = false;
        if (!isBootstrappedAdmin) {
          try {
            const adminSnap = await getDoc(doc(db, 'admins', firebaseUser.uid));
            hasAdminDoc = adminSnap.exists();
          } catch {
            hasAdminDoc = false;
          }
        }
        setIsAdmin(Boolean(isBootstrappedAdmin || hasAdminDoc));

        // Load or initialize user profile
        const userRef = doc(db, 'users', firebaseUser.uid);
        try {
          const userSnap = await getDoc(userRef);
          if (userSnap.exists()) {
            setProfile(userSnap.data() as UserProfile);
          } else if (firebaseUser.emailVerified && firebaseUser.email) {
            const newProfile: UserProfile = {
              uid: firebaseUser.uid,
              displayName: (firebaseUser.displayName || 'ZEVORA Client').slice(0, 120),
              email: firebaseUser.email.slice(0, 200),
              whatsapp: '',
              companyName: '',
              location: '',
            };
            await setDoc(userRef, {
              ...newProfile,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
            setProfile(newProfile);
          }
        } catch (err) {
          handleFirestoreError(err, OperationType.GET, `users/${firebaseUser.uid}`);
        }
      } catch (err) {
        console.error('Auth initialization error:', err);
      } finally {
        setAuthReady(true);
      }
    });

    return unsubscribe;
  }, []);

  const signInWithGoogle = async (): Promise<User | null> => {
    setSigningIn(true);
    setAuthError(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      return result.user;
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to complete Google sign-in.';
      setAuthError(message);
      return null;
    } finally {
      setSigningIn(false);
    }
  };

  const signOut = async (): Promise<void> => {
    await firebaseSignOut(auth);
  };

  const updateProfileFields = async (fields: {
    displayName: string;
    whatsapp: string;
    companyName: string;
    location: string;
  }): Promise<void> => {
    if (!user) throw new Error('Authentication required');
    const userRef = doc(db, 'users', user.uid);
    const sanitized = {
      displayName: fields.displayName.trim().slice(0, 120) || 'ZEVORA Client',
      whatsapp: fields.whatsapp.trim().slice(0, 40),
      companyName: fields.companyName.trim().slice(0, 150),
      location: fields.location.trim().slice(0, 120),
      updatedAt: serverTimestamp(),
    };
    try {
      await updateDoc(userRef, sanitized);
      setProfile((prev) =>
        prev
          ? { ...prev, ...sanitized }
          : {
              uid: user.uid,
              email: user.email || '',
              ...sanitized,
            }
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        authReady,
        isAdmin,
        signingIn,
        authError,
        signInWithGoogle,
        signOut,
        updateProfileFields,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
