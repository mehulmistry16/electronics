'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Sparkles, Send, Loader2, Bot, Award, Scale, Lightbulb } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { Product } from '@/types/product';
import { formatPrice } from '@/lib/utils';
import toast from 'react-hot-toast';

interface AIResponse {
  answer: { summary: string; reasoning: string; comparison: string };
  matchingProducts: Product[];
  bestProduct: Product | null;
}

const examplePrompts = [
  'I want an Apple MacBook with 512GB SSD',
  'Best laptop for video editing under ₹80,000',
  'Gaming laptop with 16GB RAM and RTX graphics',
  "Best phone for photography under ₹50,000",
];

export default function AIAssistant() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AIResponse | null>(null);
  const [submittedQuery, setSubmittedQuery] = useState('');

  const runQuery = async (q: string) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    setLoading(true);
    setSubmittedQuery(trimmed);
    setResult(null);
    try {
      const res = await fetch('/api/ai-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: trimmed }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to get recommendations');
      setResult(data);
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runQuery(query);
  };

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit} className="card p-2 shadow-card-hover">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary-600 flex-shrink-0 ml-3" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Describe what you're looking for..."
            className="flex-1 py-3 px-2 text-base bg-transparent focus:outline-none text-slate-900 placeholder:text-slate-400"
          />
          <button
            type="submit"
            disabled={loading || !query.trim()}
            className="inline-flex items-center gap-2 px-5 py-3 bg-primary-600 text-white rounded-xl font-semibold hover:bg-primary-700 transition-colors disabled:bg-slate-200 disabled:text-slate-400"
          >
            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
            <span className="hidden sm:inline">Ask AI</span>
          </button>
        </div>
      </form>

      {!result && !loading && (
        <div className="flex flex-wrap gap-2.5 justify-center">
          {examplePrompts.map((p) => (
            <button
              key={p}
              onClick={() => {
                setQuery(p);
                runQuery(p);
              }}
              className="px-4 py-2 bg-white border border-slate-200 rounded-full text-sm text-slate-600 hover:border-primary-400 hover:text-primary-600 hover:bg-primary-50 transition-all"
            >
              {p}
            </button>
          ))}
        </div>
      )}

      {loading && (
        <div className="card p-10 text-center">
          <Loader2 className="h-10 w-10 animate-spin text-primary-600 mx-auto mb-4" />
          <p className="text-slate-600">Analyzing the catalogue for &quot;{submittedQuery}&quot;...</p>
        </div>
      )}

      {result && !loading && (
        <div className="space-y-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white px-6 py-4 flex items-center gap-3">
              <Bot className="h-6 w-6" />
              <div>
                <h2 className="font-semibold">AI Recommendation</h2>
                <p className="text-sm text-primary-100">for &quot;{submittedQuery}&quot;</p>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <p className="text-gray-800 text-lg">{result.answer.summary}</p>

              {result.bestProduct && (
                <div className="flex flex-col sm:flex-row gap-4 p-4 bg-primary-50 border border-primary-100 rounded-xl">
                  <div className="relative h-28 w-28 flex-shrink-0 bg-white rounded-lg overflow-hidden">
                    <Image
                      src={result.bestProduct.images?.[0] || '/placeholder-product.png'}
                      alt={result.bestProduct.name}
                      fill
                      className="object-contain p-2"
                      sizes="112px"
                    />
                  </div>
                  <div className="flex-1">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary-700 bg-primary-100 px-2 py-0.5 rounded-full mb-1.5">
                      <Award className="h-3 w-3" /> Best Match
                    </span>
                    <h3 className="text-lg font-bold text-gray-900">{result.bestProduct.name}</h3>
                    <p className="text-sm text-gray-500">{result.bestProduct.brand}</p>
                    <p className="text-xl font-bold text-gray-900 mt-1">{formatPrice(result.bestProduct.price)}</p>
                    <Link
                      href={`/products/${result.bestProduct.id}`}
                      className="inline-block mt-2 text-sm font-medium text-primary-600 hover:text-primary-700"
                    >
                      View details →
                    </Link>
                  </div>
                </div>
              )}

              {result.answer.reasoning && (
                <div>
                  <h4 className="flex items-center gap-2 font-semibold text-gray-900 mb-1.5">
                    <Lightbulb className="h-5 w-5 text-amber-500" /> Why it&apos;s recommended
                  </h4>
                  <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">{result.answer.reasoning}</p>
                </div>
              )}

              {result.answer.comparison && (
                <div>
                  <h4 className="flex items-center gap-2 font-semibold text-gray-900 mb-1.5">
                    <Scale className="h-5 w-5 text-primary-500" /> Comparison
                  </h4>
                  <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">{result.answer.comparison}</p>
                </div>
              )}
            </div>
          </div>

          {result.matchingProducts.length > 0 ? (
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Matching Products ({result.matchingProducts.length})
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {result.matchingProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center">
              <p className="text-gray-500">No matching products found. Try a different request.</p>
            </div>
          )}

          <div className="text-center">
            <button
              onClick={() => {
                setResult(null);
                setQuery('');
              }}
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              Ask another question
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
