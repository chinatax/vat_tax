import React from 'react';
import { COMIC_PANELS } from '../data/comicData';
import { Printer, Download, Sparkles, CheckCircle2, ShieldAlert } from 'lucide-react';

export const ComicPosterGrid: React.FC = () => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Action Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white border border-stone-200 rounded-2xl p-5 shadow-xs">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-100 text-indigo-900 font-semibold text-xs border border-indigo-200 mb-1">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span>经典报刊连环画 / 挂图海报</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-stone-900">
            增值税“税负最终归宿”全景长图
          </h2>
          <p className="text-xs sm:text-sm text-stone-500">
            五幕经典剧情一次性并排展示，适合教学讲解、科普海报或保存打印。
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="btn-print-poster"
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-stone-900 text-white hover:bg-stone-800 text-xs font-bold shadow-xs cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>打印 / 另存为 PDF</span>
          </button>
        </div>
      </div>

      {/* Comic Book Page Container */}
      <div className="bg-white border-4 border-stone-900 rounded-3xl p-5 sm:p-8 shadow-2xl space-y-8 print:border-none print:shadow-none print:p-0">
        {/* Comic Header Masthead */}
        <div className="text-center border-b-2 border-dashed border-stone-400 pb-6 space-y-2">
          <div className="text-xs font-bold tracking-widest text-amber-700 uppercase">
            ★ 税务科普连环画专刊第 1 期 ★
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-stone-950 tracking-tight">
            一件衣服的税收漂流记：增值税谁买单？
          </h1>
          <p className="text-xs sm:text-sm font-medium text-stone-600 max-w-2xl mx-auto">
            从棉花田到时尚专柜，四次转手、四张发票，看 52 元税款如何通过“进项抵扣”神奇接力！
          </p>
        </div>

        {/* 4 Regular Panels Grid + 1 Big Finale Panel */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {COMIC_PANELS.slice(0, 4).map((panel) => (
            <div
              key={panel.id}
              className="border-2 border-stone-800 rounded-2xl overflow-hidden bg-stone-50 flex flex-col justify-between shadow-xs"
            >
              {/* Top Banner of Panel */}
              <div className="bg-stone-900 text-white px-3.5 py-1.5 flex items-center justify-between text-xs font-bold">
                <span className="flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-amber-400 text-stone-950 flex items-center justify-center text-[11px] font-black">
                    {panel.id}
                  </span>
                  <span>{panel.title}</span>
                </span>
                <span className="text-amber-300 text-[11px]">{panel.subtitle}</span>
              </div>

              {/* Comic Illustration */}
              <div className="relative border-b-2 border-stone-800 bg-stone-950">
                <img
                  src={panel.imageSrc}
                  alt={panel.title}
                  className="w-full aspect-4/3 object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-2 left-2 bg-amber-400 text-stone-950 font-black text-[11px] px-2 py-0.5 rounded shadow-xs">
                  {panel.character.avatarEmoji} {panel.character.name}
                </div>
              </div>

              {/* Story & Ledger */}
              <div className="p-3.5 space-y-2.5 text-xs">
                <p className="text-stone-700 leading-relaxed font-medium">
                  {panel.story}
                </p>

                {/* Mini Formula Badge */}
                <div className="p-2 bg-amber-50 border border-amber-200 rounded-xl flex items-center justify-between font-bold text-stone-800">
                  <span>实缴税额 = 销项({panel.outputTax}) - 进项({panel.inputTax})</span>
                  <span className="text-amber-800 font-black">= ¥{panel.taxPaidToGov}</span>
                </div>
                <div className="text-[11px] text-emerald-800 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{panel.character.name} 自身税负：0 元（已向后全额收回）</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Panel 5: Grand Finale Hero Box */}
        <div className="border-4 border-amber-500 bg-linear-to-r from-amber-500/10 via-orange-500/15 to-amber-500/10 rounded-3xl p-6 sm:p-8 shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-6 border-2 border-stone-800 rounded-2xl overflow-hidden shadow-sm">
              <img
                src={COMIC_PANELS[4].imageSrc}
                alt="Finale"
                className="w-full aspect-4/3 object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500 text-white font-black text-xs">
                <span>第 5 幕 · 终极大结局</span>
              </div>
              <h3 className="text-2xl font-black text-stone-950">
                真相大白：全链条 52 元税款，全是消费者小明出的！
              </h3>
              <p className="text-stone-700 text-xs sm:text-sm leading-relaxed">
                企业每个环节虽然都向国库报税，但都通过<strong>进项税额抵扣</strong>把税负转嫁给了下一个买家。因为最终消费者买来自己消费，无法再开票抵扣，所以<strong>全部 52 元增值税最终100%由终端消费者承担</strong>！
              </p>
              <div className="grid grid-cols-2 gap-3 pt-1 text-xs">
                <div className="p-3 bg-white border border-stone-300 rounded-xl">
                  <span className="text-stone-500 block">各环节企业净税负</span>
                  <span className="text-emerald-700 font-black text-lg">0 元</span>
                </div>
                <div className="p-3 bg-orange-600 text-white rounded-xl">
                  <span className="text-orange-200 block">消费者实际买单税款</span>
                  <span className="font-black text-lg">52 元 (100%)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Editorial Note */}
        <div className="border-t-2 border-dashed border-stone-400 pt-4 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-2">
          <span>💡 经济学常识：增值税属于“间接税”，具有税负转嫁性与中性特征。</span>
          <span className="font-semibold text-stone-700">税收科普 · 让经济学更简单有趣</span>
        </div>
      </div>
    </div>
  );
};
