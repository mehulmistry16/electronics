'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';

interface RouteGuardProps {
  children: React.ReactNode;
  require: 'auth' | 'admin' | 'user';
}

export default function RouteGuard({ children, require }: RouteGuardProps) {
  const { user, isAdmin, loading } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    if (!user) {
      router.replace('/login');
      return;
    }
    if (require === 'admin' && !isAdmin) {
      router.replace('/');
      return;
    }
    if (require === 'user' && isAdmin) {
      router.replace('/admin');
    }
  }, [user, isAdmin, loading, require, router]);

  const allowed =
    !!user &&
    (require === 'auth' ||
      (require === 'admin' && isAdmin) ||
      (require === 'user' && !isAdmin));

  if (loading || !allowed) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary-600" />
      </div>
    );
  }

  return <>{children}</>;
}
