'use client';

import { Bot, Sparkles } from 'lucide-react';
import RouteGuard from '@/components/RouteGuard';
import AIAssistant from '@/components/AIAssistant';

export default function AIAssistantPage() {
  return (
    <RouteGuard require="user">
      <div className="min-h-[calc(100vh-4rem)] bg-surface">
        <div className="bg-gradient-to-b from-primary-50 to-surface border-b border-primary-100">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl mb-5 shadow-lg shadow-primary-500/20">
              <Bot className="h-8 w-8 text-white" />
            </div>
            <h1 className="section-title mb-3">AI Product Assistant</h1>
            <p className="text-slate-500 max-w-xl mx-auto leading-relaxed">
              Describe what you need in plain English. I&apos;ll search our catalogue and recommend the best products with reasoning.
            </p>
            <div className="inline-flex items-center gap-1.5 mt-4 px-3 py-1 bg-primary-100 text-primary-700 text-xs font-semibold rounded-full">
              <Sparkles className="h-3.5 w-3.5" /> Powered by AI
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <AIAssistant />
        </div>
      </div>
    </RouteGuard>
  );
}
