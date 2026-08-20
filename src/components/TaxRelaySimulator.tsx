import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { PRESET_INDUSTRIES } from '../data/comicData';
import { PresetIndustry } from '../types';
import { 
  Play, 
  RotateCcw, 
  Sparkles, 
  ArrowRight, 
  Coins, 
  CheckCircle, 
  Building2, 
  User, 
  Landmark, 
  Layers,
  HelpCircle,
  TrendingUp,
  Percent
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const TaxRelaySimulator: React.FC = () => {
  const [selectedIndustry, setSelectedIndustry] = useState<PresetIndustry>(PRESET_INDUSTRIES[0]);
  const [taxRate, setTaxRate] = useState<number>(13);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Custom stage prices if user wants to tweak
  const [stagePrices, setStagePrices] = useState<number[]>([100, 200, 300, 400]);

  // When industry changes, reset prices and tax rate
  const handleSelectIndustry = (ind: PresetIndustry) => {
    setSelectedIndustry(ind);
    setTaxRate(ind.taxRate);
    setStagePrices(ind.stages.map(s => s.price));
    setActiveStep(0);
    setIsPlaying(false);
  };

  // Compute calculation chain dynamically
  const rateDecimal = taxRate / 100;

  const chainResults = stagePrices.map((price, idx) => {
    const cost = idx === 0 ? 0 : stagePrices[idx - 1];
    const valueAdded = price - cost;
    const outputTax = Number((price * rateDecimal).toFixed(2));
    const inputTax = idx === 0 ? 0 : Number((cost * rateDecimal).toFixed(2));
    const taxPaid = Number((outputTax - inputTax).toFixed(2));
    const totalWithTax = Number((price + outputTax).toFixed(2));
    return {
      stageIdx: idx,
      role: selectedIndustry.stages[idx]?.role || `环节 ${idx + 1}`,
      action: selectedIndustry.stages[idx]?.action || '商品加工增值',
      cost,
      price,
      valueAdded,
      outputTax,
      inputTax,
      taxPaid,
      totalWithTax,
      merchantNetTax: 0 // Always 0 because recovered from next buyer
    };
  });

  const finalRetailPrice = stagePrices[stagePrices.length - 1];
  const finalConsumerTotalTax = Number((finalRetailPrice * rateDecimal).toFixed(2));
  const finalConsumerTotalPaid = Number((finalRetailPrice + finalConsumerTotalTax).toFixed(2));
  const totalTaxCollectedByGov = chainResults.reduce((acc, curr) => acc + curr.taxPaid, 0);

  // Auto-playing animation
  useEffect(() => {
    let timer: any;
    if (isPlaying) {
      timer = setInterval(() => {
        setActiveStep(prev => {
          if (prev < chainResults.length) {
            return prev + 1;
          } else {
            setIsPlaying(false);
            confetti({
              particleCount: 100,
              spread: 80,
              origin: { y: 0.6 }
            });
            return prev;
          }
        });
      }, 1500);
    }
    return () => clearInterval(timer);
  }, [isPlaying, chainResults.length]);

  const handleStartPlay = () => {
    setActiveStep(0);
    setIsPlaying(true);
  };

  return (
    <div className="space-y-8">
      {/* Title & Concept Card */}
      <div className="bg-linear-to-r from-amber-500/10 via-orange-500/10 to-amber-500/10 border border-amber-200 rounded-3xl p-6 sm:p-7 shadow-xs">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-900 font-semibold text-xs border border-orange-300">
              <Sparkles className="w-3.5 h-3.5 text-orange-600" />
              <span>动态流转演算沙盒</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-stone-900 tracking-tight">
              增值税“击鼓传花”接力模拟器
            </h2>
            <p className="text-stone-700 text-sm sm:text-base leading-relaxed max-w-3xl">
              切换不同行业的生产制造链，或者自定义增值税率与环节价格，亲手见证税款接力棒如何在每一个企业之间<strong>“抵扣收回、净负为零”</strong>，最后由消费者全额承担！
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="btn-start-relay"
              onClick={handleStartPlay}
              disabled={isPlaying}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 disabled:opacity-50 text-white font-bold text-sm shadow-md transition-all cursor-pointer"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>{isPlaying ? '接力演示中...' : '开始接力演示'}</span>
            </button>
            <button
              id="btn-reset-relay"
              onClick={() => {
                setActiveStep(0);
                setIsPlaying(false);
              }}
              className="p-2.5 rounded-xl border border-stone-300 bg-white hover:bg-stone-100 text-stone-700"
              title="重置"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Industry Selector Tabs */}
        <div className="mt-6 pt-5 border-t border-amber-200/80">
          <div className="text-xs font-bold text-stone-600 mb-2.5 flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-orange-600" />
            <span>选择预设商品生产链条：</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {PRESET_INDUSTRIES.map(ind => {
              const isSelected = ind.id === selectedIndustry.id;
              return (
                <button
                  key={ind.id}
                  id={`preset-${ind.id}`}
                  onClick={() => handleSelectIndustry(ind)}
                  className={`p-3 rounded-2xl text-left border transition-all ${
                    isSelected
                      ? 'bg-white border-orange-500 shadow-sm ring-2 ring-orange-500/20'
                      : 'bg-white/60 border-stone-200 hover:bg-white hover:border-orange-300'
                  }`}
                >
                  <div className="text-2xl mb-1">{ind.icon}</div>
                  <div className="font-bold text-stone-900 text-xs sm:text-sm">
                    {ind.name}
                  </div>
                  <div className="text-[11px] text-stone-500 mt-0.5">
                    基准增值税率: <span className="font-semibold text-orange-700">{ind.taxRate}%</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Control Toolbar: Tax Rate & Step Stepper */}
      <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-xs grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        {/* Tax Rate Slider */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="font-bold text-stone-700 flex items-center gap-1">
              <Percent className="w-3.5 h-3.5 text-amber-600" />
              调节增值税税率 (VAT Rate)：
            </span>
            <span className="font-extrabold text-orange-600 text-sm bg-orange-50 px-2 py-0.5 rounded-lg border border-orange-200">
              {taxRate}%
            </span>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min="1"
              max="25"
              step="1"
              value={taxRate}
              onChange={(e) => setTaxRate(Number(e.target.value))}
              className="w-full h-2 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-orange-600"
            />
          </div>
          <div className="flex justify-between text-[10px] text-stone-400 font-medium">
            <span>3% (小规模/简易)</span>
            <span>6% (现代服务)</span>
            <span>9% (农产品/交通)</span>
            <span>13% (制造业/货物)</span>
            <span>20% (部分海外税率)</span>
          </div>
        </div>

        {/* Relay Step Progress Stepper */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="font-bold text-stone-700">
              当前接力传递阶段：
            </span>
            <span className="font-bold text-stone-900">
              {activeStep === 0 && '准备起跑'}
              {activeStep >= 1 && activeStep <= 4 && `第 ${activeStep} 棒传递中`}
              {activeStep > 4 && '🏁 终点冲线（全额买单）'}
            </span>
          </div>
          <div className="flex gap-1.5">
            {[0, 1, 2, 3, 4].map((stepIdx) => {
              const isReached = activeStep >= stepIdx;
              return (
                <button
                  key={stepIdx}
                  onClick={() => setActiveStep(stepIdx)}
                  className={`flex-1 h-3 rounded-full transition-all ${
                    isReached ? 'bg-orange-500' : 'bg-stone-200'
                  }`}
                  title={`第 ${stepIdx} 环节`}
                />
              );
            })}
          </div>
          <div className="flex justify-between text-[10px] text-stone-500 font-medium">
            <span>原料起跑</span>
            <span>加工制造</span>
            <span>成品组装</span>
            <span>终端零售</span>
            <span className="font-bold text-orange-700">消费者</span>
          </div>
        </div>
      </div>

      {/* Main Interactive Relay Board: Chain Visualizer */}
      <div className="space-y-4">
        <h3 className="font-extrabold text-stone-900 text-lg flex items-center gap-2">
          <Coins className="w-5 h-5 text-amber-600" />
          <span>增值税流转链条全过程拆解表</span>
        </h3>

        <div className="grid grid-cols-1 gap-4">
          {chainResults.map((item, idx) => {
            const isHighlight = activeStep === idx + 1 || activeStep > chainResults.length;
            const isPassed = activeStep >= idx + 1;

            return (
              <motion.div
                key={item.stageIdx}
                animate={{ scale: isHighlight ? 1.01 : 1 }}
                className={`p-4 sm:p-5 rounded-2xl border transition-all ${
                  isPassed
                    ? 'bg-white border-orange-300 shadow-md ring-1 ring-orange-400/20'
                    : 'bg-stone-50/70 border-stone-200 opacity-60'
                }`}
              >
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
                  {/* Left: Role Info & Price Input */}
                  <div className="flex items-center gap-3.5 min-w-[220px]">
                    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-sm shadow-xs ${
                      isPassed ? 'bg-orange-500 text-white' : 'bg-stone-200 text-stone-600'
                    }`}>
                      第{idx + 1}棒
                    </div>
                    <div>
                      <div className="font-black text-stone-900 text-base flex items-center gap-2">
                        <span>{item.role}</span>
                        <span className="text-xs font-normal text-stone-500 px-2 py-0.5 bg-stone-100 rounded-md">
                          {item.action}
                        </span>
                      </div>
                      <div className="text-xs text-stone-500 mt-0.5">
                        不含税出厂价：
                        <input
                          type="number"
                          value={stagePrices[idx]}
                          onChange={(e) => {
                            const val = Math.max(1, Number(e.target.value) || 0);
                            const updated = [...stagePrices];
                            updated[idx] = val;
                            setStagePrices(updated);
                          }}
                          className="w-20 px-1.5 py-0.5 border border-stone-300 rounded font-bold text-stone-800 ml-1 text-right"
                        />
                        <span className="ml-1">元</span>
                      </div>
                    </div>
                  </div>

                  {/* Middle: The Tax Relay Formula Flow */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 flex-1 w-full lg:w-auto text-xs">
                    {/* Value Added */}
                    <div className="p-2.5 bg-stone-100/80 rounded-xl border border-stone-200">
                      <span className="text-[11px] text-stone-500 block">新增价值 (增值额)</span>
                      <span className="font-extrabold text-stone-900 text-sm">
                        +¥{item.valueAdded.toFixed(2)}
                      </span>
                    </div>

                    {/* Output Tax */}
                    <div className="p-2.5 bg-orange-50/80 rounded-xl border border-orange-200">
                      <span className="text-[11px] text-orange-800 block">向后收取销项税</span>
                      <span className="font-extrabold text-orange-600 text-sm">
                        +¥{item.outputTax.toFixed(2)}
                      </span>
                    </div>

                    {/* Input Tax Credit Offset */}
                    <div className="p-2.5 bg-emerald-50/80 rounded-xl border border-emerald-200">
                      <span className="text-[11px] text-emerald-800 block">抵扣上道进项税</span>
                      <span className="font-extrabold text-emerald-600 text-sm">
                        {item.inputTax > 0 ? `-¥${item.inputTax.toFixed(2)}` : '¥0.00 (无上游)'}
                      </span>
                    </div>

                    {/* Tax Paid To Gov */}
                    <div className="p-2.5 bg-amber-100/90 rounded-xl border border-amber-300">
                      <span className="text-[11px] text-amber-900 block font-semibold">实缴税务局税额</span>
                      <span className="font-black text-amber-950 text-sm">
                        ¥{item.taxPaid.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* Right: Net Burden Badge */}
                  <div className="flex items-center gap-2 self-end lg:self-center">
                    <div className="text-right">
                      <span className="text-[11px] text-stone-500 block">企业自身税负</span>
                      <span className="inline-flex items-center gap-1 text-xs font-black text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-lg border border-emerald-300">
                        <CheckCircle className="w-3 h-3" />
                        0.00 元
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Ultimate Balance Summary 3-Cards Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Card 1: Government Tax Pool */}
        <div className="bg-linear-to-br from-amber-500/10 to-orange-500/15 border border-amber-300 rounded-3xl p-5 shadow-xs space-y-2">
          <div className="flex items-center gap-2 text-amber-800 text-xs font-bold">
            <Landmark className="w-4 h-4 text-amber-600" />
            <span>🏛️ 国家税务局（国库）</span>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-stone-900">
            ¥{totalTaxCollectedByGov.toFixed(2)}
          </div>
          <p className="text-xs text-stone-600 leading-relaxed">
            由农夫、工厂、制造商、零售商等各环节按照其<strong>增值部分</strong>分别申报缴纳，分笔入库，合计刚好等于最终商品税额。
          </p>
        </div>

        {/* Card 2: Intermediate Enterprises */}
        <div className="bg-linear-to-br from-emerald-500/10 to-teal-500/15 border border-emerald-300 rounded-3xl p-5 shadow-xs space-y-2">
          <div className="flex items-center gap-2 text-emerald-800 text-xs font-bold">
            <Building2 className="w-4 h-4 text-emerald-600" />
            <span>🏢 中间各生产与流通企业</span>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-emerald-700">
            ¥0.00 <span className="text-xs font-normal text-stone-500">(净税负)</span>
          </div>
          <p className="text-xs text-stone-600 leading-relaxed">
            企业虽然在法律上负责纳税，但通过<strong>进项税额全额抵扣</strong>，垫付的税款全被下一环节付清，自身实际税负为 0。
          </p>
        </div>

        {/* Card 3: End Consumer */}
        <div className="bg-linear-to-br from-orange-500 to-amber-600 text-white rounded-3xl p-5 shadow-md space-y-2">
          <div className="flex items-center gap-2 text-amber-100 text-xs font-bold">
            <User className="w-4 h-4 text-amber-200" />
            <span>🛒 终端消费者（最终买单人）</span>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white">
            ¥{finalConsumerTotalTax.toFixed(2)} <span className="text-xs font-normal opacity-85">(占含税总价 ¥{finalConsumerTotalPaid})</span>
          </div>
          <p className="text-xs text-amber-100/90 leading-relaxed">
            消费者买下商品用于最终消费，<strong>不能再向后抵扣开票</strong>，接力棒在此停止，全链条 100% 的增值税由消费者独自承担！
          </p>
        </div>
      </div>
    </div>
  );
};
