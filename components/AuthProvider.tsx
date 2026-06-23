'use client';

import { useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, db } from '@/lib/firebase';
import { useAuthStore } from '@/store/useAuthStore';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { AppUser } from '@/types/product';

function setAuthCookies(isSignedIn: boolean, isAdmin: boolean) {
  if (typeof document === 'undefined') return;
  const maxAge = 60 * 60 * 24 * 7;
  if (isSignedIn) {
    document.cookie = `auth-session=1; path=/; max-age=${maxAge}; samesite=lax`;
    document.cookie = `user-role=${isAdmin ? 'admin' : 'user'}; path=/; max-age=${maxAge}; samesite=lax`;
  } else {
    document.cookie = 'auth-session=; path=/; max-age=0';
    document.cookie = 'user-role=; path=/; max-age=0';
  }
}

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const { setUser, setLoading, setIsAdmin, setProfile } = useAuthStore();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);

      if (user) {
        try {
          const userRef = doc(db, 'users', user.uid);
          let userSnap = await getDoc(userRef);

          if (!userSnap.exists()) {
            await setDoc(userRef, {
              name: user.displayName || 'User',
              email: user.email,
              isAdmin: false,
              createdAt: new Date().toISOString(),
            });
            userSnap = await getDoc(userRef);
          }

          const data = userSnap.data() || {};
          const isAdmin = data.isAdmin === true;
          const profile: AppUser = {
            uid: user.uid,
            name: data.name || user.displayName || 'User',
            email: data.email || user.email || '',
            isAdmin,
            phone: data.phone || '',
            address: data.address || '',
            photoURL: user.photoURL || data.photoURL || '',
            createdAt: data.createdAt,
          };
          setProfile(profile);
          setIsAdmin(isAdmin);
          setAuthCookies(true, isAdmin);
        } catch (error) {
          console.error('Error fetching user data:', error);
          setIsAdmin(false);
          setAuthCookies(true, false);
        }
      } else {
        setProfile(null);
        setIsAdmin(false);
        setAuthCookies(false, false);
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, [setUser, setLoading, setIsAdmin, setProfile]);

  return <>{children}</>;
}
