'use client';

import { useState } from 'react';
import { createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth, db } from '@/lib/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { Chrome, Mail, Lock, User } from 'lucide-react';

export default function SignupPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleEmailSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);

      await setDoc(doc(db, 'users', userCredential.user.uid), {
        name,
        email,
        isAdmin: false,
        createdAt: new Date().toISOString(),
      });

      toast.success('Account created successfully!');
      router.push('/');
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setLoading(true);
    const provider = new GoogleAuthProvider();

    try {
      const result = await signInWithPopup(auth, provider);

      await setDoc(doc(db, 'users', result.user.uid), {
        name: result.user.displayName || 'User',
        email: result.user.email,
        isAdmin: false,
        createdAt: new Date().toISOString(),
      }, { merge: true });

      toast.success('Account created successfully!');
      router.push('/');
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
          <h1 className="text-4xl font-bold mb-4 tracking-tight">Join ElectroStore</h1>
          <p className="text-indigo-100 text-lg leading-relaxed">
            Create an account to shop smart with AI-powered recommendations tailored to you.
          </p>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center py-12 px-4 sm:px-8 bg-surface">
        <div className="max-w-md w-full">
          <div className="card p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-1">Create account</h2>
            <p className="text-sm text-slate-500 mb-6">
              Already have one? <Link href="/login" className="text-primary-600 font-medium">Sign in</Link>
            </p>

            <form className="space-y-5" onSubmit={handleEmailSignup}>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1.5">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input id="name" type="text" required value={name} onChange={(e) => setName(e.target.value)} className="input-field !pl-11" />
                </div>
              </div>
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
                {loading ? 'Creating account...' : 'Create account'}
              </button>
            </form>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200" /></div>
              <div className="relative flex justify-center text-xs"><span className="px-3 bg-white text-slate-400">or</span></div>
            </div>

            <button onClick={handleGoogleSignup} disabled={loading} className="btn-secondary w-full disabled:opacity-50">
              <Chrome className="h-5 w-5" />
              Continue with Google
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
