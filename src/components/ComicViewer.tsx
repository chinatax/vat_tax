import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { COMIC_PANELS } from '../data/comicData';
import { ComicPanelData } from '../types';
import { 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  Receipt, 
  ArrowRight, 
  Coins, 
  Maximize2, 
  CheckCircle2,
  TrendingUp,
  ShieldCheck,
  Zap,
  Info
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ComicViewerProps {
  onOpenSimulator: () => void;
}

export const ComicViewer: React.FC<ComicViewerProps> = ({ onOpenSimulator }) => {
  const [viewMode, setViewMode] = useState<'scroll' | 'slide'>('scroll');
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [selectedImageModal, setSelectedImageModal] = useState<string | null>(null);

  const currentPanel = COMIC_PANELS[currentSlideIndex];

  const handleNextSlide = () => {
    if (currentSlideIndex < COMIC_PANELS.length - 1) {
      setCurrentSlideIndex(prev => prev + 1);
      if (currentSlideIndex === COMIC_PANELS.length - 2) {
        // Trigger celebratory confetti on last panel
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    }
  };

  const handlePrevSlide = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(prev => prev - 1);
    }
  };

  return (
    <div className="space-y-8">
      {/* Intro Banner */}
      <div className="bg-linear-to-r from-amber-500/10 via-orange-500/10 to-amber-500/10 border border-amber-200/90 rounded-2xl p-5 sm:p-7 shadow-xs">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 text-amber-900 font-semibold text-xs border border-amber-400/40">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>四格与多幕科普漫画故事</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-stone-900 tracking-tight">
              一件衣服的“税收漂流记”
            </h2>
            <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
              每个环节的企业去税务局交了税，为什么最后自身税负却是 <strong className="text-emerald-700 underline decoration-2 underline-offset-2">0 元</strong>？
              税款到底是通过怎样的“进项抵扣”接力棒，一层层转移到终端消费者身上的？请看这组生动图解！
            </p>
          </div>

          {/* Switcher & Actions */}
          <div className="flex items-center gap-2 self-stretch lg:self-auto justify-end">
            <div className="flex bg-stone-200/80 p-1 rounded-xl text-xs font-semibold">
              <button
                id="btn-view-scroll"
                onClick={() => setViewMode('scroll')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  viewMode === 'scroll'
                    ? 'bg-white text-stone-900 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                📜 连环漫长图
              </button>
              <button
                id="btn-view-slide"
                onClick={() => setViewMode('slide')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  viewMode === 'slide'
                    ? 'bg-white text-stone-900 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                🎞️ 逐幕播放
              </button>
            </div>
          </div>
        </div>

        {/* Global Baton Journey Navigation Bar */}
        <div className="mt-6 pt-5 border-t border-amber-200/60">
          <div className="text-xs font-bold text-stone-600 mb-3 flex items-center gap-1.5">
            <Coins className="w-4 h-4 text-amber-600" />
            <span>增值税接力赛进度流 (13% 增值税率示例)：</span>
          </div>
          <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
            {COMIC_PANELS.map((panel, idx) => {
              const isActive = viewMode === 'slide' ? currentSlideIndex === idx : true;
              return (
                <button
                  key={panel.id}
                  onClick={() => {
                    if (viewMode === 'slide') {
                      setCurrentSlideIndex(idx);
                    } else {
                      const el = document.getElementById(`panel-${panel.id}`);
                      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                  className={`p-2 sm:p-2.5 rounded-xl text-left border transition-all ${
                    isActive
                      ? 'bg-white border-amber-400 shadow-xs ring-2 ring-amber-400/30'
                      : 'bg-white/50 border-stone-200 hover:bg-white hover:border-amber-300'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-bold text-stone-700">{panel.character.avatarEmoji} 幕 {panel.id}</span>
                    <span className="text-[10px] text-amber-800 font-bold bg-amber-100 px-1 py-0.2 rounded">
                      +¥{panel.outputTax}
                    </span>
                  </div>
                  <div className="text-[11px] font-semibold text-stone-900 truncate">
                    {panel.character.name}
                  </div>
                  <div className="text-[10px] text-stone-500 truncate hidden sm:block">
                    {idx === 4 ? '全部买单' : '实缴¥13/净负0'}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* CONTINUOUS SCROLL VIEW */}
      {viewMode === 'scroll' && (
        <div className="space-y-12">
          {COMIC_PANELS.map((panel, index) => (
            <PanelCard
              key={panel.id}
              panel={panel}
              index={index}
              onZoomImage={(src) => setSelectedImageModal(src)}
            />
          ))}
        </div>
      )}

      {/* SLIDE PRESENTATION VIEW */}
      {viewMode === 'slide' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-stone-600">
              第 {currentSlideIndex + 1} 幕 / 共 {COMIC_PANELS.length} 幕
            </span>
            <div className="flex items-center gap-2">
              <button
                id="btn-slide-prev"
                onClick={handlePrevSlide}
                disabled={currentSlideIndex === 0}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl border border-stone-300 bg-white text-stone-700 font-medium text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-stone-50"
              >
                <ChevronLeft className="w-4 h-4" />
                上一幕
              </button>
              <button
                id="btn-slide-next"
                onClick={handleNextSlide}
                disabled={currentSlideIndex === COMIC_PANELS.length - 1}
                className="flex items-center gap-1 px-4 py-1.5 rounded-xl bg-amber-600 text-white font-semibold text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-amber-700 shadow-xs"
              >
                下一幕
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlideIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              <PanelCard
                panel={currentPanel}
                index={currentSlideIndex}
                onZoomImage={(src) => setSelectedImageModal(src)}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {/* Big Conclusion Callout */}
      <div className="bg-stone-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 font-semibold text-xs border border-amber-400/40">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>核心经济学结论</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-amber-100">
            为什么说“增值税是中性的，且最终由消费者买单”？
          </h3>
          <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
            企业虽然是法律上的<strong>纳税人</strong>（负责开票、申报、代扣代缴），但因为有<strong>进项抵扣制度</strong>，企业缴纳的增值税只是其自身创造的增值部分，且这部分税款随着商品的售出，被下一级全额支付补偿。
            只有最终不再对外销售、不能开票抵扣的<strong>消费者（负税人）</strong>，把全链条所有的税款一次性买单！
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              id="btn-goto-simulator"
              onClick={onOpenSimulator}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-sm shadow-md transition-all cursor-pointer"
            >
              <Coins className="w-4 h-4" />
              <span>亲自玩玩「税款击鼓传花」计算器</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Image Zoom Modal */}
      {selectedImageModal && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-xs"
          onClick={() => setSelectedImageModal(null)}
        >
          <div className="relative max-w-4xl max-h-[90vh] bg-stone-900 p-2 rounded-2xl overflow-hidden shadow-2xl">
            <img
              src={selectedImageModal}
              alt="Comic Panel Large"
              className="w-full h-auto max-h-[85vh] object-contain rounded-xl"
              referrerPolicy="no-referrer"
            />
            <button
              onClick={() => setSelectedImageModal(null)}
              className="absolute top-4 right-4 bg-black/60 hover:bg-black/90 text-white rounded-full p-2 text-xs font-bold"
            >
              ✕ 关闭
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

/* Individual Comic Panel Presentation Component */
interface PanelCardProps {
  panel: ComicPanelData;
  index: number;
  onZoomImage: (src: string) => void;
}

const PanelCard: React.FC<PanelCardProps> = ({ panel, index, onZoomImage }) => {
  const isFinale = panel.id === 5;

  return (
    <article
      id={`panel-${panel.id}`}
      className={`rounded-3xl border transition-all overflow-hidden ${
        isFinale
          ? 'bg-linear-to-b from-amber-50/90 via-orange-50/50 to-white border-amber-400 shadow-lg ring-1 ring-amber-300'
          : 'bg-white border-stone-200/90 shadow-md hover:border-amber-300'
      }`}
    >
      {/* Panel Top Title Header */}
      <div className="px-5 sm:px-7 py-4 border-b border-stone-100 flex flex-wrap items-center justify-between gap-3 bg-stone-50/70">
        <div className="flex items-center gap-3">
          <span className="w-8 h-8 rounded-full bg-amber-500 text-white font-extrabold text-sm flex items-center justify-center shadow-xs">
            {panel.id}
          </span>
          <div>
            <span className="text-xs font-bold text-amber-800 uppercase tracking-wider block">
              {panel.stageName}
            </span>
            <h3 className="text-lg sm:text-xl font-black text-stone-900">
              {panel.title}
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs px-2.5 py-1 rounded-full font-bold bg-amber-100 text-amber-900 border border-amber-200 flex items-center gap-1">
            <ArrowRight className="w-3 h-3 text-amber-700" />
            {panel.subtitle}
          </span>
        </div>
      </div>

      <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Column: Comic Art & Dialogue */}
        <div className="lg:col-span-7 space-y-4">
          {/* Comic Frame Card */}
          <div className="relative group rounded-2xl overflow-hidden border-2 border-stone-800 shadow-md bg-stone-950">
            <img
              src={panel.imageSrc}
              alt={panel.title}
              className="w-full aspect-4/3 object-cover group-hover:scale-101 transition-transform duration-300"
              referrerPolicy="no-referrer"
            />

            {/* Click to Zoom Overlay Icon */}
            <button
              onClick={() => onZoomImage(panel.imageSrc)}
              className="absolute top-3 right-3 bg-black/60 hover:bg-black/85 text-white p-2 rounded-xl backdrop-blur-xs transition-colors flex items-center gap-1 text-xs font-medium"
              title="点击放大查看插画"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>高清插画</span>
            </button>

            {/* Stage Badge on Comic Frame */}
            <div className="absolute bottom-3 left-3 bg-amber-500/95 text-stone-950 font-black text-xs px-3 py-1 rounded-lg shadow-md flex items-center gap-1.5">
              <span>{panel.character.avatarEmoji}</span>
              <span>{panel.character.role}</span>
            </div>
          </div>

          {/* Dialogue Speech Bubbles (Comic Dialogues) */}
          <div className="space-y-2.5 pt-1">
            {panel.speechBubbles.map((bubble, bIdx) => (
              <div
                key={bIdx}
                className={`flex items-start gap-2.5 ${
                  bubble.position === 'right' ? 'flex-row-reverse text-right' : 'flex-row'
                }`}
              >
                <div className="w-8 h-8 rounded-full bg-amber-200 border border-amber-300 flex items-center justify-center text-sm font-bold shrink-0 shadow-xs">
                  {bubble.position === 'left' ? panel.character.avatarEmoji : '👤'}
                </div>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm font-medium leading-snug shadow-xs ${
                    bubble.position === 'right'
                      ? 'bg-amber-600 text-white rounded-tr-none'
                      : 'bg-stone-100 text-stone-800 border border-stone-200 rounded-tl-none'
                  }`}
                >
                  <div className="font-bold text-[11px] opacity-85 mb-0.5">
                    {bubble.speaker}
                  </div>
                  {bubble.text}
                </div>
              </div>
            ))}
          </div>

          {/* Story Narrative Text */}
          <div className="bg-stone-50 border border-stone-200/80 rounded-2xl p-4 text-xs sm:text-sm text-stone-700 leading-relaxed">
            <span className="font-bold text-stone-900 mr-1.5">【剧情详析】</span>
            {panel.story}
          </div>
        </div>

        {/* Right Column: Tax Accounting Ledger & Baton Insight */}
        <div className="lg:col-span-5 space-y-4">
          {/* Detailed Tax Ledger Card */}
          <div className="bg-linear-to-b from-stone-50 to-amber-50/40 border border-amber-200 rounded-2xl p-4 sm:p-5 shadow-xs space-y-3.5">
            <div className="flex items-center justify-between border-b border-amber-200/70 pb-2.5">
              <div className="flex items-center gap-2">
                <Receipt className="w-4 h-4 text-amber-700" />
                <h4 className="font-extrabold text-stone-900 text-sm">
                  {panel.character.name} 的增值税结算账本
                </h4>
              </div>
              <span className="text-xs font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800">
                税率 {panel.taxRate}%
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center py-1 border-b border-dashed border-stone-200">
                <span className="text-stone-600">本阶段商品售价（不含税）：</span>
                <span className="font-bold text-stone-900">¥{panel.priceWithoutTax}.00</span>
              </div>

              <div className="flex justify-between items-center py-1 border-b border-dashed border-stone-200">
                <span className="text-stone-600">
                  {panel.id === 1 ? '开创原始价值：' : '本阶段创造增值额：'}
                </span>
                <span className="font-bold text-amber-800 bg-amber-100/80 px-1.5 py-0.2 rounded">
                  +¥{panel.valueAdded}.00
                </span>
              </div>

              <div className="flex justify-between items-center py-1 border-b border-dashed border-stone-200">
                <span className="text-stone-600 flex items-center gap-1">
                  <span>向买方收取的销项税：</span>
                  <span className="text-[10px] text-stone-400">(售价×{panel.taxRate}%)</span>
                </span>
                <span className="font-extrabold text-orange-600">¥{panel.outputTax}.00</span>
              </div>

              <div className="flex justify-between items-center py-1 border-b border-dashed border-stone-200">
                <span className="text-stone-600 flex items-center gap-1">
                  <span>可抵扣的上游进项税：</span>
                  <span className="text-[10px] text-stone-400">(之前垫付)</span>
                </span>
                <span className="font-bold text-emerald-700">
                  {panel.inputTax > 0 ? `-¥${panel.inputTax}.00` : '¥0.00 (首道环节)'}
                </span>
              </div>

              {/* Tax Paid To Gov Calculation */}
              <div className="bg-amber-100/90 rounded-xl p-2.5 border border-amber-300/80 space-y-1">
                <div className="flex justify-between items-center text-stone-800 font-medium">
                  <span>🏛️ 申报实缴国库税额：</span>
                  <span className="font-black text-stone-950 text-sm">
                    ¥{panel.outputTax} - ¥{panel.inputTax} = ¥{panel.taxPaidToGov}.00
                  </span>
                </div>
                <p className="text-[11px] text-amber-900 leading-tight">
                  {panel.id === 5 
                    ? '国库全链条累计征收 52.00 元增值税' 
                    : '企业仅对自身增值的 100 元缴纳 13 元税款'}
                </p>
              </div>

              {/* Net Tax Burden On Merchant */}
              <div className="bg-emerald-50 rounded-xl p-2.5 border border-emerald-300 space-y-1">
                <div className="flex justify-between items-center text-emerald-900 font-bold">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{panel.character.name} 自身实际税负：</span>
                  </span>
                  <span className="font-black text-emerald-700 text-sm">
                    {panel.id === 5 ? '【全部承担 52 元】' : '¥0.00 (无负担)'}
                  </span>
                </div>
                <p className="text-[11px] text-emerald-800 leading-tight">
                  {panel.id === 5
                    ? '消费者是终点站，无法再开票抵扣，税款在此处沉淀。'
                    : '垫付的进项税已全额从下家收回，实际税负为零！'}
                </p>
              </div>
            </div>
          </div>

          {/* Key Insights Bullet Points */}
          <div className="bg-white border border-stone-200 rounded-2xl p-4 shadow-xs space-y-2">
            <h5 className="font-bold text-xs text-stone-800 flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-amber-600" />
              <span>本幕核心看点：</span>
            </h5>
            <ul className="space-y-1.5 text-xs text-stone-600">
              {panel.insights.map((insight, iIdx) => (
                <li key={iIdx} className="flex items-start gap-1.5 leading-snug">
                  <span className="text-amber-500 font-bold mt-0.5">•</span>
                  <span>{insight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
};
