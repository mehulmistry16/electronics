'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ShoppingCart,
  LogOut,
  Search,
  Sparkles,
  LayoutDashboard,
  User as UserIcon,
  Menu,
  X,
} from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';
import { useCartStore } from '@/store/useCartStore';
import { auth } from '@/lib/firebase';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

export default function Navbar() {
  const { user, isAdmin } = useAuthStore();
  const totalItems = useCartStore((state) => state.getTotalItems());
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      toast.success('Signed out successfully');
      router.push('/login');
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = search.trim();
    router.push(q ? `/products?search=${encodeURIComponent(q)}` : '/products');
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-slate-100 shadow-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-16 gap-4 lg:gap-6">
          <Link href={isAdmin ? '/admin' : '/'} className="flex items-center gap-2.5 flex-shrink-0">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center shadow-sm">
              <span className="text-white font-bold text-lg">E</span>
            </div>
            <span className="text-lg font-bold text-slate-900 hidden sm:block tracking-tight">
              Electro<span className="text-primary-600">Store</span>
            </span>
          </Link>

          {!isAdmin && (
            <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl">
              <div className="relative w-full">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search laptops, phones, tablets..."
                  className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400 focus:bg-white transition-all"
                />
              </div>
            </form>
          )}

          <div className="hidden md:flex items-center gap-2 ml-auto">
            {isAdmin ? (
              <Link href="/admin" className="btn-primary text-sm !py-2 !px-4">
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </Link>
            ) : (
              <>
                <Link
                  href="/products"
                  className="px-3 py-2 text-sm font-medium text-slate-600 hover:text-primary-600 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  Products
                </Link>
                <Link
                  href="/ai-assistant"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-primary-600 to-primary-500 rounded-full hover:shadow-md hover:shadow-primary-500/25 transition-all"
                >
                  <Sparkles className="h-4 w-4" />
                  AI Assistant
                </Link>
                {user && (
                  <Link href="/cart" className="relative p-2.5 rounded-xl hover:bg-slate-50 transition-colors">
                    <ShoppingCart className="h-5 w-5 text-slate-600" />
                    {totalItems > 0 && (
                      <span className="absolute top-1 right-1 bg-primary-600 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                        {totalItems}
                      </span>
                    )}
                  </Link>
                )}
              </>
            )}

            {user ? (
              <>
                <Link
                  href={isAdmin ? '/admin/profile' : '/profile'}
                  className="p-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  <UserIcon className="h-5 w-5 text-slate-600" />
                </Link>
                <button
                  onClick={handleSignOut}
                  className="p-2.5 rounded-xl hover:bg-red-50 transition-colors"
                  title="Sign out"
                >
                  <LogOut className="h-5 w-5 text-slate-500 hover:text-red-500" />
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="px-3 py-2 text-sm font-medium text-slate-600 hover:text-primary-600">
                  Login
                </Link>
                <Link href="/signup" className="btn-primary text-sm !py-2 !px-4">
                  Sign Up
                </Link>
              </>
            )}
          </div>

          <button
            className="md:hidden p-2 rounded-xl hover:bg-slate-50 ml-auto"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-6 w-6 text-slate-700" /> : <Menu className="h-6 w-6 text-slate-700" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden py-4 space-y-3 border-t border-slate-100">
            {!isAdmin && (
              <form onSubmit={handleSearch} className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products..."
                  className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                />
              </form>
            )}
            <div className="flex flex-col gap-1">
              {isAdmin ? (
                <Link href="/admin" onClick={() => setMobileOpen(false)} className="px-3 py-2.5 rounded-xl hover:bg-slate-50 font-medium text-slate-700">
                  Dashboard
                </Link>
              ) : (
                <>
                  <Link href="/products" onClick={() => setMobileOpen(false)} className="px-3 py-2.5 rounded-xl hover:bg-slate-50 font-medium text-slate-700">Products</Link>
                  <Link href="/ai-assistant" onClick={() => setMobileOpen(false)} className="px-3 py-2.5 rounded-xl hover:bg-primary-50 font-medium text-primary-600">AI Assistant</Link>
                  {user && <Link href="/cart" onClick={() => setMobileOpen(false)} className="px-3 py-2.5 rounded-xl hover:bg-slate-50 font-medium text-slate-700">Cart ({totalItems})</Link>}
                </>
              )}
              {user ? (
                <>
                  <Link href={isAdmin ? '/admin/profile' : '/profile'} onClick={() => setMobileOpen(false)} className="px-3 py-2.5 rounded-xl hover:bg-slate-50 font-medium text-slate-700">Profile</Link>
                  <button onClick={() => { setMobileOpen(false); handleSignOut(); }} className="text-left px-3 py-2.5 rounded-xl hover:bg-red-50 font-medium text-red-600">Sign out</button>
                </>
              ) : (
                <>
                  <Link href="/login" onClick={() => setMobileOpen(false)} className="px-3 py-2.5 rounded-xl hover:bg-slate-50 font-medium text-slate-700">Login</Link>
                  <Link href="/signup" onClick={() => setMobileOpen(false)} className="px-3 py-2.5 rounded-xl hover:bg-primary-50 font-medium text-primary-600">Sign Up</Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
