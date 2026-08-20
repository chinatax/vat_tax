import React from 'react';
import { BookOpen, Calculator, LayoutGrid, Sparkles, HelpCircle } from 'lucide-react';

interface HeaderProps {
  activeTab: 'comic' | 'simulator' | 'poster' | 'faq';
  setActiveTab: (tab: 'comic' | 'simulator' | 'poster' | 'faq') => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  return (
    <header className="sticky top-0 z-50 bg-amber-50/90 backdrop-blur-md border-b border-amber-200/80 shadow-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-linear-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white shadow-md shadow-orange-500/20 text-xl font-bold">
            税
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-extrabold text-stone-900 text-lg tracking-tight">
                增值税原理科普漫画
              </h1>
              <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-semibold border border-amber-300">
                税收接力赛
              </span>
            </div>
            <p className="text-xs text-stone-500 hidden sm:block">
              生动揭秘：为什么企业环环抵扣，最终税款全由消费者买单？
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1.5 p-1 bg-stone-200/70 rounded-xl">
          <button
            id="tab-comic"
            onClick={() => setActiveTab('comic')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'comic'
                ? 'bg-white text-stone-900 shadow-xs font-semibold'
                : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100/60'
            }`}
          >
            <BookOpen className="w-4 h-4 text-amber-600" />
            <span>漫画故事</span>
          </button>

          <button
            id="tab-simulator"
            onClick={() => setActiveTab('simulator')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'simulator'
                ? 'bg-white text-stone-900 shadow-xs font-semibold'
                : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100/60'
            }`}
          >
            <Calculator className="w-4 h-4 text-orange-600" />
            <span>互动接力器</span>
          </button>

          <button
            id="tab-poster"
            onClick={() => setActiveTab('poster')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'poster'
                ? 'bg-white text-stone-900 shadow-xs font-semibold'
                : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100/60'
            }`}
          >
            <LayoutGrid className="w-4 h-4 text-indigo-600" />
            <span>全景长图</span>
          </button>

          <button
            id="tab-faq"
            onClick={() => setActiveTab('faq')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'faq'
                ? 'bg-white text-stone-900 shadow-xs font-semibold'
                : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100/60'
            }`}
          >
            <HelpCircle className="w-4 h-4 text-emerald-600" />
            <span>原理精讲</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
