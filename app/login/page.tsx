'use client';

import { Suspense, useState } from 'react';
import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth, db } from '@/lib/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { Chrome, Mail, Lock } from 'lucide-react';

function LoginContent() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  const redirectAfterLogin = async (uid: string) => {
    const redirect = searchParams.get('redirect');
    let isAdmin = false;
    try {
      const snap = await getDoc(doc(db, 'users', uid));
      isAdmin = snap.exists() && snap.data().isAdmin === true;
    } catch {}

    const maxAge = 60 * 60 * 24 * 7;
    document.cookie = `auth-session=1; path=/; max-age=${maxAge}; samesite=lax`;
    document.cookie = `user-role=${isAdmin ? 'admin' : 'user'}; path=/; max-age=${maxAge}; samesite=lax`;

    if (isAdmin) {
      router.replace('/admin');
    } else if (redirect && !redirect.startsWith('/admin')) {
      router.replace(redirect);
    } else {
      router.replace('/');
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      toast.success('Login successful!');
      await redirectAfterLogin(cred.user.uid);
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    const provider = new GoogleAuthProvider();

    try {
      const cred = await signInWithPopup(auth, provider);
      toast.success('Login successful!');
      await redirectAfterLogin(cred.user.uid);
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex">
      <div className="hidden lg:flex lg:w-1/2 mesh-hero items-center justify-center p-12">
        <div className="max-w-md text-white">
          <div className="w-14 h-14 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center mb-6">
            <span className="text-2xl font-bold">E</span>
          </div>
          <h1 className="text-4xl font-bold mb-4 tracking-tight">Welcome back</h1>
          <p className="text-indigo-100 text-lg leading-relaxed">
            Sign in to browse products, use the AI assistant, and manage your cart.
          </p>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center py-12 px-4 sm:px-8 bg-surface">
        <div className="max-w-md w-full">
          <div className="lg:hidden text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-900">Sign in</h2>
          </div>

          <div className="card p-8">
            <h2 className="hidden lg:block text-2xl font-bold text-slate-900 mb-1">Sign in</h2>
            <p className="hidden lg:block text-sm text-slate-500 mb-6">
              Or <Link href="/signup" className="text-primary-600 font-medium hover:text-primary-700">create an account</Link>
            </p>

            <form className="space-y-5" onSubmit={handleEmailLogin}>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="input-field !pl-11" />
                </div>
              </div>
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1.5">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="input-field !pl-11" />
                </div>
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-50">
                {loading ? 'Signing in...' : 'Sign in'}
              </button>
            </form>


            <p className="lg:hidden text-center text-sm text-slate-500 mt-6">
              No account? <Link href="/signup" className="text-primary-600 font-medium">Sign up</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <LoginContent />
    </Suspense>
  );
}
