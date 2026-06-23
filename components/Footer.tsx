import Link from 'next/link';
import { Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">E</span>
              </div>
              <span className="text-xl font-bold text-white">ElectroStore</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              India&apos;s smartest electronics store. AI-powered recommendations to find your perfect device.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/products" className="hover:text-white transition-colors">All Products</Link></li>
              <li><Link href="/products?category=laptop" className="hover:text-white transition-colors">Laptops</Link></li>
              <li><Link href="/products?category=phone" className="hover:text-white transition-colors">Phones</Link></li>
              <li><Link href="/products?category=tablet" className="hover:text-white transition-colors">Tablets</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Account</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/login" className="hover:text-white transition-colors">Login</Link></li>
              <li><Link href="/signup" className="hover:text-white transition-colors">Sign Up</Link></li>
              <li><Link href="/profile" className="hover:text-white transition-colors">Profile</Link></li>
              <li><Link href="/cart" className="hover:text-white transition-colors">Cart</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">AI Assistant</h4>
            <p className="text-sm text-slate-400 mb-3">
              Get personalized product recommendations powered by AI.
            </p>
            <Link
              href="/ai-assistant"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary-300 hover:text-white transition-colors"
            >
              <Sparkles className="h-4 w-4" />
              Try AI Assistant
            </Link>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} ElectroStore. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
