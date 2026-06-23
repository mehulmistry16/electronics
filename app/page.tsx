'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  ArrowRight,
  Loader2,
  Laptop,
  Smartphone,
  Tablet,
  Headphones,
  Truck,
  Shield,
  Zap,
  ChevronRight,
} from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { Product } from '@/types/product';

const categories = [
  { id: 'laptop', name: 'Laptops', icon: Laptop, color: 'from-blue-500 to-indigo-600' },
  { id: 'phone', name: 'Phones', icon: Smartphone, color: 'from-violet-500 to-purple-600' },
  { id: 'tablet', name: 'Tablets', icon: Tablet, color: 'from-cyan-500 to-blue-600' },
  { id: 'accessory', name: 'Accessories', icon: Headphones, color: 'from-amber-500 to-orange-600' },
];

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => setProducts(Array.isArray(data) ? data : []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  const featured = products.slice(0, 8);
  const deals = products.filter((p) => p.originalPrice && p.originalPrice > p.price).slice(0, 4);

  return (
    <div>
      <section className="mesh-hero text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur rounded-full text-sm font-medium mb-6 border border-white/20">
                <Sparkles className="h-4 w-4 text-indigo-200" />
                AI-Powered Electronics Store
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-6">
                Discover tech that fits your life.
              </h1>
              <p className="text-lg text-indigo-100 mb-8 max-w-lg leading-relaxed">
                Shop laptops, phones, tablets &amp; more. Let our AI assistant find the perfect match for your budget and needs.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/products" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary-700 font-semibold rounded-xl hover:bg-indigo-50 transition-colors shadow-lg shadow-black/10">
                  Browse Products <ArrowRight className="h-5 w-5" />
                </Link>
                <Link href="/ai-assistant" className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur border border-white/25 text-white font-semibold rounded-xl hover:bg-white/20 transition-colors">
                  <Sparkles className="h-5 w-5" /> Ask AI
                </Link>
              </div>
            </div>

            <div className="hidden lg:grid grid-cols-2 gap-4">
              {[
                { label: 'Products', value: products.length || '40+', sub: 'Across all categories' },
                { label: 'Categories', value: '4+', sub: 'Laptops to accessories' },
                { label: 'AI Powered', value: 'Smart', sub: 'Personalized picks' },
                { label: 'Delivery', value: 'Free', sub: 'Across India' },
              ].map((stat) => (
                <div key={stat.label} className="bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-5">
                  <p className="text-3xl font-bold">{stat.value}</p>
                  <p className="text-sm font-semibold text-white mt-1">{stat.label}</p>
                  <p className="text-xs text-indigo-200 mt-0.5">{stat.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap justify-center gap-6 md:gap-12 text-sm text-slate-600">
            {[
              { icon: Truck, text: 'Free Delivery' },
              { icon: Shield, text: 'Secure Checkout' },
              { icon: Zap, text: 'AI Recommendations' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-primary-600" />
                <span className="font-medium">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="section-title mb-8">Shop by Category</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((c) => {
            const Icon = c.icon;
            return (
              <Link
                key={c.id}
                href={`/products?category=${c.id}`}
                className="group card p-6 hover:shadow-card-hover hover:border-primary-100 transition-all"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <p className="font-semibold text-slate-900 group-hover:text-primary-600 transition-colors">{c.name}</p>
                <p className="text-sm text-slate-400 mt-1 flex items-center gap-1">
                  Explore <ChevronRight className="h-3 w-3" />
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {deals.length > 0 && (
        <section className="bg-gradient-to-r from-amber-50 to-orange-50 border-y border-amber-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-600">Hot Deals</span>
                <h2 className="section-title mt-1">Today&apos;s Best Offers</h2>
              </div>
              <Link href="/products" className="text-primary-600 hover:text-primary-700 font-medium text-sm flex items-center gap-1">
                View all <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {deals.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex items-center justify-between mb-8">
          <h2 className="section-title">Featured Products</h2>
          <Link href="/products" className="btn-secondary text-sm">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="card h-80 animate-pulse">
                <div className="h-52 bg-slate-100 rounded-t-2xl" />
                <div className="p-4 space-y-3">
                  <div className="h-3 bg-slate-100 rounded w-1/3" />
                  <div className="h-4 bg-slate-100 rounded w-3/4" />
                  <div className="h-5 bg-slate-100 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : featured.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="card text-center py-16">
            <p className="text-slate-500 text-lg">No products available yet</p>
            <p className="text-slate-400 mt-2">Run npm run seed to add sample products</p>
          </div>
        )}
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-600 via-primary-500 to-indigo-600 p-8 md:p-12 text-white">
          <div className="relative z-10 max-w-xl">
            <Sparkles className="h-8 w-8 text-indigo-200 mb-4" />
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Not sure what to buy?</h2>
            <p className="text-indigo-100 mb-6 leading-relaxed">
              Tell our AI what you need — &quot;Best laptop under ₹80,000&quot; or &quot;Apple phone with great camera&quot; — and get instant recommendations.
            </p>
            <Link href="/ai-assistant" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary-700 font-semibold rounded-xl hover:bg-indigo-50 transition-colors">
              Try AI Assistant <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white/10 rounded-full blur-2xl" />
        </div>
      </section>
    </div>
  );
}
