import React, { useState } from 'react';
import { CORE_PRINCIPLES } from '../data/comicData';
import { HelpCircle, ChevronDown, BookMarked, Calculator, Lightbulb, CheckCheck } from 'lucide-react';

export const KnowledgeBase: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="bg-linear-to-r from-emerald-500/10 via-teal-500/10 to-emerald-500/10 border border-emerald-200 rounded-3xl p-6 sm:p-7 shadow-xs">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 font-semibold text-xs border border-emerald-300 mb-2">
          <BookMarked className="w-3.5 h-3.5 text-emerald-700" />
          <span>增值税深度经济学解析</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-stone-900 tracking-tight">
          增值税核心概念与常见误区
        </h2>
        <p className="text-stone-700 text-sm sm:text-base leading-relaxed max-w-3xl">
          为什么国家要设计这么复杂的“环环抵扣”制度？为什么企业不承担增值税却依然非常重视发票管理？以下为你系统梳理。
        </p>
      </div>

      {/* 4 Core Principles Accordion */}
      <div className="space-y-4">
        <h3 className="text-lg font-black text-stone-900 flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-emerald-600" />
          <span>关键常识问答 (FAQ)</span>
        </h3>

        <div className="space-y-3">
          {CORE_PRINCIPLES.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xs transition-all"
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 hover:bg-stone-50 transition-colors"
                >
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-emerald-700 block">
                      问题 {idx + 1}
                    </span>
                    <h4 className="font-extrabold text-stone-900 text-base">
                      {item.title}
                    </h4>
                    <p className="text-xs text-stone-500 font-medium">
                      {item.summary}
                    </p>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-stone-400 transition-transform duration-200 shrink-0 ${
                      isOpen ? 'rotate-180 text-emerald-600' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-stone-700 text-sm leading-relaxed border-t border-stone-100 bg-stone-50/50">
                    {item.content}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Tax Formula Mnemonics Cheat Sheet */}
      <div className="bg-white border border-stone-200 rounded-3xl p-6 shadow-xs space-y-5">
        <div className="flex items-center gap-2">
          <Calculator className="w-5 h-5 text-amber-600" />
          <h3 className="text-lg font-extrabold text-stone-900">
            增值税公式与速记口诀
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-2xl space-y-2">
            <span className="text-xs font-bold text-amber-800 uppercase tracking-wider block">
              【法定计算公式】
            </span>
            <div className="font-mono text-sm font-black text-stone-900 bg-white p-3 rounded-xl border border-amber-200/80 shadow-2xs">
              应纳税额 = 当期销项税额 - 当期进项税额
            </div>
            <p className="text-xs text-stone-600 leading-relaxed">
              <strong>销项税额</strong> = 销售额 × 税率（企业卖东西向买家收的税）<br />
              <strong>进项税额</strong> = 买进原材料时支付并取得发票认证的税额
            </p>
          </div>

          <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl space-y-2">
            <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block">
              【三句核心大白话】
            </span>
            <ul className="text-xs text-stone-700 space-y-2 font-medium">
              <li className="flex items-start gap-2">
                <CheckCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>企业只对增值交：</strong>卖200进100，就只为增值的100元交税。</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>税负层层往下抛：</strong>前道垫付的税，后道连本带利全额收回。</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>终端接盘跑不了：</strong>消费者买走不卖了，最终税款全买单！</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
