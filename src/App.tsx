/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { ComicViewer } from './components/ComicViewer';
import { TaxRelaySimulator } from './components/TaxRelaySimulator';
import { ComicPosterGrid } from './components/ComicPosterGrid';
import { KnowledgeBase } from './components/KnowledgeBase';
import { Sparkles, Heart, Landmark, BookOpen } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'comic' | 'simulator' | 'poster' | 'faq'>('comic');

  return (
    <div className="min-h-screen bg-stone-100/60 text-stone-900 flex flex-col font-sans selection:bg-amber-200">
      {/* Top Header */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeTab === 'comic' && (
          <ComicViewer onOpenSimulator={() => setActiveTab('simulator')} />
        )}

        {activeTab === 'simulator' && (
          <TaxRelaySimulator />
        )}

        {activeTab === 'poster' && (
          <ComicPosterGrid />
        )}

        {activeTab === 'faq' && (
          <KnowledgeBase />
        )}
      </main>

      {/* Clean Educational Footer */}
      <footer className="mt-auto border-t border-stone-200 bg-white py-6 text-center text-xs text-stone-500 space-y-2">
        <div className="flex items-center justify-center gap-2 font-medium text-stone-700">
          <Landmark className="w-4 h-4 text-amber-600" />
          <span>增值税（Value-Added Tax）原理科普平台 · 寓教于乐</span>
        </div>
        <p className="max-w-xl mx-auto text-stone-400 px-4">
          “环环征收、环环抵扣、层层转嫁，最终由终端消费者承担全部税负。”
        </p>
      </footer>
    </div>
  );
}
